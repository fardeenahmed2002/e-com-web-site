/* ================================================================
   shop.js — shop page: category/price/stock filters, search, sort,
   load-more pagination, mobile filter drawer. Reads ?cat & ?q params.
   ================================================================ */
'use strict';

defer(() => {
  const grid = $qs('[data-shop-grid]');
  if (!grid) return;

  const params = new URLSearchParams(location.search);
  const state = {
    cat: params.get('cat') || 'all',
    q: (params.get('q') || '').trim().toLowerCase(),
    maxPrice: 500,
    inStock: false,
    sort: 'featured',
    visible: 8,
    perPage: 8
  };

  const catList = $qs('[data-filter-cat]');
  const priceInputs = $qsa('[data-filter-price] input');
  const stockInput = $qs('[data-filter-stock]');
  const sortSelect = $qs('[data-sort]');
  const countEl = $qs('[data-shop-count]');
  const emptyEl = $qs('[data-shop-empty]');
  const loadMoreBtn = $qs('[data-load-more]');
  const sidebar = $qs('[data-shop-sidebar]');
  const toggleBtn = $qs('[data-filters-toggle]');

  /* ---- build category radio list ---- */
  const catOptions = [{ slug: 'all', name: 'All products', count: DATA.products.length }]
    .concat(DATA.categories.map((c) => ({ slug: c.slug, name: c.name, count: DATA.productsByCategory(c.slug).length })));

  catList.innerHTML = catOptions.map((c) => `
    <li><label>
      <input type="radio" name="cat" value="${c.slug}" ${c.slug === state.cat ? 'checked' : ''}>
      <span>${esc(c.name)}</span><span class="filter-count">${c.count}</span>
    </label></li>`).join('');

  /* ---- filtering / sorting ---- */
  const matches = (p) => {
    if (state.cat !== 'all' && p.category !== state.cat) return false;
    if (DATA.currentPrice(p) > state.maxPrice) return false;
    if (state.inStock && p.stock === 0) return false;
    if (state.q) {
      const hay = `${p.name} ${p.short} ${p.category} ${(p.tags || []).join(' ')}`.toLowerCase();
      if (!hay.includes(state.q)) return false;
    }
    return true;
  };

  const sorted = (list) => {
    const arr = list.slice();
    switch (state.sort) {
      case 'price-asc': arr.sort((a, b) => DATA.currentPrice(a) - DATA.currentPrice(b)); break;
      case 'price-desc': arr.sort((a, b) => DATA.currentPrice(b) - DATA.currentPrice(a)); break;
      case 'rating': arr.sort((a, b) => b.rating - a.rating); break;
      default:
        arr.sort((a, b) => {
          const fa = DATA.featured.indexOf(a.slug);
          const fb = DATA.featured.indexOf(b.slug);
          return (fa === -1 ? 99 : fa) - (fb === -1 ? 99 : fb) || a.name.localeCompare(b.name);
        });
    }
    return arr;
  };

  function render() {
    const all = sorted(DATA.products.filter(matches));
    const slice = all.slice(0, state.visible);
    grid.innerHTML = slice.map(productCard).join('');
    countEl.textContent = `${all.length} product${all.length === 1 ? '' : 's'}`;
    emptyEl.hidden = all.length > 0;
    loadMoreBtn.hidden = state.visible >= all.length;
  }

  /* ---- events ---- */
  catList.addEventListener('change', (e) => {
    if (e.target.name !== 'cat') return;
    state.cat = e.target.value;
    state.visible = state.perPage;
    render(); updateURL(); setTitle();
  });
  priceInputs.forEach((r) => r.addEventListener('change', () => {
    state.maxPrice = parseInt(r.value, 10);
    state.visible = state.perPage;
    render();
  }));
  stockInput.addEventListener('change', () => {
    state.inStock = stockInput.checked;
    state.visible = state.perPage;
    render();
  });
  sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; render(); });
  loadMoreBtn.addEventListener('click', () => {
    state.visible += state.perPage;
    render();
    grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  toggleBtn && toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', sidebar.classList.contains('is-open'));
    document.body.classList.toggle('no-scroll', sidebar.classList.contains('is-open'));
  });
  $qs('[data-filters-clear]').addEventListener('click', () => {
    state.cat = 'all'; state.maxPrice = 500; state.inStock = false; state.q = ''; state.visible = state.perPage;
    catList.querySelectorAll('input').forEach((i) => { i.checked = i.value === 'all'; });
    priceInputs.forEach((i) => { i.checked = i.value === '500'; });
    stockInput.checked = false;
    sortSelect.value = 'featured';
    const si = $qs('#global-search');
    if (si) si.value = '';
    updateURL(); setTitle(); render();
    sidebar.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  });
  document.addEventListener('click', (e) => {
    if (sidebar.classList.contains('is-open') && !sidebar.contains(e.target) && !(toggleBtn && toggleBtn.contains(e.target))) {
      sidebar.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
    }
  });

  /* ---- URL sync + document title ---- */
  function updateURL() {
    const p = new URLSearchParams();
    if (state.cat !== 'all') p.set('cat', state.cat);
    if (state.q) p.set('q', state.q);
    const q = p.toString();
    history.replaceState(null, '', q ? `shop.html?${q}` : 'shop.html');
  }
  function setTitle() {
    const cat = DATA.getCategory(state.cat);
    if (cat) document.title = `${cat.name} — Meridian Supply Co.`;
    else if (state.q) document.title = `Search: ${state.q} — Meridian Supply Co.`;
    else document.title = 'Shop — Meridian Supply Co.';
  }

  /* ---- init ---- */
  const searchInput = $qs('#global-search');
  if (searchInput) searchInput.value = state.q;
  setTitle();
  render();
});
