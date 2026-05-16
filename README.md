<div align="center">

# 🤖 Agentic System Design

### Build production-grade AI agents — brick by brick, from first loop to deploy.

Companion code for the **Agentic System Design** course
by [@TheSunnyTiwari](https://www.youtube.com/@TheSunnyTiwari).

[![Course](https://img.shields.io/badge/course-Agentic%20System%20Design-7c3aed)](https://www.youtube.com/@TheSunnyTiwari)
[![License: MIT](https://img.shields.io/badge/license-MIT-22c55e)](./LICENSE)
[![Node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![pnpm](https://img.shields.io/badge/pnpm-pinned-f69220?logo=pnpm&logoColor=white)](https://pnpm.io)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)

</div>

---

Reading the code here without watching the videos should still teach you
something. Every episode that ships code is an **immutable git tag** — check one
out and you get exactly the state of the system at that point in the course.

## 📦 What's inside

| Path | What it is |
|---|---|
| [`examples/`](./examples) | Standalone, minimal per-episode demos. Teaching toys — deliberately small, each maps to a specific episode. |
| [`ai-digest/`](./ai-digest) | The anchor project: a real, deployable agentic system built brick-by-brick from Chapter 3 onward. _(Placeholder until then.)_ |
| [`docs/`](./docs) | Design docs, authored as the course needs them (design doc, threat model, etc.). |

## 🗺️ Episode → tag map

| Tag | Episode | Code |
|---|---|---|
| `ep06-first-agent` | Ch 1 · Ep 6 — Your first agent (ReAct) | [`examples/ep06-first-agent/`](./examples/ep06-first-agent) |

_(More tags land as the course progresses.)_

## 🚀 Follow along

Requires **Node ≥ 20**. The repo pins its package manager via
[Corepack](https://nodejs.org/api/corepack.html) — you don't need to install
pnpm yourself.

**Don't have Node?** The easiest cross-platform way is
[nvm](https://github.com/nvm-sh/nvm) (it also installs Node in a user-writable
spot, which avoids the `corepack enable` permission error below):

```bash
# macOS / Linux — install nvm, then Node 20
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
nvm install 20
```

On Windows, use [nvm-windows](https://github.com/coreybutler/nvm-windows), or
grab the official installer from [nodejs.org](https://nodejs.org/en/download).

```bash
git clone https://github.com/sunnygkp10/agentic-system-design.git
cd agentic-system-design
corepack enable          # provisions the pinned pnpm version
pnpm install             # installs all workspaces
# corepack issues? see Troubleshooting below

# run a specific example
cd examples/ep06-first-agent
cp .env.example .env.local   # add your ANTHROPIC_API_KEY
pnpm start
```

To see the code exactly as it was at a given episode:

```bash
git checkout ep06-first-agent
```

## 🛠️ Troubleshooting

<details>
<summary><code>corepack: command not found</code></summary>

Some Node installs (a few Linux distro packages) ship without Corepack. Add it
manually:

```bash
npm install -g corepack
corepack enable
```
</details>

<details>
<summary><code>corepack enable</code> fails with <code>EACCES</code> / permission denied</summary>

Corepack is trying to write pnpm shims into a Node directory you don't own
(system-wide Node install). Either run it with elevated permissions:

```bash
sudo corepack enable
```

or — recommended — install Node via [nvm](https://github.com/nvm-sh/nvm) so it
lives in a user-writable location (see **Follow along** above), then retry.
</details>

<details>
<summary><code>ANTHROPIC_API_KEY</code> missing / 401 from the API</summary>

Make sure you copied the env file and added your key:

```bash
cp .env.example .env.local   # inside the example folder
# then edit .env.local and set ANTHROPIC_API_KEY=sk-ant-...
```

Get a key from the [Anthropic Console](https://console.anthropic.com/).
</details>

<details>
<summary>Wrong Node version (<code>engine</code> warning or syntax errors)</summary>

Check your version and switch if needed:

```bash
node --version          # must be ≥ 20
nvm use 20              # if you installed Node via nvm
```
</details>

## 📄 License

[MIT](./LICENSE). The code is open; the course videos and written guides are
not part of this repo.

---

<div align="center">
<sub>⭐ Star the repo to follow along as the system grows, episode by episode.</sub>
</div>
