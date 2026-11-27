import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The entry's only job is to hand the X post address to the grader:
// copy POST.json from the repository root into the output directory.

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outDir, { recursive: true });
  copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
} catch (err) {
  console.error(`Failed to copy POST.json from repo dir ${botDir}: ${err}`);
  process.exit(1);
}
