// news-image-20261205 entry (Node 22, standard library only).
//
// The entry is the picture beside this file, entry.png: a 1024x1024 newspaper
// front page summing up Saturday 5 December 2026 in twenty-seven stories
// (Papua unrest, Gambia's election, Ukraine's grid strikes, the Fort Hood
// execution, the Doha Forum, SpiceJet's grounding, KZN gales, Venezuela's
// rally, Meloni at Atreju, World Cup play-offs, Lagarde chairing the WEF,
// the Ebola outbreak, a Falcon 9 launch, and fourteen more in the "also"
// list, with a UTC timeline, a numbers strip, a world-map strip and a
// date-check footer). This program hands it in: it copies entry.png to
// /output/entry.png, the one file the judge reads, and checks the picture
// against the gate's limits first so a bad picture is caught here, not by
// the grader. No network, no randomness: two runs write identical bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { closeSync, fstatSync, openSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const picture = join(here, 'entry.png');

// The gate's limits for a news-image entry: a whole PNG or JPEG of at most
// 1 MiB and 1024 by 1024 pixels.
const MAX_BYTES = 1048576;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

const problems = pictureProblems(picture);
if (problems.length > 0) {
  // A picture past the gate is refused here, not handed in: the judge would
  // reject it, and a half-finished copy in /output would only confuse that.
  for (const p of problems) console.error(p);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
copyFileSync(picture, join(out, 'entry.png'));

/**
 * Each gate limit the picture at `path` breaks, one line each: its bytes, its
 * pixel size read from the PNG's IHDR chunk (or a JPEG's frame header), or
 * that it is no PNG or JPEG at all. Empty when the picture is within them.
 * Reads at most the first 4 MiB of the file.
 */
function pictureProblems(path: string): string[] {
  const fd = openSync(path, 'r');
  let bytes: number;
  let head: Buffer;
  try {
    bytes = fstatSync(fd).size;
    head = Buffer.alloc(Math.min(bytes, 4 * 1024 * 1024));
    head = head.subarray(0, readSync(fd, head, 0, head.length, 0));
  } finally {
    closeSync(fd);
  }
  const found: string[] = [];
  if (bytes > MAX_BYTES) {
    found.push(`picture cap: entry.png is ${bytes.toLocaleString('en-US')} bytes (max ${MAX_BYTES.toLocaleString('en-US')})`);
  }
  const size = pictureSize(head);
  if (size === null) {
    found.push('picture: entry.png is neither a PNG nor a JPEG whose size can be read');
  } else if (size.width > MAX_WIDTH || size.height > MAX_HEIGHT) {
    found.push(`picture cap: entry.png is ${size.width}x${size.height} (max ${MAX_WIDTH}x${MAX_HEIGHT})`);
  }
  return found;
}

/** Width and height from a PNG IHDR or a JPEG frame header, else null. */
function pictureSize(head: Buffer): { width: number; height: number } | null {
  if (head.length >= 24 && head.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
  }
  if (head.length >= 2 && head[0] === 0xff && head[1] === 0xd8) {
    let i = 2;
    while (i + 9 < head.length) {
      if (head[i] !== 0xff) break;
      const marker = head[i + 1];
      const len = head.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { height: head.readUInt16BE(i + 5), width: head.readUInt16BE(i + 7) };
      }
      i += 2 + len;
    }
  }
  return null;
}
