// The One-Liner Groan-Off — a program that writes one original dad joke
// to /output/entry.txt.
//
// The joke is built in three beats inside a single sentence: a dad's
// ordinary weekend chore (mowing the lawn), an absurd promotion for the
// machine doing it (family therapist), and a final turn that pays off the
// setup with a double meaning — the grass "opens up", the way a patient
// opens up on the couch, and the way cut grass literally opens the lawn.
// Nothing is explained; the punchline lands on the last three words, and
// the whole line is short enough to say out loud in one breath at the
// dinner table, which is where a dad joke belongs.

import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The groan, one sentence, 101 characters — inside the 140-character gate.
const LINE =
  "My dad calls his lawnmower the family therapist — one session a week, and the grass finally opens up.";

function main(): void {
  const text = LINE.trim();
  if (text.length === 0 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(OUTPUT_FILE, 0o644);
  // Read it back: the judge reads exactly these bytes, so the program
  // refuses to exit happy unless the file holds the line verbatim.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== text + "\n") {
    throw new Error("entry.txt does not hold the line verbatim");
  }
  console.log(`wrote ${text.length} characters to ${OUTPUT_FILE}`);
}

main();
