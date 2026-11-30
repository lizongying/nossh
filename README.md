# nossh

基于 [Nolang](https://github.com/lizongying/nolang) 的 SSH 客户端工作区，由 [nobootstrap](https://github.com/lizongying/nobootstrap) 生成。包含 transport / kex / keys / crypto / wire 等 SSH 核心模块及无头测试套件。

每个 Release 同时发布两类产物：

- **可执行文件**：6 平台二进制（`nossh-<os>-<arch>-v<版本>`），可用 `no install` 一行安装。
- **预编译 AST 包**：平台无关的 `nossh-ast.zip`，可用 `no add` 作为依赖导入。

## 安装可执行文件

用 `no install` 从 GitHub Release 下载与当前平台匹配的二进制，装到 `~/no/bin/` 并在 `/usr/local/bin/` 建立软链：

```sh
no install nossh@github.com/lizongying/nossh          # 最新版本
no install nossh:v0.1.6@github.com/lizongying/nossh   # 指定版本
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
no add nossh:v0.1.6@github.com/lizongying/nossh       # 指定版本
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
    │   └── ssh/       # algorithms / blowfish / buffer / crypto / keys /
    │                  # kex / limits / posix / random / reactor / transport / wire
    └── tests/         # 无头测试套件
```

## 同步 Agent 配置

```sh
sh scripts/sync-agents.sh        # 创建/修复工具目录中的软链接
sh scripts/sync-agents.sh --check # 只检查，不修改
```

更新 `.agents/` 内容后重新运行即可；详见 `AGENTS.md`。
