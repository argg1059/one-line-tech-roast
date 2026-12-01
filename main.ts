import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = "AI: autocomplete with a confidence problem and a carbon footprint.";

writeFileSync(join(outDir, 'entry.txt'), line + '\n', { encoding: 'utf8' });
