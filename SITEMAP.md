# 🧭 Sitemap & Information Architecture

Mirrors spec §6–7. All URLs are readable slugs (spec §49). Every page has a clear
purpose and a next-action toward purchase.

```text
/                          Home – brand promise, featured products, categories, trust
├── /shop                  Shop – all products, filters (category/price/availability), sort, search
│   ├── /shop/business-bags
│   ├── /shop/desk-accessories
│   ├── /shop/writing-instruments
│   └── /shop/office-essentials
│   └── /product/<slug>    Product detail – gallery, variants, qty, add to cart, FAQ, related
├── /about                 About – story, mission, values, why choose us, CTA
├── /contact               Contact – GDPR-friendly form + business details
├── /faq                   FAQ – CMS-driven accordion, categories, search
├── /cart                  Cart – line items, qty steppers, coupon, totals
├── /checkout              Checkout – contact/shipping/payment (Wix native in production)
├── /order-confirmation    Order confirmation – order number, continue shopping
├── /privacy-policy        Privacy Policy
├── /terms-conditions      Terms & Conditions
├── /cookie-policy         Cookie Policy
├── /returns               Shipping & Returns
└── /404                   Not found – helpful links + search
```

## Navigation (spec §13–15)

**Header nav:** Shop · About · Contact · FAQ  (+ search icon, cart with count)
**Max clicks home → product:** 2 (`Shop → Product`)

## Homepage flow (spec §16)

Header → Hero → Value props → Featured Products → Categories → Why Choose Us →
Trust/Benefits → Testimonials → CTA band → FAQ preview → Newsletter → Footer

## Conversion funnel (spec §77)

Landing → Product View → Add to Cart → Checkout → Purchase

## Category / product taxonomy

```text
Business Bags          Executive Leather Briefcase · Slim Laptop Sleeve · Weekender Tote
Desk Accessories       Heritage Desk Organizer · Brass Desk Lamp · Cable Management Tray
Writing Instruments    Walnut & Brass Ballpoint · Onyx Fountain Pen · Executive Pen Case
Office Essentials      Leather Notebook Cover · Wireless Charging Mat · Desk Valet Tray
```

> In Wix: create these as **Wix Stores collections/categories**; use `cms/FeaturedContent`
> to control which products appear as "Featured" on the home page.
