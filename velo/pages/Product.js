/* ============================================================
   Product.js — Product detail page (dynamic, Velo page code)
   - Reads the current product from its slug (dynamic item key)
   - Logs a funnel event, records "recently viewed" (localStorage)
   - Loads related products from the same category
   - Applies per-product SEO (title/description) at runtime
   ------------------------------------------------------------
   IMPORTANT: use the native Wix Stores "Add to Cart" button and
   variant selectors for this page — do NOT recreate them in code.

   Required elements (rename in the editor to match):
   #relatedRepeater repeater, one product-card item with:
                     #relatedImage #relatedName #relatedPrice
                     #relatedLink
   The native product gallery / variants / ATC button are Wix
   Stores elements already on the page.
   ============================================================ */
import wixLocation from 'wix-location';
import { local } from 'wix-storage';
import wixData from 'wix-data';
import wixSEO from 'wix-seo';
import { getRelatedProducts } from 'backend/products.jsw';
import { logEvent } from 'backend/analytics.jsw';

const RECENT_KEY = 'meridian_recent';
const MAX_RECENT = 6;

function money(n) {
  return '$' + Number(n).toFixed(2);
}

$w.onReady(async function () {
  const product = await currentProduct();
  if (!product) return;

  logEvent('view_product', { productId: product._id, name: product.name }).catch(() => {});
  recordRecent(product);

  await loadRelated(product);
  updateSeo(product);
});

/* ---------- Current product (dynamic slug) ------------------- */
async function currentProduct() {
  const slug = wixLocation.path[0];       // /product/<slug>
  if (!slug) return null;
  const res = await wixData.query('Stores/Products')
    .eq('slug', slug)
    .eq('visible', true)
    .limit(1)
    .find();
  return res.items[0] || null;
}

/* ---------- Recently viewed (localStorage) -------------------- */
function recordRecent(product) {
  let recent = [];
  try { recent = JSON.parse(local.getItem(RECENT_KEY) || '[]'); } catch (e) { recent = []; }
  recent = [product.slug, ...recent.filter((s) => s !== product.slug)].slice(0, MAX_RECENT);
  local.setItem(RECENT_KEY, JSON.stringify(recent));
}

/* ---------- Related products ---------------------------------- */
async function loadRelated(product) {
  const related = await getRelatedProducts(product._id, 4);
  const data = related.map((p) => ({
    _id: p._id,
    slug: p.slug,
    name: p.name,
    price: money(p.numericPrice),
    image: (p.mainMedia && p.mainMedia[0]) ? p.mainMedia[0].src : '',
    alt: p.name + ' — Meridian Supply Co.',
  }));
  $w('#relatedRepeater').data = data;
}

$w('#relatedRepeater').onItemReady(($item, itemData) => {
  $item('#relatedImage').src = itemData.image;
  $item('#relatedImage').alt = itemData.alt;
  $item('#relatedName').text = itemData.name;
  $item('#relatedPrice').text = itemData.price;
  $item('#relatedLink').link = '/product/' + itemData.slug;
});

/* ---------- Runtime SEO ---------------------------------------- */
function updateSeo(product) {
  if (wixSEO.setTitle) wixSEO.setTitle(product.name + ' — Meridian Supply Co.');
  if (wixSEO.setDescription) wixSEO.setDescription(product.description || '');
}
