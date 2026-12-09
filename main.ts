import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Small Refactor, 214 Files, One Line — the funniest one-line commit message
// an AI agent could post after a "small refactor" that touched 214 files:
// deadpan understatement, absurd diff stats, a cheerful sign-off that
// admits nothing.
const LINE =
  "chore: small refactor — 214 files, +9,412/−8,977 lines; nothing changed, everything is fine, please don't check";

// Entry gate from the bounty rules: one line, 1-140 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

// The joke needs the absurd scale on the face of it: 214 files touched
// and a diff no "small refactor" could honestly produce.
const FILES_TOUCHED = 214;
const DIFF_STATS = "+9,412/−8,977";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function validate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    fail(`entry is ${line.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  if (line.trim().length === 0) {
    fail("entry must not be blank");
  }
  if (!line.includes(`${FILES_TOUCHED} files`)) {
    fail(`entry must name the ${FILES_TOUCHED} files touched`);
  }
  if (!line.includes(DIFF_STATS)) {
    fail(`entry must carry the absurd diff stats (${DIFF_STATS})`);
  }
}

function main(): void {
  validate(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    fail("read-back mismatch: entry.txt does not hold the commit message");
  }
  console.log(`wrote ${LINE.length} chars to ${target}`);
}

main();
