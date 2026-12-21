# AGENTS.md - AI Coding Agent Guidelines

This document provides guidelines for AI coding agents working on **The Golden Forest** (lorien.cloud), a Docusaurus 3.x digital garden built with React 19, MDX, and CSS Modules.

## Self-learning

When I correct you, or you catch yourself making a mistake: before continuing, add the lesson as a one-liner rule under ## Lessons, so it never happens again.

## Lessons

### Always update AI Dashboard when adding articles under `docs/Develop-Code/AI-Development/`
- **When**: 2026-07-26 — added `opensre.md` under `docs/Develop-Code/AI-Development/Workflows/` without updating the AI Dashboard.
- **Why it matters**: `static/ai-dashboard/tools.json` is the source of truth for the AI Dashboard. Articles under `docs/Develop-Code/AI-Development/` **must** also be added there, then run `task ai-dashboard:enrich` to enrich the entry.
- **Rule**: Every new article in `docs/Develop-Code/AI-Development/` → use `./scripts/ai-dashboard-add.sh` to add entry to `tools.json` → run `task ai-dashboard:enrich`.

### Verify final file location after write-article
- **When**: 2026-07-26 — `write-article` task created `opensre-agents.md` in `Skills-and-Agents/Agents/` instead of the intended `Workflows/` folder.
- **Why it matters**: The task may place files in the wrong subdirectory. Always verify the file ended up where the user requested, and remove any stray files.
- **Rule**: After `write-article`, check `git status` or `rtk find` to confirm the file is in the correct path. Delete any incorrectly placed files.

### Always run `task build` after write-article to catch missing imports
- **When**: 2026-07-26 — `opensre.md` used `<Tabs>/<TabItem>` without importing them; `task check` passed but `task build` failed at SSG.
- **Why it matters**: `task check` only validates MDX syntax — it does not verify that all components used in JSX are actually imported. `task build` (SSG) catches these at render time.
- **Rule**: After writing any article, always run `task build` as a final validation step. If it fails, look for missing component imports (`Tabs`, `TabItem`, etc.).

### Tools articles filenames must match titles for alphabetical sidebar ordering
- **When**: 2026-08-21 - Docusaurus sidebar defaults to filename order when no `sidebar_position` is set. Filenames that don't match titles cause unordered sidebar.
- **Why it matters**: Renaming files to match titles (e.g. `claude-code-proxy.md` -> `free-claude-code-proxy.md`) lets Docusaurus auto-sort alphabetically without any `sidebar_position` frontmatter.
- **Rule**: When creating a new article under `docs/Develop-Code/AI-Development/Tools/`, name the file to match the title alphabetically (lowercase, hyphens for spaces). Do NOT add `sidebar_position` to frontmatter. If an existing file doesn't match its title, rename it and update any cross-references.

### Impeccable live overlay needs the helper token in the script URL
- **When**: 2026-11-03 — the live overlay never appeared at localhost:3000 because `src/client/impeccable-live.js` loaded `http://localhost:8400/live.js` without the per-run token, so the helper answered 401.
- **Why it matters**: Docusaurus dev serves generated HTML, so the tag is not injected from an entry file; the URL must be built where Node can see `.impeccable/live/server.json`.
- **Rule**: Load the overlay via `scripts: impeccableLiveScripts()` in `docusaurus.config.js` (dev-only, token read from `.impeccable/live/server.json`), and restart `yarn start` after restarting the helper because the token rotates per run.

### Impeccable live mode is a manual toggle in `docusaurus.config.js`
- **When**: 2026-11-04 - the overlay bar was invisible because the `scripts: impeccableLiveScripts()` line was commented out for the release.
- **Why it matters**: The helper can be running on `:8400` with a valid token and still render nothing if that line is commented. But if it stays uncommented, a `localhost:8400` script tag ends up in committed code.
- **Rule**: To start a design session, uncomment the `scripts: impeccableLiveScripts()` line in `docusaurus.config.js` and restart `yarn start` (config changes are not hot-reloaded). When you finish designing, or before any commit, comment the line back out with `// impeccable live mode, disabled for release`. Never commit it enabled.

### Never force `height: 100%` on card tiles
- **When**: 2026-11-04 - adding `height: 100%` to the shared card rule made cards in a second `CardGroup` row touch the row above.
- **Why it matters**: `CardGroup` wraps each card in a `div` with inline `height: 100%` plus `margin-bottom: 1rem`. A full-height card overflows into that margin and eats the row gap.
- **Rule**: Leave card height to `Card.module.css` (90%). Fix alignment with flex/gap on the wrapper, never with `height: 100%` on the card itself.

### Card icons must render from bundled data, not `<Icon>`
- **When**: 2026-11-04 - issue #310: passing bundled icon objects to `@iconify/react`'s `Icon` still produced `<span></span>` in the static build.
- **Why it matters**: `Icon` is a client-only component, so the SVG never reaches the SSG HTML and the site depends on `api.iconify.design` for card icons.
- **Rule**: Card icons resolve through `src/components/Card/icons.js` and render as inline `<svg>` via `CardIcon`. Add new `mdi:`/`game-icons:` names to that map; bundled sets must not call the Iconify API.

### Never use em dash
- **Rule**: Never use the em dash "—". Use plain dash "-" instead.

### Use Markdown image syntax, not `<img>` tags, in MDX
- **When**: 2026-11-05 - issue #322, the pipeline illustration used a raw `<img src="/img/..." style={{...}}>` tag in MDX.
- **Why it matters**: Raw `<img>` tags in MDX do not render reliably in the built site. Markdown `![alt](/img/file.svg)` is processed by Docusaurus, which adds lazy loading, decoding, intrinsic dimensions and responsive max-width.
- **Rule**: In MDX, reference images as `![alt text](/img/file.svg)` with the asset in `static/img/`. Never use a raw `<img>` tag.

### Never auto-add agent co-author to commits
- **Rule**: When writing commit messages, NEVER auto-add your agent name as co-author.

### Escape `$` in prose prices, MDX reads a pair as LaTeX
- **When**: 2026-11-08 - `jev-decision-model.md` had `$42 per billion input tokens, $0.042 per million`; remark-math rendered it as an equation, so the live page showed garbled math and the build still passed.
- **Why it matters**: `remarkMath` + `rehypeKatex` are enabled in `docusaurus.config.js`. Two `$` on one line is math, and a bad equation is a silent rendering bug, not a build error.
- **Rule**: Escape currency as `\$42` (or use an inline code span) whenever a line has two or more `$` before digits. `task check` runs `scripts/check-math-dollars.mjs` to catch this.

### The swizzled Mermaid component must be keyed on the colour mode
- **When**: 2026-11-21 - with an unkeyed renderer, dark mode showed 1 of 3 diagrams on the microservices page and the rest resolved to an empty SVG.
- **Why it matters**: Docusaurus hydrates as light and then flips to dark, so the renderer re-runs its effect with the same mermaid id while the first render is still in flight; the two collide and one returns an empty SVG. Light mode never flips, so the bug only shows in dark.
- **Rule**: Keep `key={colorMode}` on the renderer inside `src/theme/Mermaid/index.js`, and always test a Mermaid change in dark mode.

### Wrap a slash-joined pair in one code span, not two
- **When**: 2026-11-29 - wrote `templ`/`gomponents` in a comparison table; the user asked twice for the whole `templ/gomponents` in code format.
- **Why it matters**: Backticks around each side leave the `/` in prose font, so the pair renders as two chips with a gap instead of one unit.
- **Rule**: When both terms of an "or" are code, span the slash too: `templ/gomponents`, never `templ`/`gomponents`.

### Never infer Algolia index contents from a plain query count
- **When**: 2026-12-07 - issue #411, `nbHits` said 3,269 and I built a dedupe into the indexer; the index actually stores 8,507 records and the query API returns one hit per group because `distinct` is on.
- **Why it matters**: `nbHits` is post-dedup, so any before/after comparison of a `replaceAllObjects` run is wrong by a factor of two if it uses a plain query.
- **Rule**: Compare index contents with `"distinct": false` in the query, and never infer storage or add dedupe from `nbHits` alone.

### `replaceAllObjects` returns before the index swap finishes
- **When**: 2026-12-07 - the indexer printed "Push done, 8577 records" and the live index still answered with the old 8,507 records; a `<index>_tmp_*` copy existed, and the swap completed about 30 s later.
- **Why it matters**: a green CI step does not mean the index is live, so checking the count immediately after a run reports a false failure, or hides a real one.
- **Rule**: After `replaceAllObjects`, re-check `entries` with `"distinct": false` until the temporary index is gone before concluding anything, and never treat the printed success line as proof the swap landed.

### Summarize source docs instead of copying the README
- **When**: 2026-12-21 - the Deployah article mirrored the project README's feature list, defaults table and command table almost verbatim.
- **Why it matters**: copied docs are long, go stale, and duplicate the upstream README instead of explaining the tool.
- **Rule**: Write articles in original prose, condense features, defaults and commands, cut anything that does not help explain the tool, and finish with both a technical writer pass and an SME pass against primary sources.

## Build/Lint/Test Commands

### Core Operations
- `yarn start` or `make start`: Start development server.
- `yarn build` or `make build`: Production build (to `./build`).
- `yarn clear`: Clear Docusaurus cache if experiencing build issues.

### Quality Checks
- `task check`: Run Docusaurus MDX checker (crucial for verifying MDX syntax).
- `task test:pages -- <files>`: Test changed pages load via lightpanda CDP (HTTP 200, no JS errors).
- `task test:perf`: Run `unlighthouse` web performance test.
- `task test:links`: Check for broken links in the build directory.

### PR Workflow
- `task pr:workflow --title "feat(scope): description"`: Automate PR creation workflow.
  - Steps: MDX check → Create branch → Commit → Push → Create PR → Watch checks
  - Options:
    - `ENRUG=true`: Include AI dashboard enrichment step
    - `BRANCH=name`: Specify custom branch name
    - `BODY="description"`: PR body text
    - `NOCHECK=true`: Skip MDX validation
    - `DRYRUN=true`: Preview commits without executing
  - Example: `task pr:workflow --title "feat(prompt-library): add new article" --enrich`
  - Auto-commit mode: Omit `--title` to auto-generate commits from changed files

### Manual PR Workflow (when `task pr:workflow` is not used)
1. `git checkout -b feat/<scope>` from master
2. Stage and commit: `git add -A && git commit -m "feat(scope): desc\n\n- bullet points"`
3. Push: `git push -u origin feat/<scope>`
4. Create PR: `gh pr create --title "..." --body "..."`
5. Watch checks: `gh pr checks <number> --watch`
6. If broken links fail (common with Card hrefs):
   - Card `<Card href>` resolves from **page URL** (with trailing slash), not file system
   - Use absolute path `/docs/...` for cross-section Card hrefs (e.g., linking from `comparatives/` to `Security/`)
   - Markdown links `[text](path.md)` resolve from **file system** — use relative `../` paths
   - Amend: `git add -A && git commit --amend --no-edit && git push --force-with-lease`
7. Wait for user confirmation before `gh pr merge --squash`

### Git Commit Messages
Follow **Conventional Commits** format. Every commit has a **short subject** and optional **long body**.

**Subject line (short)**: `type(scope): description`
- Max 50 characters
- Use imperative mood ("add" not "added")
- No period at end

**Body (long)**: Blank line after subject, then bullet points
- Each bullet starts with `- ` and describes one change
- Wrap at 72 characters
- Explain **what** and **why**, not how

**Examples**:
```
feat(prompt-library): add self-learn prompt article

- Add Boris Cherny's self-learning prompt technique
- Include YouTube video reference
- Update AI dashboard tools cache
```

```
docs(k8s): add dedicated k9s article

- Add new article covering k9s terminal UI for Kubernetes
- Include installation and configuration steps
- Add screenshots for key features
```

**Types**: `feat`, `docs`, `chore`, `fix`, `refactor`, `style`, `test`
**Scopes**: `prompt-library`, `tools`, `mcps`, `workflows`, `dnd`, `homelab`, `components`, `ai-dashboard`, `chars`, `scripts`, `blog`, `tutorial`

### Running a "Single Test"
The project has no unit test framework (Jest/Vitest). To test components:
1. Create a page in `src/pages/` (e.g., `src/pages/test-feature.js`) that imports the component.
2. Do NOT prefix the name with `_`: Docusaurus excludes `**/_*.{js,jsx,ts,tsx,md,mdx}` (GlobExcludeDefault), so an underscore file gets no route.
3. Run `yarn start` and navigate to the page manually, then delete the page.

## Code Style Guidelines

### 1. Imports Order
1. React imports
2. External libraries (`lodash`, `clsx`, etc.)
3. Docusaurus/theme imports (`@docusaurus/...`, `@theme/...`)
4. Local components and modules
5. CSS module imports

```javascript
import React, { useState } from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import StatBlock from '../StatBlock/StatBlock';
import styles from './Component.module.css';
```

### 2. React Components
See [src/components/AGENTS.md](file:///Users/sdelrio/github/sdelrio/golden-forest/src/components/AGENTS.md) for detailed architecture, folder structure, and component-specific guidelines.

- Use **function components** with React 19 hooks.
- Destructure props in the signature with defaults.
- Wrap browser-dependent logic in `BrowserOnly`.

### 3. Naming Conventions
- **Components**: PascalCase (e.g., `XmlChar.js`).
- **Directories**: PascalCase for multi-file components (e.g., `src/components/XmlChar/`).
- **Utility Files**: camelCase (e.g., `utils.js`).
- **CSS Modules**: camelCase for class names (e.g., `.statHeader`).
- **Constants**: UPPER_SNAKE_CASE.

### 4. CSS & Styling
- Use **CSS Modules** (`*.module.css`) for scoped styles.
- Leverage Docusaurus Infima CSS variables (e.g., `--ifm-color-primary`).
- Use `clsx()` for conditional classes.

### 5. Types & Documentation
- **No TypeScript**: Use JSDoc for type hints where clarity is needed.
- Documentation is written in **MDX** (Markdown + JSX).
- Mermaid diagrams are supported via `mermaid` code blocks.

### 6. Mermaid TreeView Dark Mode (Temporary Override)
TreeView-beta hardcodes `labelColor: 'black'` and `lineColor: 'black'` in `styles.ts`, ignoring Mermaid's `themeVariables`. CSS overrides with `!important` in `src/css/mermaid.css` adapt it to Docusaurus dark mode (needed because mermaid injects `<style>` inside SVG `<defs>`). **Pending review** when Mermaid upgrades or treeView leaves beta and inherits theme properly.

### 6b. Mermaid Diagrams Are Themed Globally
Diagram colours belong to `src/theme/mermaidTheme.js` (swapped per mode by `src/theme/Mermaid/index.js`), layout and the `plain` / `external` / `highlight` hooks to `src/css/mermaid.css`. Articles carry no `classDef` fills, no `style` statements, no `linkStyle` strokes and no `%%{init:%%}` theme overrides; they use only the `plain` / `external` / `highlight` hooks - see DESIGN.md, "Signature: Ink Plate".

### 7. Mermaid `useMaxWidth` and Sizing
Mermaid diagrams default to `useMaxWidth: true` in their per-diagram config (e.g., `radar.useMaxWidth: true`). This caps the SVG at its internal resolution and prevents it from filling wider containers. To make a diagram scale to its container:
- Set `useMaxWidth: false` in `mermaid.initialize({ radar: { useMaxWidth: false, width: N, height: N } })`
- Apply CSS: `svg { width: 100% !important; height: auto !important; }` on the `.docusaurus-mermaid-container > svg` selector
- This pattern applies to `radar`, `xychart`, and any diagram type where the default 600px width is too narrow.

### 7. Error Handling
- Use React state to manage loading and error states for asynchronous data (like fetching XML).
- Provide meaningful fallbacks for missing assets or failed fetches.

### 8. Theme Transition Animation
The dark/light mode toggle uses the **View Transitions API** for a circular-mask reveal animation, implemented via a Docusaurus `clientModules` plugin (no component swizzle required).

- **JS**: `src/client/theme-transition.js` — intercepts clicks on the toggle button in the capturing phase, wraps the theme change in `document.startViewTransition()`. Falls back to instant toggle on unsupported browsers.
- **CSS**: `src/css/custom.css` — defines `::view-transition-old/new(root)` pseudo-elements with a `clip-path: circle()` reveal that expands from center to `150%`, plus the `--expo-out` timing function.
- **Config**: `clientModules` array in `docusaurus.config.js` registers the client module.
- **Why clientModules, not swizzle?** Avoids copying the full `ColorModeToggle` component from `@docusaurus/theme-classic`, so the project stays current with Docusaurus updates automatically.
- **Reference**: [rudrodip/theme-toggle-effect](https://github.com/rudrodip/theme-toggle-effect)

## Data & Project Structure
- **Content**: `docs/`, `blog/`, and `tutorial/` contain MDX files.
- **MCP Servers**: `docs/Develop-Code/AI-Development/MCPs/` contains articles about MCP server tools (e.g., `cve-mcp-server.md`).
- **Components**: `src/components/` (See [AGENTS.md](file:///Users/sdelrio/github/sdelrio/golden-forest/src/components/AGENTS.md)) and `src/theme/`.
- **Client Modules**: `src/client/` contains Docusaurus client modules that run on every page load (e.g., `theme-transition.js` for View Transitions API animation). **Important**: `clientModules` only dispatch lifecycle hooks (`onRouteDidUpdate`, etc.) — they do **not** auto-call a default export. Code that must run at page load (event listeners, global patches) must be written at **top level** of the module, not inside an exported function. Guard with `typeof document !== 'undefined'` for SSR safety.
- **Static Assets**: `static/fg/chars/` contains XML character data for the D&D tools.
- **Agent Memory**: `memory/` — Persistent memory for agents. Load `memory/MEMORY.md` every session for the index. Feature tracking, decisions, and project context live here. See [memory/MEMORY.md](memory/MEMORY.md).
- **Memory Job References**: When referencing jobs from `memory/MEMORY.md` in PR descriptions, commit messages, or comments, use the format `<number>.` (e.g., `9.`) — **never** `#<number>` (e.g., not `#9`). GitHub auto-links `#N` to issues/PRs, creating false references.
- **AI Dashboard**: Any new article under `docs/Develop-Code/AI-Development/` **must** also be added to `static/ai-dashboard/tools.json`. Use `jq`-based scripts (not raw file editing):
  - `./scripts/ai-dashboard-add.sh '<json>'` - Add a new entry (validates, deduplicates, sorts by id)
  - `./scripts/ai-dashboard-update.sh <id> <field> <value>` - Update a field by tool id
  - `./scripts/ai-dashboard-validate.sh` - Validate structure (required fields, unique ids, valid categories)
  - `./scripts/ai-dashboard-list.sh [category|id]` - List tools or show one entry
  - Schema: `static/ai-dashboard/tools-schema.json`
  - After adding/updating, run `task ai-dashboard:enrich` to regenerate `tools-enriched.json`.
- **Docs Tags**: Every article under `docs/` carries 1 to 4 `tags:` frontmatter values, all drawn from `scripts/tags-vocabulary.json` (`topics` plus curated `tools`). Tags are lowercase, kebab-case, no spaces, no plurals, no version numbers. Adding a tag to the vocabulary is a deliberate PR. `task check-tags` (also run by `task check`) fails on a missing tag, more than 4 tags, or an unknown tag.
- **Temp files**: All scripts must use `tmp/` at the repo root (not `/tmp`). Create with `mkdir -p "$REPO_ROOT/tmp"`. This directory is gitignored.
- **Algolia Search**: See [ALGOLIA.md](file:///Users/sdelrio/github/sdelrio/golden-forest/ALGOLIA.md) for the indexer, record shape, and record count analysis. Indexer: `scripts/algolia-index.mjs`.
- **Git**: Use **Conventional Commits** (`feat(scope): desc`, `fix: desc`, `docs: desc`).
- **PR Descriptions**: Do not wrap filenames or code in backticks inside bold markers — GitHub strips backticks inside `**`, leaving empty `****`. Use bold plain text filenames instead (e.g., `**.cursorrules**`, not `**`.cursorrules`**`).

## Character Index (`static/fg/chars/index.json`)
- Generated from `scripts/build-char-index.py` (scans all .xml in `static/fg/chars/`).
- Rebuild with: `task chars:buildindex`.
- Schema per entry: `{ filename, name, race, classes: string[], level: int|null }`.
- Consumed by `src/components/CharSearch/CharSearch.js`: responsive card grid (2 columns ≥520px, 1 column on mobile). Each card shows name + inline class+level+race via `.cardMeta` layout.

## Skill Invocation via Subagents

Skills that produce substantial output (articles, large code blocks) should be invoked via `task()` subagent, not `skill()` injection, to keep the main conversation context clean.

### write-article

When the user asks to write, update, or refactor an article under `/docs` or `/tutorial`:

1. **Invoke `task`** with `subagent_type="general"` and this prompt:

```
You are writing a Docusaurus MDX article for The Golden Forest digital garden.

STEPS:
1. Read the skill file at .agents/skills/write-article/SKILL.md — follow ALL its guidelines.
2. Read the 4 templates at .agents/skills/write-article/resources/templates/ for structure reference.
3. Determine the target folder under /docs/ based on content domain.
4. Draft and write the article to the appropriate location.
5. Run `task check` to validate MDX syntax. Fix any errors.

USER REQUEST: {user_request}

Return: file path written, number of sections, components imported, and any warnings.
```

2. **Do NOT use `skill(name="write-article")` directly** — it injects ~12KB into context.
3. For follow-up edits, invoke a new task with the file path and corrections.

## /job-prepare Workflow (Required Steps)
When executing `/job-prepare <number>`, complete ALL steps in order — do not skip any:
1. **Plan** — Research and present the implementation plan
2. **Branch** — `git checkout -b feat/<scope>` from master
3. **Implement** — Make the changes
4. **Test** — `task check` (MDX validation) and verify no regressions
5. **Commit** — `git commit -m "feat(scope): desc"`
6. **Review Gate** — STOP here and ask the user to review the diff before pushing. Do NOT proceed to push or PR without explicit user approval.
7. **Push** — `git push -u origin <branch>`
8. **PR** — `gh pr create` with title and body

Skipping steps (especially branch, test, commit, push, PR) violates the workflow.

## AI Rules Integration
- **Copilot**: `.github/copilot-instructions.md` designates this file as the source of truth.
- **Cursor**: `.cursorrules` — hybrid file with redirect to `AGENTS.md` + inline summary of key conventions.
- **Broken Links**: `onBrokenLinks: 'throw'` is enabled; always verify internal links.
- **Anchor Links**: Use relative sibling format for component links (e.g., `<Card href="my-page#section-id" />` or `href="my-page/sub-item/path/to/page"`). Example: `<Card href="DnD/XmlTest" />`. When linking from an index file (e.g., `index.mdx`), always include the folder name in the path.
- **Card href vs Markdown Links (Critical)**: With `trailingSlash: true`, `<Card href>` resolves relative to the **page URL**, not the file system. The Card component also auto-prepends `../` to relative hrefs (unless they already start with `../`). Markdown links with `.md`/`.mdx` extension resolve from the **file system** instead.
  - **Card hrefs**: Calculate the path from the page's URL, accounting for the auto-prepend. From `comparatives/page/`, a link to `Skills-and-Agents/tool` needs `../../Skills-and-Agents/tool` (two levels up to `AI-Development/`). Using `../` only goes up one level (to `comparatives/`).
  - **Markdown links** (`[text](path.md)`): Use file-system-relative paths. From `comparatives/page.md`, `../Tools/tool.md` correctly resolves to `AI-Development/Tools/tool.md`.
- **MDX Character Escaping (Critical)**: The `<` and `>` characters are reserved for JSX/MDX tags. When writing regular text that contains these characters (e.g., `<200ms`, `Array<string>`, `<div>`), you **MUST** escape them as HTML entities only if they are **outside** markdown code blocks (` ` or ` ``` `):
  - `<` → `&lt;`
  - `>` → `&gt;`


## Agent skills

### Issue tracker

Issues live in GitHub Issues (uses `gh` CLI). See `.agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `.agents/triage-labels.md`.

### Domain docs

Single-context layout at `.agents/` (CONTEXT.md + ADRs). See `.agents/domain.md`.
