# nossh

基于 [Nolang](https://github.com/lizongying/nolang) 的 SSH-2 客户端，由 [nobootstrap](https://github.com/lizongying/nobootstrap) 生成。除 transport / kex / keys / crypto / wire 等协议栈模块外，还提供完整的命令行客户端：主机密钥校验、公钥/口令认证、exec/shell/subsystem、本地/远程/SOCKS 端口转发、`ssh_config` 与 `known_hosts`。

文档站：[nossh docs](https://lizongying.github.io/nossh/)（中文 / English）

nohub 包页面：[nossh](https://lizongying.github.io/nohub/?package=nossh:tatest@github.com/lizongying/nossh)

每个 Release 同时发布两类产物：

- **可执行文件**：6 平台二进制（Linux / macOS / Windows 的 amd64 + arm64，`nossh-<os>-<arch>-v<版本>`），可用 `no install` 一行安装。
- **预编译 AST 包**：平台无关的 `nossh-ast.zip`，可用 `no add` 作为依赖导入。

## 安装可执行文件

用 `no install` 从 GitHub Release 下载与当前平台匹配的二进制，装到 `~/no/bin/` 并在 `/usr/local/bin/` 建立软链：

```sh
no install nossh@github.com/lizongying/nossh          # 最新版本
no install nossh:v0.2.0@github.com/lizongying/nossh   # 指定版本
no install -u nossh@github.com/lizongying/nossh       # 强制重装 / 更新
```

安装后直接运行：

```sh
nossh --help
```

## 导入依赖包

在自己的 Nolang 项目里用 `no add` 下载预编译 AST 包（`nossh-ast.zip`），依赖会写入 `package.noml`：

```sh
no add nossh@github.com/lizongying/nossh              # 最新版本
no add nossh:v0.2.0@github.com/lizongying/nossh       # 指定版本
```

之后用 `#` 引用模块即可（`no` 会从已缓存的 AST 取用，无需本地源码）：

```nolang
# nossh/src/ssh/keys
# nossh/src/ssh/transport
```

## 安装编译器

若尚无 `no` 编译器（`install` / `add` 都依赖它）：

```sh
curl -fsSL https://raw.githubusercontent.com/lizongying/nolang/main/install.sh | sh
```

## 用法

```sh
# 远程命令（退出码与远端一致）
nossh -i ~/.ssh/id_ed25519 user@example.com 'uname -a'

# 交互式 shell（-t 强制分配 pty；未指定命令时默认请求 shell）
nossh -t user@example.com

# 管道到远端命令
printf 'hello\n' | nossh user@example.com cat

# 端口转发：-N 表示不执行命令，只维持隧道
nossh -N -L 8080:127.0.0.1:80 user@example.com     # 本地转发
nossh -N -R 9000:127.0.0.1:3000 user@example.com   # 远程转发
nossh -N -D 1080 user@example.com                  # SOCKS5 动态转发

# subsystem 与 ssh_config 选项
nossh -s sftp user@example.com
nossh -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile=~/.ssh/known_hosts user@example.com

# 经跳板机连接目标（也可在 ssh_config 中写 ProxyJump）
nossh -J jumpuser@jump.example.com:2222 user@example.com
nossh -o ProxyJump=jump.example.com user@example.com
```

支持的选项：`-p -l -i -o -L -R -D -s -J -N -n -T -t -4 -6 -v -q -V -h`。
`-J` / `ProxyJump` 支持单个 `[user@]host[:port]` 跳板；跳板机上的 `direct-tcpip` 通道承载目标 SSH，
`-o` 覆盖与主机密钥策略同样作用于跳板连接。逗号分隔的多跳配置会明确报错，而不是只连第一跳。
原生 Windows 二进制支持 exec / shell / pty / 端口转发与 `ssh_config`，但不支持 `-J` / `ProxyJump`：Windows 没有 `fork(2)`，客户端会明确报错而不是静默忽略。

主机密钥策略 `StrictHostKeyChecking` 支持 `yes` / `ask` / `accept-new` / `no`；
非交互场景下未知主机会按 OpenSSH 的 `accept-new` 行为写入 `known_hosts`。

## 从源码开发

```sh
no run nossh           # 构建并运行
no build nossh         # 只构建
no test nossh/tests    # 运行测试
no fmt -w nossh        # 格式化 .no / .noml
```

## 结构

```
nossh/
├── AGENTS.md          # AI agent 指南
├── workspace.noml     # 登记同名包
├── .agents/           # rules / skills / plans / specs（唯一权威）
├── scripts/
│   └── sync-agents.sh # 同步 .agents 到各工具目录
└── nossh/             # 同名包
    ├── main.no
    ├── lib.no
    ├── package.noml
    ├── src/
    │   ├── utils.no
    │   └── ssh/       # algorithms / auth / blowfish / buffer / channel / cli /
    │                  # client / config / crypto / forward / keys / kex / known /
    │                  # limits / posix / random / reactor / tty / transport / wire
    └── tests/         # 无头测试套件 + tests/interop 端到端探针
```

## 同步 Agent 配置

```sh
sh scripts/sync-agents.sh        # 创建/修复工具目录中的软链接
sh scripts/sync-agents.sh --check # 只检查，不修改
```

更新 `.agents/` 内容后重新运行即可；详见 `AGENTS.md`。
