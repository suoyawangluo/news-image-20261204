// news-image-20261204: a one-page front page of Friday 4 December 2026.
// The image ships in this repository as entry.png; the program copies it to
// the output directory and verifies the copy byte-for-byte with sha256.
// Node 22, standard library only, no network.
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = new URL('./entry.png', import.meta.url);

// Known-good hash of the entry.png committed in this repository
// (1024x1024, 113769 bytes). The output must match it exactly.
const EXPECTED_SHA256 = '22b67c4e9128681a65871db4d2830e3a489196b02cf8575595fdaaf00ec06bbf';

function sha256Of(filePath) {
  return createHash('sha256').update(readFileSync(filePath)).digest('hex');
}

function publishEntryImage(sourceUrl, outputDir) {
  const destPath = join(outputDir, 'entry.png');
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourceUrl, destPath);
  const sourceHash = sha256Of(sourceUrl);
  const destHash = sha256Of(destPath);
  const bytes = statSync(destPath).size;
  console.log(`entry.png: ${bytes} bytes, sha256=${destHash}`);
  if (sourceHash !== EXPECTED_SHA256) {
    throw new Error(`source image changed: ${sourceHash} != expected ${EXPECTED_SHA256}`);
  }
  if (sourceHash !== destHash) {
    throw new Error(`copy verification failed: source ${sourceHash} != output ${destHash}`);
  }
  return { destPath, bytes, sha256: destHash };
}

const result = publishEntryImage(sourcePath, outDir);
console.log(`published ${result.destPath} (${result.bytes} bytes, sha256 ${result.sha256})`);
