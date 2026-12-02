---
sidebar_position: 1
---

# Introduction

nossh is an SSH-2 client written in [Nolang](https://github.com/lizongying/nolang).
Both the protocol stack and the command-line client are implemented in Nolang, without
depending on the system OpenSSH binary; the build produces a single executable that can
be distributed to Linux, macOS, and Windows.

## What it does

- Connect to SSH-2 servers, run remote commands or open an interactive shell (including pty).
- Use `ssh_config`, `known_hosts`, and several authentication methods: public key, password, and keyboard-interactive.
- Set up local, remote, and SOCKS5 dynamic port forwarding, and reach hosts through a bastion with `-J` / `ProxyJump`.
- Import it as a Nolang dependency to reuse the transport / kex / keys / crypto / wire protocol modules.

## Installation

Each release publishes two kinds of assets:

- **Executable**: `nossh-<os>-<arch>-v<version>`, installed with `no install` into `~/no/bin/`.
- **Precompiled AST package**: `nossh-ast.zip`, declared as a project dependency with `no add`.

```sh
no install nossh@github.com/lizongying/nossh          # latest version
no install nossh:v0.2.1@github.com/lizongying/nossh   # specific version
```

## First connection

```sh
nossh -i ~/.ssh/id_ed25519 user@example.com 'uname -a'
```

The `StrictHostKeyChecking` policy supports `yes` / `ask` / `accept-new` / `no`.
In non-interactive scenarios, unknown hosts are added to `known_hosts` following
OpenSSH's `accept-new` behavior.

See the [usage guide](./usage.md) for more commands and options.

## Compiler version

This repository requires Nolang compiler `v0.4.49`. Install the compiler with:

```sh
curl -fsSL https://raw.githubusercontent.com/lizongying/nolang/main/install.sh | sh
```
