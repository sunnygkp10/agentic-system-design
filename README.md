# Agentic System Design — Companion Code

Working code for the **Agentic System Design** course by [@TheSunnyTiwari](https://www.youtube.com/@TheSunnyTiwari).

Reading the code here without watching the videos should still teach you something. Each episode that ships code is an immutable git tag — check one out and you get exactly the state of the system at that point in the course.

## What's inside

| Path | What it is |
|---|---|
| [`examples/`](./examples) | Standalone, minimal per-episode demos. Teaching toys — deliberately small, each maps to a specific episode. |
| [`ai-digest/`](./ai-digest) | The anchor project: a real, deployable agentic system built brick-by-brick from Chapter 3 onward. (Placeholder until then.) |
| [`docs/`](./docs) | Design docs, authored as the course needs them (design doc, threat model, etc.). |

## Episode → tag map

| Tag | Episode | Code |
|---|---|---|
| `ep06-first-agent` | Ch 1 · Ep 6 — Your first agent (ReAct) | [`examples/ep06-first-agent/`](./examples/ep06-first-agent) |

_(More tags land as the course progresses.)_

## Follow along

Requires **Node ≥ 20**. The repo pins its package manager via [Corepack](https://nodejs.org/api/corepack.html) — you don't need to install pnpm yourself.

```bash
git clone https://github.com/sunnygkp10/agentic-system-design.git
cd agentic-system-design
corepack enable          # provisions the pinned pnpm version
pnpm install             # installs all workspaces

# run a specific example
cd examples/ep06-first-agent
cp .env.example .env.local   # add your ANTHROPIC_API_KEY
pnpm start
```

To see the code as it was at a given episode:

```bash
git checkout ep06-first-agent
```

## License

[MIT](./LICENSE). The code is open; the course videos and written guides are not part of this repo.
