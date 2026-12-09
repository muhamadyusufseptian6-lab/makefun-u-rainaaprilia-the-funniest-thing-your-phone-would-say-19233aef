// The Funniest Thing Your Phone Would Say — make.fun entry.
// Writes one line (151 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic: no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "It is 2:47am. You have watched 14 sink-repair videos and you do not own a sink. I am at 3%, and I just spent $14.99 on a wrench. I bought the sink too.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check (mirrors the sealed scorer): 1-200 UTF-8 characters,
// one line, not whitespace-only. Fail loudly instead of writing bad output.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `entry must be one line of 1-200 non-blank characters, got ${ENTRY.length}`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
