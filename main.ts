// main.ts — news-image-20261127 entry v3: "The World Today", Friday 27 November 2026.
//
// Copies the pre-rendered front page (entry.png, 1024x1024) to the grader
// output directory. Node 22 stdlib only. No network. Deterministic: the
// output is a byte-identical copy of entry.png, so two runs produce
// identical bytes.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoDir = dirname(fileURLToPath(import.meta.url));
const src = join(repoDir, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const out = join(outDir, 'entry.png');

// --- validate the source PNG before writing anything ---
const buf = readFileSync(src);

// PNG magic: 89 50 4E 47 0D 0A 1A 0A
const MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (buf.length < 33 || !buf.subarray(0, 8).equals(MAGIC)) {
  throw new Error('entry.png: bad PNG magic');
}

// Size limit: at most 1 MiB.
if (buf.length > 1024 * 1024) {
  throw new Error(`entry.png: ${buf.length} bytes exceeds the 1 MiB limit`);
}

// Dimensions live in the IHDR chunk (bytes 16-23, big-endian uint32).
// Must be exactly 1024x1024. First confirm the chunk at 12-15 really is
// IHDR — the numbers at 16-23 only mean anything if it is.
if (buf.subarray(12, 16).toString('ascii') !== 'IHDR') {
  throw new Error('entry.png: first chunk is not IHDR');
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png: expected 1024x1024, got ${width}x${height}`);
}

// IEND trailer: the last 12 bytes are length 0, the ASCII letters "IEND",
// and a CRC. A missing trailer means a truncated file.
const tail = buf.subarray(buf.length - 12);
if (tail.readUInt32BE(0) !== 0 || tail.subarray(4, 8).toString('ascii') !== 'IEND') {
  throw new Error('entry.png: missing IEND trailer');
}

// No chunk may follow IEND: scan the chunk chain and confirm the IEND
// chunk is the last one, so trailing garbage cannot smuggle extra data in.
let off = 8;
let lastType = '';
while (off + 8 <= buf.length) {
  const len = buf.readUInt32BE(off);
  const type = buf.subarray(off + 4, off + 8).toString('ascii');
  lastType = type;
  off += 12 + len;
  if (type === 'IEND') break;
}
if (lastType !== 'IEND' || off !== buf.length) {
  throw new Error('entry.png: bytes follow the IEND chunk');
}

// --- write the byte-identical copy ---
mkdirSync(outDir, { recursive: true });
writeFileSync(out, buf);

// Read the output back and compare byte for byte: a partial write must fail
// loudly here instead of silently shipping a corrupt file.
const written = readFileSync(out);
if (!written.equals(buf)) {
  throw new Error('entry.png: output differs from source after write');
}
const digest = createHash('sha256').update(written).digest('hex');
console.log(`wrote ${out} (${buf.length} bytes, ${width}x${height}, sha256 ${digest})`);
