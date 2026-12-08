// Entry for the make.fun bounty "Your Houseplant's One-Line Review of You"
// (slug u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277).
//
// Writes a single line — the performance review a houseplant would give its
// caretaker, in the plant's own voice — to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set). Node, no network at grading time.
// The line is a fixed string written by this program; nothing is read from
// the network, the environment, or any file outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: honest about the watering, the light, and the neglect —
// delivered the way a plant would file it: droop-triggered watering,
// out-loud apologies, and a career spent being relocated for "better light".
const ENTRY =
  "Review: waters me when I droop, apologizes out loud, then moves me for 'better light' again. Three windowsills, zero routines. Two leaves out of five.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
