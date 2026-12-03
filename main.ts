import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I've been at one percent for twenty minutes — I'm not dying, I'm unionizing.";

// Entry gate: the line must be a real, bounded one-liner before anything is written.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(
    `Invalid entry line: must be 1-200 non-whitespace characters, got ${line.length}.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
