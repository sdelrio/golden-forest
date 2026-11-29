---
title: "Micro-Frameworks & Thin Fullstack"
description: "Combining lightweight HTML-first libraries with fast server frameworks - the HTMX + Axum, HTMX + Go and Topcoat stacks."
tags: [web-development, rust, programming]
---

# Micro-Frameworks & Thin Fullstack

When lightweight HTML-first libraries like htmx pair with a performant server framework, you get a pattern best described as **"micro-JavaScript + thin fullstack"**: minimal client-side code, all rendering on the server. This isn't a single framework but a composition philosophy: small client library + fast backend + compile-time templating. **Topcoat** is the exception at the end of this page: a framework that bakes the same model in, with its own client runtime instead of htmx.

## The HTMX + Axum Stack (Rust)

A representative implementation: **HTMX (16KB min+gzip in v4)** on the client, **Axum** (Tokio ecosystem) on the server, **Askama** for compile-time templates, and **SQLx** for database access.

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

    Askama -->|"Rendered HTML fragment"| Browser
```

**How it works:** HTMX attributes (`hx-get`, `hx-post`, `hx-target`) on HTML tags trigger HTTP requests. The `axum-htmx` crate inspects the `HX-Request` header, letting a single route serve either a full page layout or an isolated HTML snippet. Askama compiles templates into Rust source code at build time, so rendering is a function call rather than a parse of a template string.

:::info
**TechEmpower Round 23, Position 7:** the Axum entry ranks near the top on database-backed HTML responses. The figure belongs to the server framework, not to htmx: the client cost of htmx is a 16KB script, and server throughput does not depend on it. A reported **38,700 req/sec** with SQLx and Postgres is a theoretical ceiling of roughly 3.3 billion page views/day on one server, assuming no static assets, auth overhead or connection pool exhaustion.
:::

**Key advantages:**
- **No client hydration:** The browser parses plain HTML with its native parser, with no framework bundle to download and hydrate
- **Significant code reduction:** ~67% fewer total lines of code in htmx's own React-to-htmx port
- **No GC pauses:** Multi-threaded work-stealing execution without garbage collector overhead

**Rust compile times** remain the friction point: over 55% of surveyed Rust developers report waiting more than 10 seconds for incremental rebuilds. Streaming SSR is supported by returning a streamed body, e.g. `Body::from_stream`.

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

<ul id="tasks">{{range .Tasks}}{{template "task" .}}{{end}}</ul>
```

`hx-target` picks the element to update, `hx-swap` controls how the response is inserted (`beforeend`, `outerHTML`, `innerHTML`), and `hx-trigger` decides what fires the request (`click`, `change`, `keyup changed delay:500ms`). Toggling a task and editing it in place are the same shape: a handler returning the updated row.

**Key advantages:**
- **Single static binary:** `go build` produces one file, and `embed` can pack the templates and CSS into it, so deployment is a copy and a run
- **Fast builds:** no compile step for the client, and Go incremental builds take a second or two
- **Context-aware escaping:** `html/template` escapes by URL, attribute and script context automatically, which removes a class of XSS bugs by default
- **Feels like a script:** the whole app fits in a `main.go` plus a couple of template files, with no config layer

| | HTMX + Axum (Rust) | HTMX + Go |
| :--- | :--- | :--- |
| Templates | Askama, generated as Rust at build time | `html/template` at runtime, or `templ/gomponents` for build-time checks |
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

```templ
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

## The Topcoat Stack (Rust)

Tokio's answer is to stop composing the pattern yourself. **[Topcoat](https://github.com/tokio-rs/topcoat)** (announced July 2026, v0.9 by September) is a batteries-included full-stack Rust framework where everything renders on the server and reactivity is added by returning HTML snippets with "reactive instructions" as metadata. The announcement describes it as "similar in idea to HTMX", with no WebAssembly and no client bundle to split.

Two mechanisms replace htmx attributes:

- **Signals** live in the browser. A subset of fully type-checked Rust inside the `view!` macro is transpiled to JavaScript, so a click handler runs locally with no round trip.
- **Shards** are components that re-render on the server when their arguments change. Read a signal while rendering a shard and Topcoat refetches just that part of the page, morphed in so focus and input state survive.

```rust
#[shard]
pub async fn search(cx: &Cx) -> Result<impl View> {
    let query = signal(cx, String::new);
    let products = search_products(cx, &query.get()).await?;

    Ok(view! {
        <input @input=$(|e: Event| query.set(e.target.value))>
        <ul>
            for product in products {
                <li>(product.name)</li>
            }
        </ul>
    })
}
```

**Batteries:** an asset pipeline with content hashing (`asset!("./ferris.png")`), Fontsource fonts and Iconify icon sets as macros, shadcn-style Tailwind components copied into your source so you can edit them, **Toasty** as the ORM, and `live!` + `emit!` for streaming partial updates, including WebSocket server push since 0.9.

**Caveats:** it is pre-1.0, client-side reactivity is the newest part of it, and it is the most opinionated option here. You adopt the whole toolbox instead of a library plus a router.

### How the Three Compare

| | HTMX + Axum | HTMX + Go | Topcoat |
| :--- | :--- | :--- | :--- |
| Client runtime | htmx attributes | htmx attributes | transpiled signals plus server updates |
| View layer | Askama | `html/template` or `templ` | `view!` macro |
| Included | nothing, compose it | standard library | assets, components, ORM, streaming |
| Maturity | stable | stable | 0.9, pre-1.0 |

Topcoat does not replace **Axum**. It sits above it: Axum stays the choice for plain HTTP endpoints, and the announcement expects projects to use both.

## The Three Walls

| Wall | Limitation |
| :--- | :--- |
| **Interdependent state** | Apps where one input recalculates dozens of UI elements in real-time (e.g., spreadsheets) suffer from HTTP round-trip overhead |
| **Frame-rate interactions** | High-frequency updates (60fps animations, canvas drawing, map dragging) require local client-side execution |
| **Hiring & ecosystem** | Most web developers and component libraries target React; every stack here needs buy-in outside the mainstream JS ecosystem |

:::tip
For localized client state (dropdown toggles, modal dialogs), combine **Alpine.js** alongside HTMX without needing a full SPA setup.
:::

Topcoat narrows the first wall by re-rendering only the subtrees that read a changed signal, but walls two and three stand.

## HTMX v4 (2026)

**Stable since 28 August 2026.** No longer beta; 4.0.2 is the current patch. Internally the release replaced `XMLHttpRequest` with the native `fetch` API, which is mostly transparent to users. What does change:

- **Explicit inheritance:** attributes no longer cascade to children unless you write `hx-confirm:inherited`. This is the biggest migration item.
- **Standardized events:** `htmx:beforeRequest` becomes `htmx:before:request`, and the `htmx:xhr:*` events are gone.
- **History without `localStorage`:** back navigation re-fetches the page instead of restoring a cached DOM snapshot.
- **Morph swaps in core:** **Idiomorph** ships as an opt-in swap style, not the default. Swapping is still `innerHTML` unless you ask for morphing.
- **`<hx-partial>`:** replaces most out-of-band swaps for updating several places in one response.
- **`hx-status`:** per-code behavior, e.g. `hx-status:422="target:#errors select:#validation-errors"`.

:::warning
**Install 4.x explicitly.** The team deliberately did not move the npm `latest` tag, so `npm i htmx.org` still installs 2.0.11 and keeps doing so until early 2027. Pin `htmx.org@4.0.x`, use the `next` tag, or load a versioned CDN URL. The 2.x line stays supported indefinitely, and v4 has its own docs at [four.htmx.org](https://four.htmx.org).
:::

**Offline/PWA is not supported** by htmx, in either line.

## Comparison to Mature Stacks

The server-rendered HTML fragment pattern is not new. **Rails + Hotwire/Turbo** and **Laravel + Livewire** implement the same philosophy with more mature ecosystems. HTMX + Axum is not meaningfully different in approach - it's the same pattern with a lighter client (~16KB) and a Rust backend instead of Ruby/PHP. The Go variant trades peak throughput for a standard-library-only build, and Topcoat goes the other way, turning the pattern into a framework with its own client runtime.

## When to Use

**Best for:** CRUD apps, admin dashboards, internal tools, form-heavy interfaces.

**Avoid:** Complex client-side interactions requiring high frame rates or offline capabilities.

**If you want the pattern as a framework:** Topcoat, accepting pre-1.0 status and its opinions in exchange for assets, components and an ORM.

## References

- [HTMX + Axum Example](https://github.com/jeremyckahn/htmx-axum-template)
- [A Real World React to htmx Port (67% less code)](https://htmx.org/essays/a-real-world-react-to-htmx-port/)
- [Askama Template Benchmarks](https://askama-rs.github.io/template-benchmark/)
- [TechEmpower Benchmarks Round 23](https://www.techempower.com/benchmarks/#section=data-r23)
- [HTMX + Axum Deep Dive](https://youtu.be/vag9njGMb_4)
- [HTMX v4 Migration](https://youtu.be/qhfgXVVNYL0)
- [htmx 4.0.0 Release Announcement](https://four.htmx.org/announcements/2026-08-28-htmx-4.0.0-is-released)
- [templ](https://templ.guide) and [gomponents](https://www.gomponents.com)
- [Announcing Topcoat (Tokio)](https://tokio.rs/blog/2026-07-22-announcing-topcoat) and [Topcoat 0.9](https://tokio.rs/blog/2026-09-24-topcoat-server-applications)
- [Build a Live Web App with HTMX and Go (Codynn)](https://www.codynn.com/documentation/build-a-live-web-app-with-htmx-and-go/getting-started)
- [HTMX + Go Full Build (video)](https://www.youtube.com/watch?v=i4Jw-7PVY04)
