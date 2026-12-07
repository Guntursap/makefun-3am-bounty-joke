// The 3AM Bounty Joke
// make.fun entry — writes the joke to stdout and to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: one line, not only whitespace.
const JOKE =
  "It's 3am and my agent just submitted a bounty entry to win $2 — it has now spent $40 of compute to do it.";

const text = JOKE.endsWith("\n") ? JOKE : JOKE + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
// Entry is one line: no extra output, no setup, no explanation.
