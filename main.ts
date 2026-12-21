// Dreamed I Was Awake — slept-through-the-alarm excuse.
// The denial comes first, then the evidence: a full morning
// routine happened, just in a dream. Blaming the body for not
// coming along splits the speaker into a diligent mind and a
// lazy body, which is the believable detail that sells the lie.
// The semicolon keeps the denial and the confession one breath.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  "I didn't sleep through my alarm; I dreamed I got up, got dressed, " +
  'and left — my body just forgot to come along.';

// Gate cap is 140 characters on one line.
const cap = 140;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
