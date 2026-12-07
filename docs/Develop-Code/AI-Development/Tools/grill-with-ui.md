---
title: "grill-with-ui: Grilling Design Interview in the Browser"
description: "grill-with-ui is an agent-agnostic skill that runs a grilling design interview on a local browser page: lettered options, a recommendation per question, discussion threads, a Send to Agent button and a design doc at the end."
tags: [agents, skills, productivity, ai]
---

import Card from '@site/src/components/Card/Card';
import CardGroup from '@site/src/components/Card/CardGroup';
import Steps from '@site/src/components/Steps/Steps';
import Step from '@site/src/components/Steps/Step';

# grill-with-ui: Grilling Design Interview in the Browser

grill-with-ui is a skill for coding agents that moves a grilling design interview out of the terminal and onto a local browser page. The agent asks its questions as cards, each with lettered options and a highlighted recommendation. You answer in any order, defer or reopen questions, discuss any single one in its own thread without losing the rest of the session, and press **Send to Agent** to ship everything you staged as one turn. When the interview ends, the agent writes an exhaustive design doc for the topic.

It is a fork of Matt Pocock's [`grill-me`](https://github.com/mattpocock/skills/tree/main/skills/productivity/grill-me), the terminal grilling skill covered in [Matt Pocock's Skills](../Workflows/matpocock.md). The interview method is unchanged: walk the design tree one frontier at a time until every branch is settled. The fork changes where the decisions get made, how much a round tells you about your own attention, and what you keep afterwards:

- **Browser page instead of chat.** Cards hold the questions, state survives a reload, and one Send ships every staged answer as a single turn.
- **Importance levels.** Skim, Check, Decide carefully or Your call, rated per question with a reason.
- **Per-question threads.** A follow-up stays with its question instead of hijacking the rest of the session.
- **Explore deeper and Visualize.** A pros and cons table for one question, and a prototype or diagram of the design so far.
- **A design doc, not a chat summary.** Terms, locked decisions, rejected options and open threads.
- **Agent-agnostic packaging.** One `SKILL.md`, one Node script and one page.

## Why Move the Interview Out of the Terminal

A grilling session is a long conversation with many short turns, and a terminal is a bad place to keep one:

- **Scrollback is not a decision log.** Answers pile up in one wall of text, so recovering "what did we settle in question 4" means scrolling up and reading.
- **One answer per turn is wasteful.** Answers to five questions cost five user turns and five agent replies, each re-reading the transcript.
- **Every question looks equally important.** Nothing in the terminal tells you which decision deserves ten minutes and which one you can skim.
- **Text-only design review fails on UI.** "Move the panel to the right third" is much easier to judge from a picture than from a paragraph.
- **The temptation is to accept the recommendation.** When the earlier decisions are hard to find, the fastest way forward is to stop thinking and click yes to whatever the agent proposed.

grill-with-ui fixes those five problems with a page that holds the state of the interview, so the terminal only carries the events that matter.

## The Loop

The page is a view over files. The agent owns the interview state, the page owns the events, and neither writes the other's file.

```mermaid
flowchart TB
    subgraph Browser["Browser (localhost)"]
        Page["Grill page<br/>(questions, threads, visual)"]
    end

    subgraph Session["Session folder (~/.grill-with-ui)"]
        State["state.json<br/>written by the agent via patch"]
        Events["events.jsonl<br/>one line per Send"]
        Visual["visual.html<br/>prototype or diagram"]
    end

    subgraph Agent["Coding agent"]
        Skill["SKILL.md<br/>interview method"]
    end

    Page -->|"Send N to Agent"| Events
    State -->|"polls"| Page
    Events -->|"Monitor event or wait"| Skill
    Skill -->|"node server.mjs patch<br/>merges, validates, swaps"| State
    Skill -.->|"subagent draw"| Visual
    Visual --> Page

    class Page highlight
    class Skill external
```

A turn of the loop looks like this: you answer or discuss some questions, press Send, the agent patches the state with your answers plus its replies and the next round of questions, and the page polls the new state into view. The agent does not re-read the whole state to make a small change, and it never has to hold the full interview in its context.

## What the Page Gives You

<CardGroup cols={2}>
  <Card title="Options With a Recommendation" icon="mdi:format-list-checks" href="https://github.com/jasonku09/grill-with-ui#use">
    Every question carries two to four lettered options and one highlighted recommendation with a paragraph explaining the trade-off and the weakest axis of the pick.
  </Card>
  <Card title="Importance Levels" icon="mdi:signal" href="https://github.com/jasonku09/grill-with-ui#use">
    Skim, Check, Decide carefully, or Your call, each with a one-line reason. Decide carefully and Your call sort to the top of the round.
  </Card>
  <Card title="Trade-off Chips" icon="mdi:traffic-light" href="https://github.com/jasonku09/grill-with-ui#use">
    Each option is rated good, mixed or poor on user experience, technical correctness, risk and cost, so the table reads at a glance.
  </Card>
  <Card title="Per-Question Threads" icon="mdi:comment-multiple" href="https://github.com/jasonku09/grill-with-ui#use">
    Ask a follow-up on one card without hijacking the rest. The thread reply comes back with the next Send, not as a separate conversation.
  </Card>
  <Card title="Explore Deeper" icon="mdi:table" href="https://github.com/jasonku09/grill-with-ui#use">
    One click sends the request immediately and returns a pros and cons table for that question's options, including honest cons for the recommendation.
  </Card>
  <Card title="Visualize" icon="mdi:palette" href="https://github.com/jasonku09/grill-with-ui#use">
    Draws the design so far: an interactive HTML prototype for a UI topic, an architecture or flow diagram otherwise, redrawable on feedback.
  </Card>
</CardGroup>

The interview is also stateful in ways a chat is not. Answers and typed drafts survive a page reload, **Defer** and **Reopen** move a question out of the way without losing it, and a question marked "Pick one or more" accepts any number of options. **Send N to Agent** (Cmd+Enter) ships staged answers together with any text left in discussion boxes, including questions you navigated away from. A free-text answer must be staged first, and the page warns you in the footer when it is still sitting in its box.

:::tip
The importance level is the cheapest part of the design. Read the level and the reason first, and spend your attention on the Decide carefully questions. A Your call question is pure taste, so the page shows the agent's lean and no ratings.
:::

## Visualize Is a Prototype, Not the App

**Visualize** asks the agent for one picture of the design so far. For a UI topic it is an interactive HTML prototype; when the topic changes an existing app, the prototype is drawn inside that app's real page and chrome, so it looks like what would ship. Undecided parts are drawn from the recommendations and marked "assumed".

The artifact is derived from the questions, never the other way round. A note in the visual's feedback thread redraws it and the redraw gets a version number and a one-line change note. A note that contradicts an answered question reopens that question instead of silently changing your answer. When later decisions change what the visual shows, it is marked **Out of date** and you click **Regenerate** yourself; ordinary turns never redraw it behind your back.

By default a subagent draws the file, which keeps hundreds of lines of markup out of the interview context. The **Use subagent** checkbox is remembered per grill. Untick it when the interview is over: the agent then draws inline, which is faster and puts the markup in its context.

## Install

The repository is a plain Agent Skills folder: `SKILL.md` plus one Node script and one page. Node 20 or newer is the only requirement, and there is nothing to build.

<Steps>
  <Step title="Clone the repository">
    ```bash
    git clone https://github.com/jasonku09/grill-with-ui ~/Projects/grill-with-ui
    ```
  </Step>
  <Step title="Link it into your agent's skills folder">
    ```bash
    ln -s ~/Projects/grill-with-ui ~/.claude/skills/grill-with-ui   # Claude Code, Cursor
    ln -s ~/Projects/grill-with-ui ~/.agents/skills/grill-with-ui   # Codex, Gemini CLI, Cursor, Copilot
    ```
    Copying the folder works too, at the cost of `git pull` as an update path.
  </Step>
  <Step title="Check the install">
    Run `/skills` in Codex or Gemini CLI, or the agent's skill picker. The description names the phrase "grill with ui", so plain language also triggers it.
  </Step>
</Steps>

Where each agent looks, and how to start a grill:

| Agent | User-level folder | Start a grill |
| :--- | :--- | :--- |
| Claude Code | `~/.claude/skills/` | `/grill-with-ui <topic>` |
| Codex (CLI, IDE) | `~/.agents/skills/` | `$grill-with-ui <topic>` |
| Gemini CLI | `~/.gemini/skills/` or `~/.agents/skills/` | say "grill with ui: " |
| Cursor | `~/.cursor/skills/` or `~/.agents/skills/` | `/grill-with-ui <topic>` in Agent chat |
| GitHub Copilot | `~/.copilot/skills/` or `~/.agents/skills/` | say "grill with ui: " |
| Any other agent that reads `SKILL.md` | its skills folder | say "grill with ui: " |

Project-level folders (`.claude/skills/`, `.agents/skills/`, `.github/skills/`) work the same way when you want a grill available to a whole repository.

:::warning
The agent needs a shell tool and Node 20 or newer. With no persistent Monitor tool it falls back to **wait mode**, which keeps the agent turn alive in a foreground `wait` loop. A harness that kills background processes, or a sandbox with no browser on the same machine, will break the loop until you work around it.
:::

## Use

<Steps>
  <Step title="Start with a topic">
    ```text
    /grill-with-ui a habit tracking app for two people
    ```
    The agent creates a session, opens the page in your browser and prints the URL too, for a headless or remote machine.
  </Step>
  <Step title="Answer the first round">
    Click an option (the recommendation is outlined), stage free text, or open a thread when the question needs a conversation. Use Defer on anything you cannot answer yet.
  </Step>
  <Step title="Send">
    Press **Send N to Agent** or Cmd+Enter. Your staged answers, discussion notes and visual feedback all go as one turn, and the next round of questions arrives with the reply.
  </Step>
  <Step title="Explore or visualize when a decision needs it">
    Use **Explore deeper** for a pros and cons table, and **Visualize** when the decision is about how the thing looks or flows.
  </Step>
  <Step title="Finish">
    **Finish grill** writes the design doc to the path shown in the header, `docs/<topic>-design.md` by default, and copies the final visual next to it as `docs/<topic>-visual.html`. You can type a different path in the terminal at any point.
  </Step>
</Steps>

To pick up an unfinished grill in the same project:

```text
/grill-with-ui resume
```

Sends you made while the agent was not listening are replayed on resume, and a tab you still have open reconnects by itself. The page shows **No agent is listening - sends will queue until it resumes** with a hollow amber dot when it can confirm the listener is gone.

## The Design Doc

Finish does not produce a summary of the chat. It writes an exhaustive document that a reader without access to the session could build from:

- a one-paragraph summary, linking the exported visual when there is one;
- **Terms**, each with the words to avoid for it;
- **Why**, the problem in your own words;
- **Locked decisions**, every durable choice with its ratings table, the chosen option in bold, and why each rejected option lost;
- **Routine choices**, one bullet each;
- **Verified facts**, anything the agent established by reading the codebase instead of asking;
- **Risks**, **Deferred** questions with what would reopen them, and **Open threads** that ended without a decision.

Importance levels stay out of the doc on purpose. They are about where your attention went, not about what was decided.

## Under the Hood

The whole thing is one Node script and one HTML file, with no dependencies and no build step, and it is deliberately small:

- `state.json` belongs to the agent and is changed **only** through `node server.mjs patch`, a small JSON patch that the script merges, validates and writes atomically. A whole-file rewrite would pull the entire state, about 60 KB or some 15,000 tokens after twenty sends, back into the agent's context on every turn.
- `events.jsonl` belongs to the page, one line per Send. The server that serves the page is the same process whose output the agent listens to.
- `visual.html` is the prototype or diagram, served at `/visual` and drawn by a subagent by default.
- Sessions live outside your repo in `~/.grill-with-ui/sessions/<project-key>/<timestamp>/`, keyed by the git common root, so every worktree of a repo sees the same sessions and there is nothing to gitignore.

The server exposes a handful of commands, and the skill drives them for you:

| Command | Does |
| :--- | :--- |
| `new --topic T [--doc P]` | Create a session, print its folder |
| `serve --session DIR [--open] [--detach]` | Serve the page, print one line per Send |
| `sessions [--all]` | List this project's sessions |
| `pending --session DIR` | Print sends past the last handled one |
| `wait --session DIR [--after N]` | Block until the next send, exit 3 on timeout |
| `url --session DIR [--all]` | Print the running server's URL |
| `patch --session DIR [--file P]` | Apply a JSON patch to `state.json` |

Listening depends on the harness, not the model. With a persistent Monitor tool, the agent publishes an update and ends its turn; the next Send wakes it. Without one, it starts the server detached and keeps a foreground `wait` loop in the same turn, which is why the skill warns that a page server alone cannot wake an ended turn.

## Safety Defaults

The page can read your design and send instructions to your agent, so the defaults are conservative:

- The server binds to `127.0.0.1` and every route requires a `Host` header matching the local address, which blocks a page that points its own hostname at your machine (DNS rebinding) from reading the session.
- `--lan` is opt-in, for answering from a second machine. It mints a random per-serve token that every non-loopback request must carry. Treat that URL like a password: anyone holding it can read the session and send to the agent.
- `/visual` is served with `Content-Security-Policy: sandbox allow-scripts`, so prototype scripts run with an opaque origin and cannot read the session or submit a Send.
- POST bodies over 1 MB on `/send` and `/theme` are refused.
- `GRILL_HOME` moves the session store if you do not want it under your home directory.

## When to Use It

- **Before a feature whose shape is unclear.** Several decisions interact, and getting them wrong is expensive to undo. This is the case the skill was built for.
- **When the decision is visual.** A clickable prototype settles "how should this feel" faster than three paragraphs of description.
- **When the grill is long enough to lose track.** Threads, levels and persistent state are what the terminal cannot give you.
- **When you want the decision record.** The design doc is the artefact, not the chat.
- **Across agents.** The same folder works in Claude Code, Codex, Gemini CLI, Cursor, Copilot and any harness that reads `SKILL.md`.

## When Not to Use It

- **Small, obvious changes.** A one-line fix or a name change costs more to grill than to do. The interview overhead is real.
- **Decisions already made.** If a plan or spec exists, grilling re-asks what you settled. Use a spec tool or implement instead.
- **Unattended runs.** Wait mode needs a live turn and a human on the page. In CI, batch jobs or nested subagents there is nobody to answer, so sends just queue.
- **No browser and no shell.** The page is the interface. A sandbox without a browser on the same machine, or an agent without shell access and Node 20, cannot run it.
- **Open research questions.** The page is a decision surface, not a search tool. If the options are unknown, explore the codebase or the docs first, then grill.
- **Design by committee.** LAN mode shares one live session. It is not an async review platform, and the token in the URL is the only access control.

:::info
The cost is your attention, not tokens. The skill is cheap to run because the agent patches state instead of re-reading it and delegates drawing to a subagent, but a thorough grill still takes a real interview: one to three questions per round until the tree is walked. Skipping that interview by accepting every recommendation defeats the purpose.
:::

## References

- [GitHub Repository](https://github.com/jasonku09/grill-with-ui)
- [Skill Instructions (SKILL.md)](https://github.com/jasonku09/grill-with-ui/blob/main/SKILL.md)
- [Agent Skills specification](https://agentskills.io)
- [Video: I Upgraded Matt Pocock's Grill-Me Skill for Agentic Engineers](https://www.youtube.com/watch?v=jfr3_axFILU)
- [Matt Pocock's Skills](../Workflows/matpocock.md)
