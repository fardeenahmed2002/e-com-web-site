# ✅ QA Checklist — Meridian Supply Co.

Run through this list before **any** deploy and fully before launch. Check off each item.
Prototype = static reference; **bold** items apply to the production Wix build.

---

## 1. Core conversion flow (spec §121)

- [ ] Home loads; header + footer render on all pages; nav highlights current page
- [ ] Browse: Shop → filter by category → sort by price/rating → search
- [ ] Product page: gallery, variant selection, quantity, price updates correctly
- [ ] **Out-of-stock product (Desk Valet Tray)**: badge shown, Add-to-Cart disabled,
      "Notify me" fallback appears
- [ ] Add to cart → mini-cart drawer opens (no forced redirect) → Continue Shopping works
- [ ] Cart page: qty steppers update subtotal; remove line works; coupon `WELCOME10`
      / `SAVE25` / `FREESHIP` validate (incl. SAVE25 minimum $200)
- [ ] Checkout → payment → order confirmation shows order number + summary
- [ ] **Production**: cart/checkout/payment/inventory are native Wix Stores — verify the
      real flow, not the prototype's mocked one

## 2. Prototype-only checks

- [ ] Cart persists in localStorage after refresh; badge count updates
- [ ] Coupons reject invalid/duplicate codes with a clear message
- [ ] Money formatting consistent ($289.00, sale strikethrough)

## 3. CMS & content (Wix)

- [ ] Collections created per `cms/` (FAQ, Testimonials, Team, FeaturedContent)
- [ ] FAQ page: accordion toggles, search filters live, category filter works
- [ ] Home: featured products driven by FeaturedContent; testimonials from CMS
- [ ] About: team grid from CMS; initials avatar fallback works
- [ ] Contact form submits → backend stores enquiry + emails support; validation errors
      show inline; consent required
- [ ] Velo console shows no errors on any page

## 4. Visual / design (DESIGN-SYSTEM.md)

- [ ] Navy/brass/warm-white palette used via theme tokens (no hard-coded colors)
- [ ] Fraunces headings + Inter body; no font below 14px except captions
- [ ] Section rhythm 96px desktop / 64px mobile; alternating white ↔ `#F6F4F0`
- [ ] Buttons follow the state machine: `Add to Cart → Adding… → Added ✓`
- [ ] Brass used as accent only (≤10% of any screen)

## 5. Responsive (DESIGN-SYSTEM.md §12)

- [ ] Desktop 1280 / Tablet ≤1024 / Mobile ≤640 tested on every page
- [ ] Product grid 4 → 2–3 → 1–2 cols; nav collapses to hamburger; footer 5 → 3 → 1–2 cols
- [ ] No horizontal scroll at **320px** minimum width
- [ ] Gallery swipeable on mobile; shop filters become a drawer on mobile

## 6. Accessibility (WCAG 2.1 AA)

- [ ] Keyboard: full nav (tab order logical, focus ring visible on header/cards/forms)
- [ ] Skip link works; `aria-expanded`/`aria-controls` correct on nav + accordions
- [ ] Every form input has a visible `<label>`; errors linked via `aria-describedby`
- [ ] Color contrast AA: body text on white, white text on navy/footer
- [ ] Images have descriptive alt (see `SEO-PLAN.md` §5); decorative = empty alt
- [ ] `prefers-reduced-motion` respected (motion ≤400ms, no autoplay)
- [ ] Screen-reader pass on product card, testimonial, FAQ accordion

## 7. SEO (see SEO-PLAN.md)

- [ ] Every page has unique title + meta description (titles ≤60, descriptions ≤160)
- [ ] Canonicals, noindex on cart/checkout/confirmation/404, sitemap submitted
- [ ] JSON-LD validates: Organization, Product, Breadcrumb, FAQPage
- [ ] Product image alts descriptive; Open Graph tags present

## 8. Privacy / GDPR (spec §81)

- [ ] Cookie banner shows with Accept/Reject + category controls; links to Cookie Policy
- [ ] Privacy, Terms, Cookie Policy, Shipping & Returns pages reachable from footer
- [ ] Contact form has GDPR consent checkbox + Privacy Policy link
- [ ] **Client + legal counsel have verified/replaced the legal draft pages**
- [ ] ContactEnquiries auto-purge job configured (365 days)
- [ ] Analytics not loaded until consent (first-party `analytics.jsw` requires none)

## 9. Performance (spec §113)

- [ ] Images compressed (SVG placeholders → WebP/AVIF photography before launch)
- [ ] LCP < 2.5s, CLS < 0.1, INP < 200ms on a throttled 4G mobile profile
- [ ] Fonts preloaded; no render-blocking third-party scripts on critical pages
- [ ] PageSpeed score ≥ 90 mobile / ≥ 95 desktop (targets — verify with real assets)

## 10. Payment & security (Wix)

- [ ] **Gateway chosen by business region** (Wix Payments / PayPal / Stripe / Square)
- [ ] Test card declines + 3-D Secure flow; refunds; tax per region; currency
- [ ] Real-time inventory syncs after orders; out-of-stock blocks purchase
- [ ] **Production never mocks payment** (prototype checkout is demo-only)

## 11. Browser matrix

- [ ] Chrome · Edge · Firefox · Safari (macOS/iOS) · Android Chrome — latest 2 versions
- [ ] No console errors; network tab clean (404s for assets flagged)

## 12. Content accuracy

- [ ] Prices, stock, ratings match CONTENT.md / client's real catalogue
- [ ] Contact details, social links, business hours verified
- [ ] Placeholder images/copy flagged and replaced (logo, photography, legal, addresses)

---

**Sign-off** — after every item passes, document results in `HANDOVER-GUIDE.md` §4 and
get client approval before publishing.
