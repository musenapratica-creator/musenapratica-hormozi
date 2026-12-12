// Gera Muse-na-Pratica-ebook.pdf a partir de ebook.html com o Edge (ou Chrome) em modo headless.
// Uso: node ebook/build.mjs
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const browsers = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
];
const browser = browsers.find((path) => existsSync(path));
if (!browser) throw new Error('Edge ou Chrome não encontrado.');

const out = join(here, 'Muse-na-Pratica-ebook.pdf');
const result = spawnSync(browser, [
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  '--allow-file-access-from-files',
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'muse-ebook-'))}`,
  '--no-pdf-header-footer',
  '--virtual-time-budget=8000',
  `--print-to-pdf=${out}`,
  pathToFileURL(join(here, 'ebook.html')).href,
], { encoding: 'utf8', timeout: 120_000 });
if (result.status !== 0) throw new Error(result.stderr);
console.log(`PDF gerado em ${out}`);
