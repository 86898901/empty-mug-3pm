import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

test('writes one short afternoon coffee refill request', (t) => {
  const temp = mkdtempSync(join(tmpdir(), 'empty-mug-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const outputDir = join(temp, 'out');
  const main = fileURLToPath(new URL('../main.ts', import.meta.url));

  execFileSync(process.execPath, [main], {
    stdio: 'inherit',
    env: { ...process.env, OUTPUT_DIR: outputDir },
  });

  assert.deepEqual(readdirSync(outputDir), ['entry.txt']);
  const raw = readFileSync(join(outputDir, 'entry.txt'), 'utf8');
  const message = raw.trim();
  assert.equal(raw, message + '\n');
  assert.doesNotMatch(message, /[\r\n\u2028\u2029]/);
  const length = [...message].length;
  assert.ok(length >= 1 && length <= 160);
  assert.match(message, /\b3 PM\b/i);
  assert.match(message, /coffee refill/i);
});
