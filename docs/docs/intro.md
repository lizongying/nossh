---
sidebar_position: 1
---

# 项目介绍

nossh 是一个用 [Nolang](https://github.com/lizongying/nolang) 实现的 SSH-2 客户端。
协议栈与命令行客户端全部使用 Nolang 编写，不依赖系统 OpenSSH 二进制；
编译产物是单个可执行文件，可分发到 Linux、macOS 与 Windows。

## 能做什么

- 连接 SSH-2 服务端，执行远程命令或打开交互式 shell（含 pty）。
- 使用 `ssh_config`、`known_hosts` 与多种认证方式：公钥、口令和 keyboard-interactive。
- 建立本地、远程和 SOCKS5 动态端口转发，通过 `-J` / `ProxyJump` 经跳板机连接。
- 作为 Nolang 依赖包导入，复用 transport / kex / keys / crypto / wire 等协议模块。

## 安装

每个 Release 发布两类产物：

- **可执行文件**：`nossh-<os>-<arch>-v<版本>`，用 `no install` 一键安装到 `~/no/bin/`。
- **预编译 AST 包**：`nossh-ast.zip`，供 `no add` 声明为项目依赖。

```sh
no install nossh@github.com/lizongying/nossh          # 最新版本
no install nossh:v0.2.1@github.com/lizongying/nossh   # 指定版本
```

## 第一次连接

```sh
nossh -i ~/.ssh/id_ed25519 user@example.com 'uname -a'
```

主机密钥策略 `StrictHostKeyChecking` 支持 `yes` / `ask` / `accept-new` / `no`。
非交互场景下未知主机按 OpenSSH 的 `accept-new` 行为写入 `known_hosts`。

更多命令与选项见[使用指南](./usage.md)。

## 编译器版本

本仓库要求 Nolang 编译器 `v0.4.49`。安装编译器：

```sh
curl -fsSL https://raw.githubusercontent.com/lizongying/nolang/main/install.sh | sh
```
