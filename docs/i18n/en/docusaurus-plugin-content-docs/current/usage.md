---
sidebar_position: 3
---

# Usage Guide

## Executable

```sh
no install nossh@github.com/lizongying/nossh          # latest version
no install nossh:v0.2.1@github.com/lizongying/nossh   # specific version
no install -u nossh@github.com/lizongying/nossh       # force reinstall
nossh --help
```

## Remote commands and interactive sessions

```sh
# Remote command (the exit code matches the remote command)
nossh -i ~/.ssh/id_ed25519 user@example.com 'uname -a'

# Interactive shell (-t forces a pty; with no command, a shell is requested by default)
nossh -t user@example.com

# Pipe data to a remote command
printf 'hello\n' | nossh user@example.com cat

# Subsystem and ssh_config overrides
nossh -s sftp user@example.com
nossh -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile=~/.ssh/known_hosts user@example.com
```

Supported options: `-p -l -i -o -L -R -D -s -J -N -n -T -t -4 -6 -v -q -V -h`.

## Port forwarding

```sh
nossh -N -L 8080:127.0.0.1:80 user@example.com     # local forwarding
nossh -N -R 9000:127.0.0.1:3000 user@example.com   # remote forwarding
nossh -N -D 1080 user@example.com                  # SOCKS5 dynamic forwarding
```

`-N` means no remote command is executed; the client only keeps the tunnel open.

## ProxyJump

```sh
nossh -J jumpuser@jump.example.com:2222 user@example.com
nossh -o ProxyJump=jump.example.com user@example.com
```

`-J` accepts a single `[user@]host[:port]` jump host; a `direct-tcpip` channel on the
jump host carries the target SSH connection. `-o` overrides and host-key policies also
apply to the jump connection. Comma-separated multi-hop configurations are reported as
an error rather than silently using only the first hop.

The native Windows binary does not support `-J` / `ProxyJump`: Windows has no `fork(2)`,
so the client reports an explicit error instead of ignoring the option.

## As a library dependency

```sh
no add nossh@github.com/lizongying/nossh
```

```nolang
# nossh/src/ssh/keys
# nossh/src/ssh/transport
```

## Developing from source

```sh
no run nossh           # build and run
no build nossh         # build only
no test nossh/tests    # run tests
no fmt -w nossh        # format .no / .noml files
```

## Platform matrix

| Platform | amd64 | arm64 | ProxyJump |
| --- | --- | --- | --- |
| Linux | supported | supported | supported |
| macOS | supported | supported | supported |
| Windows | supported | supported | unsupported |
