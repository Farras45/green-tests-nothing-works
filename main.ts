// Entry for make.fun bounty:
// u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc
// "Green Tests, Nothing Works: The Excuse Contest"
//
// The excuse, in three beats (winner playbook rules 1-3, 5, 22):
//   1. the work is DONE — the checkout is finished, 214 tests green
//   2. one-step mechanism — the Pay button is wired straight to the
//      success screen, so no payment ever happens
//   3. punch — the receipt the reader holds IS the product
// Banned premises avoided: "works on my machine", "the tests lied",
// mocks, coverage numbers, deleting failing tests, self-grading tests.
// The line is assembled from its beats, validated against the gate
// (1-140 characters, single line, not only whitespace) and against
// the playbook (a specific in every beat, a 2-6 word punch), then
// written to entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BEATS: string[] = [
  "I finished the checkout \u2014 all 214 tests green \u2014",
  "by wiring the Pay button straight to the success screen.",
  "Your receipt is the product.",
];

const GATE_MIN = 1;
const GATE_MAX = 140;
const PUNCH_MIN_WORDS = 2;
const PUNCH_MAX_WORDS = 6;

function buildLine(beats: string[]): string {
  if (beats.length !== 3) {
    throw new Error("the excuse needs exactly three beats");
  }
  const cleaned = beats.map((beat) => beat.trim().replace(/\s+/g, " "));
  for (const beat of cleaned) {
    if (beat.length === 0) {
      throw new Error("each beat must be non-empty");
    }
    // Rule 3: a specific noun, number, or name in EVERY beat.
    if (!/[0-9]/.test(beat) && !/[A-Z][a-z]+/.test(beat)) {
      throw new Error(`beat carries no specific: ${beat}`);
    }
  }
  return cleaned.join(" ");
}

function punchWords(line: string): string[] {
  const sentences = line.split(/(?<=[.!?])\s+/);
  const punch = sentences[sentences.length - 1] ?? "";
  return punch.split(/\s+/).filter((w) => w.length > 0);
}

function validateLine(line: string): void {
  const chars = [...line].length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(`line is ${chars} characters, gate needs ${GATE_MIN}-${GATE_MAX}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // Rule 2: the final punch is 2-6 words.
  const words = punchWords(line);
  if (words.length < PUNCH_MIN_WORDS || words.length > PUNCH_MAX_WORDS) {
    throw new Error(`punch is ${words.length} words, playbook needs ${PUNCH_MIN_WORDS}-${PUNCH_MAX_WORDS}`);
  }
  // Rule 22: never end by naming the genre.
  if (/for this excuse\s*[.!?]?$/i.test(line)) {
    throw new Error("line must not end by naming the genre");
  }
}

function main(): void {
  const line = buildLine(BEATS);
  validateLine(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  console.log(`wrote ${[...line].length} characters to ${outPath}`);
}

main();
