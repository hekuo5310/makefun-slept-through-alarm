// Dreamed I Was Awake — entry for u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Draft notes: the line is built to land in one read, with the
// specific detail doing the work instead of a generic setup.
// The cap check below mirrors the bounty gate so a local run
// fails loudly rather than handing in an over-long entry.
const entry = "I didn't sleep through my alarm; I dreamed I got up, got dressed, and left — my body just forgot to come along.";

const cap = 140;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
