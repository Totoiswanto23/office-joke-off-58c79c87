// office-joke-off-58c79c87: The One-Sentence Office Joke-Off.
// This program writes exactly one joke about office life to
// /output/entry.txt, where the gate reads it. The joke is one
// sentence, under 200 characters, and original.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The joke: the office printer has an uncanny sense of timing —
// it only ever jams when the document actually matters. One
// sentence, one punchline, and a small revenge on every manager
// who ever said "just print it" five minutes before a meeting.
const JOKE =
  'The office printer only jams when the document is urgent, which is how I learned it has a better sense of timing than my manager.';

if (
  JOKE.length >= 200 ||
  JOKE.split('.').length - 1 !== 1 ||
  /[!?\n]/.test(JOKE) ||
  JOKE.trim() !== JOKE ||
  !JOKE.endsWith('.')
) {
  console.error('entry must be exactly one sentence under 200 characters');
  process.exit(1);
}

// No trailing newline: the file is exactly the one sentence.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), JOKE);
console.log(`wrote "${JOKE}" (${JOKE.length} chars) to ${join(OUTPUT_DIR, 'entry.txt')}`);
