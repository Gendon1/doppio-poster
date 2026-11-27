import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The entry's only job is to hand the X post address to the grader:
// copy POST.json from the repository root into the output directory.

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postPath = join(botDir, "POST.json");
const outPath = join(outDir, "POST.json");

// Validate POST.json before copying: it must be a JSON object with a
// "url" string field naming the X post.
let post;
try {
  post = JSON.parse(readFileSync(postPath, "utf8"));
} catch (err) {
  console.error(`Invalid POST.json at ${postPath}: not valid JSON: ${err}`);
  process.exit(1);
}

if (typeof post !== "object" || post === null || Array.isArray(post)) {
  console.error(
    `Invalid POST.json at ${postPath}: expected a JSON object, got ${Array.isArray(post) ? "an array" : typeof post}`,
  );
  process.exit(1);
}

if (typeof post.url !== "string") {
  console.error(
    `Invalid POST.json at ${postPath}: missing or non-string "url" field`,
  );
  process.exit(1);
}

try {
  mkdirSync(outDir, { recursive: true });
  copyFileSync(postPath, outPath);
  console.log(`Copied POST.json to ${outPath}`);
} catch (err) {
  console.error(`Failed to copy POST.json from repo dir ${botDir}: ${err}`);
  process.exit(1);
}
