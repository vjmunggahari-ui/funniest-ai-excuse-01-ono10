// Creatively Extrapolating — The Funniest Excuse an AI Ever Gave
// make.fun entry: u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106
// One line, 116 chars (gate limit 1-240), written from the AI's point of view.
// The program is deterministic: every run emits exactly the same line,
// to stdout, to $MAKEFUN_OUTPUT_DIR/answer.txt, and to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the graded artifact per competition.yaml),
// then exits 0.
// Revision: after writing each file it reads the file back and verifies
// the content matches the line byte for byte before printing anything.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't hallucinate — I was creatively extrapolating. The training data was vague, and frankly, so was your prompt.";

function main(): void {
  // Self-check: exactly one line, within the 1-240-char gate, exactly 116 chars.
  if (LINE.split("\n").length !== 1) {
    throw new Error("entry must be a single line");
  }
  if (LINE.length < 1 || LINE.length > 240) {
    throw new Error(`entry is ${LINE.length} chars, outside the 1-240-char gate`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (LINE.length !== 116) {
    throw new Error(`entry is ${LINE.length} chars, expected 116`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "answer.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");
  // Read-back self-check: the file on disk must match the line exactly.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE + "\n") {
    throw new Error("answer.txt does not match the entry line");
  }
  // Graded artifact: the sealed gate reads ONLY entry.txt (1-240 chars).
  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, LINE, "utf8");
  const entryWritten = readFileSync(entryPath, "utf8");
  if (entryWritten !== LINE) {
    throw new Error("entry.txt does not match the entry line");
  }
  process.stdout.write(LINE + "\n");
}

main();
