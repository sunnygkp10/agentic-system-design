# Ep 06 — Your first agent (ReAct)

> Ch 1 · Episode 6. The core idea: *"An agent is a loop with a budget."*

This is the **whole pattern**, runnable. An agent is a for-loop around an LLM
call that has tools, plus a stopping rule. Nothing more.

```
THINK   → model decides: answer, or call a tool?
  ACT   → run the tool it picked
  OBSERVE → feed the result back
  …repeat, capped at MAX_STEPS…
```

[`src/agent.ts`](./src/agent.ts) is that pattern made real. The pseudocode
hid three names — `llm.call`, `runTool`, `toolMessage` — and this file is just
those three filled in. The `runAgent` function at the bottom is line-for-line
the Episode 6 loop.

## Run it

```bash
corepack enable                 # once, if you haven't
pnpm install                    # from the repo root
cd examples/ep06-first-agent
cp .env.example .env.local      # paste your ANTHROPIC_API_KEY
pnpm start
```

### What you'll see

The agent is asked to read [`data/q3-metrics.txt`](./data/q3-metrics.txt) and
compute Q3 operating profit and profit per employee. It can't do math itself —
so the loop turns about three times:

```
📋 TASK: Read q3-metrics.txt. Then tell me ACME's Q3 operating profit …

  🧠 THINK → call read_file({"filename":"q3-metrics.txt"})
  🔧 ACT   → ACME Corp — Q3 internal metrics … Revenue: 482000 …
  🧠 THINK → call calculator({"expression":"482000 - 357000"})
  🔧 ACT   → 125000
  🧠 THINK → call calculator({"expression":"125000 / 14"})
  🔧 ACT   → 8928.571428571428
  🧠 THINK → done

✅ ANSWER:
Q3 operating profit is $125,000, and profit per employee is ≈ $8,928.57.
```

## The point

This works — and in production it breaks in about thirty ways. Hallucinated
tool calls, infinite loops you find via the bill, costs that balloon on one
unusual input, prompts that worked yesterday. That's not a flaw in this code;
it's the rest of the course. Part 1 built the thing. Part 2 makes it survive.

The two tools ([`src/tools.ts`](./src/tools.ts)) are deliberately tiny: a
sandboxed file reader and an arithmetic-only calculator. A tool is just a
name, a schema the model reads, and a function that runs.
