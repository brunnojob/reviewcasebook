import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { mkdir, copyFile, writeFile } from 'node:fs/promises';
import { loadCatalog } from './catalog.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const cases = await loadCatalog(resolve(root, 'cases'));
const output = resolve(root, 'dist');
await mkdir(output, { recursive: true });
await Promise.all(['index.html', 'style.css', 'app.js'].map((name) => copyFile(resolve(root, 'site', name), resolve(output, name))));
await writeFile(resolve(output, 'cases.json'), JSON.stringify(cases, null, 2) + '\n');
console.log(`Built ${cases.length} cases in dist/`);
