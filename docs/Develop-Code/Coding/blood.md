---
title: Blood
description: Blood is an early pre-alpha, general-purpose language that compiles to native code and WebAssembly, with compile-time ownership, service-based testing, structured concurrency and bundled libraries for UI, SQL and HTTP.
tags: [programming, performance, testing]
---

import Steps from '@site/src/components/Steps/Steps';
import Step from '@site/src/components/Steps/Step';

# Blood

Blood is a general-purpose programming language that compiles to native code and WebAssembly. Its pitch is a fast compiler loop, memory safety checked at compile time without a garbage collector or lifetime parameters, and a batteries-included set of libraries that live in the same repository as the compiler.

It is aimed at developers and DevOps engineers who want systems-level performance without hunting for a stack of third-party packages, and who value a test story where file systems, clocks and tasks can be swapped for deterministic fakes. The language is **early pre-alpha**: expect breaking syntax changes with no backward compatibility before 1.0.

## Performance and Incremental Checks

The compiler is built around short feedback loops rather than start-from-scratch builds.

- `blood check` reuses earlier results. Checking a one-line change to a compiler function in Blood's own 3.6 million lines took about 0.2 seconds.
- `blood test` skips tests whose results cannot have changed.
- WebAssembly output is compact: the benchmark module is reported 25% to 27% smaller than the Rust version after gzip.
- No garbage collector means no GC pauses, so latency and memory use stay predictable.

:::info
The speed claims come from Blood's own repository and benchmark suite. There is no independent production benchmark yet, and the compiler is pre-alpha, so measure your own workloads rather than treating these numbers as guarantees.
:::

## Language Design

Blood uses a compact, expression-oriented syntax: namespaces instead of imports, `.blood` files with no semicolons, `pub`/`priv` visibility, `@derive(...)` for common traits, and full paths for standard library items outside `@prelude`. Compound values such as `Vec`, `Box`, `Option`, `Map` and `Result` are built in.

Ownership is explicit and checked at compile time:

- Parameters are read borrows by default; `mut` grants exclusive access and `move` transfers ownership.
- `let` bindings are mutable, and values are affine unless marked `@derive(Copy)` or `linear`.
- `str`, `Vec<T>` and other buffers have no hidden reference counting, and strings up to 23 bytes store inline; `Shared<T>` and channels use atomic reference counting for cross-task sharing.
- Recursive values and generics work, but there are no lifetime annotations to write.

Failure handling is part of the signature. A function declares `fails { E }`, and callers propagate with `?`, supply a default with `??`, or match with `catch`; there is no `.unwrap()`. Integer overflow, out-of-bounds indexing and UTF-8 slicing violations trap instead of silently corrupting data, and `@overflow(wrap)` opts into wrapping arithmetic where needed.

### Effects and Services

Functions list the services they depend on in a `needs { S }` clause, for example a file system, clock or random source. The compiler resolves these calls at compile time, and `provide { ... }` replaces an implementation for a scope. That is what lets a test swap the real file system for an in-memory one, or replace a live clock with a simulated clock, without mocking frameworks.

### Structured Concurrency

Task code declares `needs { std.tasks.Tasks }`. Tasks live in scopes: `scope { ... }` waits for every task before it returns, `fork { ... }` creates a task handle, `all` runs tasks together, and `race` returns the first result while cancelling and joining the rest. `with_timeout` cancels and joins on expiry. Channels, mutexes, atomics, `Shared<T>` and parallel map helpers (`par_map`, `par_map_dynamic`) cover shared state and CPU-bound work.

On WebAssembly, tasks run cooperatively and `Channel.recv` that depends on a later task will never return; use `recv_timeout`. Cancellation also does not wake every primitive (for example `Semaphore.acquire`, `Latch.wait` and `Barrier.wait`), so prefer the timed variants where they exist.

### Compile-Time Code Generation

`@derive(...)` writes implementations instead of boilerplate. `@derive(std.Json)` generates JSON encoding and decoding, `@derive(cli.Command)` generates command-line parsing, and `@derive(http.Api)` generates both a router and a client from a single service definition. `@derive(sql.Row)` maps query results straight to structs.

## Testing and Verification

Testing is a first-class workflow rather than an add-on. Tests are declared with `test "name" { ... }`, can live beside code in `*_tests.blood` files, and use the built-in `assert`.

Key pieces:

- **Service replacement.** `provide { std.sys.MemFs }`, `std.sys.Clock.Test`, `Env.Test` and `Stdio.Capture` give each test a deterministic environment. Crash sweeps can replay power loss around file system writes via `std.sim`.
- **Property-based testing.** A test taking `(seed: u64)` seeds trials; `(seed: u64, mut t: std.Tape)` generates inputs and shrinks a failing `assert` to a small example. Run it with `--seed`, `--seeds`, `--fuzz`, and reproduce failures with `--replay`.
- **Model checking.** The `verify` package adds `verify.property` and `verify.compare`, plus `Model<S, A>` drivers to explore states, check liveness, test conformance and linearizability. Results are reported as `Proved`, `Bounded`, `Sampled`, `Violated` or `Unknown`; `ReachTracker` catches vacuous passes.
- **Deterministic concurrency.** `blood test --engine vm` runs `std.tasks.Tasks.Deterministic` on fibers with virtual time, so `race` and sleeps are repeatable. Native tests run forks inline and are less deterministic; real services or `Tasks.Live` can force a test onto the native engine, which `--engine vm` refuses.

Tests support attributes such as `@tag("slow")`, `@skip("why")`, `@timeout(ms: 500)` and `@target(os: "linux")`, with `--tag`, `--skip-tag`, `--list` and `-k` for filtering. `blood test` exits with code 2 when no test matches.

## Batteries-Included Libraries

First-party packages live alongside the compiler and cover a wide surface:

| Area | Packages |
| --- | --- |
| Apps and terminals | `ui`, `tui`, `terminal`, `vt`, `motion` |
| Databases | `sql` (`sql.sqlite`, `sql.pg`), `bsqlite`, `pg`, `redis`, `kv` |
| Networking and monitoring | `http`, `grpc`, `jsonrpc`, `otel`, `metrics` |
| Cryptography and TLS | `crypto`, `crypto.awslc`, `tls`, `tls.awslc`, `jwt` |
| Data formats | `toml`, `yaml`, `csv`, `cbor`, `msgpack`, `proto`, `md` |
| Compression and archives | `std.compress`, `lz4`, `xz`, `snappy`, `zip`, `tar` |
| Text | `regex`, `diff`, `fuzzy`, `syntax` |
| Images, audio and math | `image`, `audio`, `color`, `math` |

Add packages with `blood pkg add`, search offline with `blood pkg search`, and inspect signatures with `blood map --sig`. Editor support covers VS Code, Zed, Neovim and Sublime Text.

### Cryptography and TLS

Blood does not choose a crypto or TLS backend for you. Packages such as `http`, `grpc`, `pg`, `redis` and `jwt` require `crypto.Crypto` or `tls.Tls`, which you provide at the program root:

| Option | Status | Use it for |
| --- | --- | --- |
| `crypto.awslc` + `tls.awslc` | Wraps audited AWS-LC and the reference Argon2 library, auto-downloaded and linked into the binary | Real applications; requires `allow_ffi: true` in `package.blood` |
| `crypto.Unaudited` + `tls.Unaudited` | Pure Blood, in progress and unaudited | Tests and experiments only |
| `tls.Disabled` | Rejects any TLS connection | Plain local `http://` or unencrypted databases |

The AWS-LC wrapper itself is new and has not been separately audited. The same "tests only" warning applies to `std.crypto` and the BLAKE3, BLS, KZG, Merkle and secp256k1 packages.

## Install and Quickstart

Supported hosts are macOS 15+ on Apple Silicon with Xcode Command Line Tools (Apple Clang 17+ or Clang 18+), Linux x86-64 with glibc 2.27+ and Clang 16+ (Haswell/Zen or newer), and Linux arm64 with glibc 2.27+ and Clang 18+ (Graviton2 or Raspberry Pi 5 or newer). Windows 10/11 x86-64 is experimental. WebAssembly builds also need `wasm-ld`, and `BLOOD_CPU=generic` targets older CPUs.

<Steps>
  <Step title="Install the toolchain">
    ```sh
    curl -fsSL https://blood-lang.org/install.sh | sh
    export PATH="$HOME/.blood/bin:$PATH"
    blood --version
    ```
  </Step>
  <Step title="Create a project">
    ```sh
    blood new hello && cd hello
    ```
  </Step>
  <Step title="Test and run">
    ```sh
    blood test
    blood run
    ```
  </Step>
</Steps>

`blood update` upgrades the compiler, and `blood rewrite --to X.Y.Z` previews migration across releases (add `--apply` to write). The compiler cache lives in `~/.cache/blood` and can be pruned with `blood cache prune --max-gb N`. Blood sends no usage data and does not check for updates on its own.

## CLI Commands

| Command | Purpose |
| --- | --- |
| `blood new` | Create a project from a template |
| `blood check` | Type-check and inspect the project incrementally |
| `blood test` | Run tests with filtering, seeds, fuzzing, replay and engine selection |
| `blood build` / `blood run` | Produce a binary or run an entry point |
| `blood lint` | Lint code, with optional `--fix` |
| `blood rewrite` | Preview or apply release migrations |
| `blood pkg` | Add, remove, update, lock, search and inspect packages |
| `blood map` / `blood show` | List signatures, structure, docs and callers |
| `blood bench` / `blood profile` | Measure and profile programs |
| `blood update` / `blood toolchain` | Update the compiler and manage pinned versions |
| `blood lsp` | Start the language server |

## Caveats and Limitations

- **Pre-alpha churn.** Syntax, standard library signatures and tooling change between releases with no backward compatibility guarantees before 1.0. Pinning a compiler version per project is expected.
- **No imports.** Files belong to a namespace; only `@prelude` names are available bare, so most standard library calls use full paths.
- **Missing language features.** There is no `dyn` dispatch, no associated types, no generic trait methods, no arithmetic operator overloading, no implicit sharing, no `as` casts (use `to_u64()` and friends), and no `Map.iter()` or `Vec.iter()`. There is no `String` or `Substring` type: use `str` or `std.bytes.Bytes`.
- **Failure and trap semantics.** Failures propagate explicitly through `fails` and `?`; uncaught failures exit with code 1, traps (such as overflow or bounds violations) exit with code 101 in built programs. Integer conversions wrap, so clamp input when that matters.
- **Hash maps are unseeded.** Use `std.SecureMap` for keys from untrusted sources.
- **Platform gaps.** Windows is experimental, and on Windows `blood update`, toolchain downloads, `blood toolchain default` and `blood rewrite --apply` are unavailable; re-run the installer to upgrade. Native GPU UI on Linux needs Clang 19+, a Vulkan driver, `wgpu-native` v29 in `/usr/local`, and development packages for Wayland, XCB, xkbcommon, FreeType, HarfBuzz and Fontconfig; on macOS it needs Xcode Command Line Tools 16.3+.
- **No guaranteed tail calls.** Use `loop` with `continue(...)` instead of relying on recursion depth.
- **Repo default branch.** The GitHub repository defaults to `dev`, not `main`, so source links and raw file URLs use `dev`.

## References

- [Official Website](https://blood-lang.org)
- [GitHub Repository](https://github.com/anomalyco/blood)
- [Language Guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/language.md)
- [Testing and Verification Guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md)
- [Traps, Gotchas and Current Gaps](https://github.com/anomalyco/blood/blob/dev/docs/guide/traps.md)
- [YouTube: Blood Is SO MUCH Better Than You Think (Not Just for AI Agents)](https://youtu.be/GIL1i7oURWo)
