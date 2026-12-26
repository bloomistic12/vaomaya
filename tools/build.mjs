import { cpSync, rmSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const copy = JSON.parse(readFileSync('src/content/artwork.json', 'utf8'));
if (!copy.en || Object.keys(copy).length < 11) throw Error('Missing artwork languages');
for (const [lang, rows] of Object.entries(copy)) {
  if (
    !Array.isArray(rows) ||
    rows.length !== 42 ||
    rows.some((row) => typeof row !== 'string' || !row.trim())
  )
    throw Error('Invalid artwork content for ' + lang);
}
rmSync('dist', { recursive: true, force: true });
execFileSync(process.execPath, ['node_modules/typescript/bin/tsc', '-p', 'tsconfig.json'], {
  stdio: 'inherit',
});
cpSync('src', 'dist', {
  recursive: true,
  filter: (p) => !p.endsWith('.ts') && !p.endsWith('.json'),
});
writeFileSync('dist/content/artwork.js', 'const artCopy = ' + JSON.stringify(copy) + ';\n');
for (const path of readdirSync('dist', { recursive: true }).filter((p) => p.endsWith('.js')))
  new Script(readFileSync('dist/' + path, 'utf8'), { filename: path });
console.log('Built static site in dist/');
