---
name: The Golden Forest
description: A golden-hour digital garden, printed on warm paper and bound like a field manual.
colors:
  amber: "#e99700"
  amber-dark: "#d28800"
  amber-darker: "#c68000"
  amber-darkest: "#a36a00"
  amber-light: "#ffa601"
  amber-lighter: "#ffaa0d"
  amber-lightest: "#ffb630"
  amber-link: "#8f5d00"
  amber-link-hover: "#7a4f00"
  amber-link-dark: "#ffb630"
  amber-link-hover-dark: "#ffc45c"
  oxblood: "#58180d"
  oxblood-rule: "#9c2b1b"
  gold-rule: "#c9ad6a"
  honey-wax: "rgba(247, 231, 194, 0.96)"
  honey-wax-dark: "rgba(52, 34, 4, 0.94)"
  honey-frame-dark: "rgba(255, 182, 48, 0.3)"
  syntax-function-dark: "#ffe0a3"
  syntax-comment-dark: "#9a8f7a"
  parchment-page: "#fffaeb"
  parchment-shade: "#f8e9c8"
  parchment-edge: "#fae5b6"
  ink: "#2a2010"
  garden-muted: "#6b6152"
  garden-muted-dark: "#a89b82"
  dusk-page: "#170f00"
  parchment-text: "#d4c4a8"
  forest-floor: "#2b2b2b"
  surface-light: "#ffffff"
  surface-dark: "#242526"
  table-odd: "#f8f9fa"
  table-even: "#e9ecef"
  table-odd-dark: "#242526"
  table-even-dark: "#2c2e30"
  dnd-parchment: "#fcf5e5"
  dnd-input: "#fdf1dc"
  dnd-gold: "#c9a84c"
  dnd-brown: "#8b6f47"
  dnd-parchment-dark: "#1a1612"
  dnd-gold-dark: "#7a5c30"
  dnd-brown-dark: "#5a4a2a"
  dnd-accent: "#e69a28"
  dnd-text-primary: "#3a2a1a"
  dnd-text-secondary: "#5a4a2a"
  dnd-text-muted: "#8b6d52"
  dnd-text-muted-dark: "#a89968"
  leaf-red: "#d32f2f"
  leaf-green: "#388e3c"
  error-red: "#b43c28"
  error-ink: "#8b2520"
  error-ink-dark: "#e0a090"
  heading-dark: "#c68000"
  footer-dark: "#1b2127"
  navbar-edge-light: "#fcefd4"
  navbar-edge-dark: "#533800"
  hb-parchment: "#eee5ce"
  hb-accent: "#e0e5c1"
  hb-header-underline: "#c0ad6a"
  hb-caption: "#766649"
  status-fresh: "#22c55e"
  status-fresh-ink: "#146c34"
  status-stale: "#f59e0b"
  status-stale-ink: "#96450a"
  status-outdated: "#ef4444"
  status-outdated-ink: "#b91c1c"
  status-fresh-dark: "#4ade80"
  status-stale-dark: "#fbbf24"
  status-outdated-dark: "#f87171"
  status-fresh-ink-dark: "#86efac"
  status-stale-ink-dark: "#fcd34d"
  status-outdated-ink-dark: "#fca5a5"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: "40px"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: "32px"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: "26px"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.625"
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: "1.3"
  mono:
    fontFamily: "Source Code Pro, Consolas, Ubuntu Mono, Menlo, DejaVu Sans Mono, monospace"
    fontSize: "16px"
    fontWeight: 350
    lineHeight: "1.5"
  handbook-body:
    fontFamily: "BookInstanity, Georgia, serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.25"
  handbook-heading:
    fontFamily: "MrEavesRemake, Georgia, serif"
    fontSize: "42px"
    fontWeight: 700
    lineHeight: "1"
  handbook-quote:
    fontFamily: "ScalySans, BookInstanity, Georgia, serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.25"
  handbook-small-caps:
    fontFamily: "ScalySansSmallCaps, ScalySans, Georgia, serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.25"
  handbook-drop-cap:
    fontFamily: "SolberaImitationRemake, Georgia, serif"
    fontSize: "calc(2 * var(--ifm-h1-font-size))"
    fontWeight: 400
    lineHeight: "1"
  table:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 300
    lineHeight: "1.625"
  toc:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 325
    lineHeight: "1.625"
rounded:
  hairline: "3px"
  code: "4px"
  control: "6px"
  card: "0.4rem"
  input: "8px"
  widget: "12px"
  pill: "9999px"
  organic: "28px 12px 35px 15px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.5rem"
  2xl: "2rem"
  section: "4rem"
components:
  link:
    textColor: "{colors.amber-link}"
  link-hover:
    textColor: "{colors.amber-link-hover}"
  pill-filter:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.375rem 0.75rem"
  pill-filter-active:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.375rem 0.75rem"
  card-surface:
    backgroundColor: "{colors.surface-light}"
    rounded: "{rounded.organic}"
    padding: "2rem 1.5rem"
  input-search:
    backgroundColor: "{colors.surface-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: "0.625rem 1rem"
  code-block:
    backgroundColor: "{colors.honey-wax}"
    rounded: "{rounded.organic}"
    padding: "2.85rem 0.9rem 0.95rem"
  tag:
    backgroundColor: "rgba(233, 151, 0, 0.12)"
    textColor: "{colors.ink}"
    rounded: "{rounded.code}"
    padding: "0.0625rem 0.375rem"
  dnd-input:
    backgroundColor: "{colors.dnd-input}"
    textColor: "{colors.oxblood}"
    rounded: "{rounded.hairline}"
    padding: "0.5rem 0.75rem"
  badge-fresh:
    backgroundColor: "rgba(34, 197, 94, 0.12)"
    textColor: "{colors.status-fresh-ink}"
    rounded: "{rounded.pill}"
    padding: "2px 10px 2px 8px"
  badge-stale:
    backgroundColor: "rgba(245, 158, 11, 0.12)"
    textColor: "{colors.status-stale-ink}"
    rounded: "{rounded.pill}"
    padding: "2px 10px 2px 8px"
  badge-outdated:
    backgroundColor: "rgba(239, 68, 68, 0.12)"
    textColor: "{colors.status-outdated-ink}"
    rounded: "{rounded.pill}"
    padding: "2px 10px 2px 8px"
  bookmark-pill:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  bookmark-pill-active:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
---

# Design System: The Golden Forest

## Overview

**Creative North Star: "The Gilded Grove"**

The site reads as a clearing at golden hour. Amber is the light that falls through the canopy; cream parchment is the page it lands on; oxblood is the ink. Everything else is paper, bark, and leaf. The system is warm before it is modern, and hand-bound before it is systematic: a reader should feel that a person cut the page edges, ruled the headings, and drew the dividers, not that a framework defaulted them.

There is one page material and two inks. Light mode is a single sheet of pale cream paper lit from above: one soft amber light enters at the top edge and falls through the page before the first screen ends. Dark mode is the same room after sunset: near-black sepia with the same amber light from above. Body copy is ink on paper in both modes; amber never becomes text colour, because amber here is light, and light does not carry meaning.

The system runs two registers. The default register is the garden: calm, reading-first, one column, with craft concentrated in four recurring artifacts (the ruled h2, the SVG page divider, the honey-wax code panel, and the grove tile). The second register is the tabletop handbook, activated only under the D&D route classes: parchment texture, drop caps, small-caps first lines, and the ScalySans/MrEavesRemake faces. These two registers share the same amber and the same paper instinct, which is why the site feels coherent rather than assembled.

**Key Characteristics:**

- Amber primary with a seven-step ramp plus darker link inks; oxblood heading ink in light mode, amber heading ink in dark mode.
- Warm, low-opacity shadows tinted amber (never neutral grey) on paper sheets.
- Irregular compound corner radii for anything that reads as a cut sheet, a plaque, or a grove tile.
- Reading-first density: 16px body at 1.625 line height, 280px sidebar, one content column.
- Craft artifacts over ornament: SVG divider, ruled h2, lit honey-wax code panel, grove tile with a fading gold foot.
- Motion is a sheet being handled, never a flourish: 0.15s state shifts, 0.2s lifts (tiles rise 2px), and one 1s circular clip-path reveal when the room goes dark; the reading bar is scroll-linked, not timed.
- Handbook sub-theme that is explicitly scoped to a route and never leaks.

## Colors

A two-hue system, amber light and oxblood ink, resting on warm paper and a sepia dusk.

### Primary

- **Autumn Amber** (#e99700): the site's `--ifm-color-primary`. It is the light of the place: active states, focus borders, the lantern dot on the code panel, the reading-progress bar, and the accent on hover. It is the only hue allowed to mean "interactive", and it is never a heading or body colour.
- **Lit Amber** (#ffa601, #ffaa0d, #ffb630): the light steps. Inline code in dark mode (#ffa601), dark-mode links, focus rings and hover (#ffb630). It is the light that lands on a dark surface, so it is never a fill carrying text. It also colours syntax numbers (#ffa601) and keys (#ffb630) in dark code blocks.
- **Heading Amber** (#c68000): `--ifm-heading-color-dark`, the only heading colour in dark mode. It is a Bark Amber step rather than a Lit Amber one: at h2 size 5.87:1 is comfortably enough, and the quieter step keeps headings from out-shouting the links beneath them.
- **Bark Amber** (#d28800, #c68000, #a36a00): the dark steps. Grove tile hover border (#d28800), plaque gradient top (#c68000), plaque frame and Mermaid node and edge ink in light mode (#a36a00). #c68000 does double duty as Heading Amber.
- **Link Ink** (#8f5d00, hover #7a4f00; dark #ffb630, hover #ffc45c): the dedicated link family, darker than the amber ramp so links clear AA on paper (the light link is 5.39:1). It is ink for interaction, never a fill.

### Secondary

- **Oxblood Ink** (#58180d): the light-mode heading colour and the handbook's header text; inside the handbook route links also follow it. It is the system's second voice: authoritative, printed, never a hover or focus colour outside that register.
- **Oxblood Rule** (#9c2b1b): the handbook's horizontal-rule accent. Decorative only, and scoped to the handbook register.

### Tertiary

- **Leaf Trio** (#d32f2f, #e99700, #388e3c): red, amber and green leaves standing in for window controls on full-width terminal frames (`.terminal-window`). These three appear nowhere else as a triad. The red and green are not semantic.

### Neutral

- **Parchment Page** (#fffaeb): the light-mode page field.
- **Parchment Shade** (#f8e9c8): the sidebar collapse hover, the active breadcrumb chip, and Mermaid node fills.
- **Parchment Edge** (#fae5b6): the lightest parchment step. Retired from the page field when the edge gradient became the canopy glow; it survives as the Mermaid activation fill.
- **Reading Ink** (#2a2010): light-mode body copy. Near-black with a brown bias so it sits in the paper rather than on top of it.
- **Garden Muted** (#6b6152 light, #a89b82 dark): secondary copy on the homepage (tagline, garden blurb, entry counts, workbench blurbs).
- **Gold Rule** (#c9ad6a): the h2 underline, the handbook's footnote and TOC rules, the honey-wax panel frame, and the Mermaid cluster frame in light mode. Structural, 2px, full width.
- **Sepia Dusk** (#170f00) and **Night Parchment** (#d4c4a8): the dark-mode page field and body copy, and the Mermaid plate field and labels in dark mode.
- **Forest Floor** (#2b2b2b): the terminal-window body in dark mode and a dark step in the Mermaid chart scale; the code panel is honey wax, not forest floor.
- **Infima Surface** (#ffffff light, #242526 dark): the card, navbar and dashboard fill used across tiles and widgets; it sits above the parchment page field.
- **Ledger Stripes** (#f8f9fa / #e9ecef light, #242526 / #2c2e30 dark): alternating table rows.
- **Tambour Edge** (#fcefd4 in light, #533800 in dark): the navbar's own 1% edge stop, kept after the page's edge gradient retired, because the navbar sits one plane above the sheet. The light stop also serves as the Mermaid note chip.
- **Footer Slate** (#1b2127): the footer's dark-register surface, wired to `footer--dark`. The footer style is currently unset in config, so the live footer renders on Infima's emphasis surface with a 10% `#404040` gradient stop at the top.
- **D&D Parchment** (#fcf5e5), **D&D Input** (#fdf1dc), **D&D Gold** (#c9a84c), **D&D Brown** (#8b6f47), **D&D Accent** (#e69a28): the handbook register's paper, field, border and accent colours in light mode. Its ink is not invented either: **Oxblood Ink** is the heading colour, and the trio #3a2a1a / #5a4a2a / #8b6d52 carries body, secondary and muted text. Dark mode swaps the paper to #1a1612, the field to #2a2010, the gold border to #7a5c30, the brown to #5a4a2a, and lifts muted text to #a89968.
- **Handbook Vellum** (#eee5ce), **Handbook Wash** (#e0e5c1), **Handbook Rule** (#c0ad6a), **Handbook Caption** (#766649): the print-source colours the handbook register inherits. Handbook Rule is a separate, slightly greener gold than Gold Rule (#c9ad6a): it edges inline code and holds handbook header underlines, while the h2 rule and the footnote rule stay on Gold Rule.

### Status Hues

A closed, separate family. These exist only to encode freshness, never to decorate:

- **Fresh Green** (#22c55e at a 12% tint, label #146c34): used by the freshness badge, the stale-content dashboard and the copy-success state.
- **Stale Amber** (#f59e0b, label #96450a) and **Outdated Red** (#ef4444, label #b91c1c): the same treatment in the other two statuses.
- The hue is a fill and a dot colour only. Labels read from `--status-*-ink`, which is dark enough to clear 4.5:1 against the badge's own tint (5.32 to 5.86); the bright hue manages 3.97 to 4.42 on the same surface and is never label text.
- Dark mode lightens every one of them (#4ade80 / #fbbf24 / #f87171 at a 15% tint over the sepia field, labels #86efac / #fcd34d / #fca5a5).

### Named Rules

**The Two Inks Rule.** Amber is light; ink is text. Body copy is never amber and never a link colour. If a passage needs emphasis, it gets weight or oxblood, not the accent.

**The Canopy Light Rule.** Amber enters the page once, as a single radial at the top edge that has faded out before the first screen ends. No page-scale gradient is painted on a surface; the honey-wax code panel's inset light wash is the one sanctioned exception, because it is a lamp inside the field.

**The One Accent Rule.** Amber is the only interactive hue. Oxblood, the leaf trio, and the ledger greys never become hover or focus colours. Adding a fourth accent hue breaks the world.

**The Status-Only Green Rule.** Green appears in this system only as a freshness signal, always as a 12% tint in light mode (15% in dark) behind an ink label. It never becomes a bullet, a highlight, an illustration fill, or a success message elsewhere.

## Typography

**Body Font:** system UI stack (`-apple-system`, `Segoe UI`, `Roboto`, `Helvetica`, `Arial`)
**Mono Font:** Source Code Pro (with Consolas, Ubuntu Mono, Menlo, DejaVu Sans Mono)
**Table / TOC Font:** Roboto, declared through `@font-face` in `custom.css`, at 300 for table cells and 325 for the table of contents
**Handbook Fonts:** BookInstanity (body), MrEavesRemake (headings), ScalySans (quotes, tables), ScalySansSmallCaps (admonition heads), SolberaImitationRemake (drop caps)

**Character:** The default register is deliberately unglamorous. A system UI face at 16px carries the reading load so the paper, the rules and the amber can do the styling; a 350-weight mono makes code feel etched rather than typed. The handbook register supplies the only genuinely decorative type in the system, and it earns that by being quarantined behind a route.

Roboto is the one quiet exception to the system stack, and it is a deliberate one: the table and the right-hand contents list are dense reference furniture rather than prose, so they get a real drawn face at a lighter weight instead of the OS default. Everything read as a sentence stays on the system stack.

Antialiasing is on site-wide: `html` and `body` carry `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`, so the system stack sits as ink on the paper rather than blur.

### Hierarchy

- **Display** (700, 32px/40px; home title clamp(2rem, 3.6vw, 2.9rem)/1.04, -0.025em): the page h1 and the home title. Light mode oxblood, dark mode `#c68000`.
- **Headline** (600, 24px/32px): section h2. Always paired with a full-width 2px gold rule underneath. It is the single most repeated visual signature in the whole site.
- **Title** (600, 18px/26px): h3. Tight margins, no rule, no case change.
- **Body** (400, 16px/1.625): all prose and lists. Line height is the point: 26px against a 16px face. Tables inherit the size but not the face.
- **Label** (700, 0.85rem, uppercase): h4 only. The one place the system shouts quietly.
- **Mono** (350, 16px/1.5): code blocks and inline code. Weights stay under 450 even for emphasis, because a bold mono breaks the etched feel.
- **Table / TOC** (300 and 325, 16px): dense reference furniture. Roboto rather than the system stack, and never above 325 so it reads as annotation beside the prose.
- **Handbook Quote / Table** (400, ScalySans): blockquotes and stat tables inside the D&D route.
- **Handbook Small Caps** (400, ScalySansSmallCaps): admonition heads; `::first-line` on a handbook opening paragraph uses the small-caps variant.
- **Handbook Drop Cap** (400, SolberaImitationRemake at twice the h1 size): the floated first letter of the first paragraph after a header, filled with a -45deg three-stop `#322814` -> `#998250` -> `#322814` gradient through `background-clip: text`.

### Named Rules

**The 16/26 Rule.** Body copy is 16px on a 26px line (1.625). A 110% base was tried and replaced; do not reintroduce it. Long-form reading quality is the site's most load-bearing visual decision. Note the mechanism: `--ifm-font-size-base` is declared twice, as `110%` in `custom.css` and as `16px` in `custom-narrow-styles.css`, and the second wins only because that file is imported last. The same applies to the system UI stack, which shadows an unused `"Open Sans"` declaration a few lines earlier. The computed value is the only one that counts; the earlier declarations are dead weight, not a second opinion.

**The Handbook Quarantine Rule.** BookInstanity, MrEavesRemake, ScalySans, the drop cap and the small-caps first line apply only inside `html[class*="-doc-id-DnD/"]` (and its `docs-doc-id-Games/DnD/` twin). They never appear on a dashboard, a landing page, or a general article.

**The Two-Weight Rule.** Reading text uses 400, emphasis 450 to 700, and mono never exceeds 450. Weight is the system's emphasis tool; colour is not.

## Layout

One content column inside Infima's docs frame: a 280px sidebar (hideable, 0.2s cubic-bezier(0.08, 0.52, 0.52, 1) width transition), a right-hand table of contents on a 2px gold rail (#c9ad6a light, rgb(134, 115, 71) dark) with hanging-indent entries, and a single measure in between. The page reads as a printed sheet, so there is no multi-column prose, no cards-in-a-grid inside an article, and no side-bleed illustrations in body flow.

Vertical rhythm is generated rather than declared: h2 and h3 top margins are computed from Infima's rhythm variables divided by 3, which keeps section breaks tight enough that a long technical article does not feel like a series of pages. Paragraph bottom margin is halved (0.5em) and list paragraph margin reduced to 0.25em, so dense reference material stays scannable.

Section separators are a full-width 20px-tall SVG (`/img/divider-02.svg`) on `hr`, never a border line. Tables are full-width, borderless, zebra-striped through `--bg-table-row-odd` / `--bg-table-row-even`, with 0.5em horizontal cell padding and no outer frame.

The homepage is a herbarium sheet, not a hero banner. A two-column masthead splits a photograph plate on the left (`minmax(0, 1.05fr)` against `minmax(0, 1fr)`, `3rem 3.5rem` gap): the plate is `min-height: 27rem`, the forest photograph at `background-position: 50% 45%`, and a stacked cool-brown plate shadow; the copy column carries the title, a muted tagline, three quick pills (Docs, Tutorial, Journal), a garden blurb capped at 66ch, and a "Start here" list ruled by 1px hairlines (`rgba(201, 173, 106, .5)` light, `rgba(134, 115, 71, .45)` dark). Below it, the Index is a two-column ledger (CSS columns, `3rem` gap) of ruled entries with a heading-ink title, tabular count and muted blurb; the Workbenches are a three-across `auto-fit minmax(min(19rem, 100%), 1fr)` grid of ruled links. The page uses `--muted` (#6b6152 light, #a89b82 dark) for secondary copy and tints text selection amber at 35%. Below 996px the masthead collapses to one column with a 20rem plate; below 768px the page padding tightens, the plate drops to 15rem and the ledger becomes one column.

The docs introduction uses the "canopy glow" layout: a split hero (`minmax(0, 1fr) 260px`, `2.5rem` gap) with a sepia-washed tree illustration (`opacity: .55`, `sepia(1) saturate(2.2) hue-rotate(-12deg)`), followed by a two-column grove of grove-tile cards. Below 860px the hero stacks and the illustration caps at 220px; below 640px the grove cards go single column.

Motion runs on a small set of speeds and no more. State changes (pill borders, tag tints, focus) are 0.15s ease. Shadow lifts, border shifts and the tile's 2px rise are 0.2s ease-in-out (dashboard widget cards use 0.15s). Tab panels slide over 0.3s ease-in-out. The sidebar is 0.2s `cubic-bezier(0.08, 0.52, 0.52, 1)`. The only long move in the system is the dark-mode toggle, which wraps the theme swap in a View Transition and reveals the new sheet with a 1s circular clip-path growing from the centre to 150%, on a hand-tuned exponential-out curve (`--expo-out`).

A 3px amber reading-progress bar is pinned to the very top of the viewport on docs and blog post pages, growing with scroll position. It is pure CSS: `animation-timeline: scroll(root block)` inside an `@supports` guard, with no JS, and stays hidden on browsers without scroll-driven animations. It is a position indicator, so it is kept under `prefers-reduced-motion`.

## Elevation & Depth

This is a paper system. Surfaces are sheets lying on a desk, so depth is expressed as a warm shadow under the sheet rather than as glass, glassmorphism, or layered tonal planes. Paper sheets - grove tiles, pagination links, notes - cast amber-tinted shadows: grove tiles rest at `0 1px 4px rgba(163, 106, 0, .12)` and lift to `0 5px 14px rgba(163, 106, 0, .7)` with a 2px rise; pagination links rest at `0 2px 14px rgba(163, 106, 0, .4)` and lift to the same hover value. Neutral black is reserved for the handbook container, the homepage photograph plate, the legacy generic Card hover, and small dashboard widget lifts, where amber would read as a glow instead of a lift.

Two artifacts go further than a drop shadow. Admonitions and pagination links cast a pair of skewed pseudo-element shadows (a page peeling at both bottom corners) that contract on hover, so the sheet appears to settle rather than float. The handbook container instead draws inset gold hairlines at top and bottom, using shadow as bookbinding rather than as lift.

### Shadow Vocabulary

- **Paper rest** (`0 2px 14px rgba(163, 106, 0, .4)`): the default floating state for pagination links and notes.
- **Grove tile rest** (`0 1px 4px rgba(163, 106, 0, .12)`): doc cards and tiles at rest, inside their 1px gold hairline.
- **Grove tile hover / Paper hover** (`0 5px 14px rgba(163, 106, 0, .7)`): lifted tile or pagination link, 0.2s ease-in-out, paired with a 2px rise on tiles.
- **Card hover, light** (`0 3px 6px #0003`) and **Card hover, dark** (`0 3px 6px #AAA3`): the legacy generic Card component hover outside the grove-tile override.
- **Dashboard card hover** (`0 4px 16px rgba(0, 0, 0, .08)`; dark `0 4px 20px rgba(0, 0, 0, .3)`): dashboard widget cards such as tool cards, on a 0.15s ease.
- **Handbook binding** (`0 6px 12px rgba(0, 0, 0, .3)` plus inset 4px/5px gold and oxblood hairlines): the D&D parchment container. Dark mode deepens the outer shadow to .5.
- **Home plate** (`0 1px 2px rgba(23, 15, 0, .2), 0 18px 34px -22px rgba(23, 15, 0, .55)`): the homepage forest photograph plate.
- **Admonition curl** (`0 5px 14px rgba(163, 106, 0, .7)` at rest, contracting to `0 2px 14px rgba(163, 106, 0, .4)` on hover): skewed pseudo-element pair under admonitions.

### Named Rules

**The Warm Shadow Rule.** If a shadow falls on a paper sheet, it is `rgba(163, 106, 0, ...)`. Neutral black shadows are the exception for the handbook container, the homepage photograph plate, the legacy Card hover, and small dashboard widget lifts; they are never the default.

**The Settle Rule.** Hover does not scale, bounce or glow. It lifts a tile at most 2px and swaps the shadow from rest to lifted over 0.2s ease-in-out (0.15s on dashboard widgets). Motion in this system is a sheet being picked up, nothing faster.

## Shapes

Form language is irregular by intent. The signature radius is the compound `28px 12px 35px 15px`: four deliberately different corners that make a rectangle look cut by hand. It belongs to the code panel, admonitions, terminal frames, and the grove tiles (doc cards, DocCardList cards and intro grove cards alike), and it is what most distinguishes the site from a stock Docusaurus theme.

Everything else is a hairline, a small control radius, or a pill. Handbook inputs use a 3px radius, inline code and tags 4px, standalone buttons and copy controls 6px, Infima surfaces 0.4rem, standalone search fields and accordions 8px, dashboard widget cards 12px, and filters and badges are fully round at 9999px. The 12px dashboard step is the one middle-radius exception; reading artifacts never use it. Borders are almost always 1px or 2px and amber- or gold-derived; heavy frames are replaced by the honey-wax panel's floating caption pill and its lit top edge.

Recurring silhouettes: the three-leaf control cluster on terminal frames (18px leaves, 20px apart), the full-width gold rule under every h2, the hand-drawn divider on `hr`, the handbook's four small circles at the corners of a blockquote, the fading gold foot hairline on grove tiles, and the 7px lantern dot on the honey-wax caption pill. A new artifact should reuse one of these before inventing a new shape.

## Components

Components here are quiet: they are mostly a hairline, a pill, or a sheet. The personality lives in the signature artifacts.

### Buttons

- **Shape:** Infima defaults, 0.4rem radius. The system barely uses buttons; primary actions are links and pills.
- **Primary:** there is no dedicated primary button component. Calls to action are amber-family links (`--ifm-link-color` = Link Ink, hover Link Ink hover) or filter and bookmark pills. The one stock Infima primary button (`button--primary button--lg`) appears on the D&D ability roller as a tool control inside the handbook route.
- **Hover / Focus:** colour and shadow transitions run 0.15s to 0.2s ease. Focus-visible uses a 2px `--focus-ring` outline with 2px offset. The ring is `#8f5d00` (5.39:1) on paper and `#ffb630` (10.85:1) in dark mode; amber at #e99700 is only 2.26:1 and is never a focus colour.

### Chips

- **Style:** filter pills are fully round, transparent at rest with a 1px emphasis-300 border, 0.8125rem label at weight 500, 0.375rem by 0.75rem padding. Active pills invert to an amber fill with ink text (6.77:1) and lighten their count badge with a white-alpha fill. Ink is used rather than white because `#fff` on #e99700 is only 2.36:1. Hover shifts the border and label to amber.
- **Badges:** freshness badges are round at 9999px with an 8px status dot and a 12% tinted background in light mode (15% in dark). The label is the dark shade of the same hue in the light theme and the light shade in dark mode (`--status-*-ink`); a stale or outdated badge also carries a dotted-underline "Suggest update" link at 0.65rem. Tags are the opposite: 4px radius, 0.625rem weight-500 meta text on a 12% amber tint over the page field, ink text. Category badges share a 12% amber tint and ink text, either as a 9999px pill or a 6px chip; there is no per-category hue.

### Cards

- **Corner Style:** the grove tile uses the compound `28px 12px 35px 15px` radius.
- **Background:** the Infima surface (`#ffffff` light, `#242526` dark), distinct from the parchment page field.
- **Shadow Strategy:** rest `0 1px 4px rgba(163, 106, 0, .12)`; hover `0 5px 14px rgba(163, 106, 0, .7)` with `translateY(-2px)`, 0.2s ease-in-out.
- **Border:** a 1px gold hairline (`rgba(201, 173, 106, .5)`) at rest that shifts to amber-dark on hover; a fading gold foot hairline (`#c9ad6a` to transparent) sits at the bottom via `::after`.
- **Internal Padding:** 2rem vertical by 1.5rem horizontal. Copy line-height is tightened to 1.5 with `text-wrap: pretty`; DocCardList emoji icons are hidden and descriptions are tinted to 81% ink.
- **Dashboard cards:** tool and widget cards use a 12px radius, 1.25rem padding, 1px emphasis-200 border (emphasis-300 dark), surface fill, and the neutral hover lift from Elevation, with tags bottom-aligned via `margin-top: auto`.
- **Reading list cards:** 8px radius, 1rem padding, emphasis-200 border (emphasis-300 dark), two-column grid from 520px up.
- **Handbook container:** the `.dnd-container` uses the dark-register paper fill, top and bottom heading borders, inset 4px/5px accent and ink hairlines, and the handbook binding shadow; dark mode deepens the outer shadow to .5.

### Inputs / Fields

- **Standalone search fields:** 8px radius, 1px emphasis-300 border, Infima surface background, 0.625rem by 1rem padding, 0.9375rem text; focus shifts the border to `--focus-ring` (`#8f5d00` light, `#ffb630` dark) with no glow. Dashboard selects and filter inputs use a 6px radius.
- **Handbook fields:** 3px radius, 2px D&D-gold border, D&D-input fill, oxblood text, 0.5rem by 0.75rem padding. Focus shifts the border to the handbook heading ink (#58180d light, #ffb630 dark) and adds a faint inset shadow, rather than turning amber.
- **Error / Disabled:** handbook errors swap to a 10% red wash (30% in dark) with a 3px left rule in #b43c28 and error ink (#8b2520 light, #e0a090 dark). Disabled controls are simple opacity dims (0.3 to 0.4), with no dedicated disabled token.

### Navigation

- **Style:** a navbar with the tree logo and site title, hide-on-scroll, two left links (Documents, Tags, Add content), and a GitHub icon on the right.
- **Surface:** the navbar sits on the Infima surface (`#ffffff` light, `#242526` dark) with warm 1% edge stops (#fcefd4 light, #533800 dark) that read as tambour edging. The footer sits on Infima's footer surface with a 10% `#404040` top gradient stop; the slate #1b2127 is wired only to `footer--dark` and is not active in the current config.
- **Typography and states:** navbar labels are base body size, no letter-spacing, no uppercase. The active navbar link keeps ink text on a 22% amber wash in a 9999px pill; hover keeps ink. In the sidebar the active entry keeps ink text at weight 600 on a 14% amber wash (24% on hover; dark mode uses #ffb630 at the same alphas), and sidebar labels clamp to two lines with a 1em hanging indent.
- **Sidebar controls:** the collapse control is a 44px ruled tab at the foot of the menu: uppercase 0.85rem weight 700 with 0.06em tracking on a 1px gold top border, an amber chevron, and a "Collapse sidebar" label. Hover fills it with Parchment Shade (#f8e9c8; dark mode uses a 12% amber wash) and a warm upward shadow.
- **TOC and breadcrumbs:** the right-hand contents list sits on the 2px gold rail, with Roboto 325 entries and an active entry in ink at weight 600 (never amber text). The active breadcrumb is a stamped chip: Parchment Shade fill, 1px gold border, oxblood text in light mode; 12% amber fill, dark-gold border and heading amber in dark mode.
- **Mobile:** Infima's sidebar drawer, with the same hide/show transition re-enabled explicitly at 0.2s `cubic-bezier(0.08, 0.52, 0.52, 1)`.

### Signature: Honey Wax

A code block is a warm opaque panel with the compound organic radius, a 1px gold frame, and an amber wash falling from the top-left. There is no lid, no leaves and no gradient bar: the only ornament is the light itself. In light mode the panel is `rgba(247, 231, 194, 0.96)`: a cut piece of waxed parchment, dense enough that the page grain does not show through. In dark mode it is a solid smoked amber, `rgba(52, 34, 4, 0.94)` on Sepia Dusk, with the frame lifted to `rgba(255, 182, 48, 0.3)`. The panel rests on an inset top highlight and a low warm shadow, with no backdrop blur ever: the wax surface is painted, not filtered.

The title is a floating pill at the top-left, with a single 7px amber lantern dot and a 1px gold border, at 0.7rem weight 700 with 0.04em tracking. The copy and word-wrap controls stay exactly where they are, top right, unchanged: same icons, same chip, same 0.65 scale, same hover fade. When a block has no title the pill is absent and the panel top padding collapses to 0.95rem, with the controls falling back to the top-right corner. Inline code inside prose keeps the handbook wash; highlighted lines inside a panel are an amber wash with a 2px amber left rule, never the stock grey strip.

Syntax is painted in the garden's own inks rather than the stock Prism theme: light mode uses ink `#2a2010` plain, Link Ink `#8f5d00` keys, Oxblood `#58180d` strings, `#7a4f00` numbers and functions, and Handbook Caption `#766649` comments; dark mode uses Night Parchment `#d4c4a8` plain, `#ffb630` keys, Gold Rule `#c9ad6a` strings, `#ffa601` numbers, `#ffe0a3` functions and `#9a8f7a` comments.

The terminal frame (`.terminal-window`) keeps the older plaque treatment with the leaf trio. Do not apply the leaf trio to code panels or to ordinary cards.

### Signature: Ruled Heading

Every h2 gets `border-bottom: 2px solid` gold-rule (#c9ad6a in light, rgb(134, 115, 71) in dark) at full column width, with a deliberately small bottom margin (0.25rem via `--ifm-heading-margin-bottom`). Combined with the halved top rhythm, this makes an article read as a series of ruled paper sections. It is the cheapest and most repeated signal of the world; keep it on every h2 and on none of h3.

### Signature: Ink Plate (Mermaid)

A Mermaid diagram is not a chart; it is a plate pasted into the field manual. It floats on the paper with no frame, no wash and no shadow, and the only colours in it are the ones already on the page: parchment, ink, gold, and one lit amber node.

The palette lives in `src/theme/mermaidTheme.js` and is swapped per colour mode by the swizzled `src/theme/Mermaid` (keyed on the colour mode); layout and the three hooks live in `src/css/mermaid.css`. Articles never carry colours.

| Role | Light | Dark | Token |
|---|---|---|---|
| Field | `#fffaeb` | `#170f00` | Parchment Page / Sepia Dusk |
| Node fill | `#f8e9c8` | `#241a0a` | Parchment Shade / dusk lifted by ink |
| Node and edge ink | `#a36a00` | `#c68000` | Amber-darkest / Heading Amber |
| Label ink | `#2a2010` | `#d4c4a8` | Reading Ink / Night Parchment |
| Cluster frame | `#c9ad6a` | `#5a4a2a` | Gold Rule / D&D Brown dark |
| Cluster title | `#58180d` | `#c68000` | Oxblood Ink / Heading Amber |
| Note chip | `#fcefd4` | `#2a2010` | Tambour Edge (light) / Reading Ink |
| Lit node | `#e99700` fill, ink label | `#c68000` fill, ink label | the active-pill rule |

- **Edges** are 2.5px strokes with rounded caps. Direction carries the meaning; an edge is never coloured to encode good or bad. A subgraph is a ruled region with a transparent fill and a gold hairline frame, and its title carries weight 600.
- **Type** is the body system stack at 14px. No mono, no Roboto, no emoji in labels.
- **Furniture follows the frame.** Arrow markers, mindmap branches and the mindmap node underline are painted from `--mermaid-frame` / `--mermaid-rule`, because Mermaid hardcodes some of them black or derives them by inverting the series ramp (amber inverts to blue). A mindmap is paper and ink: parchment nodes, a lit root, gold branches, ink labels.
- **Charts** use the amber-oxblood ramp (`#e99700`, `#c9ad6a`, `#a36a00`, `#9c2b1b`, `#58180d`, `#d28800`) and 12-step scales drawn from the amber ramp, oxblood and warm neutrals; never the freshness greens.
- **Hooks.** Articles opt into exactly three class names and nothing else: `plain` (a layout-spacer subgraph: no frame, no fill), `external` (users and outside systems: dashed gold hairline, no fill), `highlight` (the one node that carries the article's point: amber fill, ink label). `class users external` is the whole syntax; `classDef` with properties is banned.
- **Mode** is not optional: a new diagram token must be added for both light and dark in `mermaidTheme.js`, never borrowed from Mermaid's stock themes.

## Do's and Don'ts

### Do:

- **Do** keep body copy at 16px on a 26px line (1.625), and keep paragraph margins tight (0.5em bottom).
- **Do** give every h2 the full-width 2px gold rule, and give h3 nothing.
- **Do** use the compound radius `28px 12px 35px 15px` for anything that reads as a cut sheet: code blocks, admonitions, terminal frames, and grove tiles.
- **Do** tint paper shadows amber (`rgba(163, 106, 0, .4)` on pagination, `.7` on hover, `.12` at rest on tiles) and animate them over 0.2s ease-in-out.
- **Do** reach for `--ifm-color-primary` and its seven-step family instead of writing new amber hex values, and use Link Ink (#8f5d00) for links on paper.
- **Do** use the SVG divider on `hr`, the leaf trio on full-width terminal frames only, and the fading gold foot hairline on grove tiles.
- **Do** scope handbook typography and the parchment texture to the `-doc-id-DnD/` route classes, and give those components their own `--dnd-*` tokens.
- **Do** route every focus indicator through `--focus-ring` (#8f5d00 light, #ffb630 dark). Amber at #e99700 is 2.26:1 on paper and is never a focus colour.
- **Do** keep green, stale-amber and outdated-red inside the freshness family, always as a 12% tint in light mode (15% in dark) with an ink label, never as a bare fill.
- **Do** prefer a 9999px pill, a 3px-8px control radius, or the compound radius; dashboard widgets may use 10px-12px, but reading artifacts stay away from mid-range radii.
- **Do** dress every Mermaid diagram from `src/theme/mermaidTheme.js`, and use only the `plain`, `external` and `highlight` hooks in the article.
- **Do** swap theme-dependent tokens for both colour modes, including the honey-wax panel, status hues, tables and handbook fields.

### Don't:

- **Don't** set body copy in amber, and don't make amber a heading colour in light mode. Headings are oxblood there.
- **Don't** put the warm navbar edge gradient anywhere except the first and last 1% of the viewport edges, and don't paint a new page-scale gradient on a surface.
- **Don't** introduce a fourth accent hue. Amber, oxblood and the decorative leaf trio are the whole palette.
- **Don't** use neutral grey shadows on paper sheets; the handbook container, homepage photograph plate, legacy Card hover and dashboard widget lifts are the only exceptions.
- **Don't** reuse the handbook's red rule (#9c2b1b) as an error colour, or the leaf red as a danger state.
- **Don't** ship white-on-amber text. `#fff` on #e99700 is 2.36:1. Amber fills carry ink (`--ink`, 6.77:1) or use amber-darkest as the fill with white text (4.55:1).
- **Don't** apply the organic radius, the leaf trio or the drop cap outside their artifacts (cut-sheet panels and tiles, terminal frames, handbook route). They are signatures, and repeating them everywhere spends them.
- **Don't** set Roboto outside table cells and the table of contents; prose is the system UI stack.
- **Don't** animate anything on scroll except the reading-progress bar's scroll-linked scale; no scroll reveals or parallax.
- **Don't** put a hardcoded type size in a component CSS module when an Infima variable already carries it; the two-register type system depends on those variables being the single source.
- **Don't** author colours inside a Mermaid block - no `classDef` fills, no `style` statements, no `linkStyle` strokes, no `%%{init}%%` theme override. A diagram uses the palette and the three hooks; it never redefines it.
- **Don't** add backdrop blur to the honey-wax code panel; the wax plate is opaque by design.
