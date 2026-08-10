/* ================================================================
   home.js — home page dynamic sections (featured, categories,
   testimonials). Rendered from DATA so the catalog stays in one place.
   ================================================================ */
'use strict';

defer(() => {
  /* featured products */
  const featured = $qs('[data-featured]');
  if (featured) {
    const items = DATA.featured.map((slug) => DATA.getProductBySlug(slug)).filter(Boolean);
    featured.innerHTML = items.map(productCard).join('');
  }

  /* category cards */
  const cats = $qs('[data-categories]');
  if (cats) {
    cats.innerHTML = DATA.categories.map((c) => `
    <a class="category-card reveal" href="shop.html?cat=${c.slug}">
      <img src="assets/img/${c.img}" alt="${esc(c.alt)}" loading="lazy" width="600" height="750">
      <span class="category-card__overlay">
        <span class="category-card__name">${esc(c.name)}</span>
        <span class="category-card__link">Shop now <span data-icon="arrow"></span></span>
      </span>
    </a>`).join('');
    setIcon(cats);
  }

  /* testimonials */
  const t = $qs('[data-testimonials]');
  if (t) {
    t.innerHTML = DATA.testimonials.map((item) => `
    <figure class="testimonial reveal">
      <blockquote class="testimonial__quote">"${esc(item.quote)}"</blockquote>
      <figcaption class="testimonial__author">
        <span class="testimonial__avatar" aria-hidden="true">${esc(item.author.charAt(0))}</span>
        <span>
          <strong>${esc(item.author)}</strong><br>
          <span>${esc(item.role)}</span><br>
          ${ratingStars(item.rating)}
        </span>
      </figcaption>
    </figure>`).join('');
  }
});
