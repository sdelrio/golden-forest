---
title: "Micro-Frameworks & Thin Fullstack"
description: "Combining lightweight HTML-first libraries with fast server frameworks - the HTMX + Axum and HTMX + Go patterns."
tags: [web-development, rust, programming]
---

# Micro-Frameworks & Thin Fullstack

When lightweight HTML-first libraries like htmx pair with a performant server framework, you get a pattern best described as **"micro-JavaScript + thin fullstack"** — minimal client-side code, all rendering on the server. This isn't a single framework but a composition philosophy: small client library + fast backend + compile-time templating.

## The HTMX + Axum Stack (Rust)

A representative implementation: **HTMX (~14KB)** on the client, **Axum** (Tokio ecosystem) on the server, **Askama** for compile-time templates, and **SQLx** for database access.

```mermaid
flowchart TB
    Browser["Browser<br/>(HTMX Attributes)"]

    subgraph Axum["Axum Server"]
        Router["Router + axum-htmx<br/>Detects HX-Request header"]
        Askama["Askama Templates<br/>Compile-time HTML → Rust binary"]
        SQLx["SQLx / Postgres<br/>Connection pool"]

        Router --> Askama --> SQLx
    end

    Browser <-->|"HTTP (hx-get / hx-post)"| Router

    SQLx -->|"Raw HTML fragment"| Browser
```

**How it works:** HTMX attributes (`hx-get`, `hx-post`, `hx-target`) on HTML tags trigger HTTP requests. The `axum-htmx` crate inspects the `HX-Request` header, letting a single route serve either a full page layout or an isolated HTML snippet. Askama compiles templates into Rust source code at build time — rendering small HTML blocks in ~109 nanoseconds, removing template rendering as a bottleneck entirely.

:::info
**TechEmpower Round 23 — Position 7:** HTMX + Axum achieves extreme raw throughput on database-backed HTML responses. Real-world performance with standard database drivers (SQLx) lands around **38,700 req/sec** — a theoretical ceiling of ~3.3 billion page views/day on a single server, assuming no static assets, auth overhead, or connection pool exhaustion.
:::

**Key advantages:**
- **No client hydration:** The browser renders C++-tuned raw HTML fragments directly — no parsing heavy JS bundles
- **Significant code reduction:** ~66% fewer total lines of code compared to equivalent React/Next.js apps
- **No GC pauses:** Multi-threaded work-stealing execution without garbage collector overhead

## The HTMX + Go Stack

The same pattern in Go needs almost nothing: **HTMX** on the client and the standard library on the server. `net/http` handles routing, `html/template` renders HTML. No router dependency, no JavaScript toolchain, no `node_modules`. **[Codynn's TaskBoard guide](https://www.codynn.com/documentation/build-a-live-web-app-with-htmx-and-go/getting-started)** builds a full CRUD task board this way and never writes a line of JavaScript.

**How it works:** every interaction is one handler that returns an HTML fragment instead of JSON. HTMX attributes describe where the fragment goes.

```go
func addTask(w http.ResponseWriter, r *http.Request) {
    task := store.Add(r.FormValue("title"))
    tmpl.ExecuteTemplate(w, "task", task) // one <li>, not a whole page
}
```

```html
<form hx-post="/tasks" hx-target="#tasks" hx-swap="beforeend">
  <input name="title" required>
  <button>Add</button>
</form>

<ul id="tasks">{{template "tasks" .Tasks}}</ul>
```

`hx-target` picks the element to update, `hx-swap` controls how the response is inserted (`beforeend`, `outerHTML`, `innerHTML`), and `hx-trigger` decides what fires the request (`click`, `change`, `keyup changed delay:500ms`). Toggling a task and editing it in place are the same shape: a handler returning the updated row.

**Key advantages:**
- **Single static binary:** `go build` produces one file, and `embed` can pack the templates and CSS into it, so deployment is a copy and a run
- **Fast builds:** no compile step for the client, and Go incremental builds take a second or two
- **Context-aware escaping:** `html/template` escapes by URL, attribute and script context automatically, which removes a class of XSS bugs by default
- **Feels like a script:** the whole app fits in a `main.go` plus a couple of template files, with no config layer

| | HTMX + Axum (Rust) | HTMX + Go |
| :--- | :--- | :--- |
| Templates | Askama, generated as Rust at build time | `html/template`, parsed at runtime (usually once in `main`) |
| Errors surface | At compile time | At startup, or on first render if parsed lazily |
| Raw throughput | Higher | More than enough for CRUD |
| Build loop | Slow increments | Seconds |
| Dependencies | Axum, Askama, SQLx, Tokio | Standard library only |

The tradeoff is smaller: Go templates are less ergonomic than Askama's typed structs, and there is no compile-time guarantee that a template field exists. For an internal tool or a CRUD app, that is usually a fair price for zero dependencies.

## The Three Walls

| Wall | Limitation |
| :--- | :--- |
| **Interdependent state** | Apps where one input recalculates dozens of UI elements in real-time (e.g., spreadsheets) suffer from HTTP round-trip overhead |
| **Frame-rate interactions** | High-frequency updates (60fps animations, canvas drawing, map dragging) require local client-side execution |
| **Hiring & ecosystem** | Most web developers and component libraries target React; Rust + HTMX requires team buy-in outside the mainstream JS ecosystem |

:::tip
For localized client state (dropdown toggles, modal dialogs), combine **Alpine.js** alongside HTMX without needing a full SPA setup.
:::

**HTMX v4 (Beta):** Moves request handling to the native `fetch` API, replaces DOM swapping with **Idiomorph**, and introduces status-based selectors for HTTP error handling. See [HTMX v4 Migration](https://youtu.be/qhfgXVVNYL0) for details.

**Rust compile times** remain a friction point — over 55% of surveyed Rust developers report waiting more than 10 seconds for incremental rebuilds. Streaming SSR is supported in Axum via the `IntoResponse` trait for custom error types. **Offline/PWA is not supported** by HTMX.

## Comparison to Mature Stacks

The server-rendered HTML fragment pattern is not new. **Rails + Hotwire/Turbo** and **Laravel + Livewire** implement the same philosophy with more mature ecosystems. HTMX + Axum is not meaningfully different in approach - it's the same pattern with a lighter client (~14KB) and a Rust backend instead of Ruby/PHP. The Go variant trades peak throughput for a standard library only build.

## When to Use

**Best for:** CRUD apps, admin dashboards, internal tools, form-heavy interfaces.

**Avoid:** Complex client-side interactions requiring high frame rates or offline capabilities.

## References

- [HTMX + Axum Example](https://github.com/jeremyckahn/htmx-axum-template)
- [Askama Template Benchmarks](https://askama-rs.github.io/template-benchmark/)
- [TechEmpower Benchmarks Round 23](https://www.techempower.com/benchmarks/#section=data-r23)
- [HTMX + Axum Deep Dive](https://youtu.be/vag9njGMb_4)
- [HTMX v4 Migration](https://youtu.be/qhfgXVVNYL0)
- [Build a Live Web App with HTMX and Go (Codynn)](https://www.codynn.com/documentation/build-a-live-web-app-with-htmx-and-go/getting-started)
- [HTMX + Go Full Build (video)](https://www.youtube.com/watch?v=i4Jw-7PVY04)
