# 🛒 Meridian Supply Co. — Premium E-Commerce Website

> **Project start** — built from the specification in `🛒 Premium Wix E-Commerce Website.md`.
> A production-quality **Wix Studio** e-commerce website for a premium executive
> accessories brand, with completely **original branding, content, imagery, and code**.

---

## 📌 Project Status

```text
PROJECT STATUS:
[x] Discovery            – spec reviewed, original brand defined (Meridian Supply Co.)
[x] UX                   – sitemap, navigation, user flows defined
[x] Design               – design system + responsive reference prototype built
[ ] Wix Development      – Wix Studio build (use prototype + velo/ as reference)
[ ] Store Setup          – products/collections entered into Wix Stores
[ ] Payment              – gateway TBD by business region (Wix Payments/PayPal/Stripe/Square)
[x] CMS                  – collections defined (cms/) + seed data; create them in Wix
[x] SEO                  – per-page titles/meta/alt plan documented (docs/SEO-PLAN.md)
[x] Privacy              – legal pages drafted (client/legal must verify)
[ ] Performance          – image optimization + PageSpeed pass
[x] QA                   – QA checklist (docs/QA-CHECKLIST.md)
[x] Handover             – handover guide (docs/HANDOVER-GUIDE.md)
[ ] Production Launch    – publish, connect domain, test payments
```

---

## 🏷️ Brand

| Item | Value |
|---|---|
| **Name** | Meridian Supply Co. |
| **Positioning** | Premium executive work accessories — built for people who lead. |
| **Tagline** | *Tools of the working professional.* |
| **Colors** | Navy `#123B5A`, Brass `#B99153`, Warm White `#F6F4F0` (see `DESIGN-SYSTEM.md`) |
| **Typography** | Fraunces (headings) + Inter (body/UI) |
| **Product lines** | Business Bags · Desk Accessories · Writing Instruments · Office Essentials |

> ⚠️ All brand assets/content are **original placeholders**. Replace with the
> client's real logo, copy, product photography, and verified legal content before launch.

---

## 🗂️ Repository Structure

```text
e-com-web site/
├── 🛒 Premium Wix E-Commerce Website.md   # the source specification
├── README.md                              # this file
├── DESIGN-SYSTEM.md                       # global design system (colors, type, spacing, components)
├── SITEMAP.md                             # sitemap, URLs, page purposes
├── CONTENT.md                             # original placeholder content (products, FAQs, testimonials)
│
├── prototype/                             # working responsive reference implementation
│   ├── index.html                         #   Home
│   ├── shop.html                          #   Shop (filter / sort / search)
│   ├── product.html                       #   Product detail (gallery, variants, qty)
│   ├── cart.html                          #   Cart (qty steppers, coupon, totals)
│   ├── checkout.html                      #   Checkout (form + order summary)
│   ├── confirmation.html                  #   Order confirmation
│   ├── about.html                         #   About
│   ├── contact.html                       #   Contact (GDPR-friendly form)
│   ├── faq.html                           #   FAQ (accordion, search, categories)
│   ├── privacy.html · terms.html · cookies.html · returns.html   # Legal pages
│   ├── 404.html                           #   Not found
│   ├── css/main.css                       # design-system styles (single file)
│   ├── js/data.js                         # catalog / content data
│   ├── js/store.js                        # cart + coupon logic (localStorage)
│   ├── js/ui.js                           # header, drawer, cookie banner, toasts, accordions
│   ├── js/…                               # page scripts
│   └── assets/img/                        # generated original SVG imagery
│


---

## ▶️ Running the Prototype

The prototype is a **static site** (no build step). Serve the `prototype/` folder:

```bash
cd "f:/web dev/e-com-web site/prototype"
npx serve .        # or:  npx http-server .
```

Then open `http://localhost:3000` (or whichever port the server reports).

> 🔒 Prototype note: cart data is stored in `localStorage`. Payment is **mocked** —
> the real store uses Wix's native secure checkout.

---

## 🔄 Porting to Wix Studio

1. Create a **Wix Studio** site and a blank page for every URL in `SITEMAP.md`.
2. Rebuild each page using the `prototype/` pages as the visual/UX reference and the
   tokens in `DESIGN-SYSTEM.md` (Wix Studio theming + responsive layout).
3. Turn repeated UI (header, footer, buttons, product card, testimonial card, FAQ item)
   into **Wix components** (see `DESIGN-SYSTEM.md → Components`).
4. Enable **Wix Stores**; create the catalog from `CONTENT.md`.
5. Create the **CMS collections** from `cms/` and bind FAQ/Testimonials/Team pages.
6. Add **Velo code** from `velo/` for custom behavior only (never to recreate Wix Stores).
7. Configure **SEO** fields per `docs/SEO-PLAN.md`.
8. Follow `docs/QA-CHECKLIST.md` before launch.

---

## 🧭 Key UX Decisions (from spec)

- Add to cart → **mini-cart drawer** (no forced redirect) → Continue Shopping / Checkout
- Out-of-stock products: badge, disabled button, "Notify me" fallback
- Coupons: `WELCOME10`, `SAVE25`, `FREESHIP` (demo) — use **Wix native coupons** in production
- Cookie consent banner with category controls, linked to Cookie Policy
- Contact form includes explicit GDPR consent checkbox + Privacy Policy link
- Every form input has a visible label; all buttons are action-descriptive

---

## ✅ Definition of Done (spec §121)

Customer can: discover → browse → open → select variants → add to cart → apply coupon →
checkout → pay → receive confirmation; inventory updates. Admin can manage products,
inventory, coupons, orders, content, FAQ, SEO. Desktop/tablet/mobile work; SEO, privacy,
performance, payment tested; handover supplied.

│
├── velo/                                  # Wix Velo code (drop into Wix Studio)
│   ├── README.md
│   ├── pages/…                            # page-level code templates
│   └── backend/…                          # server-side helpers (products, email, analytics)
│
├── cms/                                   # Wix CMS collection schemas
│   └── *.collection.json                  # FAQ, Testimonials, Team, FeaturedContent
│
├── docs/                                  # delivery documentation
│   ├── SEO-PLAN.md
│   ├── QA-CHECKLIST.md
│   └── HANDOVER-GUIDE.md
│
└── scripts/
    └── generate-assets.js                 # regenerates prototype placeholder SVGs
```
