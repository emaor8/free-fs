// The deploy runs this build, then ships the runnable files with their
// packages. The app is deployed as its source, so the build validates that
// every file that ships parses cleanly.
import { spawnSync } from 'node:child_process';
import process from 'node:process';

const files = ['server.mjs', 'service.mjs', 'module.mjs'];

for (const file of files) {
  const result = spawnSync(process.execPath, ['--check', file], { stdio: 'inherit' });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

console.log(`build ok: ${files.join(', ')}`);
