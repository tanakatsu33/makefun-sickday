// make.fun entry: The Funniest Sick-Day Excuse (program/v1).
// Writes one line of text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 200;
const OUTPUT_FILE = "entry.txt";

// The excuse, built in three parts. Joined, they form the exact entry text.
const SETUP = "Can't come in — my smart lock updated overnight, "; // the inciting incident
const ESCALATION = "decided I'm a security risk, "; // the device turns on its owner
const PUNCHLINE =
  "and now I'm negotiating with my own front door from the porch in my pajamas."; // the absurd image
const ENTRY: string = SETUP + ESCALATION + PUNCHLINE;

// Every Unicode line break: LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/;

function validate(text: string): void {
  const codePoints = Array.from(text).length;
  if (codePoints < MIN_CODE_POINTS || codePoints > MAX_CODE_POINTS) {
    throw new Error(
      `entry must be ${MIN_CODE_POINTS}-${MAX_CODE_POINTS} code points, got ${codePoints}`,
    );
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Exactly one trailing newline after the entry.
writeFileSync(join(outDir, OUTPUT_FILE), ENTRY + "\n", "utf8");
