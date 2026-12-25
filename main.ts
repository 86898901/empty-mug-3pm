import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// At 124 characters, the joke stays under 160 even with the trailing newline.
const mugText = "3 PM. Your desk mug here. Still empty. Coffee refill, please? The pens just lowered a golf pencil in to check for survivors.";
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), mugText + '\n', 'utf8');
