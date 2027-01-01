---
name: The Golden Forest
description: A clear reading clearing inside a dark, misty autumn wood - bark frame, mist paper and one golden leaf.
colors:
  wood-950: "#17100c"
  wood-900: "#221911"
  wood-800: "#2b1f16"
  wood-700: "#3a2b20"
  wood-600: "#5a3e2a"
  wood-500: "#7a5a40"
  mist-50: "#f6f3ec"
  mist-100: "#f0ece3"
  mist-200: "#e8e3d8"
  mist-300: "#d8d1c3"
  mist-400: "#c1b6a4"
  gold-300: "#f0c56e"
  gold-400: "#e0a83e"
  gold-500: "#d79a32"
  gold-600: "#c88f2c"
  gold-700: "#9b6b1b"
  gold-800: "#7e5714"
  rust-600: "#8b4a23"
  rust-700: "#6f3c15"
  rust-800: "#4d290d"
  ink: "#241b14"
  heading-ink: "#2b1e13"
  muted-ink: "#5e4c3b"
  card-surface: "#f2eee5"
  panel-bg: "#1f1711"
  panel-ink: "#e8dfd0"
  dusk-page: "#170f00"
  dusk-surface: "#1e1508"
  dusk-card: "#211810"
  dusk-body: "#d4c4a8"
  dusk-heading: "#c68000"
  dusk-link: "#ffb630"
  dusk-muted: "#b3a386"
  focus-ring: "#7a4512"
  focus-ring-dark: "#ffb630"
  status-fresh: "#146c34"
  status-stale: "#96450a"
  status-outdated: "#b91c1c"
  status-fresh-dark: "#86efac"
  status-stale-dark: "#fcd34d"
  status-outdated-dark: "#fca5a5"
  dnd-parchment: "#fcf5e5"
  dnd-input: "#fdf1dc"
  dnd-gold: "#c9a84c"
  dnd-brown: "#8b6f47"
  dnd-heading: "#58180d"
  hb-parchment: "#eee5ce"
  hb-rule: "#c0ad6a"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "clamp(2rem, 4vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  hero:
    fontFamily: "'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "clamp(2.9rem, 5.6vw, 4.85rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 650
    lineHeight: 1.16
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1.18rem"
    fontWeight: 600
    lineHeight: 1.28
    letterSpacing: "-0.01em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol'"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0em"
  mono:
    fontFamily: "'Source Code Pro', Consolas, 'Ubuntu Mono', Menlo, 'DejaVu Sans Mono', monospace"
    fontSize: "16px"
    fontWeight: 350
    lineHeight: 1.5
  table:
    fontFamily: "Roboto, sans-serif"
    fontWeight: 300
  toc:
    fontFamily: "Roboto, sans-serif"
    fontWeight: 325
  handbook-body:
    fontFamily: "'BookInstanity', Georgia, serif"
    fontWeight: 400
  handbook-heading:
    fontFamily: "'MrEavesRemake', Georgia, serif"
    fontWeight: 400
  handbook-quote:
    fontFamily: "'ScalySans', Georgia, serif"
    fontWeight: 400
  handbook-small-caps:
    fontFamily: "'ScalySansSmallCaps', Georgia, serif"
    fontWeight: 400
  handbook-drop-cap:
    fontFamily: "'SolberaImitationRemake', Georgia, serif"
    fontWeight: 400
rounded:
  hairline: "3px"
  chip: "4px"
  control: "6px"
  slab: "8px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  masthead:
    backgroundColor: "{colors.wood-900}"
    textColor: "#f3ead9"
    height: "64px"
    padding: "0 1.5rem"
  masthead-link:
    textColor: "#d9cebd"
    typography: "{typography.body}"
  masthead-link-hover:
    textColor: "{colors.gold-300}"
  masthead-link-active:
    textColor: "{colors.gold-300}"
  trunk-rail:
    backgroundColor: "{colors.wood-800}"
    textColor: "#d9cebd"
    width: "280px"
  leaf-marked-h2:
    textColor: "{colors.heading-ink}"
    typography: "{typography.headline}"
  clearing-card:
    backgroundColor: "{colors.card-surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.slab}"
    padding: "1rem"
  mist-toggle:
    backgroundColor: "rgba(224, 168, 62, 0.1)"
    textColor: "{colors.gold-300}"
    rounded: "{rounded.pill}"
    height: "34px"
    padding: "0 0.8rem"
  mist-toggle-off:
    backgroundColor: "transparent"
    textColor: "#cbbda6"
  search-field:
    backgroundColor: "{colors.mist-100}"
    textColor: "{colors.ink}"
    rounded: "{rounded.slab}"
    padding: "0.625rem 1rem"
  search-field-masthead:
    backgroundColor: "#2e2219"
    textColor: "#cbbda6"
    rounded: "{rounded.slab}"
    height: "38px"
    width: "220px"
  code-slab:
    backgroundColor: "{colors.panel-bg}"
    textColor: "{colors.panel-ink}"
    rounded: "{rounded.slab}"
    padding: "2.7rem 0.9rem 0.95rem"
  filter-pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.375rem 0.75rem"
  filter-pill-active:
    backgroundColor: "{colors.gold-500}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  bookmark-button:
    backgroundColor: "transparent"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  bookmark-button-active:
    backgroundColor: "{colors.gold-500}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  handbook-container:
    backgroundColor: "{colors.dnd-parchment}"
    textColor: "{colors.dnd-heading}"
    rounded: "{rounded.hairline}"
---

# Design System: The Golden Forest

## Overview

**Creative North Star: "The Mistwood Clearing"**

The Golden Forest is a clear reading clearing inside a dark, misty autumn wood: a bark-brown frame, morning-mist paper and one golden-leaf accent. It refuses the category default of a white docs shell with a soft seasonal skin. The frame is deep bark, the reading field is mist-pale, and the cycle of the year enters as one leaf mark, never as decoration spread across every surface.

Light enters the system as the golden leaf: the same small leaf mark opens every h2, sits before the active nav, sidebar, breadcrumb and table-of-contents item, and closes the section divider between two warm hairlines. Bark holds the masthead, the trunk rail, the code slab and the home threshold; the mist field carries the prose. The author's own forest photograph (`sdr-forest-01.jpg`) is held as a dark threshold on the home page and as a masked canopy in the right margin, with fog gradients confined to the frame and margins so the reading column itself stays flat.

The system runs two registers. The default register is the clearing: calm, reading-first density with Bricolage Grotesque headings and a system reading face at 16px on a 26px line. The second register is the tabletop handbook, activated only under the D&D route classes: parchment, drop caps, small caps and the ScalySans/MrEavesRemake faces. It is intentionally quarantined and retained unchanged so its own material rules never leak into the clearing.

**Key Characteristics:**

- Deep-bark structural frame (`--wood-950` through `--wood-500`) around a morning-mist reading field (`--mist-50` through `--mist-400`), with one golden-leaf accent (`--gold-300` through `--gold-800`); links use rust ink (`--rust-700`), not the accent fill.
- Bricolage Grotesque (self-hosted, weights 500-800) for h1/h2/h3 and display; system UI for body at 16px/26px (1.625); Source Code Pro 350 for code; Roboto 300/325 for tables and TOC.
- Layout: 64px masthead, 280px trunk rail, 660px docs column capped at 33rem for direct prose, and a right-hand reading rail; the home threshold is a full-bleed misty canopy photograph (`sdr-forest-01.jpg`) with dark bark gradient overlays.
- Matte 8px slabs and hairlines with warm umber shadows, never glass and never backdrop blur; radii stay at 3px hairline, 4px chip, 6px control, 8px clearing, 9999px pill.
- Signature silhouettes: golden leaf mask `/img/mistwood-leaf.svg`, section divider `/img/mistwood-divider-light.svg` (dark variant `/img/mistwood-divider-dark.svg`), and matte 8px clearing cards.
- Motion is calm and short: 0.15s state shifts, 0.2s ease-in-out lifts, 0.2s sidebar, a 1s circular clip-path view transition for the theme toggle, and 0.35s mist opacity changes; the reading-progress bar is a CSS scroll timeline.
- The D&D handbook register is scoped to `html[class*="-doc-id-DnD/"]` and `html[class*="docs-doc-id-Games/DnD/"]`, and never leaks into the clearing.

## Colors

One palette, two fields: deep woody bark for structure, morning mist for reading, and golden leaf as the single interactive accent. Rust ink carries links; status hues only ever express freshness.

### Primary

- **Golden Leaf** (`--gold-500` #d79a32; Infima primary `--ifm-color-primary` #c88f2c, which is `--gold-600`): active leaf marks, the reading-progress gradient end, active filter and bookmark fills, mobile drawer accents, the one highlighted Mermaid node.
- **Lit Leaf** (`--gold-300` #f0c56e): active and hover text on bark, panel title ink, footer links, Mermaid-lit text on bark.
- **Leaf Ramp** (`--gold-400` #e0a83e, `--gold-600` #c88f2c, `--gold-700` #9b6b1b, `--gold-800` #7e5714): leaf marks on the rail, hover borders, progress start, primary hover states.

### Secondary

- **Rust Link** (`--rust-700` #6f3c15): light-mode links and inline code ink, 7.17:1 on the mist field. Hover deepens to **Rust Hover** (`--rust-800` #4d290d); `--rust-600` #8b4a23 is the Mermaid chart rust and stronger warm border.

### Neutral

- **Deep Bark** (`--wood-950` #17100c, `--wood-900` #221911, `--wood-800` #2b1f16, `--wood-700` #3a2b20, `--wood-600` #5a3e2a, `--wood-500` #7a5a40): masthead `#221911` (`--wood-900`), trunk rail and mobile drawer `#2b1f16` (`--wood-800`), footer `#1a130e`, terminal header `--wood-700` to `--wood-800`, text on bark `#d9cebd` and brand `#f3ead9`. Frame hairlines are `rgba(224, 168, 62, 0.18)` to `0.28`.
- **Morning Mist** (`--mist-50` #f6f3ec, `--mist-100` #f0ece3 surface, `--mist-200` #e8e3d8 page, `--mist-300` #d8d1c3, `--mist-400` #c1b6a4): page field `#e8e3d8` with warm fog gradients that stay in the frame, surface `#f0ece3`, card `#f2eee5`.
- **Ink and Hairlines**: reading ink `#241b14`, heading ink `#2b1e13`, muted ink `#5e4c3b`; hairlines `rgba(90, 65, 47, 0.22)` and strong `rgba(90, 65, 47, 0.34)`; table stripes `rgba(90, 65, 47, 0.055)`.
- **Bark Panel**: code slab `#1f1711` with ink `#e8dfd0` and the Mistwood syntax ramp: plain `#e8dfd0`, key `#f0c56e`, string `#d9ad7a`, number `#b9c48f`, function `#f4d59a`, comment `#9f917e`.
- **Sepia Dusk (dark mode)**: page `#170f00`, surface `#1e1508`, card `#211810`, body `#d4c4a8`, headings `#c68000`, links and focus `#ffb630` (hover `#ffc45c`), muted `#b3a386`, panel `#241a0a` with ink `#d4c4a8`; dark hairlines `rgba(134, 115, 71, 0.35)` / `0.55`.
- **Status inks**: fresh `#146c34`, stale `#96450a`, outdated `#b91c1c` in light mode; `#86efac`, `#fcd34d`, `#fca5a5` in dark mode. Tints are 12% behind the label in light mode and 15% in dark mode.
- **Focus**: light `--focus-ring` `#7a4512`; dark `--focus-ring` `#ffb630`. Masthead and trunk rail focus rings use `--gold-300`.
- **D&D Handbook (quarantined)**: `--HB_Color_*` (#EEE5CE, #E0E5C1, #C0AD6A, #9C2B1B, #58180D, #F2E5B5, #766649) and `--dnd-*` (#fcf5e5 parchment, #fdf1dc input, #e69a28 accent, #c9a84c gold border, #58180d heading, #3a2a1a primary ink, #5a4a2a secondary, #8b6d52 muted, #8b6f47 border brown), with dark overrides (#1a1612, #2a2010, #a36a00, #7a5c30, #ffb630, #d4c4a8, #c9ad6a, #a89968, #5a4a2a). Retained unchanged and scoped to `html[class*="-doc-id-DnD/"]` and `html[class*="docs-doc-id-Games/DnD/"]`.

### Named Rules

**The One Accent Rule.** Golden leaf is the only interactive hue. Links use rust ink, active states use the golden leaf as a mark or a warm tint, and hover shifts to rust ink or a warm gold. Adding a fourth accent hue breaks the world.

**The Frame-and-Field Rule.** Bark is structure and mist is paper: bark never becomes a reading surface, and mist never becomes a frame. The single reading field stays flat; fog gradients and the canopy photograph are confined to the frame, the margins and the home threshold.

**The Status-Only Rule.** Fresh, stale and outdated hues only express freshness, always as a tinted label with dark ink. They never become decoration, alerts or selection colours elsewhere.

## Typography

**Display / Body / Label-Mono Fonts:** Bricolage Grotesque (self-hosted from `/fonts/mistwood/`, weights 500-800) for h1, h2, h3 and display; a system UI stack for body copy at 16px/26px; Source Code Pro at weight 350 for code; Roboto at 300/325 for tables and the table of contents. Bricolage gives the masthead and headings a compact, slightly narrow grotesque voice; the reading face stays neutral and platform-native so a deep article reads like a plain document.

### Hierarchy

- **Hero** (Bricolage Grotesque, 700, `clamp(2.9rem, 5.6vw, 4.85rem)`, 0.98, -0.035em): only the home threshold title.
- **Display / h1** (Bricolage Grotesque, 700, `clamp(2rem, 4vw, 2.75rem)`, 1.06, -0.03em): page titles; balanced wrapping.
- **Headline / h2** (Bricolage Grotesque, 650, 1.55rem/1.16, -0.02em): section headings, preceded by the golden leaf mark (`0.62em` by `0.78em`) in the clearing; D&D pages keep their ruled handbook heading.
- **Title / h3** (Bricolage Grotesque, 600, 1.18rem/1.28, -0.01em): subsections, no rule and no case change.
- **Body** (system UI, 400, 16px/26px, 1.625): prose, lists and cells; direct paragraphs, lists and blockquotes cap at 33rem (~74 characters) while tables, cards and code keep the 660px column.
- **Label / h4** (system UI, 700, 0.85rem, uppercase): small labels. Table headers are 0.68rem, 700, tracking 0.09em, muted ink; breadcrumb and tag labels use 0.68rem-0.7rem, 700, tracking 0.06em-0.1em.
- **Mono** (Source Code Pro, 350, 16px/1.5): code panels and inline code; inline code uses the 90% `--ifm-code-font-size`; strong code is 450, never above.
- **Table** (Roboto, 300): table cells only, never prose; strong table text is 450.
- **TOC** (Roboto, 325): right-hand table of contents only.
- **Handbook** (quarantined): BookInstanity body, MrEavesRemake headings, ScalySans blockquotes, ScalySansSmallCaps admonition heads and first lines, SolberaImitationRemake drop cap; all only inside the D&D route classes.

### Named Rules

**The 16/26 Rule.** Body copy is 16px on a 26px line (1.625). Direct paragraphs, lists and blockquotes are capped at 33rem (~74 characters) so the reading measure never stretches to the full 660px column; tables, cards and code keep the full column.

**The Display-and-Reading Rule.** Bricolage Grotesque (500-800) is the display voice for h1-h3 and the masthead wordmark; system UI is the reading voice for prose at 16/26; Source Code Pro 350 is code; Roboto 300/325 is tables and TOC. Do not set prose in Bricolage or headings in Roboto.

**The Handbook Quarantine Rule.** BookInstanity, MrEavesRemake, ScalySans, ScalySansSmallCaps, SolberaImitationRemake, the drop cap and the small-caps first line apply only inside `html[class*="-doc-id-DnD/"]` (and its `docs-doc-id-Games/DnD/` twin). They never appear on a dashboard, a landing page, a search result or a general article.

## Layout

Docs pages sit in a three-part frame: a 64px deep-bark masthead, a collapsible 280px trunk rail on the left, and a fluid content area with a 660px maximum docs column plus a right-hand table-of-contents rail. The content column is capped at 660px (`.theme-doc-markdown`); direct prose paragraphs, lists and blockquotes cap at 33rem, while tables, cards and code keep the full 660px. The masthead holds the cream tree logo and Bricolage wordmark at left, Documents / Tags / Add content with a golden leaf before the active item, and the Mist control, GitHub link, theme toggle and DocSearch button at right. On docs pages the breadcrumb, tag row (`.mist-tags`), h1, opening prose, leaf-marked h2s and two-column clearing cards fill the first viewport; the right rail marks the active section with a golden leaf.

The home page opens with a full-bleed threshold: the author's own canopy photograph (`sdr-forest-01.jpg`) under dark bark gradient overlays, a 660px copy block and three trail links (Docs, Tutorial, Journal). Below it, the clearing holds a ruled "Start here" three-column row, a two-column ledger "Index", and "Workbenches" as a ruled link grid (five across on desktop, three on tablet, one on mobile). The margin canopy (`.mist-margin`) is fixed at the lower right at `min(31vw, 470px)` by `min(62vh, 560px)` and fades out when the mist is cleared.

Breakpoints: 996px compacts the masthead (icon-only Mist and search, GitHub hidden) and shortens the home threshold and margin canopy; 768px collapses the home rows to one column and tightens the title clamp; 860px collapses the intro hero; 640px makes the intro grove full width; 520px handles the reading-list grid. Spacing follows a 4 / 8 / 16 / 24 / 40 px rhythm, with 1.5rem block margins for code, admonitions and dividers.

### Named Rules

**The Two-Measure Rule.** The structural column is 660px for tables, cards and code; direct prose is 33rem (~74 characters). Never narrow the column to fix line length and never widen prose to fill it.

## Elevation & Depth

The system is matte and flat-framed: no glass, no `backdrop-filter`, no glowing borders. Depth comes from tonal layering (bark frame over mist field, card surface over mist page) and a small set of warm umber shadows. Resting clearing cards and pagination links sit on `0 2px 10px rgba(46, 32, 18, 0.14)`; hover lifts them to `0 8px 22px rgba(46, 32, 18, 0.26)` with a 2px rise (1px on pagination). The bark code slab and terminal window use `0 16px 30px -24px rgba(20, 14, 9, 0.8)` plus a top inset highlight; the code slab also carries one inset golden glow from the top-left. Dark mode swaps the paper shadows to black (`0 2px 10px rgba(0, 0, 0, 0.35)` rest, `0 8px 22px rgba(0, 0, 0, 0.55)` hover). The home threshold gets its depth from the photograph and gradient overlays, never from text shadows. The D&D handbook container keeps its own binding shadow, quarantined.

**Shadow Vocabulary:**

- **Paper Rest** (`--shadow-paper-rest`: `0 2px 10px rgba(46, 32, 18, 0.14)`): clearing cards, doc cards, pagination links at rest.
- **Paper Hover** (`--shadow-paper-hover`: `0 8px 22px rgba(46, 32, 18, 0.26)`): clearing cards, doc cards and pagination on hover or focus-within.
- **Bark Slab** (`0 16px 30px -24px rgba(20, 14, 9, 0.8)`, inset `0 1px 0 rgba(255, 240, 210, 0.06)`): code blocks and terminal windows; dark mode `0 20px 36px -28px rgba(0, 0, 0, 0.9)`.
- **Paper Rest Dark** (`0 2px 10px rgba(0, 0, 0, 0.35)`): dark-mode rest shadow.
- **Paper Hover Dark** (`0 8px 22px rgba(0, 0, 0, 0.55)`): dark-mode hover shadow.
- **Handbook Binding** (`0 6px 12px rgba(0, 0, 0, 0.3)` plus inset accent and heading bands; dark `0.5`): D&D handbook container only, quarantined.

### Named Rules

**The Matte Shadow Rule.** Shadows on the clearing are matte warm umber (`rgba(46, 32, 18, ...)`) and never glassy. Dark mode swaps them to black. The only exceptions are the quarantined D&D handbook binding, which keeps its own shadow.

**The Settle Rule.** Hover does not scale, bounce or glow. It lifts a card at most 2px (pagination 1px) and swaps the shadow from rest to hover over 0.2s ease-in-out; state colour changes run 0.15s ease. Motion is a slab being set down, nothing faster.

## Shapes

Radii are few and matte: 3px for hairlines, inline code, the code title tab and shared tags; 4px for chips, breadcrumb links and keycaps; 6px for trunk-rail menu links and the mobile drawer Mist row; 8px for clearing cards, panels, code slabs, admonitions, pagination links, search fields, mobile TOC and Mermaid node corners; 9999px for pills (Mist control, filter pill, bookmark button, status badge). No organic compound radius remains anywhere in the clearing. Borders are 1px hairlines in warm brown or gold; the navbar and footer carry a gold hairline, cards rest on `--hairline`, and the trunk rail and sidebar separate on `rgba(224, 168, 62, 0.18)`.

Signature silhouettes: the golden leaf mask (`/img/mistwood-leaf.svg`) precedes every clearing h2 and marks active navigation, the active sidebar page, the active breadcrumb and the active TOC item; the section divider (`/img/mistwood-divider-light.svg`, dark `/img/mistwood-divider-dark.svg`) replaces `hr` with two fading hairlines and a central leaf; the terminal window wears a bark header bar with three golden leaf marks; Mermaid diagrams use 8px rounded nodes with hairline edges. The D&D handbook container retains its own square-bound parchment geometry and red rule, quarantined to its routes.

### Named Rules

**The Slab-and-Hairline Rule.** Shapes are matte 8px slabs, 3-6px controls, 9999px pills and 1px hairlines. Never reintroduce organic compound radii, parchment cut edges or glass panels in the clearing.

**The Golden Leaf Rule.** The leaf mark is the one recurring ornament: it opens h2s and marks the active state in navigation, sidebar, breadcrumb and TOC, and it sits at the centre of the section divider. Do not replace it with emoji, generic icons or a full-width underline.

## Components

**Masthead.** A 64px deep-bark bar (`#221911`) with a 1px gold hairline bottom, the cream tree logo (30px, filtered to cream) and Bricolage wordmark at left, and Documents / Tags / Add content at left-centre. Active nav link turns `--gold-300` with a golden leaf before it; hover turns `--gold-300`; focus rings use `--gold-300`. The right side holds the pill Mist control, GitHub mark, theme toggle (circular view-transition reveal) and a 38px x 220px DocSearch button in `#2e2219` with `#cbbda6` ink, an 8px radius and a 1px gold-tinted border. At 996px and below the bar compacts to a 26px logo, icon-only Mist (36px round) and search, and moves GitHub into the drawer.

**Search Field.** Two forms. The standalone field (`.shared-search-input`) fills with card surface, 1px strong hairline, 8px radius, `0.625rem 1rem` padding, 16px text; focus switches the border to `--focus-ring` with no glow; placeholder is `--muted-ink`. The masthead DocSearch button uses the dark bark treatment above: 38px height, 220px minimum width, `0 10px 0 13px` padding, `#2e2219` fill, hover `#37291d` and a brighter gold border, keycaps 20px in a 4px radius.

**Mist Control.** A pill button in the masthead (`button.mist-toggle`) with an inline fog icon and the label "Mist": 34px height, `0 0.8rem` padding, 1px `rgba(233, 196, 116, 0.35)` border, `rgba(224, 168, 62, 0.1)` fill and `--gold-300` ink. Hover deepens the fill and brightens to `#f8d996`; focus-visible is a 2px `--gold-300` ring; `aria-pressed="false"` drops the fill and uses `#cbbda6` ink. Clicking toggles `html.mist-cleared`, which removes the mist gradients and margin canopy, and persists in `localStorage` under `mist-cleared`. At 996px and below it is icon-only in the bar and a labelled row inside the mobile drawer.

**Trunk Rail.** The docs sidebar is a 280px deep-bark column (`#2b1f16`) with a 1px gold-tinted right border. Menu links sit in 6px-radius rows with `0.36rem 0.6rem` padding, `#d9cebd` ink, hover `rgba(224, 168, 62, 0.1)` fill and `#f0d08a` ink; category labels are `#efe5d4`. The active page (`aria-current='page'`) turns `--gold-300`, gets the golden leaf before its label and a `rgba(224, 168, 62, 0.16)` row wash; other active ancestors stay labelled in `--gold-300`. The collapse button is a ruled row (gold hairline top, uppercase 0.85rem label, 44px height) with gold chevrons and a 2px focus ring inset; hover takes a gold wash. Sidebar width transitions run 0.2s cubic-bezier(0.08, 0.52, 0.52, 1) and are disabled under reduced motion.

**Breadcrumb and Page Tags.** Breadcrumbs are muted-ink links in 4px-radius chips with `rgba(224, 168, 62, 0.12)` hover fill and rust link ink. The active crumb is ink text with the golden leaf before it and no box. The top tag row (`.mist-tags`, rendered under the breadcrumb by the swizzled DocItem layout) has a 0.68rem uppercase "Tags" label and 3px-radius `.mist-tag` chips with `rgba(224, 168, 62, 0.08)` fill, 1px warm border and `--rust-700` ink; hover shifts the border to `--gold-600`, the fill to 0.16 and the ink to `--rust-800`; dark mode uses `--gold-300` ink. D&D pages hide this row and keep their footnote tags.

**Leaf-Marked Heading.** Every clearing h2 is flex-aligned with a `0.62em` by `0.78em` golden leaf mask (`--gold-500`) before the label; it has 2.15rem top margin and 0.85rem bottom margin, no underline, and balanced wrapping. h3 and h4 carry no rule. D&D routes keep their 2px `rgb(201, 173, 106)` (dark `rgb(134, 115, 71)`) ruled heading.

**Clearing Cards.** `.grove-tile.card`, `.theme-doc-card-container` and `.markdown .card` share one look: full width, 8px radius, 1px `--hairline` border, `--ifm-card-background-color` (#f2eee5) fill, `0.55rem` gap and `--shadow-paper-rest`. Hover or focus-within switches the border to `--gold-600`, the shadow to `--shadow-paper-hover` and lifts the card 2px over 0.2s ease-in-out; focus-visible is a 2px `--focus-ring` ring. Doc-card emoji markers are hidden; descriptions read in ink mixed to 81% and wrap pretty.

**Bark Code Slab.** `.theme-code-block` is an opaque 8px slab in `#1f1711` with a 1px `rgba(224, 168, 62, 0.32)` frame, `0.9rem` padding, an inset top highlight, the bark shadow and one top-left golden glow (`radial-gradient(60% 100% at 18% 0%, rgba(224,168,62,0.16), transparent 72%)`). A floating 3px title tab sits at top 11px / left 14px with a golden leaf before the filename; the Prism palette is overridden to the Mistwood syntax ramp. Highlighted lines get a soft `rgba(224, 168, 62, 0.16)` wash, never a side stripe. Dark mode deepens to `#241a0a` with `#ffb630` keys and `rgba(255, 182, 48, 0.13)` highlighted lines. Never add backdrop blur; the slab is solid.

**Admonitions.** Full 1px-bordered 8px notes with no texture, no skewed shadow and no one-sided stripe: note `#efeae0` / `#c6b7a2`, tip `#edefe2` / `#b9bfa2`, info `#eaece6` / `#b8c0b4`, warning `#f5ebd8` / `#d8b06a`, danger `#f3e4de` / `#c9998c`; dark mode maps to `#221a10`, `#1f2418`, `#1c211f`, `#2a1f0c`, `#2b1914` with darkened borders. Links inside use rust ink; inline code takes a translucent white wash.

**Filter Pill.** `.shared-pill` is a 9999px pill with transparent fill, 1px emphasis border, `0.375rem 0.75rem` padding and 0.8125rem ink text. Hover switches the border to `--gold-600` and text to rust ink; active fills with `--gold-500`, borders `--gold-600` and sets ink text; the count chip is a translucent white badge. Focus-visible is a 2px `--focus-ring` ring. Used across dashboards and galleries.

**Bookmark Button.** A pill toggle in the reading list: 9999px, 1px emphasis border, `6px 12px` padding, `#544434`-range ink; hover switches the border to `--gold-600` and ink to `--ifm-link-color`; the active (saved) state fills `--gold-500` with ink text and a 0.9 hover opacity; focus-visible is a 2px `--focus-ring` ring. Dark mode uses `--hairline-strong` border and `--muted-ink` ink, hover `--gold-300`.

**Reading Progress.** A 3px golden thread fixed at the top of docs and blog pages, `linear-gradient(90deg, var(--gold-800), var(--gold-400))`, scaled from 0 to 1 by `animation-timeline: scroll(root block)` under `@supports (animation-timeline: scroll())`. It is a position indicator, not decoration, so it stays under reduced motion.

**Mist Margin and Threshold.** `.mist-margin` is the author's forest photograph fixed at the lower right, masked with a radial gradient so it lives only in the margin, filtered `sepia(0.35) saturate(0.85) contrast(1.04)` at 16% opacity (dark: sepia 0.2, brightness 0.6, 20%); it fades to 0 over 0.35s when the mist is cleared. The home threshold uses the same photograph full-bleed with two dark bark gradient overlays and a golden radial glow, settling from blur and scale on load and flattening when the mist is cleared.

**Pagination.** Two ruled cards with 8px radius, 1px `--hairline` border, card surface fill and rest shadow; hover swaps the border to `--gold-600`, lifts 1px and takes the hover shadow; sublabels are 0.7rem uppercase 700 muted ink and labels are Bricolage 600.

**D&D Handbook Container (quarantined).** `.dnd-container` keeps its parchment fill (`--dnd-parchment-bg`), heading-colour top and bottom borders, and the five-part binding shadow (outer `0 6px 12px rgba(0,0,0,0.3)`, inset 4-5px accent and heading bands). Inputs keep the 2px D&D gold border, 3px radius and heading-colour focus. Handbook fonts and drop caps stay inside the route scope and are intentionally unchanged.

## Do's and Don'ts

### Do:

- **Do** keep body copy at 16px on a 26px line (1.625), and keep direct prose capped at 33rem (~74 characters) while tables, cards and code keep the 660px column.
- **Do** open every clearing h2 with the golden leaf mask (`/img/mistwood-leaf.svg`, `--gold-500`), and mark active nav, sidebar, breadcrumb and TOC items with the same leaf.
- **Do** use the bark frame (`#221911` masthead, `#2b1f16` trunk rail) for structure and the mist field (`#e8e3d8` page, `#f0ece3` surface, `#f2eee5` card) for reading, with `--rust-700` (#6f3c15) links and hover `--rust-800` (#4d290d).
- **Do** keep shadows matte and warm: `--shadow-paper-rest` `0 2px 10px rgba(46, 32, 18, 0.14)` and `--shadow-paper-hover` `0 8px 22px rgba(46, 32, 18, 0.26)`, with dark-mode black equivalents.
- **Do** use the radius ladder: 3px hairline / inline code, 4px chip / breadcrumb, 6px control / menu link, 8px clearing slab, 9999px pill.
- **Do** use `/img/mistwood-divider-light.svg` (dark `/img/mistwood-divider-dark.svg`) on `hr`, and the bark slab with its top-left golden glow and leaf title tab for code.
- **Do** route every focus indicator through `--focus-ring` (#7a4512 light, #ffb630 dark), and use `--gold-300` on the masthead and trunk rail where the ground is bark.
- **Do** keep freshness hues inside the freshness family, always as a 12% tint in light mode (15% in dark) behind a dark status ink (#146c34, #96450a, #b91c1c light; #86efac, #fcd34d, #fca5a5 dark).
- **Do** confine fog gradients, the canopy photograph and the margin mask to the frame, margins and home threshold, and let the Mist control remove them via `html.mist-cleared`.
- **Do** keep the D&D handbook register, its parchment tokens, its faces and its binding shadow scoped to `html[class*="-doc-id-DnD/"]` and `html[class*="docs-doc-id-Games/DnD/"]`.
- **Do** swap theme-dependent tokens for both colour modes, including panels, status inks, tables, hairlines, shadows and the margin canopy.

### Don't:

- **Don't** use the golden leaf as text colour in long prose, or make links gold; links are rust ink (#6f3c15), and gold only carries marks, tints and accents.
- **Don't** ship white-on-gold text. Gold fills carry ink (#241b14), and gold text sits on bark (#221911 / #2b1f16).
- **Don't** reintroduce retired craft devices (warm paper washes, organic compound radii, candlelit panels) as house styles; they belong to retired systems or the quarantined handbook routes.
- **Don't** add backdrop blur or glass to the code slab, masthead, cards or panels; the bark slab is solid and the clearing is matte.
- **Don't** paint fog gradients or the canopy photograph under the reading column; they stay in the frame, the right margin and the home threshold.
- **Don't** use neutral grey shadows on the clearing; warm umber is the default and black is the dark-mode equivalent. The D&D binding shadow is the only other exception.
- **Don't** use green, stale amber or outdated red as decoration, bullets or selection colours; they are freshness signals only.
- **Don't** set Roboto outside table cells and the table of contents, or Bricolage on body prose; prose is the system UI stack.
- **Don't** add scroll-triggered reveals or parallax beyond the CSS reading-progress scroll timeline, and respect `prefers-reduced-motion` for sidebar and home-threshold motion.
- **Don't** author colours inside a Mermaid block: no `classDef` fills, no `style` statements, no `linkStyle` strokes, no `%%{init}%%` theme overrides. Diagrams use the palette from `src/theme/mermaidTheme.js` and the `plain`, `external` and `highlight` hooks.
- **Don't** let D&D fonts, drop caps, small caps, parchment fills or handbook shadows leak outside the D&D route classes.
