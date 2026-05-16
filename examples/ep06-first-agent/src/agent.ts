/**
 * The minimum-viable agent — Ch 1 · Ep 6.
 *
 * `runAgent` below is the Episode 6 core loop, made real. The pseudocode hid three
 * things behind names (`llm.call`, `runTool`, `toolMessage`); here they are.
 * Everything else in the course is about making this loop survive production.
 */
import Anthropic from "@anthropic-ai/sdk";

const MAX_STEPS = 8; // the stopping rule — no agent loops forever
const MODEL = "claude-sonnet-4-6";

const SYSTEM_PROMPT = `You are a precise task agent.
Use the provided tools to gather facts and do exact arithmetic — never compute
numbers in your head. When you have the final answer, state it plainly without
calling another tool.`;

export type Tool = {
  name: string;
  description: string;
  input_schema: Anthropic.Tool.InputSchema;
  run: (input: any) => Promise<string> | string;
};

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment

/** THINK — one model turn. Returns whether we're done, plus any tool it wants. */
const llm = {
  async call({ messages, tools }: { messages: any[]; tools: Tool[] }) {
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: messages[0].content, // the pseudocode keeps system in the array; the API wants it split out
      messages: messages.slice(1),
      tools: tools.map(({ name, description, input_schema }) => ({
        name,
        description,
        input_schema,
      })),
    });

    const toolCall = res.content.find((b) => b.type === "tool_use") as
      | Anthropic.ToolUseBlock
      | undefined;
    const answer = res.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();

    if (toolCall) console.log(`  🧠 THINK → call ${toolCall.name}(${JSON.stringify(toolCall.input)})`);
    else console.log(`  🧠 THINK → done`);

    // The returned object IS the assistant message, so `messages.push(reply, …)` just works.
    return {
      role: "assistant" as const,
      content: res.content,
      done: res.stop_reason !== "tool_use",
      answer,
      toolCall,
    };
  },
};

/** ACT — run the tool the model picked. */
async function runTool(toolCall: Anthropic.ToolUseBlock, tools: Tool[]) {
  const tool = tools.find((t) => t.name === toolCall.name);
  const result = tool
    ? await Promise.resolve(tool.run(toolCall.input)).catch((e) => `Error: ${e.message}`)
    : `Error: unknown tool "${toolCall.name}"`;
  console.log(`  🔧 ACT   → ${result.replace(/\n/g, " ").slice(0, 120)}`);
  return result;
}

/** OBSERVE — package the tool result as the next message back to the model. */
function toolMessage(toolCall: Anthropic.ToolUseBlock, result: string) {
  return {
    role: "user" as const,
    content: [{ type: "tool_result" as const, tool_use_id: toolCall.id, content: result }],
  };
}

// ─── This is the Episode 6 loop. Read it top to bottom. ────────────────────
export async function runAgent(task: string, tools: Tool[]) {
  let messages: any[] = [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: task },
  ];

  for (let step = 0; step < MAX_STEPS; step++) {
    const reply = await llm.call({ messages, tools }); // THINK

    if (reply.done) return reply.answer; // exit

    const result = await runTool(reply.toolCall!, tools); // ACT
    messages.push(reply, toolMessage(reply.toolCall!, result)); // OBSERVE
  }
  throw new Error("budget exceeded"); // stopping rule
}
