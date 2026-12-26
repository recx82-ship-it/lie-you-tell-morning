import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'll just check my phone for one minute, then I'll get up and become the person I keep promising myself I'll be tomorrow.";
if ([...line].length > 239 || line.includes("\n")) {
  throw new Error(`line is ${[...line].length} characters, gate is 240 with newline`);
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
