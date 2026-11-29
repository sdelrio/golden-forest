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
| Templates | Askama, generated as Rust at build time | `html/template` at runtime, or templ/gomponents for build-time checks |
| Errors surface | At compile time | At startup, or on first render if parsed lazily |
| Raw throughput | Higher | More than enough for CRUD |
| Build loop | Slow increments | Seconds |
| Dependencies | Axum, Askama, SQLx, Tokio | Standard library only |

The tradeoff is smaller: Go templates are less ergonomic than Askama's typed structs, and there is no compile-time guarantee that a template field exists. For an internal tool or a CRUD app, that is usually a fair price for zero dependencies.

### Build-Time Templates in Go

`html/template` is not the only option. The Go ecosystem has build-time alternatives that bring Askama-style checking:

| Tool | Shape | Checked at |
| :--- | :--- | :--- |
| [templ](https://templ.guide) | `.templ` files compiled to Go | generate and compile |
| [gomponents](https://www.gomponents.com) | HTML as Go functions | compile only, no codegen |
| [quicktemplate](https://github.com/valyala/quicktemplate) | `.qtpl` files compiled to Go | generate and compile |
| `html/template` | parsed at runtime | neither, unless you write a test |

**templ** is the closest match to Askama. Components are typed Go functions, so a missing field or a wrong argument is a build error, and the generated `_templ.go` files compile like any other code.

```go
templ Task(t Task) {
	<li id={ t.ID } class={ statusClass(t.Done) }>{ t.Title }</li>
}
```

**gomponents** removes the template language entirely: you build nodes as `g.Li(g.Text(t.Title))`. The compiler checks everything, at the cost of noisier markup and no separate HTML view.

If you stay on `html/template`, you can still get most of the safety for free: parse every template in a test, so a typo fails CI instead of panicking in production.

```go
func TestTemplates(t *testing.T) {
	if _, err := template.ParseGlob("templates/*.html"); err != nil {
		t.Fatal(err)
	}
}
```

Whichever you pick, the HTMX side does not change: every option above emits HTML fragments, so `hx-target` and `hx-swap` work the same. Only the layer producing the string differs.

## The Three Walls

| Wall | Limitation |
| :--- | :--- |
| **Interdependent state** | Apps where one input recalculates dozens of UI elements in real-time (e.g., spreadsheets) suffer from HTTP round-trip overhead |
| **Frame-rate interactions** | High-frequency updates (60fps animations, canvas drawing, map dragging) require local client-side execution |
| **Hiring & ecosystem** | Most web developers and component libraries target React; Rust + HTMX requires team buy-in outside the mainstream JS ecosystem |

:::tip
For localized client state (dropdown toggles, modal dialogs), combine **Alpine.js** alongside HTMX without needing a full SPA setup.
:::

**HTMX v4 (stable since 28 August 2026):** No longer beta. 4.0.2 is the current patch. Internally the release replaced `XMLHttpRequest` with the native `fetch` API, which is mostly transparent to users. What does change:

- **Explicit inheritance:** attributes no longer cascade to children unless you write `hx-confirm:inherited`. This is the biggest migration item.
- **Standardized events:** `htmx:beforeRequest` becomes `htmx:before:request`, and the `htmx:xhr:*` events are gone.
- **History without `localStorage`:** back navigation re-fetches the page instead of restoring a cached DOM snapshot.
- **Morph swaps in core:** **Idiomorph** ships as an opt-in swap style, not the default. Swapping is still `innerHTML` unless you ask for morphing.
- **`<hx-partial>`:** replaces most out-of-band swaps for updating several places in one response.
- **`hx-status`:** per-code behavior, e.g. `hx-status:422="target:#errors select:#validation-errors"`.

:::warning
**Install 4.x explicitly.** The team deliberately did not move the npm `latest` tag, so `npm i htmx.org` still installs 2.0.11 and keeps doing so until early 2027. Pin `htmx.org@4.0.x`, use the `next` tag, or load a versioned CDN URL. The 2.x line stays supported indefinitely, and v4 has its own docs at [four.htmx.org](https://four.htmx.org) because htmx.org still documents 2.x by default.
:::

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
- [htmx 4.0.0 Release Announcement](https://four.htmx.org/announcements/2026-08-28-htmx-4.0.0-is-released)
- [templ](https://templ.guide) and [gomponents](https://www.gomponents.com)
- [Build a Live Web App with HTMX and Go (Codynn)](https://www.codynn.com/documentation/build-a-live-web-app-with-htmx-and-go/getting-started)
- [HTMX + Go Full Build (video)](https://www.youtube.com/watch?v=i4Jw-7PVY04)
