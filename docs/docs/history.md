---
sidebar_position: 2
---

# 更新日誌

本頁面收錄 Nolang 各版本的發布紀錄，與倉庫根目錄的 `HISTORY.md` 保持一致。


## v0.1.6

- feat(docs): document `no install` for binaries and `no add` for the prebuilt AST package
- fix(release): append -v<version> to binary asset names so `no install nossh@github.com/lizongying/nossh` resolves

## v0.1.5

- feat(release): publish platform-independent nossh-ast.zip asset via `no pack` for `no add nossh@...` consumers
- build: enable pack step in release workflow so every tagged release ships precompiled AST

## v0.1.4

- fix(ci): pin compiler to v0.4.45 so FFI pointer cast and slice method codegen fixes are used
- build: update package.noml and test/release workflows from compiler v0.4.44 to v0.4.45
