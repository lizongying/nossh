---
sidebar_position: 3
---

# 使用指南

## 可执行文件

```sh
no install nossh@github.com/lizongying/nossh          # 最新版本
no install nossh:v0.2.1@github.com/lizongying/nossh   # 指定版本
no install -u nossh@github.com/lizongying/nossh       # 强制重装
nossh --help
```

## 远程命令与交互会话

```sh
# 远程命令（退出码与远端一致）
nossh -i ~/.ssh/id_ed25519 user@example.com 'uname -a'

# 交互式 shell（-t 强制分配 pty；未指定命令时默认请求 shell）
nossh -t user@example.com

# 管道到远端命令
printf 'hello\n' | nossh user@example.com cat

# subsystem 与 ssh_config 选项
nossh -s sftp user@example.com
nossh -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile=~/.ssh/known_hosts user@example.com
```

支持的选项：`-p -l -i -o -L -R -D -s -J -N -n -T -t -4 -6 -v -q -V -h`。

## 端口转发

```sh
nossh -N -L 8080:127.0.0.1:80 user@example.com     # 本地转发
nossh -N -R 9000:127.0.0.1:3000 user@example.com   # 远程转发
nossh -N -D 1080 user@example.com                  # SOCKS5 动态转发
```

`-N` 表示不执行命令，只维持隧道。

## ProxyJump

```sh
nossh -J jumpuser@jump.example.com:2222 user@example.com
nossh -o ProxyJump=jump.example.com user@example.com
```

`-J` 支持单个 `[user@]host[:port]` 跳板；跳板机上的 `direct-tcpip` 通道承载目标 SSH。
`-o` 覆盖与主机密钥策略同样作用于跳板连接。逗号分隔的多跳配置会明确报错。

原生 Windows 二进制不支持 `-J` / `ProxyJump`：Windows 没有 `fork(2)`，
客户端会明确报错，而不是静默忽略。

## 作为库依赖

```sh
no add nossh@github.com/lizongying/nossh
```

```nolang
# nossh/src/ssh/keys
# nossh/src/ssh/transport
```

## 从源码开发

```sh
no run nossh           # 构建并运行
no build nossh         # 只构建
no test nossh/tests    # 运行测试
no fmt -w nossh        # 格式化 .no / .noml
```

## 平台矩阵

| 平台 | amd64 | arm64 | ProxyJump |
| --- | --- | --- | --- |
| Linux | 支持 | 支持 | 支持 |
| macOS | 支持 | 支持 | 支持 |
| Windows | 支持 | 支持 | 不支持 |
