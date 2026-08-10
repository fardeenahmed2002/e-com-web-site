/* ================================================================
   cart.js — cart page: line items, qty steppers, remove, coupon,
   free-shipping meter and totals.
   ================================================================ */
'use strict';

defer(() => {
  const itemsEl = $qs('[data-cart-items]');
  const summaryEl = $qs('[data-cart-summary]');
  if (!itemsEl || !summaryEl) return;
  const view = $qs('[data-cart-view]');
  const empty = $qs('[data-cart-empty]');

  function render() {
    const items = STORE.getItems();
    if (!items.length) {
      view.hidden = true;
      empty.hidden = false;
      return;
    }
    view.hidden = false;
    empty.hidden = true;

    itemsEl.innerHTML = items.map((i) => {
      const p = DATA.getProductBySlug(i.slug);
      return `
      <div class="cart-item">
        <a class="cart-item__img" href="product.html?slug=${i.slug}"><img src="assets/img/${i.img}" alt="${esc(i.alt)}" loading="lazy"></a>
        <div class="cart-item__info">
          <h3 class="cart-item__title"><a href="product.html?slug=${i.slug}">${esc(i.name)}</a></h3>
          ${i.variant ? `<p class="cart-item__variant">${esc(i.variant)}</p>` : ''}
          <p class="cart-item__price">${money(i.price)} each</p>
        </div>
        <div class="cart-item__right">
          <div class="qty" data-qty>
            <button class="qty__btn" type="button" data-cart-minus data-slug="${i.slug}" data-variant="${esc(i.variant || '')}" aria-label="Decrease quantity of ${esc(i.name)}"><span data-icon="minus"></span></button>
            <span class="qty__val">${i.qty}</span>
            <button class="qty__btn" type="button" data-cart-plus data-slug="${i.slug}" data-variant="${esc(i.variant || '')}" aria-label="Increase quantity of ${esc(i.name)}"><span data-icon="plus"></span></button>
          </div>
          <p class="cart-item__line">${money(i.price * i.qty)}</p>
          <button class="cart-item__remove" type="button" data-cart-remove data-slug="${i.slug}" data-variant="${esc(i.variant || '')}">Remove</button>
        </div>
      </div>`;
    }).join('');
    setIcon(itemsEl);

    $qsa('[data-cart-plus]', itemsEl).forEach((b) => b.addEventListener('click', () => {
      const item = STORE.getItems().find((x) => x.slug === b.dataset.slug && (x.variant || '') === b.dataset.variant);
      if (item) STORE.updateQty(b.dataset.slug, b.dataset.variant, item.qty + 1);
      render(); syncCart();
    }));
    $qsa('[data-cart-minus]', itemsEl).forEach((b) => b.addEventListener('click', () => {
      const item = STORE.getItems().find((x) => x.slug === b.dataset.slug && (x.variant || '') === b.dataset.variant);
      if (item) STORE.updateQty(b.dataset.slug, b.dataset.variant, item.qty - 1);
      render(); syncCart();
    }));
    $qsa('[data-cart-remove]', itemsEl).forEach((b) => b.addEventListener('click', () => {
      STORE.removeItem(b.dataset.slug, b.dataset.variant);
      render(); syncCart();
    }));

    renderSummary();
  }

  function renderSummary() {
    const t = STORE.totals();
    const coupon = STORE.getCoupon();
    const pct = Math.min(100, Math.round((t.sub / DATA.freeShippingThreshold) * 100));
    const shipText = t.shipping <= 0 ? 'Free' : money(t.shipping);
    summaryEl.innerHTML = `
      <div class="free-ship-meter">
        <div class="bar"><span style="width:${pct}%"></span></div>
        <p>${t.sub >= DATA.freeShippingThreshold
          ? 'You have unlocked free shipping.'
          : `You're ${money(DATA.freeShippingThreshold - t.sub)} away from free shipping.`}</p>
      </div>
      <form class="coupon-form" data-coupon-form novalidate>
        <label class="sr-only" for="coupon-code">Coupon code</label>
        <input id="coupon-code" type="text" placeholder="Coupon code" value="${coupon ? esc(coupon.code) : ''}" autocomplete="off">
        <button class="btn btn-secondary" type="submit">Apply</button>
      </form>
      <div data-coupon-msg></div>
      ${coupon ? `<p class="coupon-msg is-ok">${esc(coupon.code)} applied — <button class="linklike" data-coupon-remove type="button">remove</button></p>` : ''}
      <div class="summary-row"><span>Subtotal</span><span>${money(t.sub)}</span></div>
      ${t.discount ? `<div class="summary-row"><span>Discount</span><span>−${money(t.discount)}</span></div>` : ''}
      <div class="summary-row"><span>Shipping</span><span>${shipText}</span></div>
      <div class="summary-row"><span>Tax</span><span>${money(t.tax)}</span></div>
      <div class="summary-row summary-row--total"><span>Total</span><span>${money(t.total)}</span></div>
      <a class="btn btn-primary btn-block" href="checkout.html">Proceed to checkout</a>
      <p class="secure-note"><span data-icon="lock"></span> Secure checkout · PCI compliant</p>`;
    setIcon(summaryEl);

    const form = $qs('[data-coupon-form]', summaryEl);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $qs('input', form);
      const res = STORE.applyCoupon(input.value);
      const msg = $qs('[data-coupon-msg]', summaryEl);
      if (res.ok) {
        msg.innerHTML = `<p class="coupon-msg is-ok">${esc(res.coupon.code)} applied</p>`;
        toast('Coupon applied');
      } else {
        msg.innerHTML = `<p class="coupon-msg is-err">${esc(res.message)}</p>`;
      }
      renderSummary();
    });
    const remove = $qs('[data-coupon-remove]', summaryEl);
    if (remove) remove.addEventListener('click', () => {
      STORE.clearCoupon();
      toast('Coupon removed');
      render();
    });
  }

  render();
});
