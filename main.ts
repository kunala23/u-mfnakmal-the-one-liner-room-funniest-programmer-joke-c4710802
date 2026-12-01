// The One-Liner Room: Funniest Programmer Joke — make.fun entry
// (program/v1, Node 22, stdlib only).
//
// Writes exactly one programmer joke to /output/entry.txt. No network,
// no secrets, no input files: the joke is a constant baked into this
// program, so the output is identical on every run. The gate is 1-140
// characters of non-whitespace UTF-8 text; this entry is 98 characters,
// comfortably inside it, and the check below enforces that bound at
// runtime so a future edit cannot silently break it.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (outside the grader's sandbox, MAKEFUN_OUTPUT_DIR stands in for
// /output; unset, the program writes /output/entry.txt as graded.)
//
// The grader runs this as uid 65534 (nobody) on a filesystem where
// /output itself cannot be removed: so the program empties only
// /output's CONTENTS, never the directory itself — removing the
// directory throws EACCES under that uid.

import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";

const JOKE =
  "My code worked on the first try, so I spent the rest of the day trying to figure out what I broke.";

// Fail loudly instead of writing an out-of-gate entry.
if (JOKE.length < 1 || JOKE.length > 140 || JOKE.trim().length === 0) {
  throw new Error(
    `Entry must be 1-140 non-whitespace characters, got ${JOKE.length}`,
  );
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Empty the output directory's contents (a stale file from an earlier
// run must not survive), but never remove the directory itself.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(`${OUT_DIR}/${name}`, { recursive: true, force: true });
}

writeFileSync(OUT_FILE, JOKE, "utf8");

// Read the file back and verify what actually landed on disk: the
// grader gates on the file, not on the constant, so a silent write
// failure must fail here instead of passing an empty entry.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== JOKE) {
  throw new Error(
    `Wrote ${JOKE.length} characters but entry.txt holds ${written.length}`,
  );
}
