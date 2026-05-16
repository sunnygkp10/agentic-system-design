/**
 * Two real tools. Each is just a name, a schema the model can read, and a
 * function that runs. That's all a "tool" is.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Tool } from "./agent.js";

const DATA_DIR = resolve(import.meta.dirname, "../data");

export const readFile: Tool = {
  name: "read_file",
  description: "Read a text file from the data directory. Returns its contents.",
  input_schema: {
    type: "object",
    properties: {
      filename: { type: "string", description: "File name, e.g. q3-metrics.txt" },
    },
    required: ["filename"],
  },
  run: ({ filename }: { filename: string }) => {
    // Stay inside data/ — never let a tool argument escape the sandbox.
    const path = resolve(DATA_DIR, filename);
    if (!path.startsWith(DATA_DIR)) throw new Error("path escapes data directory");
    return readFileSync(path, "utf8");
  },
};

export const calculator: Tool = {
  name: "calculator",
  description: "Evaluate one arithmetic expression. Supports + - * / ( ) and decimals.",
  input_schema: {
    type: "object",
    properties: {
      expression: { type: "string", description: "e.g. (482000 - 357000) / 14" },
    },
    required: ["expression"],
  },
  run: ({ expression }: { expression: string }) => {
    if (!/^[\d\s+\-*/().]+$/.test(expression)) throw new Error("only arithmetic is allowed");
    const value = Function(`"use strict"; return (${expression});`)();
    return String(value);
  },
};

export const tools: Tool[] = [readFile, calculator];
