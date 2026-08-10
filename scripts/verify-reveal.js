/**
 * verify-reveal.js — regression check for the dynamic `.reveal` bug:
 * cards injected after initReveal() (featured products, category cards,
 * testimonials, team) must still get `.is-in` and become visible.
 *
 * Runs the real prototype JS (data.js, store.js, ui.js, home.js) in a
 * minimal DOM-stubbed VM context, then asserts every injected `.reveal`
 * element was observed by the IntersectionObserver and revealed.
 *
 * Run:  node scripts/verify-reveal.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..', 'prototype');

function makeEl() {
  const el = {
    nodeType: 1,
    _cls: new Set(),
    dataset: {},
    hidden: false,
    value: '',
    checked: false,
    classList: {
      add: (...c) => c.forEach((x) => el._cls.add(x)),
      remove: (...c) => c.forEach((x) => el._cls.delete(x)),
      toggle: (c, on) => { if (on === undefined ? !el._cls.has(c) : on) el._cls.add(c); else el._cls.delete(c); },
      contains: (c) => el._cls.has(c),
    },
    matches: (sel) => sel.startsWith('.') && el._cls.has(sel.slice(1)),
    contains: () => true,
    querySelector: () => makeEl(),
    querySelectorAll: () => [],
    addEventListener: () => {},
    removeEventListener: () => {},
    setAttribute: () => {},
    getAttribute: () => null,
    remove: () => {},
    appendChild: () => {},
    append: () => {},
    insertAdjacentHTML: () => {},
    focus: () => {},
    scrollIntoView: () => {},
    set textContent(v) { el._text = v; },
    get textContent() { return el._text; },
    set innerHTML(v) {
      el._html = v;
      const reveals = [...String(v).matchAll(/class="([^"]*reveal[^"]*)"/g)].map((m) => {
        const n = makeEl();
        m[1].split(/\s+/).forEach((c) => c && n.classList.add(c));
        return n;
      });
      if (reveals.length && mutationCb) mutationCb([{ addedNodes: reveals }]);
    },
    get innerHTML() { return el._html; },
    get content() { return { firstElementChild: makeEl() }; },
  };
  return el;
}

const featuredEl = makeEl();
const catsEl = makeEl();
const tEl = makeEl();
let mutationCb = null;
const observed = [];
let ioCb = null;
const pendingDom = [];

const sandbox = {
  console,
  Node: { ELEMENT_NODE: 1 },
  IntersectionObserver: class {
    constructor(cb) { ioCb = cb; }
    observe(el) { observed.push(el); }
    unobserve() {}
  },
  MutationObserver: class {
    constructor(cb) { mutationCb = cb; }
    observe() {}
  },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  requestAnimationFrame: (cb) => cb(),
  addEventListener: () => {},
  removeEventListener: () => {},
  document: {
    readyState: 'loading',
    body: makeEl(),
    querySelector: (sel) => {
      if (sel === '[data-featured]') return featuredEl;
      if (sel === '[data-categories]') return catsEl;
      if (sel === '[data-testimonials]') return tEl;
      return makeEl();
    },
    querySelectorAll: () => [],
    createElement: () => makeEl(),
    addEventListener: (ev, fn) => { if (ev === 'DOMContentLoaded') pendingDom.push(fn); },
  },
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;

const ctx = vm.createContext(sandbox);
for (const f of ['js/data.js', 'js/store.js', 'js/ui.js', 'js/home.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
}

const featuredCount = vm.runInContext('DATA.featured.length', ctx);
const catCount = vm.runInContext('DATA.categories.length', ctx);
const testCount = vm.runInContext('DATA.testimonials.length', ctx);

// Fire DOMContentLoaded handlers in registration order: ui.js init (which
// sets up initReveal) runs BEFORE home.js injects the dynamic cards.
pendingDom.forEach((fn) => fn());

// Simulate the IntersectionObserver firing once everything is in view.
if (ioCb) ioCb(observed.map((el) => ({ isIntersecting: true, target: el })));

const rendered = (featuredEl.innerHTML.match(/product-card reveal/g) || []).length;
const revealed = observed.filter((el) => el.classList.contains('is-in'));

console.log('featured slugs            :', featuredCount);
console.log('product cards injected    :', rendered);
console.log('expected reveal elements  :', featuredCount + catCount + testCount);
console.log('observed by IO            :', observed.length);
console.log('revealed (have .is-in)    :', revealed.length);

let pass = true;
if (rendered !== featuredCount) { console.log('FAIL: injected product card count mismatch'); pass = false; }
if (observed.length !== featuredCount + catCount + testCount) { console.log('FAIL: IO observed count mismatch'); pass = false; }
if (revealed.length !== observed.length) { console.log('FAIL: not every observed element was revealed'); pass = false; }
console.log(pass ? '\nPASS — dynamic product cards are revealed and visible' : '\nFAIL');
process.exit(pass ? 0 : 1);
