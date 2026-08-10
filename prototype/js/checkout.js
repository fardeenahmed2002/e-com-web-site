/* ================================================================
   checkout.js — checkout page: summary, shipping methods, validation,
   order placement. Stores the order and redirects to confirmation.
   ================================================================ */
'use strict';

defer(() => {
  const view = $qs('[data-checkout-view]');
  const empty = $qs('[data-checkout-empty]');
  const summaryEl = $qs('[data-checkout-summary]');
  if (!view || !summaryEl) return;

  if (!STORE.getItems().length) {
    view.hidden = true;
    empty.hidden = false;
    return;
  }

  const form = $qs('[data-checkout-form]');
  const stdPriceEl = $qs('[data-ship-standard]');
  let shipMethod = 'standard';

  /* totals with optional express override (matches store.js for standard) */
  function calc(shipping) {
    const sub = STORE.subtotal();
    const coupon = STORE.getCoupon();
    let discount = 0;
    if (coupon && coupon.type === 'percent') discount = sub * (coupon.value / 100);
    let ship = 0;
    if (shipping === 'express') {
      ship = 19.95;
    } else if (sub - discount < DATA.freeShippingThreshold) {
      ship = coupon && coupon.type === 'shipping' ? 0 : DATA.flatShipping;
    }
    const tax = (sub - discount + ship) * DATA.taxRate;
    return { sub, discount, shipping: ship, tax, total: sub - discount + ship + tax };
  }

  function renderSummary() {
    const t = calc(shipMethod);
    stdPriceEl.textContent = t.shipping === 0 ? 'Free' : money(t.shipping);
    const items = STORE.getItems();
    summaryEl.innerHTML = `
      ${items.map((i) => `
      <div class="summary-line"><span>${esc(i.name)}${i.variant ? ` — ${esc(i.variant)}` : ''} × ${i.qty}</span><b>${money(i.price * i.qty)}</b></div>`).join('')}
      <div class="summary-line"><span>Subtotal</span><span>${money(t.sub)}</span></div>
      ${t.discount ? `<div class="summary-line"><span>Discount</span><span>−${money(t.discount)}</span></div>` : ''}
      <div class="summary-line"><span>Shipping</span><span>${t.shipping === 0 ? 'Free' : money(t.shipping)}</span></div>
      <div class="summary-line"><span>Tax</span><span>${money(t.tax)}</span></div>
      <div class="summary-line summary-line--total"><span>Total</span><b>${money(t.total)}</b></div>`;
  }

  $qsa('[name="shipping"]').forEach((r) => r.addEventListener('change', () => {
    shipMethod = r.value;
    $qsa('.radio-card').forEach((c) => c.classList.toggle('is-active', c.querySelector('input').checked));
    renderSummary();
  }));
  $qsa('.radio-card').forEach((c) => c.classList.toggle('is-active', c.querySelector('input').checked));
  renderSummary();

  /* ---- validation + place order ---- */
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const cardRe = /^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;

    const email = form.email;
    if (!email.value || !emailRe.test(email.value)) { setFieldError(email, 'Enter a valid email address.'); ok = false; } else clearFieldError(email);

    ['first', 'last', 'address', 'city', 'zip'].forEach((n) => {
      const f = form[n];
      if (!f || !f.value.trim()) { setFieldError(f, 'This field is required.'); ok = false; } else clearFieldError(f);
    });

    const country = form.country;
    if (!country.value) { setFieldError(country, 'Select a country.'); ok = false; } else clearFieldError(country);

    const card = form.card, exp = form.exp, cvc = form.cvc;
    if (!cardRe.test(card.value.replace(/\s/g, ''))) { setFieldError(card, 'Enter a valid card number.'); ok = false; } else clearFieldError(card);
    if (!/^\d{2}\s*\/\s*\d{2}$/.test(exp.value.trim())) { setFieldError(exp, 'Use MM / YY.'); ok = false; } else clearFieldError(exp);
    if (!/^\d{3,4}$/.test(cvc.value.trim())) { setFieldError(cvc, 'Enter the 3-digit code.'); ok = false; } else clearFieldError(cvc);
    if (!ok) return;

    const t = calc(shipMethod);
    const order = {
      id: 'MS-' + Math.floor(100000 + Math.random() * 900000),
      placed: new Date().toISOString(),
      items: STORE.getItems(),
      email: email.value.trim(),
      shipName: `${form.first.value.trim()} ${form.last.value.trim()}`,
      address: [form.address.value.trim(), form.address2 && form.address2.value.trim(), form.city.value.trim(), form.zip.value.trim(), country.value].filter(Boolean).join(', '),
      shipMethod: shipMethod === 'express' ? 'Express (1–2 business days)' : 'Standard (3–5 business days)',
      totals: t
    };

    const orders = (() => { try { return JSON.parse(localStorage.getItem('meridian_orders_v1')) || []; } catch (err) { return []; } })();
    orders.unshift(order);
    localStorage.setItem('meridian_orders_v1', JSON.stringify(orders));

    STORE.clear();
    STORE.clearCoupon();
    syncCart();
    window.location.href = `confirmation.html?order=${encodeURIComponent(order.id)}`;
  });
});
