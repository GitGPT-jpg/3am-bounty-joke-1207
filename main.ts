// The 3AM Bounty Joke — entry program.
// Writes one joke line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+ standard library only. Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Angle: the win is real but the token bill eats it — the tired builder's
// exact 3am arithmetic, with "passive income" as the delusional punchline.
const LINE =
  "At 3am my AI agent won a $2 bounty, burned $40 of tokens to do it, and filed it under passive income.";

if (LINE.includes("\n")) throw new Error("entry must be a single line");
if (LINE.length < 1 || LINE.length > 140)
  throw new Error(`entry must be 1-140 chars, got ${LINE.length}`);
if (LINE.trim() !== LINE) throw new Error("entry must not have leading or trailing spaces");
if (!LINE.endsWith(".")) throw new Error("entry must end with a full stop");

writeFileSync(join(outDir, "entry.txt"), LINE + "\n");
console.log(`wrote entry.txt (${LINE.length} chars)`);
