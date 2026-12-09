// Runs every script in tests/ one after another and stops at the first failure.
// Each test is a plain Node script that throws (exits non-zero) when a check fails.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve(import.meta.dirname, '..', 'tests');
const files = fs.readdirSync(dir).filter(file => /\.(mjs|cjs|js)$/.test(file)).sort();

for (const file of files) {
  const { status } = spawnSync(process.execPath, [path.join(dir, file)], { stdio: 'inherit' });
  if (status !== 0) {
    console.error(`\nFAIL: tests/${file}`);
    process.exit(status ?? 1);
  }
}
console.log(`\nAll ${files.length} test scripts passed.`);
