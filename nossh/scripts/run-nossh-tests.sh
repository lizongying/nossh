#!/bin/sh
# run-nossh-tests.sh — nossh 测试运行器
#
# nossh 的测试都是独立的 .no 程序（main-fn），语言没有解释器，必须真编真跑：
#   - 纯逻辑测试：blowfish / primitives / keys / wire-crypto / kex / rekey
#   - 依赖 fixture 的测试：openssh-keys / hostkeys
# 每个测试末尾打印 "ALL TESTS PASSED" 或 "SOME TESTS FAILED"。
#
# 判定：退出码 + 日志双通道。Nolang 分支内 exit(1) 实测不终止进程
# （rc 仍为 0），所以只靠退出码会吞掉失败：日志出现 FAILED、或缺少
# ALL TESTS PASSED，一律判 FAIL。
#
# 不纳入基础 CI：
#   - tests/interop/ 需要真实 sshd + 网络，另作手工/互通验证
#   - tests/test.no 是模板占位
#
# 用法：
#   ./nossh/scripts/run-nossh-tests.sh
#   JOBS=4 ./nossh/scripts/run-nossh-tests.sh
#   ./nossh/scripts/run-nossh-tests.sh nossh/tests/blowfish.no
#
# 环境：NO 可指向指定编译器；否则用 PATH 中的 no；再否则用仓库根的 bin/no。
set -u

ROOT=$(cd "$(dirname "$0")/../.." && pwd)
cd "$ROOT" || exit 2
mkdir -p "$ROOT/tmp" || exit 2

NO=${NO:-$(command -v no 2>/dev/null || true)}
if [ -z "$NO" ] && [ -x "$ROOT/bin/no" ]; then
  NO="$ROOT/bin/no"
fi
if [ -z "$NO" ] || [ ! -x "$NO" ]; then
  echo "[nossh-tests] 找不到编译器 no：安装到 PATH 或设置 NO=<path>" >&2
  exit 2
fi

RUN_TIMEOUT="${RUN_TIMEOUT:-240}"   # 单测墙钟上限（秒）；CI 上 RSA fixture 偏慢
if [ "$(uname -s)" = "Darwin" ]; then
  if command -v gtimeout >/dev/null 2>&1; then
    TIMEOUT_CMD="gtimeout -k 10"
  else
    TIMEOUT_CMD=""
  fi
else
  TIMEOUT_CMD="timeout -k 10"
fi
export RUN_TIMEOUT TIMEOUT_CMD NO ROOT

if [ $# -gt 0 ]; then
  TESTS="$*"
else
  TESTS=""
  for f in "$ROOT"/nossh/tests/*.no; do
    [ -f "$f" ] || continue
    case "$(basename "$f")" in
      test.no) continue ;;   # 模板占位
    esac
    TESTS="$TESTS ${f#"$ROOT"/}"
  done
fi

JOBS="${JOBS:-$(sysctl -n hw.ncpu 2>/dev/null || nproc 2>/dev/null || echo 4)}"
OUTDIR=$(mktemp -d "${TMPDIR:-/tmp}/nossh-tests.XXXXXX") || exit 2

cat >"$OUTDIR/run-one.sh" <<'EOS'
#!/bin/sh
set -u
t="$1"
name=${t##*/}
log="$OUTDIR/$name.log"
res="$OUTDIR/$name.result"
start=$(date +%s)
# 从仓库根运行：fixture 路径写作 nossh/tests/fixtures/...，依赖 cwd。
if [ -n "$TIMEOUT_CMD" ]; then
  # TIMEOUT_CMD 故意不加引号：形如 "timeout -k 10"，需按词拆开。
  $TIMEOUT_CMD "$RUN_TIMEOUT" "$NO" run "$t" >"$log" 2>&1
else
  "$NO" run "$t" >"$log" 2>&1
fi
rc=$?
secs=$(( $(date +%s) - start ))
if [ "$rc" -eq 124 ] || [ "$rc" -eq 137 ]; then
  verdict=TIMEOUT
elif [ "$rc" -eq 0 ] && grep -q 'ALL TESTS PASSED' "$log" && ! grep -q 'FAILED' "$log"; then
  verdict=PASS
else
  rc=1
  verdict=FAIL
fi
printf '%s\t%s\t%s\n' "$verdict" "$rc" "$secs" >"$res"
printf '[nossh-tests] %-24s %s (%ss)\n' "$name" "$verdict" "$secs"
EOS
chmod +x "$OUTDIR/run-one.sh"
export OUTDIR

echo "[nossh-tests] 测试数：$(echo $TESTS | wc -w | tr -d ' ')　并行度：${JOBS}"
echo "[nossh-tests] 编译器：$($NO version 2>&1 | head -1)"
echo "[nossh-tests] 日志目录：$OUTDIR"

printf '%s\n' $TESTS | xargs -P "$JOBS" -I{} "$OUTDIR/run-one.sh" {}

pass=0; fail=0; to=0
for res in "$OUTDIR"/*.result; do
  [ -f "$res" ] || continue
  v=$(cut -f1 "$res")
  rc=$(cut -f2 "$res")
  name=$(basename "$res" .result)
  case "$v" in
    PASS) pass=$((pass+1)) ;;
    TIMEOUT)
      to=$((to+1)); fail=$((fail+1))
      echo "---- $name (TIMEOUT rc=$rc) ----"; tail -15 "$OUTDIR/$name.log"; echo
      ;;
    *)
      fail=$((fail+1))
      echo "---- $name (FAIL rc=$rc) ----"; tail -15 "$OUTDIR/$name.log"; echo
      ;;
  esac
done

total=$((pass + fail))
echo "======== [nossh-tests] 汇总 ========"
echo "通过 ${pass} / ${total}　（超时 ${to}）"
if [ "$fail" -ne 0 ]; then
  echo "失败清单："
  for res in "$OUTDIR"/*.result; do
    [ "$(cut -f1 "$res")" = PASS ] || echo "  $(basename "$res" .result)	$(cut -f1 "$res")	$(cut -f2 "$res")s"
  done
  echo "（完整日志在 ${OUTDIR}，退出时不自动删）"
  exit 1
fi
rm -rf "$OUTDIR"
exit 0
