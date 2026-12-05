import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

export const CATEGORIES = new Set(['behavior', 'ci', 'data', 'security', 'tests']);
const REPO = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateCase(item) {
  const errors = [];
  if (!item || typeof item !== 'object' || Array.isArray(item)) return ['case must be an object'];
  const required = ['id', 'repository', 'number', 'title', 'category', 'reportedBehavior', 'reviewQuestion', 'changedFiles'];
  for (const key of required) if (!(key in item)) errors.push(`missing ${key}`);
  if (!ID.test(item.id ?? '')) errors.push('invalid id');
  if (!REPO.test(item.repository ?? '') || item.repository.split('/').some((part) => part === '.' || part === '..')) errors.push('invalid repository');
  if (!Number.isSafeInteger(item.number) || item.number < 1) errors.push('invalid PR number');
  if (!CATEGORIES.has(item.category)) errors.push('invalid category');
  for (const key of ['title', 'reportedBehavior', 'reviewQuestion']) {
    if (typeof item[key] !== 'string' || item[key].trim().length < 15 || item[key].length > 400) errors.push(`invalid ${key}`);
  }
  if (!Array.isArray(item.changedFiles) || item.changedFiles.length < 1 || item.changedFiles.length > 20 ||
      item.changedFiles.some((path) => typeof path !== 'string' || !path || path.startsWith('/') || path.split('/').some((part) => !part || part === '.' || part === '..'))) {
    errors.push('invalid changedFiles');
  }
  const allowed = new Set(required);
  for (const key of Object.keys(item)) if (!allowed.has(key)) errors.push(`unknown field ${key}`);
  return errors;
}

export async function loadCatalog(directory) {
  const names = (await readdir(directory)).filter((name) => name.endsWith('.json')).sort();
  const cases = [];
  const seenIds = new Set();
  const seenPrs = new Set();
  for (const name of names) {
    const item = JSON.parse(await readFile(join(directory, name), 'utf8'));
    const errors = validateCase(item);
    if (name !== `${item.id}.json`) errors.push('filename must match id');
    const pr = `${item.repository}#${item.number}`;
    if (seenIds.has(item.id)) errors.push('duplicate id');
    if (seenPrs.has(pr)) errors.push('duplicate PR');
    if (errors.length) throw new Error(`${name}: ${errors.join(', ')}`);
    seenIds.add(item.id);
    seenPrs.add(pr);
    cases.push(item);
  }
  if (!cases.length) throw new Error('Catalog must contain at least one case');
  return cases;
}

export function pullUrl(item) {
  return `https://github.com/${item.repository}/pull/${item.number}`;
}
