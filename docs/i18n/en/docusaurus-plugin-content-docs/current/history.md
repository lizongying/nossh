---
sidebar_position: 2
---

# Changelog

This page collects Nolang release records for each version, kept consistent with the root `HISTORY.md`.


## v0.1.5

- feat(release): publish platform-independent nossh-ast.zip asset via `no pack` for `no add nossh@...` consumers
- build: enable pack step in release workflow so every tagged release ships precompiled AST

## v0.1.4

- fix(ci): pin compiler to v0.4.45 so FFI pointer cast and slice method codegen fixes are used
- build: update package.noml and test/release workflows from compiler v0.4.44 to v0.4.45
