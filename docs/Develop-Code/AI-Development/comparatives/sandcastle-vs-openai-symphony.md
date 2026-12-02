---
title: "Sandcastle vs OpenAI Symphony"
description: "Two ways to turn a backlog into merged code: Sandcastle is a TypeScript library that sandboxes agent runs, Symphony is a long-running service that drains an issue tracker with Codex. Where each one fits, and what it costs to operate."
tags: [agents, devops, ci-cd, tooling]
---

import Card from '@site/src/components/Card/Card';
import CardGroup from '@site/src/components/Card/CardGroup';
import Accordion from '@site/src/components/Accordion/Accordion';
import AccordionGroup from '@site/src/components/Accordion/AccordionGroup';

# Sandcastle vs OpenAI Symphony

The "AI software factory" label gets applied to both of these projects, and that is where most comparisons go wrong. **Sandcastle** is a TypeScript library that runs a coding agent inside a sandbox and hands you back commits. **Symphony** is a service specification, plus an experimental Elixir implementation, that polls an issue tracker and keeps launching Codex until the work is done.

One is a build tool you call. The other is a daemon you operate. They overlap in the middle, where an agent edits a repository, but almost none of the operational decisions are the same: you own the loop with Sandcastle, and you own the tracker with Symphony.

## Sandcastle in one page

Sandcastle is Matt Pocock's MIT-licensed TypeScript library, published on npm as `@ai-hero/sandcastle`. You install it as a dev dependency, run `sandcastle init` once to scaffold a `.sandcastle/` directory, then execute `.sandcastle/main.mts` with `tsx`. Inside that script, one `run()` call does three things: it creates a sandbox, starts an agent in it, and collects the commits the agent made.

```typescript
import { run, claudeCode } from "@ai-hero/sandcastle";
import { docker } from "@ai-hero/sandcastle/sandboxes/docker";

const result = await run({
  agent: claudeCode("claude-opus-4-8"),
  sandbox: docker(),
  promptFile: ".sandcastle/prompt.md",
  branchStrategy: { type: "branch", branch: "agent/fix-42" },
});

console.log(result.commits); // commits made during the run
console.log(result.branch); // target branch
```

The pieces that matter operationally:

- **Sandbox providers.** Native OS sandboxes (`bwrap()` on Linux and WSL2, `seatbelt()` on macOS), containers (`docker()`, `podman()`), cloud sandboxes (`e2b()`, `modal()`, `sprites()`, `vercel()`), a `noSandbox()` escape hatch, and a provider interface for your own.
- **Agent providers.** `claudeCode()`, `codex()`, `pi()`, `copilot()`, `cursor()`, and `opencode()`. The model is just a string argument, so one script can run a different agent for implementation and review.
- **Branch strategies.** `head` writes straight to the host working directory, `merge-to-head` works on a temp branch and merges back, and `branch` puts commits on a branch you name. The first is a fast local loop, not an isolation boundary.
- **Iterations.** `maxIterations` runs the agent repeatedly in the same sandbox. The loop stops early when the agent prints the completion signal, `<promise>COMPLETE</promise>` by default.
- **Sessions.** Agent session files are captured to the host by default, so you can `resume()` or `fork()` a conversation. Forking is session-only: concurrent forks need a distinct branch each.
- **Scaffolded workflows.** `init` can generate a `simple-loop`, `sequential-reviewer`, `parallel-planner`, or `parallel-planner-with-review` setup, wired to GitHub Issues, Beads, or a custom tracker.

What Sandcastle does not do is equally important. There is no scheduler, no queue, no claim mechanism, no automatic retry, no dashboard, and no long-running service. Your script is the orchestrator. If you want it to run every hour, you put `npx tsx .sandcastle/main.mts` in cron or a CI schedule and handle the exit code yourself.

:::info
Sandcastle is a 0.x project moving fast. It published v0.17.0 and v0.18.0 on 2 December 2026 alone. Pin the version in CI and read the changelog before you upgrade.
:::

## Symphony in one page

OpenAI's Symphony starts from a different artifact: [SPEC.md](https://github.com/openai/symphony/blob/main/SPEC.md). The spec describes a language-agnostic service that polls an issue tracker on a fixed cadence, creates an isolated workspace per issue, and runs a Codex session inside it. The repository ships one reference implementation, in Elixir, and the README suggests you either implement the spec yourself or ask a coding agent to do it.

The reference implementation is a daemon:

- **Poll and dispatch.** Every 30 seconds by default, it reads candidate issues in configured active states, sorts them by priority and age, and fills available concurrency slots. The default global limit is 10 agents, with optional per-state limits.
- **One workspace per issue.** Workspaces are directories under a configurable root, named from the issue identifier, reused across runs, and cleaned up when the issue reaches a terminal state.
- **Retries and reconciliation.** Failures get exponential backoff starting at 10 seconds and capped at 5 minutes. Stalled runs are killed after 5 minutes of agent silence. Every tick re-reads tracker state and stops runs whose issue is done or no longer eligible.
- **Repository-owned policy.** `WORKFLOW.md` holds YAML front matter for runtime settings and a Markdown body that becomes the prompt template. The file is reloaded while the service runs, and a bad reload keeps the last known good configuration.
- **Tracker adapters.** Linear, GitHub Issues, Jira Cloud, Asana, and GitLab. Adapter tools are executed host-side with the configured credentials, and the declared tracker token variables are removed from the Codex child process.
- **Observability.** Structured logs, plus an optional Phoenix LiveView dashboard and a JSON API at `/api/v1/state`, `/api/v1/<issue_identifier>`, and `/api/v1/refresh`.

Symphony is Codex-only in the reference implementation: it launches `codex app-server` and speaks that protocol. It also does not ship a sandbox provider. The isolation boundary is the per-issue workspace directory plus whatever sandbox policy you configure on Codex, and the spec explicitly lists "mandating strong sandbox controls beyond what the coding agent and host OS provide" as a non-goal.

:::warning
OpenAI labels Symphony a "low-key engineering preview for testing in trusted environments". The Elixir README goes further: "prototype software intended for evaluation only", with a recommendation to build your own hardened implementation from the spec. The last release is v0.0.3, published 15 September 2026, and the last commit to `main` is from the same day. Treat it as a reference design, not a supported product.
:::

## How the loops differ

The trigger is the cleanest way to see the gap. Sandcastle runs when something calls your script. Symphony runs continuously and decides for itself what to start next.

```mermaid
flowchart TB
    subgraph SC["Sandcastle: you own the trigger"]
        Trigger["Cron, CI job or developer"] --> Script["Your TypeScript script<br/>main.mts"]
        Script --> Run["run()"]
        Run --> WT["Git worktree<br/>branch strategy"]
        WT --> Sandbox["Sandbox<br/>bwrap, Docker or cloud VM"]
        Sandbox --> Agent["Agent<br/>Claude Code, Codex, ..."]
        Agent --> Commits["Commits on a branch"]
        Commits --> Human["Your pipeline opens and checks the PR"]
    end

    subgraph SY["Symphony: the service owns the loop"]
        Tracker["Issue tracker<br/>Linear, GitHub, Jira, ..."] --> Poll["Poll every 30 s<br/>filter active states"]
        Poll --> Orchestrator["Orchestrator<br/>claims, slots, retries"]
        Orchestrator --> Workspace["Workspace per issue"]
        Workspace --> Codex["Codex app-server"]
        Codex --> Update["Pull request and tracker updates"]
        Orchestrator --> Observe["Logs, dashboard, JSON API"]
    end
```

## At a glance

| | Sandcastle | OpenAI Symphony |
|---|---|---|
| **What it is** | TypeScript library plus a small CLI | Service specification plus an Elixir reference implementation |
| **License** | MIT | Apache-2.0 |
| **Version checked** | v0.18.0, 2 December 2026 | v0.0.3, 15 September 2026 |
| **Runtime shape** | A process you start, which exits when the script ends | A long-running daemon with a poll loop |
| **Trigger** | Your code: cron, CI job, CLI, another service | Tracker state and the service's own timer |
| **Agent support** | Claude Code, Codex, Pi, Copilot, Cursor, OpenCode | Codex app-server only |
| **Isolation** | Pluggable sandbox providers: OS sandbox, container, cloud VM, or none | Per-issue workspace directory, plus Codex's own sandbox policy |
| **Branch handling** | Built in: `head`, `merge-to-head`, named branch; worktrees managed for you | Implementation-defined; the reference implementation clones or bootstraps in a hook |
| **Concurrency** | Whatever your script does, typically `Promise.all` | Bounded by `max_concurrent_agents`, 10 by default, with per-state limits |
| **Retries** | Yours to implement | Exponential backoff with a 5 minute cap |
| **Observability** | Run logs, stream callbacks, token usage per iteration | Structured logs, optional dashboard, JSON API, retry and stall state |
| **Tracker integration** | Scaffolded loop over GitHub Issues, Beads or custom | Native adapters for Linear, GitHub Issues, Jira Cloud, Asana, GitLab |
| **Configuration** | TypeScript and a `.sandcastle/` directory | `WORKFLOW.md` committed to the repository |
| **Maturity** | 0.x, active, frequent releases | Explicit engineering preview, low activity since September 2026 |

The star counts tell you about attention, not readiness: roughly 9.4k for Sandcastle and 28k for Symphony on 3 December 2026. Symphony got the attention because OpenAI published it, not because it is further along.

## Isolation and the trust boundary

This is the axis where the two projects are least interchangeable, and it is the one a DevOps engineer should read first.

Sandcastle makes isolation an explicit, selectable component. The native providers hide your home directory, SSH keys, agent logins and other repositories, give the agent a private home and temp directory, and pass only the environment variables you name. The repository's `.git` directory is mounted so the agent can commit, but the files that decide what git runs are mounted read-only, and Sandcastle's own git commands ignore repository hooks. Container and cloud providers go further, up to a Firecracker microVM on Vercel. The project is candid about the limits: `bwrap()` is roughly as strong as a runc container, `seatbelt()` is weaker than Docker Desktop on macOS, and the network is open by default, so an agent can reach services on your host's localhost.

Symphony makes isolation a directory and a policy. The spec's safety invariants require the agent's working directory to equal the per-issue workspace path and require that path to stay inside the workspace root. That prevents one issue's agent from wandering into another's checkout. It does not prevent the agent from reading anything else the Codex process can read, unless Codex's sandbox policy does. The Elixir implementation defaults `thread_sandbox` to `workspace-write` and rejects approval requests by default, which is a sane starting point. The spec leaves stronger controls to the implementation on purpose.

:::warning
Symphony's README asks for trusted environments. If the work items can contain hostile text, and those items become prompts, the trust boundary matters. Prompt injection in an issue is a realistic path to an agent running the wrong command. Sandcastle's sandbox providers are the more defensible answer to that threat; Symphony's answer is a workspace boundary plus Codex policy, and it says so.
:::

One detail worth copying either way: Symphony executes tracker tools host-side and strips the token variables from the agent child, so the agent never needs the tracker credential. The spec also warns that a literal token written into a repo-owned `WORKFLOW.md` is readable by anything with workspace access. Keep tracker secrets in environment references.

## Orchestration: who owns the state

Sandcastle gives you primitives and no scheduler. Parallelism is ordinary JavaScript: `Promise.all` over several `run()` calls, each with its own branch. That is genuinely convenient for a planner/executor/reviewer pipeline, and `createSandbox()` lets you keep one warm sandbox for an implement step, a test gate via `sandbox.exec()`, and a review step. But there is no claim ledger. If two jobs pick up the same issue, both will work on it, and you will resolve the conflict in git.

The failure model is the process model. If the script throws, the run failed. If the process is killed, the worktree is left on disk. There is no retry queue, no backoff, and no reconciliation against external state. That is a feature for CI jobs that should fail loudly, and a gap for anything that needs to drain a queue unattended.

Symphony owns all of that state in one orchestrator: claimed, running, retry-queued, released. It reconciles every tick, so a run whose issue was closed while the agent was working gets stopped. It also schedules a short continuation retry after a clean worker exit so it can re-check whether the issue is still active, which is how one issue can consume several agent turns without re-dispatching from scratch.

The limit is durability. The spec requires restart recovery from the tracker and the filesystem, not from a database, so in-memory scheduler state is not restored. The Elixir implementation's blocked map is explicitly memory-only and clears on restart. If you need an audit trail of every claim and retry, that is yours to add.

## Cost and capacity

Neither project has a hosted price. Both are open source, and the real bill is model tokens plus the compute that runs the agents, so any comparison of "cost" is really a comparison of what each one lets you meter and cap.

| | Sandcastle | OpenAI Symphony |
|---|---|---|
| **Token reporting** | Per-iteration `usage` with input, cache read, cache creation and output tokens | Aggregate token totals and the latest rate-limit snapshot in runtime state |
| **Hard caps** | `maxBudgetUsd` and `maxTurns` per Claude Code invocation, `idleTimeoutSeconds` | `max_concurrent_agents`, `max_turns`, `turn_timeout_ms`, `stall_timeout_ms` |
| **What bounds spend** | Your script's concurrency and the caps you pass | The global concurrency limit, unless you configure per-state limits |
| **Where compute runs** | Your host, your container runtime, or a cloud sandbox account | A long-lived host or VM, optionally with SSH workers |
| **Idle cost** | Zero when no script is running | The service and its host stay up, even with an empty queue |

Two operational consequences follow. First, Sandcastle's cost is naturally bursty and easy to attribute to a job, because the process only exists for the run. Second, Symphony's retries spend tokens without a human deciding to retry, so the backoff cap and the concurrency limit are your main guardrails. Set them before you point it at a real backlog.

:::tip
The cheapest experiment with either tool is one issue, one branch, one reviewer. Neither project publishes benchmark numbers you can transfer to your repository, and the demo videos are single runs, not throughput studies.
:::

## Observability and failure modes

Sandcastle writes a run log under `.sandcastle/logs/` by default and returns its path. In log-to-file mode you can pass `onAgentStreamEvent` to forward every text chunk, tool call and raw stdout line to your own logging stack. `verbose: true` adds the raw lines that the provider parser would otherwise drop, which is what you want when a run goes quiet and you need to know why. `sandboxId` gives an external supervisor a handle for containers and cloud sandboxes. A run that ends with a dirty worktree reports `preservedWorktreePath` instead of deleting the evidence.

Symphony is built for a human watching a queue. An optional dashboard shows per-issue state, a JSON API exposes the same state for scripts, and logs are structured. Stall detection is the operationally interesting part: a worker that stops producing events is killed and retried, rather than holding a slot forever. Terminal-state reconciliation and startup cleanup stop stale work from accumulating.

| Failure | Sandcastle | Symphony |
|---|---|---|
| Agent hangs | `idleTimeoutSeconds`, 10 minutes by default | `stall_timeout_ms`, 5 minutes by default |
| Agent says it is done but the process will not exit | `completionTimeoutSeconds`, 60 seconds by default | Not applicable, the app-server protocol signals turn completion |
| Run crashes | Script exits, you handle it | Worker fails, retry with backoff |
| Issue closed mid-run | Your script has to notice | Reconciliation stops the run on the next tick |
| Service restarts | Not applicable, nothing is long-lived | Scheduler state is rebuilt from the tracker and filesystem |
| Evidence of work | Run log, commits, preserved worktree, token usage | Logs, dashboard, tracker comments and PR, token totals |

The failure both projects share is the one the demo video shows most clearly: an agent can report success while the build is broken. In [The Gray Cat's comparison](https://www.youtube.com/watch?v=daf9IAQ7IEI), Sandcastle produced the requested layout but left bugs to send back, and Symphony's pull request came with a failed Swift build, so the app check stayed with the human. The video is a two-run demo, not a benchmark, but the lesson generalizes: the factory is not the quality gate. Your CI is.

## CI and self-hosting

With Sandcastle, the deployment unit is a job. Install Node, pin the package version, provide agent credentials through `.sandcastle/.env` or the environment, run the script, and let your normal pipeline take over from the branch it produced. The sandbox provider decides whether that job needs Docker, bubblewrap on the runner, or a cloud account. This is the easier of the two to drop into an existing GitHub Actions or GitLab CI setup, because it is just another command with an exit code.

With Symphony, the deployment unit is a service. You need a long-lived Linux or macOS host, the `codex` CLI, `git`, and tracker credentials, plus either the Elixir toolchain or a Burrito release binary for your platform. The `WORKFLOW.md` lives in the repository and is hot-reloaded, so prompt changes ship through code review. If you enable the dashboard, the service binds an HTTP port and should sit behind your normal network controls. If you use SSH workers, those hosts need Codex auth and the repository checkout path available too.

A practical split is to run Symphony as the always-on intake for a labeled tracker queue, and Sandcastle as the ad-hoc tool for parallel experiments, migrations and review pipelines. They share a repository and a review process, not state, so neither knows what the other claimed. Do not point both at the same queue without an external lock.

## When to use which

<AccordionGroup>
  <Accordion title="Choose Sandcastle if..." icon="mdi:package-variant-closed">
    - You want a library, not a service, and you are comfortable owning the trigger and the retry policy
    - You need real sandboxing that you can choose per environment: OS sandbox, container, or cloud VM
    - You want to mix agents or models in one pipeline, for example Claude Code to implement and Codex to review
    - The work is a one-shot job: a migration, a batch of refactors, a plan-then-execute fan-out
    - Your CI already has a scheduler and you do not want a second always-on system to operate
    - You want typed structured output from a run instead of parsing prose
  </Accordion>
  <Accordion title="Choose Symphony if..." icon="mdi:robot">
    - The unit of work is already an issue in Linear, GitHub, Jira, Asana or GitLab
    - You want an always-on service that drains a queue with concurrency limits, retries and reconciliation
    - Codex is your chosen agent and you are willing to standardize on its app-server protocol
    - You want the prompt and runtime policy versioned in the repository as `WORKFLOW.md`
    - You value the spec more than the implementation, and you may harden or reimplement it
    - You are running in a trusted environment and can accept a preview-grade service
  </Accordion>
  <Accordion title="Choose neither if..." icon="mdi:close">
    - You need a supported product with an SLA, a security review and a vendor to call
    - Nobody has capacity to review the pull requests the agents open
    - The work items contain untrusted text and you cannot sandbox the agent properly
    - You need multi-tenant routing, several trackers in one instance, or a general-purpose job scheduler; both projects leave that to you
  </Accordion>
</AccordionGroup>

The short version: **Sandcastle is the stronger tool for running an agent safely and for composing your own workflow. Symphony is the stronger tool for running a queue unattended with Codex.** If the question is "which one is a software factory", Symphony is closer to the name, and Sandcastle is the better factory component.

<CardGroup cols={2}>
  <Card title="Sandcastle" icon="mdi:castle" href="https://github.com/mattpocock/sandcastle">
    TypeScript library for sandboxed agent runs, branch strategies and multi-agent pipelines.
  </Card>
  <Card title="OpenAI Symphony" icon="mdi:server-network" href="https://github.com/openai/symphony">
    Service spec and Elixir reference implementation that drains an issue tracker with Codex.
  </Card>
</CardGroup>

## References

- [Sandcastle repository](https://github.com/mattpocock/sandcastle): README, source and docs, MIT, v0.18.0
- [Sandcastle documentation](https://www.aihero.dev/sandcastle): sandbox providers, branch strategies, agent providers, `run()` reference
- [Sandcastle on npm](https://www.npmjs.com/package/@ai-hero/sandcastle): `@ai-hero/sandcastle`, release history
- [Symphony repository](https://github.com/openai/symphony): README, Apache-2.0, v0.0.3
- [Symphony service specification](https://github.com/openai/symphony/blob/main/SPEC.md): polling, dispatch, retries, workspaces, safety invariants
- [Symphony Elixir implementation](https://github.com/openai/symphony/blob/main/elixir/README.md): adapters, `WORKFLOW.md` reference, dashboard, preview warning
- [Sandcastle vs Symphony: Can I Trust the Pull Requests?](https://www.youtube.com/watch?v=daf9IAQ7IEI): The Gray Cat, 1 December 2026, single-run comparison on a Mac app
- [Autonomous Agents](./autonomous-agents.md): background agents and secure execution layers
- [Interactive Agents](./interactive-agents.md): human-in-the-loop coding agents
- [Headless Browsers for AI](./headless-browser.md): the browser automation layer these agents often need
