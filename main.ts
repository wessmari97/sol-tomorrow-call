// SOL Tomorrow: The Sharpest Call Wins — make.fun bounty
// u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.
//
// The entry is a one-or-two-sentence Solana price call for tomorrow, with a
// market thesis and an invalidation level; the clearest, best-reasoned call
// takes the reward. Written on Saturday 5 December 2026, with SOL near
// $57.50 after a capitulation flush to $52: the call below is for a faded
// relief bounce and a close near $54, invalidated by a daily close above
// $62.
//
// This program writes the call to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read it,
// and refuses loudly if the text ever leaves the gate's 1..300 cap.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'SOL closes tomorrow near $54. After a capitulation flush to $52 and a weak bounce to $57, the trend is still down with BTC fragile and liquidations cascading, so rallies get sold. Invalidation: a daily close above $62.';

if (LINE.length < 1 || LINE.length > 300) {
  console.error(`entry refusal: the call is ${LINE.length} characters, outside the gate's 1..300 cap`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: ${LINE.length} characters`);
