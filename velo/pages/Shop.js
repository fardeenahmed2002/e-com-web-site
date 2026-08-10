/* ============================================================
   Shop.js — Shop page (Velo page code)
   Filter (category), sort, and live search over the Wix Stores
   product catalogue, rendered into a repeater with pagination.
   Reads ?cat= and ?q= from the URL so the header/footer search
   and category links land filtered. Mirrors prototype shop.js.
   ------------------------------------------------------------
   Required elements (rename in the editor to match):
   #categoryFilter  dropdown (options: 4 collections + All)
   #sortSelect      dropdown (priceAsc/priceDesc/rating/name)
   #searchInput     text input (debounced)
   #productRepeater repeater, one product-card item with:
                     #productImage #productName #productPrice
                     #productComparePrice #productBadge
                     #productLink #productCta
   #resultCount     text ("12 products")
   #prevButton #nextButton  pagination buttons
   #emptyState      text shown when a search returns nothing
   ============================================================ */
import { searchProducts } from 'backend/products.jsw';
import { logEvent } from 'backend/analytics.jsw';
import wixLocation from 'wix-location';

const PAGE_SIZE = 12;
let currentPage = 0;
let total = 0;

function money(n) {
  return '$' + Number(n).toFixed(2);
}

function debounce(fn, ms) {
  let t;
  return () => { clearTimeout(t); t = setTimeout(fn, ms); };
}

$w.onReady(function () {
  // Deep links from header search / footer category links.
  const params = wixLocation.query;
  if (params.cat) { $w('#categoryFilter').value = params.cat; }
  if (params.q) { $w('#searchInput').value = params.q; }

  $w('#categoryFilter').onChange(() => { currentPage = 0; load(); });
  $w('#sortSelect').onChange(() => { currentPage = 0; load(); });
  $w('#searchInput').onInput(debounce(() => { currentPage = 0; load(); }, 300));
  $w('#prevButton').onClick(() => { currentPage--; load(); });
  $w('#nextButton').onClick(() => { currentPage++; load(); });

  load();
});

async function load() {
  const res = await searchProducts({
    text: $w('#searchInput').value,
    categoryId: $w('#categoryFilter').value,
    sortBy: $w('#sortSelect').value,
    limit: PAGE_SIZE,
    skip: currentPage * PAGE_SIZE,
  });

  total = res.totalCount;
  $w('#resultCount').text = total === 1 ? '1 product' : total + ' products';

  const data = res.items.map((p) => ({
    _id: p._id,
    slug: p.slug,
    name: p.name,
    price: money(p.numericPrice),
    comparePrice: p.numericCompareAtPrice ? money(p.numericCompareAtPrice) : '',
    image: (p.mainMedia && p.mainMedia[0]) ? p.mainMedia[0].src : '',
    alt: p.name + ' — Meridian Supply Co.',
    badge: p.manageStock && p.stock <= 0 ? 'OUT OF STOCK' : (p.discount > 0 ? 'SALE' : ''),
    outOfStock: !!(p.manageStock && p.stock <= 0),
  }));

  $w('#productRepeater').data = data;
  $w('#emptyState').visible = data.length === 0;
  $w('#productRepeater').visible = data.length > 0;

  $w('#prevButton').disable = currentPage === 0;
  $w('#nextButton').disable = (currentPage + 1) * PAGE_SIZE >= total;

  logEvent('search', { term: $w('#searchInput').value, results: total }).catch(() => {});
}

$w('#productRepeater').onItemReady(($item, itemData) => {
  $item('#productImage').src = itemData.image;
  $item('#productImage').alt = itemData.alt;
  $item('#productName').text = itemData.name;
  $item('#productPrice').text = itemData.price;
  if (itemData.comparePrice) {
    $item('#productComparePrice').text = itemData.comparePrice;
    $item('#productComparePrice').show();
  } else {
    $item('#productComparePrice').hide();
  }
  if (itemData.badge) {
    $item('#productBadge').text = itemData.badge;
    $item('#productBadge').show();
  } else {
    $item('#productBadge').hide();
  }
  $item('#productLink').link = '/product/' + itemData.slug;
  $item('#productCta').disable = itemData.outOfStock;
});
