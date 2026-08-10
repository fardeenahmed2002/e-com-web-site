/* ================================================================
   confirmation.js — looks up the most recent order by ?order= id and
   renders the confirmation details.
   ================================================================ */
'use strict';

defer(() => {
  const root = $qs('[data-confirm]');
  if (!root) return;

  const orders = (() => { try { return JSON.parse(localStorage.getItem('meridian_orders_v1')) || []; } catch (err) { return []; } })();
  const id = new URLSearchParams(window.location.search).get('order');
  const order = orders.find((o) => o.id === id) || orders[0];
  if (!order) {
    root.hidden = true;
    const h = $qs('.confirm-hero');
    h.querySelector('h1').textContent = 'We could not find your order.';
    h.querySelector('.lede').textContent = 'If you just placed an order, try again in a moment.';
    return;
  }

  $qs('[data-order-id]', root).textContent = `Order #${order.id}`;
  $qs('[data-order-ship]', root).textContent = order.shipMethod || 'Standard (3–5 business days)';
  $qs('[data-order-addr]', root).textContent = order.address || '—';
  $qs('[data-order-total]', root).textContent = money(order.totals.total);
  $qs('[data-order-grand]', root).textContent = money(order.totals.total);

  const itemsEl = $qs('[data-order-items]', root);
  itemsEl.innerHTML = order.items.map((i) => {
    const p = DATA.getProductBySlug(i.slug);
    return `
    <div class="summary-line">
      <span>
        <a class="confirm-item" href="product.html?slug=${i.slug}">
          <img src="assets/img/${i.img}" alt="${esc(i.alt)}" width="44" height="44" loading="lazy">
          <span>${esc(i.name)}${i.variant ? ` — ${esc(i.variant)}` : ''}<em>× ${i.qty}</em></span>
        </a>
      </span>
      <b>${money(i.price * i.qty)}</b>
    </div>`;
  }).join('');
  setIcon(root);

  const lines = $qs('.confirm-card__body', root);
  if (order.totals.discount) {
    const div = document.createElement('div');
    div.className = 'summary-line';
    div.innerHTML = `<span>Discount</span><span>−${money(order.totals.discount)}</span>`;
    lines.insertBefore(div, $qs('[data-order-ship]', root).parentElement);
  }
  if (order.totals.shipping) {
    const div = document.createElement('div');
    div.className = 'summary-line';
    div.innerHTML = `<span>Shipping</span><span>${money(order.totals.shipping)}</span>`;
    lines.insertBefore(div, $qs('[data-order-ship]', root).parentElement);
  }
  const div = document.createElement('div');
  div.className = 'summary-line';
  div.innerHTML = `<span>Tax</span><span>${money(order.totals.tax)}</span>`;
  lines.insertBefore(div, $qs('[data-order-ship]', root).parentElement);
});
