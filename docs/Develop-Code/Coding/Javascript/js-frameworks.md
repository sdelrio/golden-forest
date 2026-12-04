---
tags: [web-development, programming]
---

# Javascript Frameworks

import BarChart from '@site/src/components/BarChart/BarChart';

## Common Frameworks

* **React**: The most popular library for building user interfaces, maintained by Meta. Huge ecosystem and community.
* **Vue.js**: A progressive framework that is approachable and versatile.
* **Angular**: A platform for building mobile and desktop web applications, maintained by Google.

## Next.js

Next.js gives you the best developer experience with all the features you need for production: hybrid static & server rendering, TypeScript support, smart bundling, route pre-fetching, and more. No config needed.

**2026 Updates (v16):** Partial Prerendering (PPR) is now GA — serves a static shell instantly then streams dynamic holes. Turbopack is the default bundler for both dev and production. The React Compiler handles automatic memoization (no more `useMemo`/`useCallback`). Server Actions provide RPC-style mutations from client to server.

* [NextJS HomePage](https://nextjs.org/)

## Vinext

Vinext (pronounced "vee-next") is a high-performance, drop-in replacement for Next.js built on **Vite** and **Rolldown**. It implements the core Next.js API surface (App/Pages router, RSC, Server Actions) but swaps the bespoke Turbopack/Webpack toolchain for the standardized Vite ecosystem.

*   **Creation**: Developed by Steve Faulkner (Cloudflare) in just one week using an "AI-first" approach (Claude), costing only ~$1,100 in tokens.
*   **Architecture**: Optimized for serverless/edge runtimes (Cloudflare Workers, etc.) without fragile adaptation layers.
*   **Performance**: Up to 4x faster builds and ~57% smaller bundle sizes compared to official Next.js.
*   [Vinext Announcement Blog](https://blog.cloudflare.com/vinext/)

## Remix

Remix took an unconventional path: what was planned as Remix v3 shipped as **React Router v7** in November 2024. If you're using React Router v7 with its framework features enabled, you're effectively using Remix. Meanwhile, the original Remix team is building **Remix 3** as a separate, experimental "batteries-included, bundler-free" framework.

**Philosophy:** Embrace the platform — forms use `<form>`, data loading uses loaders that run on the server, mutations use actions, caching uses HTTP cache headers. Progressive enhancement means core flows work without JavaScript.

* [Remix Homepage](https://remix.run/)
* [React Router v7 Docs](https://reactrouter.com/)

## TanStack

TanStack is an ecosystem of headless, type-safe, composable libraries for building modern web applications. Created by Tanner Linsley, it provides framework-agnostic tools that work across React, Vue, Solid, Angular, and Vanilla JS. With 15.8B+ total npm downloads and 126K+ GitHub stars, TanStack has become a major force in the JavaScript ecosystem.

### TanStack Start

TanStack Start is the full-stack React meta-framework. Built on **Vite** and **TanStack Router**, it provides SSR, streaming, server functions, API routes, and bundling — deployable to any hosting provider.

**2026 Updates:** Won "Breakthrough of the Year" at the 2026 Open Source Awards. Adds first-class Rsbuild support alongside Vite. Solid 2.0 beta support across Router, Start, and Query. 5x SSR throughput improvement through hot path profiling. TanStack Start v1 RC shipped September 2025 and is now stable.

### The Ecosystem

| Library | Description | Bundle Size (min+gzip) |
| :--- | :--- | :--- |
| **Start** | Full-stack React meta-framework (SSR, streaming, server functions) | ~16KB |
| **Router** | Type-safe routing with search params as state, signal graph reactive core | ~6KB |
| **Query** | Data fetching and caching (formerly React Query) | ~16KB |
| **Table** | Headless table library (V9 in Beta — 90% memory reduction) | ~21KB |
| **Form** | Framework-agnostic form management | ~9KB |
| **DB** | Client-side embedded database with offline support | ~15KB |
| **Store** | State management | ~2KB |
| **AI** | Framework-agnostic AI toolkit (Beta) — chat, voice, structured output, MCP | ~25KB |
| **Virtual** | Virtualization for large lists | ~5KB |
| **Charts** | Charting library | ~10KB |

* [TanStack Homepage](https://tanstack.com/)
* [TanStack Start Docs](https://tanstack.com/start/)

## Astro

Astro's story in 2026 is defined by one headline: **Cloudflare acquired Astro in January 2026**. This isn't just a funding round — it's a fundamental shift. Astro now has a direct line to Cloudflare's edge infrastructure, and the integration is already shipping.

### Islands Architecture

Astro's core innovation is radical simplicity: **ship zero JavaScript by default.** Every page is static HTML. When you need interactivity, you create an "island" — an isolated component that hydrates independently. You can control *when* it hydrates:

* `client:load` — Hydrate immediately on page load
* `client:idle` — Hydrate when the browser is idle
* `client:visible` — Hydrate when the component enters the viewport
* `client:media` — Hydrate when a CSS media query matches

### Framework Agnostic

Astro's most underrated feature: **you can use any UI framework inside Astro** — React, Vue, Svelte, Solid, Preact, Lit. You can even mix them on the same page. This makes it ideal for migration projects and mixed-framework teams.

* **Best for:** Blogs, documentation, marketing sites, e-commerce storefronts. Astro ships 2-10x less JavaScript than Next.js for content pages.
* **Cloudflare integration:** Astro v6 (beta) runs the dev server in the Cloudflare runtime, with first-class access to Durable Objects, R2, D1, and AI Workers.

* [Astro Homepage](https://astro.build/)

## Svelte

Svelte is a radical new approach to building user interfaces. Whereas traditional frameworks like React and Vue do the bulk of their work in the browser, Svelte shifts that work into a compile step that happens when you build your app.

**Svelte 5 Runes:** Replaced the old `$:` syntax with explicit reactivity primitives (`$state`, `$derived`, `$props`) — more predictable, composable, and no hook rules or stale closure bugs.

* **No Virtual DOM**: Svelte compiles your code to tiny, framework-less vanilla JS -> faster apps.
* **Truly Reactive**: No complex state management libraries needed for simple things.
* [Svelte Homepage](https://svelte.dev/)

## SvelteKit

SvelteKit is the meta-framework for Svelte, consistently winning developer satisfaction surveys. It offers a development experience that makes React feel verbose.

**Architecture:** Nested routes with `+page.server.ts` load functions and `+page.svelte` rendering — similar to Remix's loader/action pattern but with Svelte's compiled output. The `use:enhance` directive enables progressive enhancement: forms work without JavaScript, but with JS it intercepts submissions for SPA-like navigation with automatic revalidation.

**Performance:** SvelteKit ships **50-70% less JavaScript** than React-based frameworks for equivalent functionality. A "Hello World" app is ~15KB vs ~85KB for Next.js.

* **Best for:** Startups, small-to-medium teams, performance-critical apps where DX matters.
* **Considerations:** Smaller ecosystem than React. Finding Svelte talent at scale is harder.

* [SvelteKit Homepage](https://kit.svelte.dev/)

## High Performance & Fastest

* **SolidJS**: A declarative, efficient, and flexible JavaScript library for building user interfaces. It uses a compiled approach similar to Svelte but with React-like syntax.
* **Qwik**: A framework that allows for instant loading of web applications, regardless of the size of the application or complexity.
* **Fastify**: (Backend) An efficient and low overhead web framework for Node.js.

## Lightweight / HTML-First Libraries

For projects that don't need a full SPA framework, these libraries add interactivity directly to HTML with minimal overhead.

### htmx

htmx extends HTML with AJAX, WebSockets, and Server-Sent Events — all via HTML attributes. No JavaScript required for common patterns like partial page updates, form submissions, and live content. Uses `XMLHttpRequest` under the hood.

```html
<button hx-get="/api/clicks" hx-target="#count" hx-swap="innerHTML">
  Click me
</button>
<div id="count">0</div>
```

* [htmx Homepage](https://htmx.org/)
* ~14KB min+gzip

### Alpine.js

Alpine.js brings declarative, inline reactivity to HTML using directives like `x-data`, `x-show`, `x-model`, and `x-on`. Think of it as a lighter Vue that lives directly in your markup. Great for sprinkling interactivity without a build step.

```html
<div x-data="{ count: 0 }">
  <button x-on:click="count++">Click me</button>
  <span x-text="count"></span>
</div>
```

* [Alpine.js Homepage](https://alpinejs.dev/)
* ~15KB min+gzip

### HMPL

HMPL is a server-oriented templating library that uses fetch-based `{{#request}}` blocks. Templates compile to JS functions that handle server communication declaratively — with built-in indicators, event triggers, and response rendering. A more powerful alternative to Alpine.js for server-driven UI.

```html
<div id="app"></div>
<script>
  const templateFn = hmpl.compile(`
    <div>
      <button id="btn">Click me</button>
      <div>{{#request src="/api/clicks" after="click:#btn"}}{{/request}}</div>
    </div>
  `);
  document.querySelector("#app").append(templateFn().response);
</script>
```

* [HMPL Homepage](https://hmpl-language.github.io/hmpl/)
* ~7KB min+gzip

### Datastar

Datastar is a hypermedia framework that folds htmx and Alpine.js into one small bundle. `data-*` attributes handle events and DOM updates, signals (`$count`, `$user.name`) hold local state, and the server can patch any element at any time. It accepts plain `text/html` responses like htmx, but its native transport is Server-Sent Events, so the backend can push updates instead of waiting for a request. It gets more depth here than the other entries because it is the closest drop-in replacement for htmx plus Alpine.js.

```html
<button data-on:click="@get('/api/likes')">Like</button>
<div>Likes: <span id="likes" data-text="$likes"></span></div>
```

The same endpoint can answer with SSE and patch several elements plus signals in one response:

```go
sse.PatchElements(`<span id="likes">42</span>`)
sse.PatchSignals(`{"likes": 42}`)
```

The server owns the markup and the signal patches; the browser holds only the signals it is told to keep. That is what makes multi-user updates cheap: every connected client gets the same patch stream. `EventSource` handles reconnects; replay works only if the server resumes from `Last-Event-ID`.

* [Datastar Homepage](https://data-star.dev/)
* [GitHub Repository](https://github.com/starfederation/datastar)
* ~12.5KB min+gzip (v1.0.5, MIT)

#### When to use Datastar

* Real-time and multi-user UI: live dashboards, admin panels, collaborative tools, notification feeds.
* You want one dependency instead of htmx plus Alpine.js, with fewer attributes per interaction.
* Your backend is in a language with an official SDK: Go, Python, TypeScript, PHP, C#, Java, Rust, and more.
* You are comfortable making the server the source of truth and rendering HTML there.

#### When not to use Datastar

* You need client-side routing, offline mode, or heavy client-side state that must work without a round trip. A signal-heavy SPA is not its sweet spot.
* Your host buffers or kills long-lived responses. Serverless platforms with short timeouts and some proxies get in the way, and HTTP/1.1 gives a browser about six connections per origin, so a few open tabs exhaust them. htmx's short requests fit those environments better.
* You need a large hiring pool, Stack Overflow answers, or a mature extension ecosystem. htmx has years of both.
* Core-only is not enough for you, and you want URL/history sync or persisted signals. Those live in the paid Datastar Pro tier, while htmx ships `hx-push-url` and `hx-boost` for free.

#### Datastar vs htmx

What Datastar does better:

* One download instead of two: it covers htmx and Alpine.js, at ~12.5KB versus ~29KB combined, and no htmx/Alpine event-bridging code.
* Server-pushed updates over SSE are first-class. htmx needs the SSE extension, and most htmx apps poll instead.
* One attribute per interaction (`data-on:click="@get('/url')"`). htmx usually needs `hx-get` plus `hx-target`/`hx-swap`, which can be inherited from an ancestor, and the response shape still has to be known when writing that markup.
* The server decides what to replace, so a single response can patch unrelated parts of the page without out-of-band swaps.
* Signals are sent to the backend with each request, replacing hidden inputs for passing client state.
* Its SDKs generate the SSE event stream, so you do not hand-roll the wire format in Go, Python, or PHP.

htmx 4's docs now include an Alpine.js Support section that treats Alpine as the inline-scripting companion, and the `hx-alpine-compat` extension lets the two run together without conflicts. htmx 4 also ships `hx-live`, a DOM-oriented inline-binding alternative to Alpine, and `htmax.js`, a single file that bundles htmx with its most popular extensions. Together those narrow the one-library-instead-of-two advantage, though Alpine is still a second download with htmx today. An unpinned install still gets htmx `2.0.11`: npm's `latest` tag points there, while `4.0.2` sits on `next`.

What htmx does better:

* Maturity and ecosystem: htmx has been production-proven since 2020, with extensions and answers for most problems. Datastar reached v1 in 2025.
* SSE infrastructure: proxies must disable response buffering, load balancers need longer idle timeouts, and HTTP/1.1 caps connections per domain. htmx works over ordinary request/response with no such tuning.
* Debugging is split: the code that produces the DOM lives on the server, so reproducing a client bug means replaying the server's patch stream. htmx bugs are usually visible in one HTML file.
* Progressive enhancement is weaker out of the box. htmx forms degrade to normal form posts; a Datastar patch stream needs a fallback you write yourself.
* Every interactive behavior needs a server endpoint, or a signal expression. Client-only widgets still need a signal expression or plain JS, where Alpine would do it inline. A set of conveniences also sits behind the Pro license (table below).

#### What Datastar Pro adds, and what is free elsewhere

Pro features are licensed separately and are not part of the free ~12.5KB core download. htmx and Alpine.js ship most of the equivalents in their free packages, though a few are only approximate.

| Datastar Pro feature | What it does | Free equivalent |
| :--- | :--- | :--- |
| `data-persist` | Persists signals in local or session storage | Alpine `$persist` plugin; plain JS `localStorage` |
| `data-query-string` | Syncs query-string params to signals on load and signal values back to the params; an optional `__history` modifier adds history entries | No direct htmx equivalent. Plain JS `URLSearchParams` plus the History API; `hx-vals` only adds values to a request, it does not sync the URL |
| `data-replace-url` | Replaces the current URL without a reload | htmx `hx-replace-url` attribute or `HX-Replace-Url` response header |
| `data-view-transition` | Sets `view-transition-name` and drives page transitions | htmx `hx-swap="... transition:true"`; plain View Transitions API |
| `data-scroll-into-view` | Scrolls an element into view after a patch | htmx `hx-swap="... show:selector:top"`; plain `scrollIntoView()` |
| `data-animate` | Animates element attributes over time | CSS transitions or the Web Animations API; htmx `swap:`/`settle:` delays coordinate with them; Alpine `x-transition` is approximate |
| `data-match-media` | Keeps a signal in sync with a media query | Plain `matchMedia()` plus a listener; Alpine needs `x-init` and `$watch` |
| `data-on-raf` | Runs an expression on every animation frame | Plain `requestAnimationFrame()` |
| `data-on-resize` | Runs an expression when an element resizes | Alpine `x-resize` plugin (free); plain `ResizeObserver` |
| `data-custom-validity` | Sets a custom form validity message | Plain `setCustomValidity()` |
| `@clipboard()`, `@fit()`, `@intl()` | Clipboard writes, linear interpolation, locale-aware formatting | `navigator.clipboard`, a few lines of JS, `Intl.*` |
| Bundler | Custom bundles and aliased `data-*` prefixes | Not needed for htmx (single file); any JS bundler works |
| Datastar Inspector | Inspects signals, patch events and SSE events | Browser DevTools; `htmx.logAll()`; Alpine DevTools extension |
| Stellar CSS (alpha) | CSS design system driven by variables | Tailwind, Open Props, plain CSS |

Alpine's `persist` and `resize` plugins are free but are separate downloads, so they are not in the ~15KB core figure either.

The Pro split is a licensing and packaging decision, not a size optimization of the same feature set. The free core is small mainly because one library replaces htmx (~14KB) plus Alpine.js (~15KB), and because it ships fewer attributes; the Pro attributes are simply absent from that download. That makes `~12.5KB` versus `~14KB` partly apples-to-oranges, because htmx includes `hx-push-url`, `hx-boost` and `HX-Replace-Url` in its free bundle, so compare feature for feature rather than file size for file size.

### htmx vs Alpine.js vs HMPL vs Datastar

| Feature | htmx | Alpine.js | HMPL | Datastar |
| :--- | :--- | :--- | :--- | :--- |
| **Approach** | HTML attributes | HTML directives | Compiled templates | HTML attributes + signals |
| **Rendering** | Server returns HTML fragments | Client-side reactivity | Server-driven via fetch | Server HTML or SSE patches |
| **JS Required** | No (progressive) | No (progressive) | Yes (compile step) | Partial (SSE needs a fallback) |
| **Transport** | XMLHttpRequest | fetch or XMLHttpRequest | fetch | fetch + SSE streams |
| **Server Push** | SSE extension (opt-in) | No | No | Native SSE |
| **Bundle Size** | ~14KB | ~15KB | ~7KB | ~12.5KB |
| **Best For** | Server-rendered apps with partial updates | Lightweight client interactivity | Server-driven UI with complex request flows | Real-time server-driven and multi-user UI |

### htmx + Alpine.js Together

The two libraries are meant to run side by side: htmx owns everything that crosses the network, Alpine owns state that never leaves the browser. Keep both from owning the same value and they compose cleanly.

```html
<div x-data="{ open: false }">
  <button hx-get="/api/rows" hx-target="#rows" @click="open = false">Refresh</button>
  <ul id="rows"><!-- htmx swaps this --></ul>
</div>
```

The one real pitfall is state loss: a swap that replaces an element carrying `x-data` throws that component's state away. Keep the stateful wrapper outside the swapped target, mark it `hx-preserve`, or swap through Alpine's morph plugin with the `htmx-ext-alpine-morph` extension from the official htmx extensions repo. htmx 4 also ships the `hx-alpine-compat` extension for the corner cases where the two disagree.

There is no official single file that contains both libraries. `htmax.js` bundles htmx with its most useful extensions, `hx-alpine-compat` included, but Alpine is still a separate download, so the usual setup is two script tags or one bundler entry that imports both. If a single download is the goal, that is the gap Datastar targets; see [Datastar](#datastar) above.

Stacks that formalise the pairing:

| Stack | What it is |
| :--- | :--- |
| **AHA** | Astro + htmx + Alpine, coined by Flavio Copes |
| **HAT** | htmx + Alpine + Tailwind |
| **GoTHAM** | Go + Tailwind + htmx + Alpine + MySQL/MariaDB/MongoDB, as a small reference repo |

* [htmx 4: Alpine.js support and `hx-alpine-compat`](https://four.htmx.org/extensions/hx-alpine-compat)
* [`htmax.js` distribution](https://four.htmx.org/docs/htmax)
* [`htmx-ext-alpine-morph`](https://github.com/bigskysoftware/htmx-extensions)
* [Alpine.js morph plugin](https://alpinejs.dev/plugins/morph)
* [The AHA Stack](https://flaviocopes.com/the-aha-stack/)

## Micro-Frameworks & Thin Fullstack

When lightweight HTML-first libraries pair with a fast server framework, you get **"micro-JavaScript + thin fullstack"** — minimal client code, all rendering on the server. See [Micro-Frameworks & Thin Fullstack](../micro-frameworks) for the HTMX + Axum stack deep dive, performance benchmarks, and when to use (or avoid) this pattern.

## Compile-time Optimizations

Tools and modes that shift work from runtime to build time, inspired by Svelte's approach.

* **React Compiler (React Forget)**: An automatic memoizing compiler for React that optimizes your app by memoizing values and components at build time.
* **Million.js**: An optimizing compiler for React that uses a block virtual DOM to make components up to 70% faster.
* **Vue Vapor Mode**: An opt-in performance mode for Vue that compiles templates to direct DOM manipulation code, bypassing the Virtual DOM.

## TypeScript

TypeScript is a strongly typed superset of JavaScript that provides a robust development experience through four key components:

* **Language**: Extends JavaScript syntax with type annotations.
* **Type Checker**: Performs static analysis to ensure type safety and catch errors during development.
* **Compiler**: Transforms TypeScript code into standard, executable JavaScript.
* **Language Services**: Powers IDE features like IntelliSense, autocompletion, and automated refactoring.

* [How TypeScript Won Over Developers and JavaScript Frameworks](https://thenewstack.io/how-typescript-won-over-developers-and-javascript-frameworks/)
* [TypeScript Homepage](https://www.typescriptlang.org/)

---

## Comparisons

### React Meta-Frameworks: Next.js vs Vinext vs Remix vs TanStack Start

| Feature | Next.js | Vinext | Remix (React Router v7) | TanStack Start |
| :--- | :--- | :--- | :--- | :--- |
| **Toolchain** | Turbopack / Webpack | **Vite / Rolldown** | Any bundler | **Vite / Rsbuild** |
| **Build Speed** | Baseline | **Up to 4x Faster** | Baseline | Fast (Vite-based) |
| **Bundle Size** | Baseline | **~57% Smaller** | ~20% smaller than Next.js | **~16KB** |
| **Rendering** | SSG, SSR, ISR, PPR, CSR | SSG, SSR, RSC | SSR only (loader/action) | **SSR, Streaming** |
| **Ecosystem** | Vercel-centric | Vite Plugin Ecosystem | Web standards / HTTP | **Library ecosystem** |
| **Deployment** | Vercel Optimized | **Native Serverless/Edge** | Any Node host | **Any host** |
| **Maturity** | Battle-tested | Early stages / Bleeding edge | Stable | **Stable (v1)** |
| **Progressive Enhancement** | Optional | Optional | **Default** | Optional |

### Bundle Size Comparison (min+gzip)

<BarChart
  title="JS Bundle Size — Hello World App (KB, min+gzip)"
  data={[
    { name: 'Next.js', value: 85 },
    { name: 'React', value: 85 },
    { name: 'Remix', value: 65 },
    { name: 'Angular', value: 65 },
    { name: 'Vue', value: 45 },
    { name: 'TanStack Start', value: 16 },
    { name: 'SvelteKit', value: 15 },
    { name: 'Alpine.js', value: 15 },
    { name: 'htmx', value: 14 },
    { name: 'Datastar', value: 12.5 },
    { name: 'HMPL', value: 7 },
    { name: 'Astro', value: 0 },
  ]}
  colorMap={{
    'Next.js': '#388e3c',
    'React': '#1976d2',
    'Remix': '#f57c00',
    'Angular': '#c62828',
    'Vue': '#00838f',
    'TanStack Start': '#ef4444',
    'SvelteKit': '#7b1fa2',
    'Alpine.js': '#4e342e',
    'htmx': '#37474f',
    'Datastar': '#0277bd',
    'HMPL': '#558b2f',
    'Astro': '#ffb300',
  }}
  yAxisLabel="Bundle Size (KB)"
  maxValue={100}
/>

### Lighthouse Performance Score (Content Page, Higher is Better)

<BarChart
  title="Lighthouse Score — Content Page"
  data={[
    { name: 'Astro', value: 99 },
    { name: 'SvelteKit', value: 96 },
    { name: 'htmx', value: 95 },
    { name: 'Remix', value: 94 },
    { name: 'TanStack Start', value: 94 },
    { name: 'HMPL', value: 94 },
    { name: 'Alpine.js', value: 93 },
    { name: 'Next.js', value: 90 },
  ]}
  colorMap={{
    'Next.js': '#388e3c',
    'React': '#1976d2',
    'Remix': '#f57c00',
    'Angular': '#c62828',
    'Vue': '#00838f',
    'TanStack Start': '#ef4444',
    'SvelteKit': '#7b1fa2',
    'Alpine.js': '#4e342e',
    'htmx': '#37474f',
    'HMPL': '#558b2f',
    'Astro': '#ffb300',
  }}
  yAxisLabel="Score"
  maxValue={100}
/>

## Framework Decision Guide

| What are you building? | Recommended | Runner-up |
| :--- | :--- | :--- |
| **Content site** (blog, docs, marketing) | Astro | SvelteKit |
| **Full-stack SaaS app** | Next.js | SvelteKit |
| **Form-heavy CRUD app** (admin, dashboards) | Remix | Next.js |
| **Server-rendered app with partial updates** | htmx | HMPL |
| **Server-rendered app with live, multi-user updates** | Datastar | htmx + SSE extension |
| **Lightweight interactivity on existing HTML** | Alpine.js | htmx |
| **Server-driven UI with complex request flows** | HMPL | htmx |
| **Startup / small team** | SvelteKit | Remix |
| **Enterprise / large team** | Next.js | Remix |
| **Library ecosystem approach** | TanStack Start | Next.js |

## All Frameworks at a Glance

| Framework | Bundle Size (min+gzip) | Rendering | Learning Curve | Best For | Backing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **React** | ~45KB | Client-side | Moderate | UI library (any use) | Meta |
| **Vue.js** | ~45KB | Client-side | Easy | Progressive apps | Community |
| **Angular** | ~65KB | Client-side + SSR | Steep | Enterprise apps | Google |
| **Next.js** | ~85KB | SSG/SSR/ISR/PPR/CSR | Steep | Full-stack apps | Vercel |
| **Vinext** | ~35KB | SSG/SSR/RSC | Steep | Edge/serverless Next.js | Cloudflare |
| **Remix** | ~65KB | SSR (loader/action) | Moderate | Form-heavy CRUD | Shopify |
| **TanStack Start** | ~16KB | SSR/Streaming | Moderate | Full-stack apps | Community |
| **TanStack Query** | ~16KB | Client-side | Easy | Data fetching | Community |
| **TanStack Table** | ~21KB | Client-side | Moderate | Data tables/grids | Community |
| **Astro** | ~0-15KB | SSG + Islands | Easy | Content sites | Cloudflare |
| **Svelte** | ~4KB | Compiled | Easy | UI library (any use) | Vercel |
| **SvelteKit** | ~15KB | SSG/SSR | Easy | Full-stack apps | Vercel |
| **SolidJS** | ~10KB | Compiled | Moderate | Performance-critical UI | Community |
| **Qwik** | ~10KB | Resumable | Moderate | Instant-loading apps | Google |
| **htmx** | ~14KB | Server HTML fragments | Easy | Server-rendered partial updates | Community |
| **Alpine.js** | ~15KB | Client-side directives | Easy | Lightweight interactivity | Community |
| **HMPL** | ~7KB | Server fetch templates | Easy | Server-driven UI | Community |
| **Datastar** | ~12.5KB | Server HTML/SSE patches | Easy | Real-time server-driven UI | Community (Star Federation) |

## References

- [Datastar Homepage](https://data-star.dev/)
- [Datastar GitHub Repository](https://github.com/starfederation/datastar)
- [Why I Switched from HTMX to Datastar](https://everydaysuperpowers.dev/articles/why-i-switched-from-htmx-to-datastar/)
- [HTMX vs Datastar Review 2026 (video)](https://youtu.be/xe_jW64dRO4)
- [htmx 4 Documentation](https://four.htmx.org/)
- [Next.js vs Remix vs Astro vs SvelteKit in 2026: The Definitive Framework Decision Guide](https://dev.to/pockit_tools/nextjs-vs-remix-vs-astro-vs-sveltekit-in-2026-the-definitive-framework-decision-guide-lp5)
