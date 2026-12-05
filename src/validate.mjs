import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { loadCatalog, pullUrl } from './catalog.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const cases = await loadCatalog(resolve(root, 'cases'));

async function verifyRemote(item) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'reviewcasebook-validator' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const endpoint = `https://api.github.com/repos/${item.repository}/pulls/${item.number}`;
  const response = await fetch(endpoint, { headers });
  if (!response.ok) throw new Error(`${pullUrl(item)}: GitHub API HTTP ${response.status}`);
  const pr = await response.json();
  if (!pr.merged_at) throw new Error(`${pullUrl(item)} is not merged`);
  const files = new Set();
  for (let page = 1; page <= 10; page++) {
    const result = await fetch(`${endpoint}/files?per_page=100&page=${page}`, { headers });
    if (!result.ok) throw new Error(`${pullUrl(item)} files: GitHub API HTTP ${result.status}`);
    const batch = await result.json();
    if (!Array.isArray(batch)) throw new Error(`${pullUrl(item)}: invalid file response`);
    for (const file of batch) files.add(file.filename);
    if (batch.length < 100) break;
    if (page === 10) throw new Error(`${pullUrl(item)}: file list exceeds verification limit`);
  }
  const absent = item.changedFiles.filter((path) => !files.has(path));
  if (absent.length) throw new Error(`${pullUrl(item)}: files absent from PR: ${absent.join(', ')}`);
}

if (process.argv.includes('--remote')) {
  for (const item of cases) {
    await verifyRemote(item);
    console.log(`Verified ${pullUrl(item)}`);
  }
}
console.log(`${cases.length} valid cases across ${new Set(cases.map((item) => item.repository)).size} repositories`);
