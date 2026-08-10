/**
 * check-structure.js — structural sanity check for all prototype pages.
 * Catches tag-imbalance, content stranded after </main>, <h1> outside main,
 * and footer/markup ordering problems.
 *
 * Run from anywhere:  node scripts/check-structure.js
 */
'use strict';
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'prototype');
const TAGS = ['section', 'ol', 'ul', 'form', 'nav', 'main', 'header'];

let anyFail = false;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.html'))) {
  const lines = fs.readFileSync(path.join(dir, f), 'utf8').split('\n');
  const mIdx = lines.findIndex((l) => l.includes('</main>'));
  const fIdx = lines.findIndex((l) => l.includes('<footer class="site-footer"'));
  const prob = [];

  // Nothing except whitespace may sit between </main> and the footer.
  const between = lines.slice(mIdx + 1, fIdx).filter((l) => l.trim().length);
  if (between.length) prob.push(`${between.length} line(s) between </main> and footer`);

  // No <h1> allowed after </main>.
  if (lines.slice(mIdx + 1).filter((l) => l.includes('<h1')).length) prob.push('<h1> after </main>');

  // Balanced structural tags.
  for (const t of TAGS) {
    const open = lines.filter((l) => new RegExp(`<${t}[\\s>]`).test(l)).length;
    const close = lines.filter((l) => l.includes(`</${t}>`)).length;
    if (open !== close) prob.push(`${t} ${open}/${close}`);
  }

  if (prob.length) anyFail = true;
  console.log(prob.length ? 'BROKEN' : 'OK     ', f.padEnd(18), prob.join(' | ') || 'clean');
}

process.exit(anyFail ? 1 : 0);
