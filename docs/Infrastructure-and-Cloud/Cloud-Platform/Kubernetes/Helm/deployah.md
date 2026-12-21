---
title: "Deployah: Spec-to-Release for Kubernetes"
description: "Deployah turns a short app spec into a real Helm release with one binary that embeds Helm, the Kubernetes client and Kind. No chart to maintain, nothing installed in the cluster."
tags: [kubernetes, devops, cli, tooling]
sidebar_label: "Deployah"
---

# Deployah: Spec-to-Release for Kubernetes

Deployah is an Apache-2.0 CLI that turns a short app spec into a running Helm release. It follows the same idea as Source-to-Image, but for the deploy step: S2I builds your image, Deployah runs your release. The binary embeds the Helm and Kubernetes clients (and Kind, for the local cluster), so there is no separate `helm` or `kubectl` to install and nothing to install inside the cluster.

The design draws a clear ownership boundary: the app team owns `deployah.yaml` (image, port, resources, expose intent, scaling, persistence, workers) and never writes a chart, while the platform team owns `deployah.platform.yaml` (cluster contexts, domains, TLS, profiles) and can change policy without touching every app. Deployah generates the common Kubernetes shapes, then installs or upgrades a real Helm release under the hood.

:::info
The headline claim on the project site is 20x less YAML than a Helm chart for an nginx service with public HTTPS: 17 lines of Deployah spec against 340 lines of chart. For that nginx example, the generated objects are the same Deployment, Service, Ingress and probes.
:::

## How it works

```mermaid
flowchart TB
    subgraph Phase1["Read the spec"]
        direction LR
        Spec["deployah.yaml"] --> Parse["Parse"] --> Validate["Validate against JSON Schema"]
    end

    subgraph Phase2["Resolve config"]
        direction LR
        Env["Pick environment"] --> Vars["Apply variables"] --> Merge["Merge platform file and profiles"]
    end

    subgraph Phase3["Deploy"]
        direction LR
        Values["Build Helm values"] --> Release["Install or upgrade Helm release"]
    end

    Phase1 --> Phase2 --> Phase3

    Platform["deployah.platform.yaml"] --> Merge
    Kubeconfig["kubeconfig"] --> Release
```

1. **Read the spec.** Deployah parses `deployah.yaml` and checks it against a JSON Schema.
2. **Resolve config.** It selects the environment, substitutes variables, merges the platform file and profiles, and fills defaults.
3. **Deploy.** It builds Helm values and runs a Helm install or upgrade against your cluster.

`deployah plan <environment>` renders the chart and compares it with the previous release baseline before anything is applied. `deployah resolve <environment>` shows hostname, TLS and resolved runtime configuration offline, without cluster access.

:::warning
`deployah resolve` prints resolved runtime values and is not a secret store. Do not publish its output in CI logs.
:::

## The two files

The app team writes what to run:

```yaml
apiVersion: v1-alpha.5
project: my-app
components:
  web:
    image: nginx:1.26
    port: 80
    expose: true
```

The platform team writes where it runs:

```yaml
apiVersion: platform/v1-alpha.3
environments:
  production:
    context: prod-eks
    domains:
      public:
        baseDomain: example.com
        tls:
          mode: certManager
          issuer: letsencrypt-prod
```

Both schemas are still alpha (`v1-alpha.5` for manifests, `platform/v1-alpha.3` for platform files), so expect breaking changes between releases.

## Features

- **Spec-to-Release:** a short `deployah.yaml` becomes a Helm release with no chart to maintain.
- **Ownership split:** app spec and platform map are separate files with separate owners.
- **Any reachable cluster:** uses your kubeconfig; installs nothing in the cluster.
- **One binary:** embeds Helm, the Kubernetes client and Kind. You only need Docker or Podman for the optional local cluster.
- **Services and workers:** HTTP services with Ingress, or `role: worker` with no Service or Ingress.
- **Stateless and stateful:** Deployments or StatefulSets, optional PVCs and volume resize.
- **Environment model:** arbitrary names such as `local`, `staging`, `prod`, plus prefix-matched targets like `review/pr-123`, each mapped to a cluster, domains and TLS.
- **Profiles:** platform policy for placement, security, resources and scrape labels.
- **Health and autoscaling:** HPA, plus HTTP/TCP probes for services and exec probes for workers.
- **Metrics:** ServiceMonitor and PodMonitor when the Prometheus Operator is present.
- **Extras:** plain Kubernetes manifests and CRDs under `.deployah/`.

## Installation

```bash
# Homebrew
brew install deployah-dev/tap/deployah

# Nix
nix run github:deployah-dev/deployah

# Go
go install deployah.dev/deployah@latest
```

You need access to a cluster via kubeconfig. If you use the built-in local cluster (`deployah cluster up`), you also need a container runtime, Docker or Podman.

## Quick start

<Steps>
  <Step title="Start a local cluster">
    ```bash
    deployah cluster up
    ```

    This creates a Kind cluster with the context `kind-deployah` and writes `deployah.platform.yaml` with a `local` environment.
  </Step>
  <Step title="Create a spec">
    Save this as `deployah.yaml` in an empty folder:

    ```yaml
    apiVersion: v1-alpha.5
    project: my-first-app
    components:
      web:
        image: nginx:latest
        port: 80
        environments: [local]
        expose: true
    ```

    The platform file decides the hostname (here `web.127.0.0.1.nip.io`) and HTTPS.
  </Step>
  <Step title="Deploy">
    ```bash
    deployah deploy local
    ```
  </Step>
  <Step title="Inspect the release">
    ```bash
    deployah status my-first-app
    deployah cluster status
    deployah logs my-first-app
    ```
  </Step>
  <Step title="Clean up">
    ```bash
    deployah delete my-first-app local
    deployah cluster down
    ```
  </Step>
</Steps>

## What Deployah decides for you

Default behaviour is filled in during config resolution and is mostly overridable:

| Decision | Default |
| :--- | :--- |
| Workload kind | Deployment; `kind: stateful` gives a StatefulSet plus headless Service |
| Port | `8080` for services; workers get no port, Service or Ingress |
| Replicas | `1`, unless autoscaling is enabled |
| Probes | Services with a port get TCP startup, readiness and liveness checks |
| Graceful stop | 30s for services, 60s for workers |
| Persistence | Access mode fixed at `ReadWriteOncePod` for stateful and `ReadWriteOnce` for stateless; PVCs retained on delete and scale-down |
| Hostname and TLS | Set by the platform file when `expose: true` |
| Placement and security | Merged profiles, including the platform `default` profile |

CPU and memory are left unset unless you ask for them, and only requests are applied today: limits on `resources` and presets are ignored.

Deployah generates Deployment, StatefulSet, Service, headless Service, Ingress, HPA, PVC, ServiceMonitor and PodMonitor. With `tls.mode: selfSigned` it also emits a TLS Secret. Anything outside that set goes in as plain YAML under `.deployah/manifests/` or `.deployah/crds/`.

## Commands

| Command | What it does |
| :--- | :--- |
| `deployah init` | Interactive wizard (requires a terminal) that creates the spec, platform file and `.deployah/` folders |
| `deployah validate [environment]` | Check the spec offline; with a platform file, also cross-check environments and domains. With an environment, also validate resolution |
| `deployah resolve <environment>` | Preview hostname, TLS, context and runtime environment offline (`--output json` supported) |
| `deployah plan <environment>` | Read-only diff against the previous release baseline and, for existing releases, live cluster state; needs cluster access |
| `deployah deploy <environment>` | Validate, run deploy guards, then Helm install or upgrade |
| `deployah run <task> <environment>` | Run a spec task as a one-off Job |
| `deployah status <project>` | Show deployed status; `--detailed` adds pod details |
| `deployah list` | List deployed projects; filter with `-p` and `-e` |
| `deployah logs <project>` | Stream logs across pods, filter with `--component` |
| `deployah shell <project>` | Open a shell in a running container |
| `deployah delete <project> <environment>` | Remove the release; use `--dry-run` first |
| `deployah cluster up/status/down` | Manage the optional local Kind cluster |

`deployah plan` shows resource changes as YAML, hook tasks, and a Chart CRDs section. `--detailed-exitcode` exits 2 when something would change (drift alone exits 0), `-o json` is machine-readable, and `--show-secrets` reveals Secret values. `deployah deploy` always upgrades an existing release, even when nothing changed, so Helm creates a new revision and runs upgrade hooks. `--skip-crds` skips CRD installation on a fresh install, `--force-hostname-change` bypasses the hostname guard, and `--resize-volumes` allows growing PVCs.

## Current limitations

- **Deployah does not build images.** Provide an image that already exists in a registry your cluster can pull from.
- **Stateful with persistence needs Kubernetes 1.32 or newer.** Not because StatefulSets with PVCs are new (they have existed since Kubernetes 1.9), but because Deployah relies on the StatefulSet PVC retention policy (`persistentVolumeClaimRetentionPolicy`), which reached GA in 1.32, plus stable `ReadWriteOncePod` support. Deployah checks the API version before deploy and fails fast on older clusters. Identity-only stateful components have no such floor.
- **Alpha schemas.** Manifest and platform schemas may break between releases.
- **Generated shapes are fixed.** Deployment, StatefulSet, Service, Ingress, HPA, PVC and the Prometheus monitor CRDs are built in; everything else is custom YAML.

## When not to use it

- You already have a Helm chart and release process you trust for that app.
- You only need a one-shot `kubectl create deployment` or `helm install` of a third-party chart.
- You need an operator-managed database or other specialized controllers.
- You want a Helm release of a vendor chart that you configure and version yourself; Deployah is for apps you deploy, not for distributing charts.

## References

- [Official website](https://deployah.dev)
- [GitHub repository](https://github.com/deployah-dev/deployah)
- [Spec reference](https://github.com/deployah-dev/deployah/blob/main/docs/spec-reference.md)
- [Platform file guide](https://github.com/deployah-dev/deployah/blob/main/docs/platform.md)
- [CLI reference](https://github.com/deployah-dev/deployah/blob/main/docs/cli/deployah.md)
- [Comparison with DevSpace, Werf, Score, Epinio and Kubero](https://github.com/deployah-dev/deployah/blob/main/docs/comparison.md)
- [Helm plugins](helm-tools.md)
