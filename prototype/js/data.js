/* ================================================================
   data.js — Meridian Supply Co. catalog + content data (prototype)
   Mirrors CONTENT.md. Replace with Wix Stores + CMS data in Wix.
   ================================================================ */
'use strict';

const DATA = {
  /* ------------------------------------------------------------ */
  /* PRODUCT CATALOG (mirrors CONTENT.md §2)                      */
  /* ------------------------------------------------------------ */
  products: [
    {
      id: 'p1', slug: 'executive-leather-briefcase', name: 'Executive Leather Briefcase',
      category: 'business-bags', price: 289, salePrice: 239, stock: 42, rating: 4.9, reviews: 214,
      badge: 'SALE', isNew: false,
      short: 'Full-grain leather briefcase with laptop compartment and brass hardware.',
      description: 'Handcrafted from full-grain, vegetable-tanned leather, the Executive Briefcase is built around a 16" padded laptop compartment, a quick-access front pocket, and solid brass hardware that patinas beautifully with time. Trolley sleeve, luggage tag, and a 10-year craftsmanship warranty.',
      details: ['16" padded laptop compartment', 'Full-grain vegetable-tanned leather', 'Solid brass hardware', 'Trolley sleeve on back', 'YKK zips throughout', '10-year craftsmanship warranty'],
      variants: [{ name: 'Color', options: ['Black', 'Tan', 'Walnut'] }],
      img: 'executive-leather-briefcase.svg', alt: 'Executive leather briefcase in walnut with brass clasp',
      tags: ['briefcase', 'leather', 'bag', 'work', 'laptop', 'travel']
    },
    {
      id: 'p2', slug: 'slim-laptop-sleeve', name: 'Slim Laptop Sleeve',
      category: 'business-bags', price: 129, salePrice: null, stock: 58, rating: 4.7, reviews: 132,
      badge: null, isNew: false,
      short: 'Feather-light protective sleeve for 13–16 inch laptops.',
      description: 'A precision-cut sleeve in soft full-grain leather with a plush fleece lining. The magnetic fold-over flap closes flush, and the slim profile slides easily into any bag. Fits 13" and 14" laptops; a 16" variant is available on request.',
      details: ['Fits 13"–16" laptops', 'Plush fleece lining', 'Magnetic closure', 'Slim 8mm profile', 'Made in small batches'],
      variants: [{ name: 'Color', options: ['Black', 'Tan'] }],
      img: 'slim-laptop-sleeve.svg', alt: 'Slim tan leather laptop sleeve with magnetic flap',
      tags: ['sleeve', 'laptop', 'macbook', 'protection', 'leather']
    },
    {
      id: 'p3', slug: 'weekender-tote', name: 'Weekender Tote',
      category: 'business-bags', price: 219, salePrice: null, stock: 24, rating: 4.8, reviews: 98,
      badge: null, isNew: true,
      short: 'A carry-all sized for the two-night trip that fits under the seat.',
      description: 'Generous 35L interior, structured base, and padded shoulder strap. Full-grain leather with solid brass feet and a luggage sleeve. Sized to pass as a personal item on most airlines.',
      details: ['35L capacity', 'Padded shoulder strap', 'Brass feet protect base', 'Fits overhead or under-seat', 'Interior zip + slip pockets'],
      variants: [{ name: 'Color', options: ['Black', 'Walnut'] }],
      img: 'weekender-tote.svg', alt: 'Black leather weekender tote with brass fittings',
      tags: ['tote', 'weekend', 'travel', 'carry-on', 'bag']
    },
    {
      id: 'p4', slug: 'heritage-desk-organizer', name: 'Heritage Desk Organizer',
      category: 'desk-accessories', price: 89, salePrice: null, stock: 36, rating: 4.6, reviews: 76,
      badge: null, isNew: false,
      short: 'Walnut organizer with pen rail, phone dock, and two deep drawers.',
      description: 'Machined from solid walnut with a hand-oiled finish. The front rail holds pens and styluses, the rear well docks your phone upright, and two felt-lined drawers swallow the daily clutter.',
      details: ['Solid walnut construction', 'Felt-lined drawers', 'Integrated phone dock', 'Non-slip brass feet', 'Hand-oiled matte finish'],
      variants: [{ name: 'Finish', options: ['Walnut', 'Oak'] }],
      img: 'heritage-desk-organizer.svg', alt: 'Walnut heritage desk organizer with pen rail and drawers',
      tags: ['organizer', 'desk', 'storage', 'walnut', 'tidy']
    },
    {
      id: 'p5', slug: 'brass-desk-lamp', name: 'Brass Desk Lamp',
      category: 'desk-accessories', price: 159, salePrice: 139, stock: 18, rating: 4.8, reviews: 89,
      badge: 'SALE', isNew: false,
      short: 'Solid brass task lamp with a warm, dimmable glow.',
      description: 'Machined from solid brass, finished in matte lacquer, and fitted with a dimmable warm-white LED module. The counterweighted arm holds any position; the weighted base stays planted.',
      details: ['Solid brass construction', 'Dimmable warm LED', 'Counterweighted arm', 'Weighted non-slip base', '2 m braided fabric cable'],
      variants: [],
      img: 'brass-desk-lamp.svg', alt: 'Brass desk lamp with arched arm and warm glow',
      tags: ['lamp', 'brass', 'light', 'desk', 'task']
    },
    {
      id: 'p6', slug: 'cable-management-tray', name: 'Cable Management Tray',
      category: 'desk-accessories', price: 49, salePrice: null, stock: 70, rating: 4.4, reviews: 51,
      badge: null, isNew: false,
      short: 'Steel under-desk tray that hides the tangle and keeps cables in reach.',
      description: 'Powder-coated steel tray with cable channels and brass tie points. Clamps to any desk up to 45 mm thick. The front lip keeps chargers and strips inside without rattling.',
      details: ['Powder-coated steel', 'Fits desks up to 45 mm', 'Brass cable tie points', 'Quick-release clamps', 'Holds power strips + chargers'],
      variants: [{ name: 'Finish', options: ['Matte Black', 'Brass'] }],
      img: 'cable-management-tray.svg', alt: 'Matte black steel cable management tray with brass cable ties',
      tags: ['cable', 'tray', 'tidy', 'desk', 'organizer']
    },
    {
      id: 'p7', slug: 'walnut-brass-ballpoint', name: 'Walnut & Brass Ballpoint',
      category: 'writing-instruments', price: 59, salePrice: null, stock: 90, rating: 4.7, reviews: 164,
      badge: null, isNew: true,
      short: 'A weighted, balanced ballpoint in walnut and brass.',
      description: 'Turned walnut barrel, machined brass tip, and a cartridge that glides on first stroke. Balanced to sit perfectly in the hand for long writing sessions. Includes a brass presentation box.',
      details: ['Turned walnut barrel', 'Machined brass fittings', 'Schmidt P8126 refill', 'Includes gift box', 'Refillable'],
      variants: [],
      img: 'walnut-brass-ballpoint.svg', alt: 'Walnut and brass ballpoint pen resting on a white background',
      tags: ['ballpoint', 'pen', 'walnut', 'brass', 'writing']
    },
    {
      id: 'p8', slug: 'onyx-fountain-pen', name: 'Onyx Fountain Pen',
      category: 'writing-instruments', price: 149, salePrice: null, stock: 31, rating: 4.9, reviews: 57,
      badge: null, isNew: false,
      short: 'A lacquered black fountain pen with a 14k gold nib.',
      description: 'Deep onyx lacquer over brass, fitted with a 14k gold nib in Fine or Medium. The converter accepts bottled ink or standard cartridges. Hand-balanced and individually tested.',
      details: ['14k gold nib (F/M)', 'Onyx lacquer over brass', 'Converter + cartridge', 'Individually tested', 'Lifetime nib warranty'],
      variants: [{ name: 'Nib', options: ['Fine', 'Medium'] }],
      img: 'onyx-fountain-pen.svg', alt: 'Black onyx fountain pen with gold nib at an angle',
      tags: ['fountain', 'pen', 'nib', 'ink', 'luxury']
    },
    {
      id: 'p9', slug: 'executive-pen-case', name: 'Executive Pen Case',
      category: 'writing-instruments', price: 85, salePrice: null, stock: 47, rating: 4.5, reviews: 33,
      badge: null, isNew: false,
      short: 'Hold six pens safely in a zip-around leather case.',
      description: 'Zip-around case in full-grain leather holding up to six pens on elastic straps, plus a card slot for spares. Slim enough for a breast pocket or top-drawer.',
      details: ['Holds 6 pens', 'Full-grain leather', 'Stitch-reinforced spine', 'Card pocket inside', 'Lifetime repairs'],
      variants: [{ name: 'Color', options: ['Black', 'Walnut'] }],
      img: 'executive-pen-case.svg', alt: 'Open leather pen case holding black, tan and brass pens',
      tags: ['pen case', 'gift', 'leather', 'storage', 'pens']
    },
    {
      id: 'p10', slug: 'leather-notebook-cover', name: 'Leather Notebook Cover',
      category: 'office-essentials', price: 75, salePrice: null, stock: 63, rating: 4.6, reviews: 120,
      badge: null, isNew: false,
      short: 'A refillable cover for standard A5 and A4 notebooks.',
      description: 'Elastic-loop cover in full-grain leather that fits any standard notebook. Includes one refillable Meridian notebook with 192 gsm paper that lies flat and takes ink without bleed.',
      details: ['Fits A5 / A4 notebooks', 'Elastic closure', 'Includes Meridian notebook', '192 gsm paper, lies flat', 'Refillable'],
      variants: [{ name: 'Size', options: ['A5', 'A4'] }],
      img: 'leather-notebook-cover.svg', alt: 'Tan leather notebook cover with brass corner and open pages',
      tags: ['notebook', 'cover', 'journal', 'leather', 'writing']
    },
    {
      id: 'p11', slug: 'wireless-charging-mat', name: 'Wireless Charging Mat',
      category: 'office-essentials', price: 119, salePrice: 99, stock: 29, rating: 4.3, reviews: 67,
      badge: 'SALE', isNew: false,
      short: 'Qi2 charging mat in leather and walnut with fast charging.',
      description: 'A 15W Qi2 charging surface wrapped in leather with a solid walnut trim. The anti-slip base holds phones in place, and the braided 2 m cable keeps desks tidy.',
      details: ['15W Qi2 fast charge', 'Leather + walnut trim', 'Anti-slip silicone base', '2 m braided cable', 'Overheat protection'],
      variants: [{ name: 'Finish', options: ['Black', 'Walnut'] }],
      img: 'wireless-charging-mat.svg', alt: 'Black leather wireless charging mat with brass charging symbol',
      tags: ['wireless', 'charging', 'qi', 'mat', 'phone']
    },
    {
      id: 'p12', slug: 'desk-valet-tray', name: 'Desk Valet Tray',
      category: 'office-essentials', price: 65, salePrice: null, stock: 0, rating: 4.7, reviews: 41,
      badge: null, isNew: false,
      short: 'A catch-all for watch, keys, and rings. Brass or walnut.',
      description: 'Every morning ritual starts here. Solid walnut base with a machined brass watch rest and a felt-lined well for keys and rings. Also available in full brass.',
      details: ['Solid walnut / full brass', 'Felt-lined well', 'Brass watch rest', 'Non-slip base', 'Handmade to order'],
      variants: [{ name: 'Finish', options: ['Walnut', 'Brass'] }],
      img: 'desk-valet-tray.svg', alt: 'Walnut desk valet tray holding a brass watch and keys',
      tags: ['valet', 'tray', 'watch', 'keys', 'desk']
    }
  ],

  /* ------------------------------------------------------------ */
  /* CATEGORIES                                                    */
  /* ------------------------------------------------------------ */
  categories: [
    { slug: 'business-bags', name: 'Business Bags', img: 'cat-business-bags.svg', alt: 'Premium leather business bag on a soft neutral background' },
    { slug: 'desk-accessories', name: 'Desk Accessories', img: 'cat-desk-accessories.svg', alt: 'Brass desk lamp above a walnut organizer' },
    { slug: 'writing-instruments', name: 'Writing Instruments', img: 'cat-writing-instruments.svg', alt: 'Walnut and black fountain pens at an angle' },
    { slug: 'office-essentials', name: 'Office Essentials', img: 'cat-office-essentials.svg', alt: 'Leather notebook and black wireless charging mat' }
  ],

  /* ------------------------------------------------------------ */
  /* TESTIMONIALS (CMS: testimonials)                              */
  /* ------------------------------------------------------------ */
  testimonials: [
    { quote: 'The briefcase has survived two years of daily commutes and still looks new. Worth every cent.', author: 'Daniel R.', role: 'Managing Partner, NYC', rating: 5 },
    { quote: 'Meridian replaced my entire desk setup. The lamp alone changed how my office feels — refined and calm.', author: 'Priya S.', role: 'Product Lead, Toronto', rating: 5 },
    { quote: 'Customer service responded within the hour and the return was painless. Rare and refreshing.', author: 'Marcus T.', role: 'Consultant, London', rating: 4 },
    { quote: "I've gifted three pens. Every recipient asked where they came from.", author: 'Elena V.', role: 'Executive Director, Berlin', rating: 5 }
  ],


  /* ------------------------------------------------------------ */
  /* FAQ (CMS: faq)                                                */
  /* ------------------------------------------------------------ */
  faqs: [
    { q: 'How do I track my order?', a: 'A tracking link is emailed when your order ships. You can also find it under your order confirmation.', c: 'Orders' },
    { q: 'Can I modify or cancel my order?', a: 'Yes, within 2 hours of placing it. Contact support with your order number.', c: 'Orders' },
    { q: 'How long does shipping take?', a: 'Standard 3\u20135 business days; express 1\u20132. All orders ship from our EU/NA warehouses with tracking.', c: 'Shipping' },
    { q: 'Do you ship internationally?', a: 'Yes, to 40+ countries. Duties are calculated at checkout.', c: 'Shipping' },
    { q: 'How much is shipping?', a: 'Free on orders over $150; otherwise a flat $8.95.', c: 'Shipping' },
    { q: 'What payment methods do you accept?', a: 'Major cards, PayPal, and Apple Pay (via Wix Payments).', c: 'Payments' },
    { q: 'Is checkout secure?', a: 'Yes. All payments are processed on Wix\u2019s PCI-compliant platform.', c: 'Payments' },
    { q: 'Can I return a product?', a: 'Yes, 30 days, no questions asked. Items must be unused.', c: 'Returns' },
    { q: 'How do I start a return?', a: 'Email support or use the contact form; we send a prepaid label.', c: 'Returns' },
    { q: 'Are materials authentic?', a: 'Yes. Full-grain leather and solid brass, verified and documented in each product\u2019s material card.', c: 'Products' },
    { q: 'What does the warranty cover?', a: 'Manufacturing defects for 10 years. We also offer a lifetime repair service for a flat fee.', c: 'Products' },
    { q: 'Do I need an account to buy?', a: 'No. Guest checkout is available.', c: 'Account' },
    { q: 'What are the benefits of an account?', a: 'Order history, faster checkout, and early access.', c: 'Account' }
  ],

  /* ------------------------------------------------------------ */
  /* TEAM (CMS: team)                                              */
  /* ------------------------------------------------------------ */
  team: [
    { name: 'Adrian Cole', role: 'Founder & CEO', bio: 'Former industrial designer; founded Meridian in 2016.', initials: 'AC' },
    { name: 'Nadia Haddad', role: 'Head of Product', bio: 'Obsessive about materials and ergonomics.', initials: 'NH' },
    { name: 'Tomás Ferreira', role: 'Operations Lead', bio: 'Keeps the warehouse and shipping precise.', initials: 'TF' },
    { name: 'Leila Nguyen', role: 'Customer Experience', bio: 'Real humans, fast answers.', initials: 'LN' }
  ],

  /* ------------------------------------------------------------ */
  /* FEATURED product slugs for the home page (spec §20)           */
  /* ------------------------------------------------------------ */
  featured: ['executive-leather-briefcase', 'walnut-brass-ballpoint', 'brass-desk-lamp', 'leather-notebook-cover'],

  /* ------------------------------------------------------------ */
  /* DEMO COUPONS (use Wix native coupons in production)           */
  /* ------------------------------------------------------------ */
  coupons: [
    { code: 'WELCOME10', type: 'percent', value: 10, min: 0 },
    { code: 'SAVE25', type: 'percent', value: 25, min: 200 },
    { code: 'FREESHIP', type: 'shipping', value: 0, min: 0 }
  ],

  /* ------------------------------------------------------------ */
  /* SHOP / CONFIG                                                 */
  /* ------------------------------------------------------------ */
  freeShippingThreshold: 150,
  flatShipping: 8.95,
  taxRate: 0.08, // demo only — configure tax in Wix Stores for production

  getProductBySlug: (slug) => DATA.products.find((p) => p.slug === slug),
  getProductById: (id) => DATA.products.find((p) => p.id === id),
  getCategory: (slug) => DATA.categories.find((c) => c.slug === slug),
  productsByCategory: (slug) => DATA.products.filter((p) => p.category === slug),
  currentPrice: (p) => (p.salePrice != null ? p.salePrice : p.price)
};

/* Shared money formatter (prototype only) */
function money(n) {
  return '$' + n.toFixed(2);
}

