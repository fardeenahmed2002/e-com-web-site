/* ============================================================
   Home.js — Home page (Velo page code)
   Renders the "Featured products" band from the CMS
   FeaturedContent collection + the testimonial band from the
   CMS Testimonials collection.
   ------------------------------------------------------------
   Required elements (rename in the editor to match):
   #featuredRepeater   repeater, one product-card item with:
                        #featuredImage #featuredName #featuredPrice
                        #featuredComparePrice #featuredBadge #featuredLink
   #testimonialRepeater repeater, one testimonial item with:
                        #testimonialQuote #testimonialAuthor
                        #testimonialRole #testimonialStars
   ============================================================ */
import wixData from 'wix-data';
import { getFeaturedProducts } from 'backend/products.jsw';
import { logEvent } from 'backend/analytics.jsw';

function money(n) {
  return '$' + Number(n).toFixed(2);
}

function productBadge(p) {
  if (p.manageStock && p.stock <= 0) return 'OUT OF STOCK';
  if (p.discount > 0) return 'SALE';
  if (p.additionalInfoByLocale && p.additionalInfoByLocale.en && p.additionalInfoByLocale.en.includes('NEW')) return 'NEW';
  return '';
}

$w.onReady(async function () {
  await loadFeatured();
  await loadTestimonials();
});

/* ---------- Featured products -------------------------------- */
async function loadFeatured() {
  const products = await getFeaturedProducts(); // backend: reads FeaturedContent
  const data = products.map((p) => ({
    _id: p._id,
    slug: p.slug,
    name: p.name,
    price: money(p.numericPrice),
    comparePrice: p.numericCompareAtPrice ? money(p.numericCompareAtPrice) : '',
    image: (p.mainMedia && p.mainMedia[0]) ? p.mainMedia[0].src : '',
    alt: p.name + ' — Meridian Supply Co.',
    badge: productBadge(p),
    outOfStock: !!(p.manageStock && p.stock <= 0),
  }));
  $w('#featuredRepeater').data = data;
}

$w('#featuredRepeater').onItemReady(($item, itemData) => {
  $item('#featuredImage').src = itemData.image;
  $item('#featuredImage').alt = itemData.alt;
  $item('#featuredName').text = itemData.name;
  $item('#featuredPrice').text = itemData.price;
  if (itemData.comparePrice) {
    $item('#featuredComparePrice').text = itemData.comparePrice;
    $item('#featuredComparePrice').show();
  } else {
    $item('#featuredComparePrice').hide();
  }
  if (itemData.badge) {
    $item('#featuredBadge').text = itemData.badge;
    $item('#featuredBadge').show();
  } else {
    $item('#featuredBadge').hide();
  }
  $item('#featuredLink').link = '/product/' + itemData.slug;
});

/* ---------- Testimonials -------------------------------------- */
async function loadTestimonials() {
  const results = await wixData.query('Testimonials')
    .eq('visible', true)
    .ascending('sortOrder')
    .find();
  const data = results.items.map((t) => ({
    _id: t._id,
    quote: t.quote,
    author: t.author,
    role: t.role || '',
    stars: '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating),
  }));
  $w('#testimonialRepeater').data = data;
}

$w('#testimonialRepeater').onItemReady(($item, itemData) => {
  $item('#testimonialQuote').text = '\u201C' + itemData.quote + '\u201D';
  $item('#testimonialAuthor').text = itemData.author;
  $item('#testimonialRole').text = itemData.role;
  $item('#testimonialStars').text = itemData.stars;
});

/* ---------- Funnel tracking (lightweight, optional) ----------- */
$w.onReady(function () {
  logEvent('view_home').catch(() => {});
});
