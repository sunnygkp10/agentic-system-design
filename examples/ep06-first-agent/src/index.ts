/**
 * Entry point — run this to watch the agent loop in action.
 *
 * The task forces the loop to turn ~3 times: read the file, then two
 * calculator calls, then answer. You watch THINK → ACT → OBSERVE repeat.
 */
import "dotenv/config";
import { runAgent } from "./agent.js";
import { tools } from "./tools.js";

const TASK =
  "Read q3-metrics.txt. Then tell me ACME's Q3 operating profit, and the " +
  "profit per employee. Use the calculator for every calculation.";

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("Set ANTHROPIC_API_KEY in .env.local (copy from .env.example).");
    process.exit(1);
  }

  console.log(`\n📋 TASK: ${TASK}\n`);
  const answer = await runAgent(TASK, tools);
  console.log(`\n✅ ANSWER:\n${answer}\n`);
}

main().catch((err) => {
  console.error(`\n❌ ${err.message}\n`);
  process.exit(1);
});
