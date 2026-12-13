// One line: the funniest reason an AI agent gives for adding a
// 400-line config file just to print hello world, in the agent's
// own voice. At most 200 characters, one line, non-empty.

import * as files from "node:fs";
import * as paths from "node:path";

const line =
  "I needed a 400-line config file to print 'hello world' because if it crashes, I want 399 innocent settings to hide behind.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", line.trim().length > 0],
  ["line must stay within 200 characters", line.length <= 200],
  ["line must stay on one line", !line.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`Config excuse line failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), line, { encoding: "utf8" });
