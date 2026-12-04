// news-image-20261204: a one-page front page of Friday 4 December 2026.
// The image ships in this repository as entry.png; the program copies it to
// the output directory. Node 22, standard library only, no network.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
