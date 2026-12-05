import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { loadCatalog, validateCase, pullUrl } from '../src/catalog.mjs';

const directory = resolve(fileURLToPath(new URL('../cases/', import.meta.url)));

test('catalog retains at least ten independent starter repositories', async () => {
  const cases = await loadCatalog(directory);
  assert.ok(cases.length >= 10);
  assert.ok(new Set(cases.map((item) => item.repository)).size >= 10);
  for (const item of cases) assert.match(pullUrl(item), /^https:\/\/github\.com\/[^/]+\/[^/]+\/pull\/\d+$/);
});

test('reject malformed paths and unsupported fields', () => {
  const item = { id: 'example-1', repository: 'org/repo', number: 1, title: 'A clear title for the case', category: 'tests', reportedBehavior: 'A behavior described in the source PR.', reviewQuestion: 'Which test would catch this regression?', changedFiles: ['../secret'], source: 'unverified' };
  assert.deepEqual(validateCase(item), ['invalid changedFiles', 'unknown field source']);
});

test('reject missing or malformed records', () => {
  assert.deepEqual(validateCase(null), ['case must be an object']);
  assert.ok(validateCase({}).includes('invalid PR number'));
});
