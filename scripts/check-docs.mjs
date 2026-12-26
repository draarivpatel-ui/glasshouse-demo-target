// Fails when a Markdown link has no target. Leaves its result in dist/.
import fs from 'node:fs';

let empty = 0;
let checked = 0;
for (const name of fs.readdirSync('docs')) {
  const text = fs.readFileSync(`docs/${name}`, 'utf8');
  for (const [, target] of text.matchAll(/\[[^\]]+\]\(([^)]*)\)/g)) {
    checked += 1;
    if (!target.trim()) empty += 1;
  }
}
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/links.json', JSON.stringify({ checked, empty }));
console.log(`checked ${checked} links, ${empty} empty`);
process.exitCode = empty ? 1 : 0;
