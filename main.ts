// Missed the 9 AM Call? Best One-Line Excuse Wins
// Writes the champion one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Zero dependencies, no network, deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry — from 8:55 to 9:05 I argued with my toddler that pants aren't optional, and the toddler won.";

function checkGate(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 120) {
    throw new Error(`gate: entry must be 1-120 code points, got ${codePoints}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("gate: entry must be a single line");
  }
  // No control characters (C0/C1) anywhere in the line.
  if (/[\u0000-\u001f\u007f-\u009f]/.test(text)) {
    throw new Error("gate: entry must not contain control characters");
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("gate: entry must not have leading or trailing whitespace");
  }
}

function main(): void {
  checkGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // UTF-8, no trailing newline.
  writeFileSync(outPath, ENTRY, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match the champion line");
  }
  checkGate(written);
  console.log(`wrote ${outPath} (${[...written].length} code points)`);
}

main();
