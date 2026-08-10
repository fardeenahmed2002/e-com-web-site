/* ================================================================
   product.js — product detail page. Renders gallery, variants, qty,
   add-to-cart, accordions and related products from DATA.
   ================================================================ */
'use strict';

defer(() => {
  const root = $qs('[data-product]');
  if (!root) return;
  const slug = new URLSearchParams(location.search).get('slug');
  const p = DATA.getProductBySlug(slug);

  if (!p) {
    root.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <h2 class="empty-state__title">We couldn't find that product.</h2>
        <p>It may have sold out or been retired. Browse the full collection instead.</p>
        <a class="btn btn-primary" href="shop.html">Shop all products</a>
      </div>`;
    $qs('[data-bc-name]').textContent = 'Not found';
    return;
  }

  const cat = DATA.getCategory(p.category);
  const price = money(DATA.currentPrice(p));
  const was = p.salePrice != null ? `<span class="was">${money(p.price)}</span>` : '';
  const save = p.salePrice != null ? `<span class="save">Save ${money(p.price - p.salePrice)}</span>` : '';
  const stock = p.stock === 0
    ? '<p class="stock-note is-oos"><span class="dot"></span> Out of stock</p>'
    : p.stock <= 10
      ? `<p class="stock-note"><span class="dot"></span> Low stock — only ${p.stock} left</p>`
      : '<p class="stock-note"><span class="dot"></span> In stock — ships within 24 hours</p>';

  /* gallery "views" reuse the product SVG as full/detail/texture crops */
  const views = [
    { label: 'Full view', cls: '' },
    { label: 'Detail view', cls: 'is-detail' },
    { label: 'Texture view', cls: 'is-zoom' }
  ];
  const gallery = `
  <div class="gallery">
    <div class="gallery__thumbs" data-thumbs>
      ${views.map((v, i) => `
      <button type="button" class="gallery__thumb ${i === 0 ? 'is-active' : ''}" data-view="${i}" aria-label="${v.label}">
        <img src="assets/img/${p.img}" alt="${esc(p.alt)} — ${v.label}">
      </button>`).join('')}
    </div>
    <div class="gallery__main" data-main>
      <img src="assets/img/${p.img}" alt="${esc(p.alt)}" width="1200" height="1200">
    </div>
  </div>`;

  const variantGroup = p.variants && p.variants.length ? p.variants[0] : null;
  let selectedVariant = variantGroup ? variantGroup.options[0] : null;
  const variantBlock = variantGroup ? `
  <div class="var-group">
    <h3>${esc(variantGroup.name)}: <span data-var-label>${esc(selectedVariant)}</span></h3>
    <div class="var-options">
      ${variantGroup.options.map((o, i) => `
      <button type="button" class="var-btn ${i === 0 ? 'is-active' : ''}" data-var="${esc(o)}" aria-pressed="${i === 0}">${esc(o)}</button>`).join('')}
    </div>
  </div>` : '';

  const atcDisabled = p.stock === 0;
  const info = `
  <div class="product-info">
    <div class="product-info__meta">
      <a class="card__cat" href="shop.html?cat=${p.category}">${cat ? esc(cat.name) : ''}</a>
      <span class="rating" aria-label="Rated ${p.rating} out of 5">${ratingStars(p.rating)}</span>
      <span class="rating-note">${p.rating} · ${p.reviews} reviews</span>
    </div>
    <h1>${esc(p.name)}</h1>
    <div class="price-row">
      <span class="price">${price}</span>${was}${save}
    </div>
    <p class="lede">${esc(p.short)}</p>
    ${stock}
    ${variantBlock}
    <div class="buy-row">
      <div class="qty" data-qty>
        <button class="qty__btn" data-qty-minus type="button" aria-label="Decrease quantity" ${atcDisabled ? 'disabled' : ''}><span data-icon="minus"></span></button>
        <span class="qty__val" data-qty-val>1</span>
        <button class="qty__btn" data-qty-plus type="button" aria-label="Increase quantity" ${atcDisabled ? 'disabled' : ''}><span data-icon="plus"></span></button>
      </div>
      ${atcDisabled
        ? `<a class="btn btn-secondary" href="contact.html">Notify me when available</a>`
        : `<button class="btn btn-primary btn-lg" data-add type="button">Add to cart</button>`}
    </div>
    <div class="trust-list">
      <div class="trust-item"><span data-icon="truck"></span><span>Free shipping over $150</span></div>
      <div class="trust-item"><span data-icon="refresh"></span><span>30-day returns</span></div>
      <div class="trust-item"><span data-icon="shield"></span><span>10-year warranty</span></div>
    </div>
  </div>`;

  root.innerHTML = gallery + info;

  /* ---- gallery view switch ---- */
  const main = $qs('[data-main] img', root);
  $qsa('[data-view]', root).forEach((t) => t.addEventListener('click', () => {
    $qsa('[data-view]', root).forEach((x) => x.classList.toggle('is-active', x === t));
    main.className = views[parseInt(t.dataset.view, 10)].cls;
  }));

  /* ---- variant selection ---- */
  let varLabel = $qs('[data-var-label]', root);
  $qsa('[data-var]', root).forEach((b) => b.addEventListener('click', () => {
    $qsa('[data-var]', root).forEach((x) => {
      x.classList.toggle('is-active', x === b);
      x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
    });
    selectedVariant = b.dataset.var;
    if (varLabel) varLabel.textContent = selectedVariant;
  }));

  /* ---- quantity ---- */
  const qtyVal = $qs('[data-qty-val]', root);
  let qty = 1;
  const setQty = (n) => {
    qty = Math.max(1, Math.min(99, n));
    qtyVal.textContent = qty;
  };
  $qs('[data-qty-plus]', root) && $qs('[data-qty-plus]', root).addEventListener('click', () => setQty(qty + 1));
  $qs('[data-qty-minus]', root) && $qs('[data-qty-minus]', root).addEventListener('click', () => setQty(qty - 1));

  /* ---- add to cart ---- */
  const addBtn = $qs('[data-add]', root);
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      STORE.addItem(p, qty, selectedVariant);
      syncCart();
      toast(`${p.name} added to cart`);
      openCart();
    });
  }

  /* ---- breadcrumb + title + meta ---- */
  $qs('[data-bc-name]').textContent = p.name;
  document.title = `${p.name} — Meridian Supply Co.`;
  const meta = $qs('meta[name="description"]');
  if (meta) meta.setAttribute('content', p.short);

  /* ---- accordion sections ---- */
  const sections = $qs('[data-psections]');
  sections.innerHTML = `
  <div class="detail-grid">
    <div>
      <p class="eyebrow">The product</p>
      <h2>Description</h2>
      <p class="lede">${esc(p.description)}</p>
    </div>
    <div>
      <p class="eyebrow">Specifications</p>
      <h2>Details &amp; materials</h2>
      <ul class="detail-list">
        ${p.details.map((d) => `<li>${esc(d)}</li>`).join('')}
      </ul>
    </div>
  </div>
  <div class="accordion product-detail-accordions" data-accordion style="margin-top: 56px;">
    <div class="accordion-item">
      <button class="accordion-toggle" type="button" aria-expanded="false">Shipping &amp; delivery <span data-icon="chevron"></span></button>
      <div class="accordion-panel"><div class="accordion-panel__inner">Standard delivery takes 3–5 business days (free over $150, otherwise $8.95). Express delivery is 1–2 business days. All orders ship with tracking from our EU and North America warehouses.</div></div>
    </div>
    <div class="accordion-item">
      <button class="accordion-toggle" type="button" aria-expanded="false">Returns &amp; exchanges <span data-icon="chevron"></span></button>
      <div class="accordion-panel"><div class="accordion-panel__inner">Unused items can be returned within 30 days. We email a prepaid return label — see the full <a href="returns.html">shipping &amp; returns</a> policy.</div></div>
    </div>
    <div class="accordion-item">
      <button class="accordion-toggle" type="button" aria-expanded="false">Warranty &amp; repairs <span data-icon="chevron"></span></button>
      <div class="accordion-panel"><div class="accordion-panel__inner">This product is covered by our 10-year craftsmanship warranty. We also offer a lifetime flat-fee repair service so your piece can be restored rather than replaced.</div></div>
    </div>
  </div>`;
  setIcon(sections);
  initAccordions();

  /* ---- related products ---- */
  const relatedGrid = $qs('[data-related-grid]');
  const same = DATA.products.filter((x) => x.category === p.category && x.slug !== p.slug);
  const others = DATA.products.filter((x) => x.category !== p.category && x.slug !== p.slug);
  const related = [...same, ...others].slice(0, 4);
  if (related.length) {
    relatedGrid.innerHTML = related.map(productCard).join('');
  } else {
    const relatedSec = relatedGrid.closest('[data-related]');
    if (relatedSec) relatedSec.hidden = true;
  }
});

