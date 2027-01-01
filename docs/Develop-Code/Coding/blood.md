---
title: Blood
description: Blood is an early pre-alpha language that compiles to native code and WebAssembly, with compile-time ownership, service-based testing, structured concurrency and bundled libraries.
tags: [programming, performance, testing]
---

import Steps from '@site/src/components/Steps/Steps';
import Step from '@site/src/components/Steps/Step';

# Blood

Blood is a general-purpose programming language that compiles to native code and WebAssembly. Its pitch is systems-level speed with compile-time ownership checking, no garbage collector and no lifetime annotations, plus first-party libraries kept in the same repository as the compiler. It is early pre-alpha and will change a lot before 1.0.

## How It Compares

Blood sits closest to Rust in its memory model and error handling, but adds services to the type system and bundles a much larger standard library. The table is a high-level map, not a benchmark.

| Aspect | Blood | Rust | Go | Zig | C/C++ |
| --- | --- | --- | --- | --- | --- |
| Memory | Compile-time ownership, no GC, no lifetime annotations | Ownership and borrow checker, lifetimes | GC | Manual allocators, no borrow checker | Manual, undefined behaviour common |
| Errors | `fails { E }`, `?`, `??`, `catch`, no `.unwrap()` | `Result<T, E>` and `?` | Error values, `if err != nil` | Error unions and `try` | Exceptions or return codes |
| Concurrency | Structured `scope`/`race`/`all`, deterministic test VM | Threads plus async runtimes from crates | Goroutines and channels | Threads and atomics | Threads and platform APIs |
| Testing/effects | `needs`/`provide` services in signatures, tests swap them | Traits, generics and mocking crates | Interfaces and hand-written fakes | Explicit allocators, no effect system | Manual dependency injection |
| Maturity | Tiny, pre-alpha, in-repo packages | Very large and stable | Large and stable | Small, growing, pre-1.0 | Huge and decades old |

Compared to Python or TypeScript, Blood trades their GC, dynamic or optional typing and vast package ecosystems for static types, native or WebAssembly output and explicit ownership. It is not a scripting replacement.

Advantages over Rust and other languages:

- **No lifetime annotations.** Ownership is checked at compile time, parameters are read borrows by default, and there are no lifetime parameters to write. Rust still offers finer control and a far more battle-tested borrow checker.
- **Effects in signatures.** Functions declare services such as the file system or clock in `needs { S }`, and `provide { ... }` replaces them per scope. Tests swap in `std.sys.MemFs`, simulated clocks or deterministic tasks without a mocking framework.
- **Errors in signatures.** Failures propagate with `?`, defaults use `??`, and there is no `.unwrap()`. Bounds, overflow and UTF-8 slicing violations trap instead of silently corrupting data.
- **Batteries included.** First-party packages cover UI, SQL/SQLite/Postgres, HTTP/gRPC, JSON/TOML/YAML, crypto and TLS, and `@derive` generates JSON, CLI and HTTP boilerplate. Go has a strong standard library, but not this range; Rust relies on third-party crates.
- **Structured concurrency.** `scope`, `all`, `race` and `with_timeout` cancel and join tasks, and `blood test --engine vm` runs tasks deterministically with virtual time.
- Blood claims fast incremental checks and WebAssembly output 25-27% smaller than its Rust benchmark after gzip. These are the project's own numbers, not independent benchmarks.

Disadvantages:

- **Pre-alpha churn.** Syntax, standard library and tooling change between releases with no backward compatibility before 1.0. Rust and Go are stable.
- **Small ecosystem.** Far fewer libraries, tools and contributors than Rust, Go or C/C++, and the repository is not taking outside pull requests.
- **Missing features.** No `dyn` dispatch, associated types, generic trait methods, operator overloading or `as` casts; no imports (files use namespaces and full paths); hash maps are unseeded by default.
- **Cryptography caveat.** Pure Blood crypto and TLS are unaudited and meant for tests; real applications wrap AWS-LC through FFI.
- **Platform and runtime gaps.** Windows is experimental, WebAssembly tasks run cooperatively (a `Channel.recv` that depends on a later task can hang), and there are no guaranteed tail calls.
- **Little production proof.** Rust, Go and C/C++ have track records across many workloads; Blood does not yet.

## Install and Quickstart

Blood supports macOS on Apple Silicon and Linux x86-64/arm64; WebAssembly builds need `wasm-ld`, and Windows is experimental.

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

## References

- [Official Website](https://blood-lang.org)
- [GitHub Repository](https://github.com/anomalyco/blood)
- [Language Guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/language.md)
- [Testing and Verification Guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md)
- [Traps, Gotchas and Current Gaps](https://github.com/anomalyco/blood/blob/dev/docs/guide/traps.md)
- [YouTube: Blood Is SO MUCH Better Than You Think (Not Just for AI Agents)](https://youtu.be/GIL1i7oURWo)
