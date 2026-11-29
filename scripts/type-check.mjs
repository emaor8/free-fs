// Type/syntax check for the app's JavaScript sources.
import { spawnSync } from 'node:child_process';
import process from 'node:process';

const files = ['server.mjs', 'service.mjs', 'module.mjs', 'scripts/build.mjs'];

for (const file of files) {
  const result = spawnSync(process.execPath, ['--check', file], { stdio: 'inherit' });
  if (result.status !== 0) {
    console.error(`type check failed: ${file}`);
    process.exit(result.status ?? 1);
  }
}

console.log('type check ok');
