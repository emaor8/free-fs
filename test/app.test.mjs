import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('runnable source files exist', () => {
  for (const file of ['server.mjs', 'service.mjs', 'module.mjs']) {
    assert.ok(readFileSync(file, 'utf8').length > 0, `${file} is empty`);
  }
});

test('the service declares the Postgres database as a dependency', () => {
  assert.match(readFileSync('service.mjs', 'utf8'), /rawPostgres\(\)/);
});

test('the app root is named free-fs', () => {
  assert.match(readFileSync('module.mjs', 'utf8'), /appRoot\('free-fs'/);
});
