// The Moon Finally Answers Back — make.fun entry.
//
// The program writes a single line to /output/entry.txt: the Moon,
// after four thousand years of being wished on, howled at and promised
// to, finally says something back.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The line is built from three beats, so the comeback stays easy to
// retime: everything humanity has done to the Moon, the promise it
// keeps making, and then — held back to the very end — the reply.
const ADDRESS =
  "You've wished on me, howled at me and sworn 'tomorrow I'll change' for four thousand years";
const TURN = "here is my first reply";
const PUNCHLINE = "I believed you the first nine hundred times.";

// Joins the beats into the single spoken line: a long-suffering set-up,
// an em dash, and the turn landing in the final clause.
function composeLine(): string {
  return `${ADDRESS} — ${TURN}: ${PUNCHLINE}`;
}

// The gate accepts UTF-8 text of 1 to 240 characters, not only
// whitespace, so the line is checked against exactly that.
const MAX_CHARS = 240;

const PRIMARY_OUTPUT = "/output/entry.txt";
const FALLBACK_OUTPUT = join(process.cwd(), "output", "entry.txt");

// Counts characters the way the gate does: by code point, not by
// UTF-16 code unit, so an em dash or an emoji can never skew the total.
function charCount(text: string): number {
  return [...text].length;
}

function validate(line: string): void {
  const length = charCount(line);
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(`entry must be 1..${MAX_CHARS} characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
}

function main(): void {
  const line = composeLine();
  validate(line);
  try {
    writeEntry(PRIMARY_OUTPUT, line);
    console.log(`wrote ${charCount(line)} characters to ${PRIMARY_OUTPUT}`);
  } catch {
    writeEntry(FALLBACK_OUTPUT, line);
    console.log(`wrote ${charCount(line)} characters to ${FALLBACK_OUTPUT}`);
  }
}

main();
