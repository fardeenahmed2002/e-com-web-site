# ⚙️ Velo (Wix Code) — Meridian Supply Co.

Custom behavior for the Wix Studio build. **Use Velo for custom behavior only —
never to recreate Wix Stores functionality.** Cart, checkout, payments, coupons and
tax are native Wix Stores features (configure in the Wix dashboard).

```
velo/
├── README.md
├── pages/            # page-level code → paste into each page's "Code" panel
│   ├── Home.js       # featured products (CMS FeaturedContent) + testimonials
│   ├── Shop.js       # filter / sort / search over Stores/Products
│   ├── Product.js    # related products + recent-viewed + SEO (native ATC button)
│   ├── FAQ.js        # FAQ from CMS `FAQ` collection (search + category filter)
│   ├── About.js      # Team from CMS `Team` collection
│   └── Contact.js    # validated contact form → backend/contact.jsw (GDPR)
└── backend/          # backend (.jsw) modules — shared by pages & jobs
    ├── site-config.jsw   # brand + shipping/tax/retention configuration
    ├── products.jsw      # catalog queries (featured, related, search, on-sale)
    ├── contact.jsw       # contact enquiries + GDPR auto-purge
    ├── email.jsw         # email notifications (Wix Mailbox / SMTP)
    └── analytics.jsw     # lightweight event log (swap for GA4 in production)
```

---

## Setup checklist

1. **Enable Wix Stores** and enter the catalogue from `../CONTENT.md` (12 products,
   4 collections/categories). Wix creates the `Stores/Products` collection for you.
2. **Create the CMS collections** from `../cms/*.collection.json` (FAQ, Testimonials,
   Team, FeaturedContent) and set read permissions for everyone.
3. **Add the code files:**
   - Copy `backend/*.jsw` into the site's **Backend** section (File Type: Code).
   - Copy `pages/*.js` into the matching page's **Code** panel (e.g. `Home.js` → Home page).
4. **Adjust element IDs** to match your page. Every selector in these files is clearly
   marked, e.g. `#featuredRepeater`, `#faqRepeater`, `#contactForm`. Rename your elements
   or update the selectors.
5. **Configure email** (backend/email.jsw): connect a Wix Mailbox or an SMTP provider
   under **Settings → Developer Tools → Email**, or replace `sendEmail` with your ESP.
6. **Native features to use (no code):**
   - Add to Cart buttons (Stores button action), cart drawer, checkout, payments.
   - Coupons (`WELCOME10`, `SAVE25`, `FREESHIP`) — create in Stores → Coupons.
   - Inventory/stock management, out-of-stock handling, product reviews.
7. **Permissions:** keep backend modules admin-only. `ContactEnquiries` collection is
   admin-only write; content collections are everyone-read.

---

## Page-element mapping (rename to match the prototype)

| Prototype element | Suggested Wix element | Consumed by |
|---|---|---|
| `[data-featured]` product grid | Repeater `#featuredRepeater` | `pages/Home.js` |
| `[data-testimonials]` | Repeater `#testimonialRepeater` | `pages/Home.js` |
| FAQ accordion list | Repeater `#faqRepeater` + collapsible answer boxes | `pages/FAQ.js` |
| `.cat-chip` category chips | Radio group `#categoryFilter` (or chips) | `pages/FAQ.js`, `pages/Shop.js` |
| `[data-team]` | Repeater `#teamRepeater` | `pages/About.js` |
| `[data-contact-form]` | Form container `#contactForm` | `pages/Contact.js` |
| Shop filters/sort/search | Dropdowns `#categoryFilter` `#sortSelect`, input `#searchInput`, Repeater `#productRepeater` | `pages/Shop.js` |
| Related products | Repeater `#relatedRepeater` | `pages/Product.js` |

---

## GDPR notes

- The contact form stores **only** data the visitor explicitly submits and only when the
  consent checkbox is ticked (see `pages/Contact.js` and `backend/contact.jsw`).
- `ContactEnquiries` auto-purges after **365 days** (site-config `retentionDays`).
- Cookie banner, privacy/terms/cookie pages are required — see `../docs/QA-CHECKLIST.md`.
