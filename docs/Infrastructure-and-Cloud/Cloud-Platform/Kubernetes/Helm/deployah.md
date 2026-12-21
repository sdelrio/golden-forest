---
title: "Deployah: Spec-to-Release for Kubernetes"
description: "Deployah turns a short app spec into a real Helm release with one binary that embeds Helm, the Kubernetes client and Kind. No chart to maintain, nothing installed in the cluster."
tags: [kubernetes, devops, cli, tooling]
sidebar_label: "Deployah"
---

# Deployah: Spec-to-Release for Kubernetes

Deployah is an Apache-2.0 CLI that turns a short app spec into a standard Helm release. It applies the Source-to-Image idea to deployment: you bring an existing image, Deployah handles the release. The binary embeds Helm, the Kubernetes client and Kind, so there is no separate `helm` or `kubectl` to install and nothing to install in the cluster.

Ownership is split across two files. Developers write `deployah.yaml` (what to run); platform teams write `deployah.platform.yaml` (where it runs: contexts, domains, TLS, policy). The output is a normal Helm release, so `helm history` and `helm get manifest` still work when debugging.

:::info
The project site claims 20x less YAML than a maintained Helm chart for an nginx service with public HTTPS: 17 lines of spec against 340 lines of chart. For that example the generated Deployment, Service, Ingress and probes are equivalent.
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

Deployah parses the spec and validates it against a JSON Schema, resolves the chosen environment with variables, platform file and profiles, then renders Helm values and installs or upgrades the release.

`deployah plan <environment>` renders the chart and, when a previous release exists, diffs it against that baseline and live cluster state. `deployah resolve <environment>` previews hostname, TLS and runtime configuration offline.

:::warning
`deployah resolve` prints resolved runtime values and is not a secret store. Do not publish its output in CI logs.
:::

## The two files

The application side:

```yaml
apiVersion: v1-alpha.5
project: my-app
components:
  web:
    image: nginx:1.26
    port: 80
    expose: true
```

The platform side:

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

Both schemas are alpha (`v1-alpha.5` for manifests, `platform/v1-alpha.3` for platform files), so expect breaking changes between releases.

## Capabilities

- Services or `role: worker` components, as stateless Deployments or StatefulSets with optional per-pod PVCs.
- Multiple environments with variables and prefix-matched targets such as `review/pr-123`, each mapped to a context, domains and TLS.
- Platform profiles for placement, security, resource ceilings and scrape labels.
- HPA on CPU or memory, automatic TCP/HTTP probes for services, optional exec liveness probes for workers, and opt-in ServiceMonitor/PodMonitor (Prometheus Operator API required).
- Custom Kubernetes manifests and CRDs under `.deployah/`.

## Try it locally

`deployah cluster up` creates a Kind cluster and a `deployah.platform.yaml` with a `local` environment. Save this as `deployah.yaml`:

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

Then deploy and inspect:

```bash
deployah cluster up
deployah deploy local
deployah cluster status
deployah logs my-first-app
deployah delete my-first-app local
deployah cluster down
```

The platform file decides the hostname (`web.127.0.0.1.nip.io`) and TLS. You need a kubeconfig for a remote cluster, or Docker/Podman for the local cluster.

:::note
The local cluster's Ingress path uses `cloud-provider-kind`, which needs a rootful Docker daemon. Rootless Docker cannot mount the Docker socket and cannot expose local apps through Ingress.
:::

## Defaults and caveats

Without configuration, services run as a Deployment on port `8080` with one replica and automatic TCP startup, readiness and liveness probes. Workers get no traffic Service or Ingress and default to a 60s graceful stop (30s for services). `kind: stateful` adds a StatefulSet and headless Service. Stateful PVCs are fixed to `ReadWriteOncePod`, which requires CSI support or the PVC stays Pending; stateless persistence uses a shared `ReadWriteOnce` PVC and forces the `Recreate` strategy. PVCs are retained on delete and scale-down by default, but profiles can override retention via `pvcRetentionPolicy`.

CPU and memory requests are only applied when you ask for them, and only requests are applied today: limits on `resources` and presets are ignored. Profiles can cap requests with `maxResources`.

Deployah generates Deployments, StatefulSets, Services, headless Services, Ingresses, HPAs, PVCs, ServiceMonitors, PodMonitors and, for `tls.mode: selfSigned`, a TLS Secret. Other resources go under `.deployah/manifests/` as raw YAML; CRDs go under `.deployah/crds/` and follow Helm's chart CRD lifecycle: installed on a fresh release only, not updated or newly installed by later deploys, and left behind on uninstall. Extra manifests do not support Helm hook annotations; use `preDeploy`/`postDeploy` tasks instead.

## Commands

| Command | Purpose |
| :--- | :--- |
| `deployah init` | Interactive wizard for the spec and platform file (requires a terminal) |
| `deployah validate [environment]` | Offline schema check, plus platform cross-check and optional resolution |
| `deployah resolve <environment>` | Offline preview of hostname, TLS, context and runtime environment |
| `deployah plan <environment>` | Read-only diff against the release baseline and live state; needs cluster access |
| `deployah deploy <environment>` | Validate, run guards, then Helm install or upgrade |
| `deployah status`, `logs`, `shell`, `delete` | Day-2 operations scoped to a project |
| `deployah run <task> <environment>` | Run a spec task as a one-off Job |
| `deployah cluster up/status/down` | Manage the optional local Kind cluster |

`plan` supports `--detailed-exitcode` (2 on changes, drift alone exits 0), `-o json` and `--show-secrets`. `deploy` always upgrades an existing release, even when nothing changed, creating a new Helm revision and running upgrade hooks. It also supports `--skip-crds`, `--force-hostname-change` and `--resize-volumes`. Volume resize requires a StorageClass with `allowVolumeExpansion: true`; for stateful components Deployah orphan-deletes the StatefulSet so `volumeClaimTemplates` can be rewritten while pods and PVCs keep running.

## Limitations

- **No image builds.** You provide an image in a registry the cluster can pull from.
- **Stateful persistence requires Kubernetes 1.32 or newer.** Not because StatefulSets with PVCs are new (they have existed since 1.9), but because Deployah relies on the StatefulSet PVC retention policy (`persistentVolumeClaimRetentionPolicy`), GA in 1.32, plus stable `ReadWriteOncePod` support. Deployah checks the API version and fails fast; identity-only stateful components have no floor.
- **Alpha schemas.** Manifest and platform schemas may break between releases.
- **Existing workloads cannot change kind or persistence shape.** Switching between `stateless` and `stateful`, or adding/removing `persistence` on an existing StatefulSet, is rejected; delete and redeploy.

## When not to use it

- You already have a Helm chart and release process you trust.
- You only need a one-shot `kubectl create deployment` or a third-party chart.
- You need an operator-managed database or specialized controllers.
- You want to distribute or version a reusable chart for other teams.

## References

- [Official website](https://deployah.dev)
- [GitHub repository](https://github.com/deployah-dev/deployah)
- [Spec reference](https://github.com/deployah-dev/deployah/blob/main/docs/spec-reference.md)
- [Platform file guide](https://github.com/deployah-dev/deployah/blob/main/docs/platform.md)
- [Workloads and persistence](https://github.com/deployah-dev/deployah/blob/main/docs/workloads.md)
- [Custom manifests and CRDs](https://github.com/deployah-dev/deployah/blob/main/docs/custom-manifests-and-crds.md)
- [CLI reference](https://github.com/deployah-dev/deployah/blob/main/docs/cli/deployah.md)
- [Comparison with DevSpace, Werf, Score, Epinio and Kubero](https://github.com/deployah-dev/deployah/blob/main/docs/comparison.md)
- [Helm plugins](helm-tools.md)
