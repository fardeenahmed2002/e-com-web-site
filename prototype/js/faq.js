/* ================================================================
   faq.js — FAQ page. Renders the accordion from DATA.faqs (in Wix,
   bind this page to the `faq` CMS collection instead) with topic
   chips, live search, and an empty state.
   ================================================================ */
'use strict';

function faqCard(item, i) {
  return `
  <div class="accordion-item" data-id="faq-${i}">
    <button class="accordion-toggle" type="button" aria-expanded="false">
      ${esc(item.q)}
      <span data-icon="chevron"></span>
    </button>
    <div class="accordion-panel">
      <div class="accordion-panel__inner">${esc(item.a)}</div>
    </div>
  </div>`;
}

defer(() => {
  const list = $qs('[data-faq-list]');
  if (!list) return;

  const cats = $qs('[data-faq-cats]');
  const search = $qs('[data-faq-search]');
  const empty = $qs('[data-faq-empty]');
  const all = DATA.faqs || [];
  const categories = ['All'].concat(Array.from(new Set(all.map((f) => f.c))));

  let activeCat = 'All';
  let query = '';

  function matches(item) {
    if (activeCat !== 'All' && item.c !== activeCat) return false;
    if (!query) return true;
    return (item.q + ' ' + item.a).toLowerCase().includes(query.toLowerCase());
  }

  function render() {
    const visible = all.filter(matches);
    list.innerHTML = visible.map(faqCard).join('');
    setIcon(list);
    initAccordions();
    if (empty) empty.hidden = visible.length > 0;
  }

  if (cats) {
    cats.innerHTML = categories.map((c) =>
      `<button class="cat-chip${c === activeCat ? ' is-active' : ''}" type="button" data-cat="${esc(c)}">${esc(c)}</button>`
    ).join('');
    cats.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      activeCat = btn.dataset.cat;
      $qsa('.cat-chip', cats).forEach((b) => b.classList.toggle('is-active', b === btn));
      render();
    });
  }

  if (search) {
    search.addEventListener('input', () => {
      query = search.value.trim();
      render();
    });
  }

  render();
});
