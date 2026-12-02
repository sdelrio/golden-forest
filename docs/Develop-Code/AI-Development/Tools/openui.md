---
title: "OpenUI - Generative UI"
description: "OpenUI is an open standard for Generative UI: a compact, streaming-first language that lets any model build interactive interfaces from your own React components."
tags: [ai, agents, web-development, llm]
---

import Card from '@site/src/components/Card/Card';
import CardGroup from '@site/src/components/Card/CardGroup';
import Steps from '@site/src/components/Steps/Steps';
import Step from '@site/src/components/Steps/Step';

# OpenUI

OpenUI is an open standard for **Generative UI**: instead of answering in Markdown or picking from pre-built UI responses, the model composes an interface from a component library you control. At the core is **OpenUI Lang**, a compact line-oriented language that any model can generate, paired with a renderer that draws each line as it streams.

The result is an app where "compare these two quarters" returns a real chart and table, built from your own components and your own design system.

## How it works

```mermaid
flowchart LR
    Lib["Component Library<br/>(your components)"] --> Prompt["System Prompt<br/>(generated spec)"]
    Prompt --> LLM["Any LLM"]
    LLM --> Stream["OpenUI Lang Stream"]
    Stream --> Renderer["Renderer<br/>(parse + validate)"]
    Renderer --> UI["Live UI"]
```

1. You define the components the model may use.
2. OpenUI turns that library into a system prompt.
3. A model (through the OpenUI Gateway or your own provider) answers in OpenUI Lang.
4. The `Renderer` maps each line to a React component as it arrives.

A response is a list of assignments, using positional arguments instead of repeated JSON keys:

```text
root = Card([title])
title = TextContent("Order 42")
```

## When to use it

- **Chat and agent products** where a text answer is the wrong shape: dashboards, comparisons, forms, monitoring views.
- **Token and latency budgets matter**: OpenUI reports up to 67% fewer tokens than [equivalent JSON](https://github.com/thesysdev/openui/tree/main/benchmarks), and streaming starts rendering before generation ends.
- **You need a controlled surface**: the model can only emit components you registered, so it cannot invent markup or styles.
- **Your frontend is already React** and you have a component library worth reusing.

## When not to use it

- **Static content**: docs, blogs and marketing pages do not need generation at runtime.
- **Plain text is enough**: Markdown is cheaper and simpler when the answer has no structure.
- **The output is not component based**: canvas, 3D scenes or free-form SVG do not map cleanly onto a component library.
- **You cannot maintain the library**: every component and prop you expose becomes prompt surface and a thing the model can get wrong.
- **Non-React frontends**: Vue, Angular and Svelte integrations exist, but the reference implementation and examples are React-first.

## Advantages and disadvantages

| Advantages | Disadvantages |
| :--- | :--- |
| Token-efficient, line-oriented format | Another DSL to learn, prompt and debug |
| Renders progressively while streaming | Partial UI can reflow as data arrives |
| Output constrained to your components | Quality is capped by the component library design |
| Works with any model or provider | Reliability features (Gateway, Autofix) are vendor services |
| Invalid parts are dropped, the rest still renders | Young ecosystem with fast-moving APIs |

:::info
Token savings do not survive a bloated library. Every extra component adds prompt tokens and another way for the model to pick the wrong one. Keep the exposed set small.
:::

## Quick start

<Steps>
  <Step title="Scaffold an app">
    ```bash
    npx @openuidev/cli@latest create
    ```
    Pick an agent framework; the CLI creates the project and installs dependencies.
  </Step>
  <Step title="Define the library">
    Register the components the model may emit, then export the spec the server needs:
    ```bash
    npx @openuidev/cli@latest generate src/lib/openui.tsx --spec --out src/lib/openui.spec.json
    ```
  </Step>
  <Step title="Call a model">
    Send `generateSystemPrompt({ library })` with the user message and stream the completion. Keep the API key on the server.
  </Step>
  <Step title="Render the stream">
    Pass the accumulated text to `Renderer` with your library and `isStreaming` flag. Structure renders first, data fills in.
  </Step>
</Steps>

:::tip
The video's demo app, [Generative UI - Nova Designs](https://github.com/Nova-Designs-Creative/Generative-UI-Nova-Designs), is a complete Next.js + Groq example: clone it, set `GROQ_API_KEY` in `.env` and run `npm run dev`.
:::

## Resources

<CardGroup cols={2}>
  <Card title="Live Demo" href="https://www.openui.com/chat" icon="mdi:play-circle">
    Chat with an agent that answers in generated interfaces.
  </Card>
  <Card title="Demo Source" href="https://github.com/Nova-Designs-Creative/Generative-UI-Nova-Designs" icon="mdi:github">
    Next.js chat app built with OpenUI and Groq.
  </Card>
</CardGroup>

## References

- [OpenUI website](https://www.openui.com/)
- [OpenUI documentation](https://www.openui.com/docs)
- [OpenUI Lang specification](https://www.openui.com/docs/openui-lang/specification)
- [Token-efficiency benchmarks](https://github.com/thesysdev/openui/tree/main/benchmarks)
- [GitHub repository](https://github.com/thesysdev/openui)
- [Video: build a generative UI app](https://www.youtube.com/watch?v=dqE1uD8wJlU&t=23s)
- [Demo source code](https://github.com/Nova-Designs-Creative/Generative-UI-Nova-Designs)
