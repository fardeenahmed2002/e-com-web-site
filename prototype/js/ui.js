/* ================================================================
   ui.js — shared UI: icons, header, mobile nav, mini-cart drawer,
   search overlay, toasts, cookie banner, accordions, newsletter.
   Runs on every page (deferred).
   ================================================================ */
'use strict';

/* ---- inline icon set (stroke 1.5, 24px, consistent) ---- */
const ICONS = {
  menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  close: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  search: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  cart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l1.2 13H4.8L6 7z"/><path d="M9 9V6a3 3 0 016 0v3"/></svg>',
  chevron: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
  arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>',
  plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
  trash: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M6 7l1 13h10l1-13"/></svg>',
  shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
  truck: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3zM14 9h4l3 3v5h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
  refresh: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v6h6M20 20v-6h-6"/><path d="M20 9a8 8 0 00-14-3L4 10M4 15a8 8 0 0014 3l2-4"/></svg>',
  lock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',
  mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/></svg>',
  pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.1-7-11a7 7 0 0114 0c0 4.9-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  fb: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V7a1.5 1.5 0 011.5-1.5H17V2h-3a4 4 0 00-4 4v2.5H7.5V12H10v10h4V12h2.6l.6-3.5H14z"/></svg>',
  ig: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
  li: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 8.5H3V21h3.5V8.5zM4.8 3a2 2 0 100 4 2 2 0 000-4zM21 13.4c0-3.1-1.7-5-4.4-5-1.9 0-2.9 1-3.4 2v-1.9H9.7V21h3.5v-6.2c0-1.6.8-2.6 2.2-2.6 1.4 0 2.1 1 2.1 2.6V21H21v-7.6z"/></svg>',
  x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3h4.3L12 8.4 15.7 3H20l-5.4 7.3L20.4 21h-4.3l-4.1-6-4.1 6H3l5.8-8L4 3z"/></svg>'
};

/* ---- tiny helpers ---- */
function $qs(sel, root) { return (root || document).querySelector(sel); }
function $qsa(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
function create(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
const defer = (fn) => { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); };

/* ---- inject inline icons: <span data-icon="name"></span> ---- */
function setIcon(root = document) {
  $qsa('[data-icon]', root).forEach((el) => {
    const name = el.dataset.icon;
    if (ICONS[name]) el.innerHTML = ICONS[name];
  });
}

/* ---- toast notifications (spec §66) ---- */
function toast(message, type = 'success') {
  let wrap = $qs('[data-toasts]');
  if (!wrap) {
    wrap = create('<div class="toasts" data-toasts role="status" aria-live="polite"></div>');
    document.body.appendChild(wrap);
  }
  const t = create(`<div class="toast toast--${type}" role="status"><span class="toast__icon">${ICONS.check}</span><span>${esc(message)}</span></div>`);
  wrap.appendChild(t);
  requestAnimationFrame(() => t.classList.add('is-visible'));
  setTimeout(() => { t.classList.remove('is-visible'); setTimeout(() => t.remove(), 350); }, 2600);
}

/* ---- render product card markup (shared) ---- */
function productCard(p) {
  const price = money(DATA.currentPrice(p));
  const was = p.salePrice != null ? `<span class="card__was">${money(p.price)}</span>` : '';
  const badges = (p.badge ? `<span class="badge badge--sale">${p.badge}</span>` : '') +
    (p.isNew ? '<span class="badge badge--new">NEW</span>' : '') +
    (p.stock === 0 ? '<span class="badge badge--oos">OUT OF STOCK</span>' : '');
  const atc = p.stock === 0
    ? '<a href="contact.html" class="card__atc">Notify me</a>'
    : `<button class="card__atc" data-add-to-cart data-slug="${p.slug}" aria-label="Add ${esc(p.name)} to cart">Add to cart</button>`;
  return `
  <article class="product-card reveal">
    <a class="card__media" href="product.html?slug=${p.slug}" aria-label="${esc(p.name)}">
      <img src="assets/img/${p.img}" alt="${esc(p.alt)}" loading="lazy" width="800" height="800">
      <span class="card__badges">${badges}</span>
    </a>
    <div class="card__body">
      <p class="card__cat">${esc(DATA.getCategory(p.category) ? DATA.getCategory(p.category).name : '')}</p>
      <h3 class="card__title"><a href="product.html?slug=${p.slug}">${esc(p.name)}</a></h3>
      <p class="card__short">${esc(p.short)}</p>
      <div class="card__row">
        <p class="card__price">${price} ${was}</p>
        <span class="rating" aria-label="Rated ${p.rating} out of 5">${ratingStars(p.rating)}</span>
      </div>
      ${atc}
    </div>
  </article>`;
}

function ratingStars(n) {
  const full = Math.round(n);
  let s = '';
  for (let i = 0; i < 5; i++) s += `<span class="rating__star${i < full ? ' is-on' : ''}">${ICONS.star}</span>`;
  return `<span class="rating">${s}</span>`;
}


/* ---- mini-cart drawer (spec §28–29) ---- */
function buildMiniCart() {
  if ($qs('[data-mini-cart]')) return;
  const html = `
  <div class="drawer-overlay" data-drawer-overlay hidden></div>
  <aside class="mini-cart" data-mini-cart aria-hidden="true" aria-label="Shopping cart" role="dialog">
    <div class="mini-cart__head">
      <h2 class="mini-cart__title">Your cart</h2>
      <button class="icon-btn" data-cart-close aria-label="Close cart">${ICONS.close}</button>
    </div>
    <div class="mini-cart__body" data-cart-body></div>
    <div class="mini-cart__foot" data-cart-foot></div>
  </aside>`;
  document.body.insertAdjacentHTML('beforeend', html);
  const drawer = $qs('[data-mini-cart]');
  const overlay = $qs('[data-drawer-overlay]');
  $qs('[data-cart-close]', drawer).addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeCart(); closeMobileNav(); }
  });
}

function openCart() {
  const d = $qs('[data-mini-cart]');
  if (!d) return;
  renderMiniCart();
  d.classList.add('is-open');
  d.setAttribute('aria-hidden', 'false');
  $qs('[data-drawer-overlay]').hidden = false;
  document.body.classList.add('no-scroll');
}
function closeCart() {
  const d = $qs('[data-mini-cart]');
  if (!d) return;
  d.classList.remove('is-open');
  d.setAttribute('aria-hidden', 'true');
  $qs('[data-drawer-overlay]').hidden = true;
  document.body.classList.remove('no-scroll');
}

function renderMiniCart() {
  const body = $qs('[data-cart-body]');
  const foot = $qs('[data-cart-foot]');
  const items = STORE.getItems();
  if (!items.length) {
    body.innerHTML = `<div class="empty-state empty-state--sm">
      <p class="empty-state__title">Your cart is empty.</p>
      <p>Explore our products and find something you'll love.</p>
      <a href="shop.html" class="btn btn-primary">Shop now</a>
    </div>`;
    foot.innerHTML = '';
    return;
  }
  body.innerHTML = items.map((i) => {
    const p = DATA.getProductBySlug(i.slug);
    return `
    <div class="mini-line">
      <a href="product.html?slug=${i.slug}" class="mini-line__media"><img src="assets/img/${i.img}" alt="${esc(i.alt)}" loading="lazy"></a>
      <div class="mini-line__info">
        <p class="mini-line__name"><a href="product.html?slug=${i.slug}">${esc(i.name)}</a></p>
        ${i.variant ? `<p class="mini-line__variant">${esc(i.variant)}</p>` : ''}
        <div class="mini-line__row">
          <div class="qty" data-qty>
            <button class="qty__btn" data-qty-minus aria-label="Decrease quantity of ${esc(i.name)}">${ICONS.minus}</button>
            <span class="qty__val" data-qty-val>${i.qty}</span>
            <button class="qty__btn" data-qty-plus aria-label="Increase quantity of ${esc(i.name)}">${ICONS.plus}</button>
          </div>
          <p class="mini-line__price">${money(i.price * i.qty)}</p>
        </div>
      </div>
      <button class="icon-btn mini-line__remove" data-remove-slug="${i.slug}" data-remove-variant="${esc(i.variant || '')}" aria-label="Remove ${esc(i.name)} from cart">${ICONS.trash}</button>
    </div>`;
  }).join('');

  $qsa('[data-qty-minus]', body).forEach((b) => b.addEventListener('click', (e) => {
    const line = e.target.closest('.mini-line');
    const slug = $qs('[data-remove-slug]', line).dataset.removeSlug;
    const variant = $qs('[data-remove-slug]', line).dataset.removeVariant;
    const val = $qs('[data-qty-val]', line);
    STORE.updateQty(slug, variant, parseInt(val.textContent, 10) - 1);
    syncCart();
  }));
  $qsa('[data-qty-plus]', body).forEach((b) => b.addEventListener('click', (e) => {
    const line = e.target.closest('.mini-line');
    const slug = $qs('[data-remove-slug]', line).dataset.removeSlug;
    const variant = $qs('[data-remove-slug]', line).dataset.removeVariant;
    const val = $qs('[data-qty-val]', line);
    STORE.updateQty(slug, variant, parseInt(val.textContent, 10) + 1);
    syncCart();
  }));
  $qsa('[data-remove-slug]', body).forEach((b) => b.addEventListener('click', () => {
    STORE.removeItem(b.dataset.removeSlug, b.dataset.removeVariant);
    syncCart();
  }));

  const t = STORE.totals();
  foot.innerHTML = `
    <div class="mini-cart__totals">
      <span>Subtotal</span><strong>${money(t.sub)}</strong>
    </div>
    ${t.discount ? `<div class="mini-cart__totals is-discount"><span>Discount</span><strong>−${money(t.discount)}</strong></div>` : ''}
    <div class="mini-cart__cta">
      <a href="checkout.html" class="btn btn-primary btn-block">Checkout</a>
      <a href="cart.html" class="btn btn-secondary btn-block">View cart</a>
    </div>`;
}

function syncCart() {
  updateBadge();
  if ($qs('[data-mini-cart]') && $qs('[data-mini-cart]').classList.contains('is-open')) renderMiniCart();
}

function updateBadge() {
  $qsa('[data-cart-count]').forEach((n) => {
    const c = STORE.count();
    n.textContent = c;
    n.hidden = c === 0;
  });
}

/* ---- global add-to-cart delegation (works on any page) ---- */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-add-to-cart]');
  if (!btn || btn.disabled) return;
  const product = DATA.getProductBySlug(btn.dataset.slug);
  if (!product || product.stock === 0) return;
  btn.disabled = true;
  const original = btn.textContent;
  btn.textContent = 'Adding…';
  setTimeout(() => {
    STORE.addItem(product, 1);
    syncCart();
    btn.textContent = 'Added ✓';
    toast(`${product.name} added to cart`);
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 1600);
    openCart();
  }, 350);
});

/* ---- header: sticky + mobile nav + search overlay ---- */
function initHeader() {
  const header = $qs('[data-header]');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const toggle = $qs('[data-nav-toggle]');
  const nav = $qs('.site-nav');
  const closeBtn = $qs('[data-nav-close]');
  const openNav = () => {
    if (!nav) return;
    nav.classList.add('is-open');
    toggle && toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  };
  const closeMobileNav = () => {
    if (!nav) return;
    nav.classList.remove('is-open');
    toggle && toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  };
  window.closeMobileNav = closeMobileNav;
  toggle && toggle.addEventListener('click', openNav);
  closeBtn && closeBtn.addEventListener('click', closeMobileNav);
  $qsa('.site-nav a, .site-nav .btn', nav || document).forEach((a) => a.addEventListener('click', closeMobileNav));
  document.addEventListener('click', (e) => {
    if (nav && nav.classList.contains('is-open') && !nav.contains(e.target) && !(toggle && toggle.contains(e.target))) closeMobileNav();
  });

  // search overlay
  const searchToggle = $qs('[data-search-toggle]');
  const overlay = $qs('[data-search-overlay]');
  if (searchToggle && overlay) {
    searchToggle.addEventListener('click', () => {
      const open = overlay.hidden;
      overlay.hidden = !open;
      if (open) $qs('#global-search', overlay).focus();
    });
    $qs('[data-search-close]', overlay) && $qs('[data-search-close]', overlay).addEventListener('click', () => { overlay.hidden = true; });
    $qs('[data-search-form]', overlay).addEventListener('submit', (e) => {
      e.preventDefault();
      const q = $qs('#global-search', overlay).value.trim();
      if (q) window.location.href = `shop.html?q=${encodeURIComponent(q)}`;
    });
  }
}

/* ---- cookie consent banner (spec §51) ---- */
function initCookieBanner() {
  const KEY = 'meridian_cookie_consent_v1';
  const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } })();
  if (saved) return;
  const banner = create(`
  <div class="cookie-banner" data-cookie-banner role="dialog" aria-label="Cookie consent">
    <div class="cookie-banner__inner">
      <h2 class="cookie-banner__title">We value your privacy</h2>
      <p class="cookie-banner__text">We use cookies to make our site work, and — with your consent — to understand how you shop and to personalise your experience. See our <a href="cookies.html">Cookie Policy</a> for details.</p>
      <div class="cookie-banner__cats">
        <label class="cookie-cat"><input type="checkbox" checked disabled> Essential</label>
        <label class="cookie-cat"><input type="checkbox" data-cat="analytics"> Analytics</label>
        <label class="cookie-cat"><input type="checkbox" data-cat="marketing"> Marketing</label>
      </div>
      <div class="cookie-banner__actions">
        <button class="btn btn-primary" data-cookie-accept>Accept all</button>
        <button class="btn btn-secondary" data-cookie-essential>Essential only</button>
        <button class="btn btn-ghost" data-cookie-save>Save choices</button>
      </div>
    </div>
  </div>`);
  document.body.appendChild(banner);
  const save = (all, categories) => {
    localStorage.setItem(KEY, JSON.stringify({ acceptedAt: new Date().toISOString(), all, categories }));
    banner.remove();
    toast(all ? 'Preferences saved' : 'Your cookie preferences were saved.', 'info');
  };
  $qs('[data-cookie-accept]', banner).addEventListener('click', () => save(true, { analytics: true, marketing: true }));
  $qs('[data-cookie-essential]', banner).addEventListener('click', () => save(false, { analytics: false, marketing: false }));
  $qs('[data-cookie-save]', banner).addEventListener('click', () => {
    const analytics = $qs('[data-cat="analytics"]', banner).checked;
    const marketing = $qs('[data-cat="marketing"]', banner).checked;
    save(false, { analytics, marketing });
  });
}


/* ---- accordions (FAQ etc.) ---- */
function initAccordions() {
  $qsa('[data-accordion]').forEach((root) => {
    $qsa('.accordion-item', root).forEach((item) => {
      if (item.dataset.bound) return;
      item.dataset.bound = '1';
      const btn = $qs('.accordion-toggle', item);
      const panel = $qs('.accordion-panel', item);
      if (!btn || !panel) return;
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', 'panel-' + (item.dataset.id || ''));
      panel.setAttribute('id', 'panel-' + (item.dataset.id || ''));
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        $qsa('.accordion-item.is-open', root).forEach((o) => {
          o.classList.remove('is-open');
          $qs('.accordion-toggle', o).setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  });
}

/* ---- newsletter + form validation helpers ---- */
function initNewsletter() {
  $qsa('[data-newsletter]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $qs('[type="email"]', form);
      const consent = $qs('[data-newsletter-consent]', form);
      if (!email.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        setFieldError(email, 'Please enter a valid email address.');
        return;
      }
      if (consent && !consent.checked) {
        setFieldError(consent, 'Please accept the privacy notice to subscribe.');
        return;
      }
      clearFieldError(email);
      form.querySelector('[type="submit"]').textContent = 'Subscribed ✓';
      toast('Thanks for subscribing — welcome to the list.');
      form.reset();
      setTimeout(() => { form.querySelector('[type="submit"]').textContent = 'Subscribe'; }, 2400);
    });
  });
}

function setFieldError(input, message) {
  clearFieldError(input);
  input.setAttribute('aria-invalid', 'true');
  input.classList.add('is-invalid');
  const wrap = input.closest('.field, .form-field');
  const p = create(`<p class="field-error" role="alert">${esc(message)}</p>`);
  (wrap || input.parentElement).appendChild(p);
}
function clearFieldError(input) {
  input.removeAttribute('aria-invalid');
  input.classList.remove('is-invalid');
  const wrap = input.closest('.field, .form-field');
  const err = (wrap || input.parentElement).querySelector('.field-error');
  if (err) err.remove();
}
window.setFieldError = setFieldError;
window.clearFieldError = clearFieldError;

/* ---- subtle reveal-on-scroll (spec §57) ---- */
function initReveal() {
  const hasIO = 'IntersectionObserver' in window;
  const els = $qsa('.reveal');

  // No IntersectionObserver → show everything immediately (static + future).
  if (!hasIO) {
    els.forEach((el) => el.classList.add('is-in'));
    const moNoIO = new MutationObserver(() => {
      $qsa('.reveal:not(.is-in)').forEach((el) => el.classList.add('is-in'));
    });
    moNoIO.observe(document.body, { childList: true, subtree: true });
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  const observe = (el) => io.observe(el);
  els.forEach(observe);

  // Pick up .reveal elements injected after init — featured products, category
  // cards, testimonials and team grids are rendered dynamically (home.js,
  // about.js), so they miss the initial scan above.
  const mo = new MutationObserver((muts) => {
    muts.forEach((m) => {
      m.addedNodes.forEach((node) => {
        if (!node || node.nodeType !== Node.ELEMENT_NODE) return;
        if (node.matches && node.matches('.reveal')) observe(node);
        if (node.querySelectorAll) $qsa('.reveal', node).forEach(observe);
      });
    });
  });
  mo.observe(document.body, { childList: true, subtree: true });
}

/* ---- init ---- */
defer(() => {
  setIcon(document);
  buildMiniCart();
  initHeader();
  initCookieBanner();
  initAccordions();
  initNewsletter();
  initReveal();
  updateBadge();
  $qsa('[data-cart-open]').forEach((b) => b.addEventListener('click', openCart));
  $qsa('[data-year]').forEach((n) => { n.textContent = new Date().getFullYear(); });
});

