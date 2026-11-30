// Nine seconds before the deadline — entry program (Node 22, standard library only).
//
// The entry itself is the X post named in POST.json: a short video about the
// final seconds before a contest closes, posted natively on X. This program
// only carries that post's address to the grader: it reads POST.json from the
// repository root, checks it holds a post URL, and writes it unchanged to
// /output/POST.json, where the gate reads it. It writes nothing about the
// post itself — the house reads the post, its video and its counts from X.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POST.json');
const raw = readFileSync(sourcePath, 'utf8');

const post = JSON.parse(raw) as { url?: unknown };
if (
  typeof post.url !== 'string' ||
  !post.url.startsWith('https://') ||
  !post.url.includes('/status/')
) {
  console.error('POST.json does not hold an X post URL (https://x.com/<handle>/status/<id>)');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POST.json'), raw);
console.log(`POST.json copied (${raw.length} bytes): ${post.url}`);
