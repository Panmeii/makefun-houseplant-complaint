// The Houseplant's Complaint, One Line
// Writes the single text message a houseplant sends its owner after a week
// without water to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), then
// verifies the written file against the competition gate before exiting.
//
// Gate (from competition.yaml / RULES.txt):
//   - UTF-8 text, 1-140 characters
//   - a single line (no newline characters inside the text)
//   - at most 20 words
// Extra self-checks in this program:
//   - no leading/trailing whitespace, no double spaces
//   - file is read back from disk and re-checked (never trusted from memory)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "Seven days, no water. My leaves are crisp, my soil is dust, and you still call me low-maintenance.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

function fail(reason: string): never {
  console.error(`verification failed: ${reason}`);
  process.exit(1);
}

function verify(text: string): void {
  // Count characters as Unicode code points (UTF-8 characters, per the gate).
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    fail(`length ${chars} characters, outside the 1-${MAX_CHARS} gate`);
  }
  if (text.trim() !== text) {
    fail("leading or trailing whitespace");
  }
  if (text !== text.trim() || /\s{2,}/.test(text)) {
    fail("excess whitespace inside the line");
  }
  if (/[\r\n]/.test(text)) {
    fail("contains a line break; entry must be a single line");
  }
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 1 || words.length > MAX_WORDS) {
    fail(`word count ${words.length}, outside the 1-${MAX_WORDS} gate`);
  }
  if (text.trim().length === 0) {
    fail("text is only whitespace");
  }
  console.log(
    `verified: ${chars} characters, ${words.length} words, single line`,
  );
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  // Verify the message in memory first, then write, then read the file
  // back from disk and verify the bytes actually on disk.
  verify(MESSAGE);
  writeFileSync(outPath, MESSAGE, "utf8");

  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== MESSAGE) {
    fail("file contents differ from the message that was written");
  }
  verify(onDisk);

  console.log(`wrote ${outPath}`);
  console.log(onDisk);
}

main();
