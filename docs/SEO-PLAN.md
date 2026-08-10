# 🔍 SEO Plan — Meridian Supply Co.

Per-page titles, meta descriptions, URL strategy, structured data and image alt plan.
Titles/metas below match the prototype pages (single source of truth). In Wix Studio,
set these in **Site → Settings → SEO** or per page under **Page → SEO** settings.

---

## 1. Strategy

- **One product, one URL** — dynamic product pages at `/product/<slug>` (never
  query-string variants). Canonical points at the clean slug.
- **Category landing pages** — the 4 product lines double as collection pages
  (`/shop/<category>`); they earn "collection" queries (e.g. "leather briefcase").
- **Descriptions are click-driven**, not keyword-stuffed: ≤160 characters, lead with
  the benefit, end with a trust signal (warranty / free shipping / returns).
- **No duplicate content**: product variants share the parent product URL; store
  canonical to the parent.
- **E-E-A-T signals**: About page (team, story), Contact page, original placeholder
  content replaced with the client's real copy before launch.

---

## 2. Page-by-page plan

| URL | Title (≤60 chars) | Meta description (≤160 chars) | Notes / H1 |
|---|---|---|---|
| `/` | Meridian Supply Co. — Executive accessories, made properly | Premium executive accessories: full-grain leather briefcases, brass desk lamps, walnut pens and more. Free shipping over $150, 30-day returns, 10-year warranty. | H1: brand promise. Add Organization + WebSite JSON-LD. |
| `/shop` | Shop — Meridian Supply Co. | Browse the full Meridian Supply Co. collection — business bags, desk accessories, writing instruments and office essentials. | Index products (robots: index). |
| `/shop/business-bags` | Business Bags — Meridian Supply Co. | Full-grain leather briefcases, laptop sleeves and carry-on totes with brass hardware and a 10-year warranty. | Collection page; keep `?cat=` pages noindexed or canonicalised. |
| `/shop/desk-accessories` | Desk Accessories — Meridian Supply Co. | Walnut organizers, brass desk lamps and cable trays — refined desk essentials built to last a working lifetime. | |
| `/shop/writing-instruments` | Writing Instruments — Meridian Supply Co. | Walnut and brass pens, onyx fountain pens and pen cases, gift-ready and guaranteed for 10 years. | |
| `/shop/office-essentials` | Office Essentials — Meridian Supply Co. | Leather notebook covers, wireless charging mats and desk valet trays for a calmer, more considered desk. | |
| `/product/<slug>` | `<Product name>` — Meridian Supply Co. | `<Product short description>` + trust line. | Dynamic. Product + BreadcrumbList JSON-LD. |
| `/about` | About us — Meridian Supply Co. | Meridian Supply Co. crafts premium executive accessories for people who lead. Our story, mission, values and team. | |
| `/contact` | Contact — Meridian Supply Co. | Questions, orders or repairs — the Meridian Supply Co. team answers within one business day. | ContactPage JSON-LD. |
| `/faq` | Help & FAQ — Meridian Supply Co. | Answers about shipping, returns, payments, warranty and more — searchable FAQ from the Meridian Supply Co. support team. | FAQPage JSON-LD (feed from CMS FAQ collection). |
| `/cart` | Your cart — Meridian Supply Co. | Review your Meridian Supply Co. cart, apply a coupon and check out securely. | robots: noindex (cart = duplicate-prone). |
| `/checkout` | Checkout — Meridian Supply Co. | Secure checkout for Meridian Supply Co. executive accessories. | robots: noindex. |
| `/order-confirmation` | Order confirmed — Meridian Supply Co. | Your Meridian Supply Co. order is confirmed. Here are the details. | robots: noindex. |
| `/privacy-policy` | Privacy Policy — Meridian Supply Co. | How Meridian Supply Co. collects, uses and protects your personal data — privacy policy. | |
| `/terms-conditions` | Terms & Conditions — Meridian Supply Co. | Terms & conditions governing orders and use of the Meridian Supply Co. online store. | |
| `/cookie-policy` | Cookie Policy — Meridian Supply Co. | How Meridian Supply Co. uses cookies and similar technologies on this website. | |
| `/returns` | Shipping & Returns — Meridian Supply Co. | Shipping rates, delivery times, the 30-day return policy and the 10-year warranty at Meridian Supply Co. | |
| `/404` | Page not found — Meridian Supply Co. | The page you were looking for could not be found. Browse the Meridian Supply Co. store or contact support. | robots: noindex. |

> Titles should include the brand only once (trailing "— Meridian Supply Co."), except
> the home page which leads with the brand.

---

## 3. Structured data (JSON-LD)

**Organization** (home page):

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Meridian Supply Co.",
  "url": "https://www.meridiansupply.example/",
  "logo": "https://www.meridiansupply.example/assets/img/logo.svg",
  "sameAs": ["https://www.instagram.com/", "https://www.linkedin.com/"]
}
```

**Product** (dynamic product page — Wix Stores adds most of this automatically):

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Executive Leather Briefcase",
  "description": "Handcrafted from full-grain, vegetable-tanned leather…",
  "image": "https://www.meridiansupply.example/assets/img/executive-leather-briefcase.svg",
  "brand": { "@type": "Brand", "name": "Meridian Supply Co." },
  "offers": {
    "@type": "Offer",
    "price": "239.00",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock"
  },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "214" }
}
```

**BreadcrumbList** on shop/product pages and **FAQPage** on `/faq` (derive Q&A pairs from
the CMS `FAQ` collection so the schema never goes stale).

---

## 4. URLs, canonical & robots

- **Slugs** (spec §49): `executive-leather-briefcase`, `heritage-desk-organizer`, …
- **Canonical**: every page self-canonical; product page canonical to `/product/<slug>`;
  `/shop?cat=x` → canonical to `/shop/<category>`.
- **noindex**: `/cart`, `/checkout`, `/order-confirmation`, `/404`, and any
  `?cat=`/`?q=`/`?sort=` filter URLs (unless already noindexed by Wix — verify).
- **robots.txt** + **sitemap.xml**: enable Wix's auto-sitemap; ensure only indexable
  pages appear.

---

## 5. Image alt plan

- **Always descriptive + keyword-in-context**, never stuffed.
- Pattern: `<product name> in <color/finish>` e.g.
  `Executive leather briefcase in walnut with brass clasp`.
- Decorative images (icons, brand marks) use empty alt (`alt=""`).
- Category cards: `Premium leather business bag on a soft neutral background`.
- **File naming**: `executive-leather-briefcase.svg` — slug-based, already in
  `prototype/assets/img/`. Replace SVG placeholders with real photography
  (WebP/AVIF, compressed) before launch; keep the same alt text.

---

## 6. Open Graph / Twitter

- `og:title`, `og:description` mirror the page title/meta.
- `og:image`: 1200×630 product/section image (Wix generates automatically).
- `og:type`: `website` for pages, `product` for product pages.
- Twitter cards: `summary_large_image`.

---

## 7. Post-launch checks

1. Submit sitemap in **Google Search Console** + **Bing Webmaster Tools**.
2. Check for duplicate/canonical warnings in GSC → Pages.
3. Validate JSON-LD with **Rich Results Test** (Product, FAQ, Breadcrumb).
4. Measure Core Web Vitals (see `QA-CHECKLIST.md` → Performance) and fix any LCP/CLS issues.
5. Log real analytics (GA4) — the prototype's `velo/backend/analytics.jsw` is a
   lightweight first-party stand-in, not for production-scale reporting.

