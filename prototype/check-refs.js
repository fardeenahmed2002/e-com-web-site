const fs = require('fs');
const path = require('path');
const dir = process.cwd();
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.html'));
let bad = [];
for (const f of files) {
  const html = fs.readFileSync(path.join(dir, f), 'utf8');
  const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]).filter((r) =>
    !r.startsWith('http') && !r.startsWith('#') && !r.startsWith('mailto') &&
    !r.startsWith('tel') && !r.includes('?') && !r.endsWith('.svg')
  );
  for (const r of refs) {
    const clean = r.split('#')[0];
    const p = path.resolve(dir, clean);
    if (!fs.existsSync(p)) bad.push(f + ' -> ' + r);
  }
}
console.log(bad.length ? 'BROKEN:\n' + bad.join('\n') : 'All ' + files.length + ' pages: every local ref resolves.');
process.exit(bad.length ? 1 : 0);
