---
title: "KAgent: Cloud Native Agentic AI"
description: "kagent is a CNCF sandbox platform that runs AI agents as Kubernetes custom resources on Agent Substrate, with sandboxed sessions, suspend-on-idle and documented CPU/RAM sizing from small to x-large agents."
tags: [kubernetes, agents, devops, cloud]
sidebar_label: "KAgent"
---

import Steps from '@site/src/components/Steps/Steps';
import Step from '@site/src/components/Steps/Step';
import Accordion from '@site/src/components/Accordion/Accordion';
import AccordionGroup from '@site/src/components/Accordion/AccordionGroup';

# KAgent: Cloud Native Agentic AI

kagent (Apache-2.0, created at [Solo.io](https://www.solo.io) in 2025, now a [CNCF sandbox project](https://www.cncf.io/projects/kagent/)) is a platform for running AI agents as ordinary Kubernetes workloads. You declare an agent as a custom resource, keep it in Git next to the rest of your manifests, and let the controller compile it into something a sandboxed runtime can execute. No Python agent service to containerise, no bespoke chat UI to host, no per-agent Deployment to babysit.

The part that matters for a platform team is what happens while an agent is idle. kagent 1.0 does not run agents as long-lived pods. Every conversation becomes a Session, every Session runs on a sandboxed Actor managed by [Agent Substrate](https://kagent.dev/docs/kagent/latest/about/architecture/agent-substrate/), and an Actor that finishes a turn is suspended to a snapshot and gives its compute back. The next message resumes it in well under a second. That inverts the usual economics: a hundred agents cost a hundred idle pods before kagent, and a handful of warm workers after it.

:::info
The official sizing calculator reports medians of 0.11 s for a brand new conversation, 0.26 s to resume from the node's own snapshot copy, and 0.71 s when the snapshot has to come back from object storage. Those figures were measured on Agent Substrate v1.0.0-rc2 with gVisor and a minimal Go agent, so your agent's own start-up time adds to them.
:::

## Why Platform Teams Care

- **Kubernetes native**: `Harness`, `AgentTemplate` and `Agent` are CRDs in the `api.kagent.dev` group. `kubectl apply`, Helm, ArgoCD and your existing RBAC all work unchanged.
- **Sandboxed by default**: each Session runs in its own gVisor sandbox or microVM, not as a shared sidecar in your namespace.
- **Suspend and resume**: idle Sessions free their CPU and memory and keep only snapshot storage. One Worker reports capacity for 1000 Actors.
- **Tools over MCP**: bind any Model Context Protocol server with a `RemoteMCPServer` resource. The bundled `kagent-tool-server` ships 124 tools for Kubernetes, Helm, Istio and Argo Rollouts.
- **Pluggable runtimes**: a Harness selects kagent's own Go engine, Codex, Claude, or your own image that speaks the A2A contract.
- **Model agnostic**: OpenAI, Anthropic, Azure, Bedrock, Gemini, Mistral, xAI, Ollama or any OpenAI-compatible gateway, declared as a `ModelConfig`.
- **Observable**: OpenTelemetry traces that carry the Actor identity, so a turn can be followed from controller to sandbox.

The trade-off is a young, opinionated stack. kagent 1.0 has no in-place upgrade path from the 0.10.x line, requires a recent Kubernetes, and holds your conversation history in PostgreSQL that you have to operate yourself for anything beyond an evaluation.

## Architecture

```mermaid
flowchart TB
    Dev["DevOps engineer<br/>(kubectl / GitOps)"]
    UI["kagent UI"]
    CLI["kagent CLI"]

    subgraph Kagent["kagent namespace"]
        Controller["kagent-controller<br/>compiles Agents"]
        DB[("PostgreSQL<br/>sessions, revisions")]
        ToolSrv["kagent-tool-server<br/>124 MCP tools"]
    end

    subgraph ATE["Agent Substrate (ate-system)"]
        ATEApi["ate-api-server"]
        Worker["Worker pods<br/>1000 Actors each"]
        Snap[("Snapshot bucket<br/>rustfs or S3")]
    end

    subgraph External["Outside the cluster"]
        LLM["Model provider<br/>OpenAI, Anthropic, ..."]
        MCPS["Remote MCP servers"]
        K8sApi["Kubernetes API"]
    end

    Dev --> Controller
    UI --> Controller
    CLI --> Controller
    Controller --> DB
    Controller -->|"ActorTemplate"| ATEApi
    ATEApi --> Worker
    Worker <-->|"suspend / resume"| Snap
    Worker -->|"egress gateway"| LLM
    Worker -->|"egress gateway"| MCPS
    Worker -->|"MCP"| ToolSrv
    ToolSrv --> K8sApi

    class Worker highlight
```

Two authorization planes are worth separating in your head. Kubernetes RBAC decides who may author the resources. The kagent gRPC API (`:8083`) serves Agent, Session and conversation calls to clients, and the CLI, the UI and MCP clients all go through it. Agent Substrate keeps its own API server in `ate-system` and authenticates every component with mTLS and short-lived certificates.

## The Resources You Actually Write

| Resource | Answers | Notes |
| :--- | :--- | :--- |
| `Harness` | How and where it runs | Picks the runtime (`kagent`, `codex`, `claude`, `byo`), the WorkerPool and the snapshot location |
| `AgentTemplate` | What it does | Model config, system prompt, MCP tools, skills, plugins, subagent tools |
| `Agent` | The pairing | References one template plus one harness, and is what callers address over A2A or MCP |
| `Session` | One conversation | Created through the API or CLI, stored in PostgreSQL, survives the Actor being suspended |

The controller compiles the `Agent` into an immutable `ActorTemplate`, which is the resource Agent Substrate instantiates per conversation. One template can serve many Agents, and one Agent can hold many Sessions, which is why the object count grows at the Session level and the cost grows only with concurrent turns.

## Install

The CLI path is the fastest way to a working installation, and it deploys a development PostgreSQL pod that is fine for evaluation and wrong for production.

<Steps>
  <Step title="Check the cluster">
    Agent Substrate depends on `PodCertificateRequest` and `ClusterTrustBundle`, both generally available in Kubernetes 1.37. A kind cluster works for a local trial.

    ```bash
    kubectl api-resources --api-group=certificates.k8s.io
    ```
  </Step>
  <Step title="Install the CLI and the stack">
    `kagent install` creates the CRDs, Agent Substrate in `ate-system`, the controller, UI and tool server in `kagent`, plus the `kagent-default` WorkerPool and the `kagent-default`, `codex-default` and `claude-default` Harnesses.

    ```bash
    export OPENAI_API_KEY="your-api-key-here"
    curl -sL https://kagent.dev/install | bash && kagent install
    ```

    Use `kagent install --provider Anthropic` for a different provider, or follow the Helm guide when you want to own the database and secrets from day one.
  </Step>
  <Step title="Verify">
    Check the pods, then the WorkerPool, which must report a ready replica. Without one, Agents stay unready.

    ```bash
    kubectl get pods -n kagent
    kubectl get workerpools -n kagent
    kubectl get harnesses -n kagent
    ```
  </Step>
  <Step title="Open the UI">
    The UI is a separate service on its own port.

    ```bash
    kubectl port-forward -n kagent svc/kagent-ui 8082:8080
    ```

    Browse to `http://localhost:8082`, or run `kagent dashboard`, or just stay in the terminal with `kagent` and no arguments.
  </Step>
</Steps>

:::warning
If your cluster uses a DNS domain other than `cluster.local`, set `global.clusterDomain` before you install. The chart builds the controller and tool-server URLs from it, and nothing detects a wrong value at install time: agents simply cannot reach either service afterwards.
:::

## Your First Agent

Three resources, applied in order, because `spec.harnessRef` and `spec.template.ref` must resolve at admission time.

<Steps>
  <Step title="Apply the resources">
    ```yaml
    kubectl apply -f - <<EOF
    apiVersion: api.kagent.dev/v1alpha3
    kind: Harness
    metadata:
      name: my-first-harness
      namespace: kagent
    spec:
      kagent: {}
      workload:
        image: ghcr.io/kagent-dev/kagent/golang-adk@sha256:d3b1151d39c529a6f921a58a995ff699963012001d2e5075f69bf613abebc24d
      substrate:
        workerPoolRef:
          name: kagent-default
        snapshotPolicy:
          location: s3://ate-snapshots/kagent/
    ---
    apiVersion: api.kagent.dev/v1alpha3
    kind: AgentTemplate
    metadata:
      name: my-first-template
      namespace: kagent
    spec:
      description: My first kagent agent
      modelConfig:
        name: default-model-config
      systemPrompt: You are a concise, helpful assistant.
    ---
    apiVersion: api.kagent.dev/v1alpha3
    kind: Agent
    metadata:
      name: my-first-agent
      namespace: kagent
    spec:
      template:
        ref:
          name: my-first-template
      harnessRef:
        name: my-first-harness
    EOF
    ```

    Pinning the runtime image by digest is the point of the exercise: an agent is a compiled artifact of its template, so the image and prompt together decide what runs.
  </Step>
  <Step title="Wait for Ready">
    `READY` stays `False` while the controller builds the agent's runtime snapshot, which can take a minute.

    ```bash
    kagent agent get my-first-agent
    kubectl get agent my-first-agent -n kagent -o jsonpath='{.status.conditions}' | jq
    ```

    Four conditions tell you where it stopped: `Accepted` for the spec shape, `ResolvedRefs` for template, harness, ModelConfig and tools, `Compatible` for whether the runtime supports what the template asks, and `Ready` for the compiled revision.
  </Step>
  <Step title="Start a Session and talk to it">
    ```bash
    export SESSION_ID=$(kagent agent session create --agent my-first-agent -o json | jq -r '.session.id')
    kagent agent invoke --session $SESSION_ID --task "Which pods in the kube-system namespace are not Ready?"
    ```

    Add `--stream` to see the answer as it is produced, or `--file` to read the task from disk.
  </Step>
</Steps>

## Sizing: CPU, RAM and Disk per Agent Size

This is where most sizing conversations go wrong, so here is what kagent actually publishes and what it does not.

**Documented:** the official [substrate calculator](https://kagent.dev/substrate-calculator) offers four agent size presets and spells out the CPU and memory behind each one.

| Size | CPU per agent | Memory per agent | Snapshot disk per agent | Fits |
| :--- | :--- | :--- | :--- | :--- |
| Small | 100m | 512 MiB | workspace size (default 100 MB) | Prompt-and-tools agents: triage, routing, summarising |
| Medium | 250m | 1 GiB | workspace size | Agents that run a few MCP tools and read cluster state |
| Large | 500m | 2 GiB | workspace size | Multi-tool agents, context compaction, moderate file work |
| X-Large | 1 core | 4 GiB | workspace size, or workspace plus resident memory | Code-writing agents, memory snapshots, heavy workspaces |

**Documented, and easy to miss:** disk is not a function of the size preset. A snapshot holds the agent's workspace files, and with Memory snapshot fidelity it also holds the process memory. The calculator's workspace slider runs from 0 to 2 GB with a 100 MB default, so 100 agents at any size with the default workspace come to roughly 10 GB of snapshot storage. Raise the workspace and the storage grows linearly.

**Not documented, do not invent:** kagent does not expose a `small`/`medium`/`large` field on any resource, and the ActorTemplate the controller compiles does not state per-Actor CPU or memory. Placement is by Actor slots, not by requested CPU. So the presets are planning labels from kagent's own calculator, not limits the scheduler enforces. To make them real, they have to be turned into Worker requests and limits, which is the next section.

Multiplying out is the point of the calculator: N agents of the same size running turns at the same instant need N times the CPU and memory above. Its default view, 100 x-large agents, works out to 100 cores, 400 GiB of memory and 10 GB of snapshot storage, with the agents asleep the rest of the time.

The control plane has its own footprint, and these numbers are the chart defaults:

| Component | Requests | Limits |
| :--- | :--- | :--- |
| `kagent-controller` | 100m, 128Mi | 2 CPU, 512Mi |
| `kagent-ui` | 100m, 256Mi | 1 CPU, 1Gi |
| `kagent-tools` | 50m, 128Mi | memory 256Mi, no CPU limit |
| Worker pods | none unless you set them | none unless you set them |
| PostgreSQL | your instance | your instance |

One sizing caveat that bites in practice: these figures cover the agent, not the model. With a hosted provider the agent container is the whole per-turn cost. With Ollama or your own gateway inside the cluster, add the memory and GPU for serving to your plan, because none of the numbers above include it.

## Sizing a WorkerPool

The replica count is the only capacity setting. Size it for concurrent turns, not for Agents or Sessions: a Worker hosts many Actors, each Actor is placed only while its turn runs, and an idle Session holds a database row rather than a slot.

```bash
kubectl scale workerpool kagent-default -n kagent --replicas=8
```

Every Worker, on either the `gvisor` or `microvm` build, reports a fixed capacity of 1000 Actors. That number is baked into the Worker image and no field changes it. What is not fixed is the Kubernetes footprint: a Worker with no limits reports its node's entire allocatable capacity as its own, so several unbounded Workers can land on one node. Set requests and limits on any pool that serves traffic.

```yaml
substrateWorkerPool:
  replicas: 8
  template:
    resources:
      requests:
        cpu: 500m
        memory: 1Gi
      limits:
        cpu: "2"
        memory: 4Gi
```

An undersized pool does not fail loudly. A turn that cannot get a Worker waits, and if it waits past the deadline it fails with a message about the actor timing out that never mentions capacity. The signals that do exist are the Worker states (`idle`, `partial`, `at_capacity`, `unschedulable`) and the rate of `no_capacity` placements in the Agent Substrate metrics. If both climb while the pool's `READY` count is below `DESIRED`, raise the replica count.

## Security Posture

Each conversation runs in its own sandbox with no ambient credentials and no open network. Outbound calls pass through an egress gateway that checks them against the agent's `EgressPolicy` and injects provider credentials, so the agent never holds the API key. Anything the policy does not allow is denied, including the cloud metadata endpoint.

Two things still deserve attention before production:

- `config.server.auth.mode` defaults to `insecure` in the open source build. Anything reachable beyond localhost needs real authentication in front of it.
- Consequential tools deserve a human approval gate. Human-in-the-loop is a first-class feature, and enabling it on write tools is cheaper than explaining an autonomous `kubectl delete` afterwards.

## When to Use It

- You already run Kubernetes and want agents versioned, reviewed and rolled out like every other workload.
- You have many agents that are idle most of the time and want to stop paying for idle pods.
- You want sandboxed execution for model-directed code without building the sandbox layer yourself.
- Your team's operational knowledge should ship as a reviewable object, not as a prompt pasted into a SaaS chat window.
- You need one place to govern model access, tool access and egress across teams.

## When Not to Use It

- You want a single agent for one job. A plain container plus an SDK is less machinery than a controller, a database and a runtime layer.
- Your cluster is older than Kubernetes 1.37, or you cannot run a DaemonSet with gVisor.
- You are on kagent 0.10.x and expected an in-place upgrade. There is none; the 1.0 resources are a rewrite.
- Nobody will own the PostgreSQL instance, the snapshot bucket or the Worker pool. All three are yours to operate.
- Your workloads are long-running batch jobs rather than bursty conversations. Suspend and resume buys little, and you pay for the scheduler.

<AccordionGroup>
  <Accordion title="Agents report RuntimePreparationFailed with PermissionDenied">
    The Agent Substrate API rejected the controller. A Helm installation needs the controller's SPIFFE identity in `ateApi.authorization.bootstrapOwners` and the worker image tagged with the Substrate version. Check the `kagent-controller` log for the policy decision before you touch anything else.
  </Accordion>
  <Accordion title="READY is False and conditions do not say why">
    Read the four conditions instead of the single flag: `ResolvedRefs` usually points at a missing WorkerPool, harness or ModelConfig, and `Compatible` points at a feature the chosen runtime does not support. A Codex Harness, for example, rejects environment variables that collide with its compiled configuration.
  </Accordion>
  <Accordion title="Turns time out only under concurrency">
    That is pool capacity, not the model. Confirm with the `at_capacity` and `no_capacity` metrics and the `DESIRED`/`REPLICAS`/`READY` triple, then scale the WorkerPool. Raising the replica count only helps when `REPLICAS` and `READY` already agree.
  </Accordion>
  <Accordion title="Agents cannot reach the controller or the tool server">
    Almost always a DNS domain assumption. Set `global.clusterDomain` and upgrade the release. The chart builds those URLs at render time and nothing validates them.
  </Accordion>
</AccordionGroup>

## References

- [kagent Documentation](https://kagent.dev/docs/kagent/1.x) - Installation, core concepts, harness reference and operations guides.
- [GitHub Repository](https://github.com/kagent-dev/kagent) - Source code, Helm charts and issue tracker.
- [Core Concepts](https://kagent.dev/docs/kagent/latest/about/core-concepts) - Harness, AgentTemplate, Agent, Session and Actor.
- [Substrate Calculator](https://kagent.dev/substrate-calculator) - The agent size presets and wake-up model quoted above.
- [Tune Agent Substrate](https://kagent.dev/docs/kagent/latest/operations/tune-agent-substrate) - WorkerPool sizing, Worker requests and limits, snapshot storage.
- [Agent Substrate](https://ate.dev/) - The suspend-and-resume runtime under every kagent agent.
- [CNCF Project Page](https://www.cncf.io/projects/kagent/) - Sandbox status and project governance.
- [Related Article: HolmesGPT](holmesgpt.md) - A single-purpose SRE agent you can wire into kagent as an A2A peer.
