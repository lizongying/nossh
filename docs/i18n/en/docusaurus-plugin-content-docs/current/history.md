---
sidebar_position: 2
---

# Changelog

This page collects nossh release records for each version, kept consistent with the root `HISTORY.md`.


## v0.2.8

- build: bump the pinned Nolang compiler from v0.4.61 to v0.4.78
- fix(ssh): unify known_hosts write-result match arms to bool
- chore: drop the vendored `.agents` tree from the repository
- chore(docs): refresh the compiler install script URL

## v0.2.7

- ci: deploy docs only on the `main` ref; tag pushes and PRs now build without deploying, since the `github-pages` environment rejects tag refs

## v0.2.6

- build: bump the pinned Nolang compiler from v0.4.60 to v0.4.61
- ci: fix the cold AST cache failure of `openssh-keys.no` via the compiler-side method-signature refresh in v0.4.61
- chore(docs): update the compiler requirement in the Chinese and English intro pages
- test: verify all 15 tests pass with a fresh AST cache under v0.4.61

## v0.2.5

- build: upgrade the pinned Nolang compiler from v0.4.49 to v0.4.60
- refactor(no): declare explicit `(self)` results for receiver-mutating methods on buffer, random, transport and wire readers
- fix(no): drop no-op `_ = ...` discards now rejected by the newer checker
- fix(wire-crypto): unwrap the optional GCM tag before indexing or taking its length
- chore(docs): update the compiler requirement in the Chinese and English intro pages
- test: verify all 15 tests pass with v0.4.60

## v0.2.4

- fix(kex): correct RFC 8332 EXT_INFO receive direction and server-sig-algs attribution
- fix(auth): use matching rsa-sha2 algorithm names in signed publickey requests
- fix(forward): reject unmatched forwarded-tcpip targets and close leaked descriptors
- fix(forward): answer channel CLOSE before dropping local channels per RFC 4254
- fix(config): carry seen keys across Include recursion to preserve first-value-wins
- fix(known): write known_hosts atomically through a temp file and rename
- fix(client): bound channel request and remote forwarding waits with a deadline
- fix(cli): validate ports against the full 1..65535 range
- test(auth): cover RFC 8332 signature algorithm mapping for RSA keys
- refactor(ssh): remove unused debug helpers and dead constants

## v0.2.3

- fix(ssh): revert explicit self results that broke OpenSSH private-key parsing under a fresh compiler cache
- ci: restore JOBS=4 after identifying the self declarations, not the AST cache, as the root cause
- test: verify all 15 tests pass with v0.4.49 on a clean AST cache on CI

## v0.2.2

- feat(docs): add a bilingual Docusaurus site with a project homepage, introduction and usage guides
- docs: link the documentation site and nohub package page from the README
- build: upgrade the pinned Nolang compiler from v0.4.47 to v0.4.49
- refactor(ssh): declare explicit self results for receiver-mutating methods
- chore(no): apply the v0.4.49 formatter across the package
- ci: build and deploy the documentation site to GitHub Pages on release tags

## v0.2.1

- feat(win32): add native Windows amd64 and arm64 builds with Winsock and console adapters
- refactor(io): split platform I/O seam so POSIX and Windows link only target-specific symbols
- fix(cli): use Windows USERNAME and USERPROFILE defaults and report ProxyJump as unsupported
- docs: document Windows platform support and the native ProxyJump limitation
- ci: publish Windows amd64 and arm64 release assets

## v0.2.0

- feat(cli): add ssh-compatible command line with ssh_config overrides and ssh-style exit codes
- feat(auth): implement publickey, password and keyboard-interactive client authentication
- feat(session): support exec, shell, pty, subsystem, env and window-change requests
- feat(forward): add multiplexed local, remote and SOCKS5 port forwarding
- feat(proxyjump): add single-hop -J / ProxyJump via direct-tcpip relay with config and -o overrides
- feat(known): add known_hosts matching and StrictHostKeyChecking policy
- fix(channel): implement RFC 4254 framing and use peer channel ids for outbound packets
- fix(auth): release identity list entries explicitly after authentication on compiler v0.4.47
- build: pin package and CI workflows to compiler v0.4.47
- test(interop): cover exec, forwarding, pty and ProxyJump against a local SSH server
- fix(ci): create tmp directory before tests on clean checkouts
- ci: publish POSIX targets only because nossh requires POSIX FFI

## v0.1.6

- feat(docs): document `no install` for binaries and `no add` for the prebuilt AST package
- fix(release): append `-v<version>` to binary asset names so `no install nossh@github.com/lizongying/nossh` resolves

## v0.1.5

- feat(release): publish platform-independent nossh-ast.zip asset via `no pack` for `no add nossh@...` consumers
- build: enable pack step in release workflow so every tagged release ships precompiled AST

## v0.1.4

- fix(ci): pin compiler to v0.4.45 so FFI pointer cast and slice method codegen fixes are used
- build: update package.noml and test/release workflows from compiler v0.4.44 to v0.4.45
