---
title: "Reverse API Engineer"
description: "Guide to Reverse API Engineer (rae), a local CLI that captures browser traffic and uses an AI agent to generate a runnable API client in ten languages, including when to use it, failure modes and alternatives."
tags: [ai, agents, tooling, web-scraping]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Card from '@site/src/components/Card/Card';
import CardGroup from '@site/src/components/Card/CardGroup';
import Accordion from '@site/src/components/Accordion/Accordion';
import Steps from '@site/src/components/Steps/Steps';
import Step from '@site/src/components/Steps/Step';

# Reverse API Engineer: Turn Browser Traffic into an API Client

Many websites have no public API, yet their frontend fetches structured data from private JSON endpoints. **Reverse API Engineer** (short name `rae`, installed as `reverse-api-engineer`) records those requests while a person or an AI agent browses, asks a coding agent to determine which calls matter, and writes a runnable client in Python, TypeScript, Go or seven other languages. It then executes the client against the live site and reports whether the data actually came back.

It is a local CLI under the MIT license, written in Python and maintained by kalil0321. Unlike a scraping framework, its output is source code you own: a client file, a README with permission and rate-limit guidance, and an optional CLI or MCP server. The generated client is plain code and needs no browser at runtime, though endpoints may still require session credentials, anti-bot libraries or a token computed by the page.

## How It Works

rae separates capture from code generation, so the same browser recording can be reused later.

```mermaid
flowchart TB
    subgraph User["Developer"]
        Prompt["Goal and URL"]
        Review["Review and run client"]
    end

    subgraph Capture["Capture Layer"]
        AgentBrowser["Agent mode<br/>chrome-mcp, auto, agent-browser"]
        ManualBrowser["Manual mode<br/>your Chrome"]
        HAR["recorded.har<br/>when provider saves traffic"]
    end

    subgraph Generate["Generation Layer"]
        Agent["Coding agent<br/>Claude, Codex, Cursor, OpenCode..."]
        Client["api_client.* + README.md"]
        Extras["optional cli.* / mcp_server.*"]
    end

    Prompt --> AgentBrowser
    Prompt --> ManualBrowser
    AgentBrowser --> HAR
    ManualBrowser --> HAR
    HAR --> Agent
    AgentBrowser --> Agent
    Agent --> Client
    Agent --> Extras
    Client --> Review
```

<Steps>
  <Step title="Capture">
    rae opens a browser and follows the goal you typed, either letting an agent navigate or letting you click through the flow manually. Every relevant HTTP request is recorded.
  </Step>
  <Step title="Generate">
    The selected model inspects the recording, identifies the data endpoints, and writes a client plus README into the output folder.
  </Step>
  <Step title="Verify">
    rae runs the client, checks returned values and, in the JSON result, reports coverage warnings such as missing pagination or empty fields.
  </Step>
  <Step title="Reuse or repair">
    With a saved HAR you can run `engineer` to change the client or rewrite it in another language without browsing again.
  </Step>
</Steps>

## Modes

| Mode | What it does | Browser and recording | Best for |
| --- | --- | --- | --- |
| `agent` (default) | An agent browses from a prompt and URL. | `chrome-mcp` uses your Chrome with no HAR; `auto` uses Playwright and saves a HAR; `agent-browser` uses Vercel's CLI and saves a HAR when asked. | Public sites and simple one-sentence goals. |
| `manual` | You browse while rae records. Switch with `Shift+Tab`. | Your installed Chrome (dedicated `rae` profile or a window of your own). Always saves a recording. | Signed-in sites, 2FA, captchas or a precise click path. |
| `engineer` | Edits or regenerates a client from an existing recording. | Uses the saved HAR. | Iterating on fields, pagination or output language. |

The default browser provider is `chrome-mcp`, which drives your real Chrome profile. That makes signed-in sites work, but it **does not save a HAR**, so `engineer` cannot reuse those runs (you can still continue the conversation with `/resume`). If you expect to iterate on the capture itself, set `agent_provider` to `auto` in `/settings` before the first run.

## Installation and Setup

rae needs Python 3.11 or later. macOS on Apple silicon and Linux are supported; 64-bit Windows is best effort, and Intel Macs are not supported.

<Tabs groupId="package-manager">
  <TabItem value="uv" label="uv" default>
    ```bash
    uv tool install reverse-api-engineer
    ```
  </TabItem>
  <TabItem value="pip" label="pip">
    ```bash
    pip install reverse-api-engineer
    ```
  </TabItem>
</Tabs>

Then confirm the environment before spending tokens:

```bash
reverse-api-engineer agent --headless --dry-run -u https://example.com/jobs \
  -p "All open jobs with title, location and link"
```

### Prerequisites

- **An agent backend.** Claude is the default and uses your Claude Code sign-in or `ANTHROPIC_API_KEY`. Codex, Copilot, Cursor, OpenCode, Hermes, Antigravity CLI and the Antigravity SDK are selectable in `/settings`; Codex, Copilot and the Antigravity SDK require optional extras, and Hermes can only revise an existing recording rather than capture a new one.
- **Node.js 20.19 or later with `npm`** for agent mode, because the browser tooling is launched over MCP through `npx`. The Cursor SDK needs Node.js 22.13+, and a sandboxed OpenCode server needs 22.12+.
- **Chrome 146 or later** for a visible `chrome-mcp` run, with Chrome left running and remote debugging enabled at `chrome://inspect/#remote-debugging`. Add `--headless` to launch a separate browser with no setup and no logged-in sessions.
- **Playwright Chromium** only when Chrome is missing and you use manual mode; install the `[manual]` extra (with `uv tool`, add `--with-executables-from playwright`) and run `playwright install chromium`.

## Quick Start

<Steps>
  <Step title="Start a session">
    ```bash
    reverse-api-engineer
    ```
  </Step>
  <Step title="Describe the data">
    State the fields and scope rather than the clicks: "all open jobs, with title, team, location and link, every page".
  </Step>
  <Step title="Let it capture and generate">
    For a headless run without the interactive UI:

    ```bash
    reverse-api-engineer agent --headless \
      -u https://example.com/jobs \
      -p "All open jobs with title, location and link, every page"
    ```
  </Step>
  <Step title="Inspect the result">
    The answer ends with the client folder, usually `~/.reverse-api/runs/scripts/<run_id>/`. Read `api_client.py` (or the file for your chosen language) and its README before running it.
  </Step>
  <Step title="Run and compare later">
    ```bash
    reverse-api-engineer run <run_id> --file api_client.py
    reverse-api-engineer check <run_id> --file api_client.py
    ```

    `check` saves the first successful answer as a baseline and compares later runs against it.
  </Step>
</Steps>

### Output Languages and Extras

Clients can be generated in Python (default), JavaScript, TypeScript, Go, Java, C#, PHP, Ruby, C or PowerShell. For Python, JavaScript and TypeScript, `/settings` can also request a `cli.*` wrapper or an `mcp_server.*` wrapper. The runner expects the language's toolchain to be installed before `run` is used; C also needs a POSIX toolchain with libcurl headers, PowerShell needs `pwsh` 7+, and Java and PowerShell reject extra arguments from the runner.

## Using It from Scripts and Coding Agents

`agent`, `engineer` and `run` support `--json` for one result object and `--json-stream` for NDJSON progress events. Exit codes distinguish a failed run (`1`) from misuse (`2`). Useful commands for automation:

| Command | Purpose |
| --- | --- |
| `list --json` | Find saved runs by prompt, model or mode. |
| `show --json` | Inspect the latest or a specific run, including paths and HAR count. |
| `batch sites.txt -p "..." --parallel 4` | Run the same goal across many sites, with per-job outcomes and optional shared budget. |
| `check <run_id> --json` | Save a baseline on first use, then flag missing items or fields; `--accept` saves an expected change. |
| `purge --older-than 30` | Remove old recordings, conversations and optionally generated clients. |

rae also ships a project skill for coding assistants, so Claude Code, Codex, Cursor or OpenCode can find existing clients and drive the CLI themselves:

```bash
npx skills add kalil0321/reverse-api-engineer
```

## When to Use It

- **An internal or vendor site has no API**, but the browser clearly loads JSON for its tables, jobs, stock, schedules or dashboards.
- **You want a maintainable typed client**, not a one-off scraping script: generated clients read credentials from `.env` and can be reviewed, committed and extended.
- **You need repeatable extraction across many sites**, using `batch` for parallel runs with shared budgets and resumable results.
- **You want to notice when a site changes**, using `check` to compare the shape and values of the client output over time.
- **You need an MCP server or CLI around a private endpoint**, without writing the wrapper by hand.

## When Not to Use It

- **An official API or SDK already covers the data.** Use it first; it is supported, stable and usually allowed by the terms.
- **The site's terms, robots.txt or the law prohibit this access.** The generated README records what robots.txt says about the endpoints the client calls, but confirming permission is your responsibility. This is not a tool for bypassing authorization or scraping private data.
- **The site relies on captchas, 2FA or aggressive bot detection.** rae does not try to defeat them. Capture the signed-in flow yourself in manual mode instead.
- **You need zero-LLM, deterministic scraping.** A direct HTTP or browser scraper such as [Scrapling](scrapling.md) is cheaper and simpler.
- **You only need rendered HTML text, or the page has no JSON behind it.** There is no private data feed to recover, and parsing markup is better left to a scraper.
- **You need production guarantees or SLAs.** This is a local beta-stage tool whose output is model-written code and still needs review.

## Speed, Cost and Limits

Every run is an agent session, so latency and cost depend on model choice, page count and how long you browse. The project's own demo turns Steam's top-100 chart page into a client in about `1m 02s` for `$0.11`; treat those numbers as illustrative, not a benchmark.

Practical ways to keep runs fast and cheap:

- Keep recordings short. Show one search, the next page and one detail item instead of wandering through the site.
- Use manual mode for authenticated flows so the agent does not spend turns guessing logins.
- Preview with `--dry-run`, set `--max-cost` per run, and cap `--max-total-cost` for batch jobs. Claude and OpenCode enforce these limits, though an in-flight call can overshoot; other SDKs refuse cost flags before starting.
- Choose a lower `--effort` or a smaller model for straightforward endpoints; use a stronger model for paginated or authenticated APIs.
- Reuse a saved HAR with `engineer` instead of capturing again.

Known limits to plan around:

- `chrome-mcp` saves no HAR, so `engineer` refuses those runs. Use `auto` or manual mode when you want to iterate.
- Hidden credential masking is best effort. It is off with the `agent-browser` provider and when a remote OpenCode server starts the browser, and it misses some SDK and command-output paths. Prompts, page content and screenshots can still expose secrets, so use a test account and keep `.env`, HAR and message files private.
- Sessions expire. A client that hardcodes or caches cookies will fail later; regenerate or make it read fresh credentials.
- `--sandbox` covers generation only; later `run` and `check` executions happen outside the sandbox. Sandboxed runs require the Claude or OpenCode SDK on macOS, Linux or WSL, with limited language and browser combinations.
- **Isolated engineering** (`--isolated` or `"isolated": true`) builds a client from a saved HAR with only a local Ollama model and no agent tools; it works with `engineer` alone and refuses capture, `run`, `check` and batch. The model sees a summary of the requests, not the raw HAR, though route names and JSON keys can still contain personal data.

## Issues and Fixes

<Accordion title="Common failure modes and what to try">

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| `chrome-mcp:auto-connect` error | Chrome is closed, too old or remote debugging is off. | Open Chrome 146+, enable `chrome://inspect/#remote-debugging`, accept the connection prompt when the run starts, or add `--headless` for public sites. |
| Headed run ends quickly without a client | Chrome's connection prompt went unanswered. | Watch Chrome and accept the prompt, then rerun. |
| `engineer` exits `2` with "captured with chrome-mcp" | That provider keeps no HAR. | Continue the conversation with `/resume`, rerun `agent` with a sharper goal, or set `agent_provider` to `auto` for future captures. |
| `node` or `npx` not found | Node.js is missing or older than 20.19. | Install Node.js 20.19+ and confirm it is on `PATH`. |
| `config_invalid` | Bad value in `~/.reverse-api/config.json`, or an unknown SDK/provider. | Run `agent --dry-run` to find the named setting and correct it in `/settings`. |
| `secret_in_output` | A generated file contains a literal credential outside `.env`. | Move it into `.env` and rerun `engineer` with "read it from .env", or edit the client manually. |
| `budget_exceeded` | `--max-cost` was reached, possibly leaving an unfinished client. | Inspect `script_path`, narrow the goal or raise the limit. |
| Client runs but returns empty or wrong data | Missing endpoint, wrong pagination, or UI-only state. | Read `report.endpoints`, `report.sample` and `warnings`; rerun with a goal that exercises page 2, or use `engineer`. |
| Auth works once, then fails | Captured cookies or tokens expired. | Regenerate the client or change it to read fresh credentials from the environment. |
| Site shows a captcha, 2FA or device check | Automated browsing is blocked. | Do not bypass. Capture the flow in manual mode with your own browser, then refine the client with `engineer` if needed. |
| `check` fails or refuses | Output is not JSON, isolation is on, or the arguments changed so a new baseline starts. | Make the client print only JSON, keep arguments identical to reuse the baseline, or disable isolation for checks. |
| Run stalls after closing the browser | Older `rae-playwright-mcp` on Node 26. | Fetch the current MCP release or upgrade rae. |

</Accordion>

## Alternatives

- **Official or partner API**: always the first choice when it exists and covers your fields.
- **Scrapling**: Python scraping framework with HTTP, stealth browser fetchers and adaptive selectors. Better when you want to extract rendered HTML or Markdown and control the parsing yourself.
- **Playwright or requests scripts**: a few dozen lines of code may be enough for one stable endpoint and no LLM cost.
- **Manual reverse engineering plus curl**: for a single GET request, copy it from DevTools and skip the tool entirely.

<CardGroup cols={2}>
  <Card title="Scrapling" icon="mdi:spider-web" href="scrapling">
    Self-healing Python scraping framework for HTTP and rendered pages.
  </Card>
  <Card title="Headless Browser Comparison" icon="mdi:web" href="../../comparatives/headless-browser">
    How Lightpanda, Obscura and other browser engines fit into extraction pipelines.
  </Card>
</CardGroup>

## References

- [Official Documentation](https://reverseapi.dev/docs/) - Modes, CLI reference, configuration and troubleshooting.
- [Quick Start](https://reverseapi.dev/docs/quick-start/) - Step-by-step first run.
- [GitHub Repository](https://github.com/kalil0321/reverse-api-engineer) - Source, examples, changelog and issue tracker.
- [PyPI Package](https://pypi.org/project/reverse-api-engineer/) - Installation metadata and release history.
- [Project Website](https://reverseapi.dev/) - Overview, demos and hosted-cloud interest form.
- [Coding Agent Skill](https://github.com/kalil0321/reverse-api-engineer/tree/main/skills/reverse-api-engineer) - Instructions for driving rae from an AI assistant.
- [Better Stack: They Wouldn't Give Me an API, So I Took It Instead](https://youtu.be/9WFBhUnXikQ) - Walkthrough that introduced the tool.
