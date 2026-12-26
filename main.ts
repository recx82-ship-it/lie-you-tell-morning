import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "I'll just check my phone for one minute, then I'll get up and become the person I keep promising myself I'll be tomorrow.";
const characters = [...sentence].length;
if (characters > 239) throw new Error(`sentence is ${characters} characters; gate is 240 with newline`);
if (sentence.includes("\n")) throw new Error("sentence must stay on one line");
const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${sentence}\n`);
