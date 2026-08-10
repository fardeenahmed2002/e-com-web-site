# 🤝 Handover Guide — Meridian Supply Co.

What's in the project, how the Wix build is assembled from it, what the client must
supply, and how to launch. Written for the developer/client taking over.

---

## 1. What's in this package

| Path | What it is |
|---|---|
| `🛒 Premium Wix E-Commerce Website.md` | The original specification the build is based on |
| `README.md` | Status, brand, structure, porting steps |
| `DESIGN-SYSTEM.md` | Design tokens + component rules (use in Wix Studio theming) |
| `SITEMAP.md` | URLs, navigation, taxonomy |
| `CONTENT.md` | Original placeholder content: products, FAQs, testimonials, team |
| `prototype/` | Working static reference implementation (14 pages + shared CSS/JS/assets) |
| `cms/` | Wix CMS collection schemas + seed data (FAQ, Testimonials, Team, FeaturedContent) |
| `velo/` | Wix Velo code: `pages/` (page code) + `backend/` (helpers) |
| `docs/` | `SEO-PLAN.md`, `QA-CHECKLIST.md`, this guide |
| `scripts/generate-assets.js` | Regenerates the placeholder SVG imagery |

> ⚠️ **Everything is original placeholder material.** Logos, photography, copy,
> prices, legal text and business details are placeholders until the client replaces them.

---

## 2. How the Wix build is assembled

1. Create a **Wix Studio** site; one blank page per URL in `SITEMAP.md`.
2. Rebuild each page from `prototype/*.html`, applying tokens from `DESIGN-SYSTEM.md`.
   Repeated UI (header, footer, product card, testimonial, FAQ item) → **Wix components**.
3. Enable **Wix Stores**; create the catalogue from `CONTENT.md` §2 (12 products,
   4 collections). Wix auto-creates `Stores/Products`.
4. Create **CMS collections** from `cms/*.collection.json`; set read permissions.
5. Add **Velo code** from `velo/` (backend `.jsw` modules + per-page `pages/*.js`).
   Rename element IDs to match (mapping table in `velo/README.md`).
6. Configure **native Wix features** — no code: cart/checkout/payments, coupons
   (`WELCOME10`, `SAVE25`, `FREESHIP`), inventory, reviews, order emails.
7. Apply **SEO** per `docs/SEO-PLAN.md`.
8. Configure **email** (backend/email.jsw) — Wix Mailbox or SMTP sender.
9. Set up the **GDPR auto-purge** scheduled job (`velo/backend/contact.jsw`).

## 3. What the client must provide (before launch)

- [ ] Final logo + brand assets (SVG/PNG)
- [ ] Real product photography (replace `prototype/assets/img/*.svg`)
- [ ] Verified prices, stock levels, descriptions, care instructions
- [ ] **Legal copy**: Privacy Policy, Terms, Cookie Policy, Shipping & Returns
      (the drafted pages in `prototype/` are templates and must be reviewed by counsel)
- [ ] Business details: real email, phone, address, hours, social URLs
- [ ] Payment gateway decision (by region) + bank/merchant accounts
- [ ] Shipping rates/zones + tax regions

## 4. Launch runbook

1. [ ] Build per §2; walk `docs/QA-CHECKLIST.md` top to bottom; fix failures
2. [ ] **Soft launch**: publish under a temporary Wix domain; test the real
       payment flow with a small order + a refund
3. [ ] Connect the real domain + SSL (Wix provides certs) in Site → Settings → Domains
4. [ ] Set up **Google Search Console**, submit sitemap; verify analytics (GA4)
5. [ ] Replace legal drafts + re-check the GDPR flows on the live domain
6. [ ] Monitor first week: orders, emails, stock sync, support inbox
7. [ ] Record QA results and confirm client sign-off

## 5. Ongoing maintenance

| Task | Owner | Cadence |
|---|---|---|
| Product/stock/pricing updates | Client (Stores) | As needed |
| FAQ / testimonials / team content | Client (CMS) | As needed |
| Order support + returns | Client | Daily |
| Auto-purge of contact enquiries | System job (velo) | Daily |
| Security + app updates | Site admin (Wix) | Continuous |
| SEO health + Core Web Vitals | Dev/agency | Monthly |
| Backup/content export | Site admin (Wix) | Quarterly |

## 6. Known limitations & notes

- The **prototype** cart/coupons/payment are mocked (`localStorage`, demo coupons).
  The production site must use native Wix Stores checkout/payment/coupons.
- The prototype uses **SVG placeholders** — real photography changes LCP; re-run
  the performance section of the QA checklist after replacing assets.
- Contact email addresses (`*.example`) and phone numbers are placeholders.
- `velo/backend/analytics.jsw` is a first-party event log — swap for GA4 in production.
- If the client uses a region with specific tax/privacy rules, adjust the legal
  templates and tax configuration accordingly.

---

## 7. Sign-off

| Role | Name | Signed | Date |
|---|---|---|---|
| Build completed (QA pass) | | | |
| Client approves content & branding | | | |
| Legal review complete | | | |
| Payment test passed | | | |
| Launched + domain live | | | |
