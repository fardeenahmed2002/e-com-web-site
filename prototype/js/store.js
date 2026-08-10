/* ================================================================
   store.js — cart + coupon logic (localStorage)
   Prototype only — in production use Wix Stores + native checkout.
   ================================================================ */
'use strict';

const STORE = (() => {
  const CART_KEY = 'meridian_cart_v1';
  const COUPON_KEY = 'meridian_coupon_v1';

  /* ---- persistence ---- */
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (e) {
      return [];
    }
  };
  const write = (items) => localStorage.setItem(CART_KEY, JSON.stringify(items));

  const getCoupon = () => {
    try {
      return JSON.parse(localStorage.getItem(COUPON_KEY)) || null;
    } catch (e) {
      return null;
    }
  };
  const setCoupon = (c) => localStorage.setItem(COUPON_KEY, JSON.stringify(c));
  const clearCoupon = () => localStorage.removeItem(COUPON_KEY);

  /* ---- cart operations ---- */
  const getItems = () => read();

  const addItem = (product, qty = 1, variant = null) => {
    const items = read();
    const key = variant ? variant : '';
    const existing = items.find((i) => i.slug === product.slug && (i.variant || '') === key);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 99);
    } else {
      items.push({ slug: product.slug, name: product.name, img: product.img, alt: product.alt, price: DATA.currentPrice(product), qty, variant });
    }
    write(items);
    return items;
  };

  const updateQty = (slug, variant, qty) => {
    let items = read();
    const item = items.find((i) => i.slug === slug && (i.variant || '') === (variant || ''));
    if (item) {
      if (qty <= 0) {
        items = items.filter((i) => !(i.slug === slug && (i.variant || '') === (variant || '')));
      } else {
        item.qty = Math.min(qty, 99);
      }
    }
    write(items);
    return items;
  };

  const removeItem = (slug, variant) => {
    const items = read().filter((i) => !(i.slug === slug && (i.variant || '') === (variant || '')));
    write(items);
    return items;
  };

  const clear = () => write([]);

  const count = () => read().reduce((n, i) => n + i.qty, 0);

  const subtotal = () => read().reduce((s, i) => s + i.price * i.qty, 0);

  /* ---- coupon + totals ---- */
  const validateCoupon = (code) => {
    const c = DATA.coupons.find((x) => x.code.toUpperCase() === code.trim().toUpperCase());
    if (!c) return { ok: false, message: 'That coupon code isn\u2019t valid.' };
    const sub = subtotal();
    if (sub < c.min) {
      return { ok: false, message: `This coupon requires a minimum order of ${money(c.min)}.` };
    }
    return { ok: true, coupon: c };
  };

  const applyCoupon = (code) => {
    const res = validateCoupon(code);
    if (res.ok) setCoupon(res.coupon);
    return res;
  };

  const totals = () => {
    const sub = subtotal();
    const coupon = getCoupon();
    let discount = 0;
    let shipping = 0;
    if (coupon) {
      if (coupon.type === 'percent') discount = sub * (coupon.value / 100);
      if (coupon.type === 'shipping') shipping = -DATA.flatShipping;
    }
    if (sub - discount <= 0) shipping = 0;
    else if (sub >= DATA.freeShippingThreshold) shipping = 0;
    else if (!coupon || coupon.type !== 'shipping') shipping = DATA.flatShipping;
    const tax = (sub - discount + Math.max(shipping, 0)) * DATA.taxRate;
    const total = sub - discount + Math.max(shipping, 0) + tax;
    return { sub, discount, shipping, tax, total };
  };

  return {
    getItems, addItem, updateQty, removeItem, clear,
    count, subtotal, validateCoupon, applyCoupon, getCoupon, clearCoupon, totals
  };
})();
