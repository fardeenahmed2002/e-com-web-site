# 🛒 Premium Wix E-Commerce Website
## Complete Vibe Coding / AI-Assisted Development Specification

> A professional, responsive, conversion-focused e-commerce website built on Wix/Wix Studio, inspired by the clean information architecture, navigation quality, spacing, professionalism, and user experience of the provided reference website — while using completely original branding, content, imagery, layouts, and styling.

---

# 1. Project Overview

This project is a complete e-commerce website built using **Wix / Wix Studio**.

The website must provide:

- Professional corporate appearance
- Clean navigation
- Responsive design
- Product catalogue
- Product detail pages
- Shopping cart
- Secure checkout
- Online payment
- Inventory management
- Coupon/discount functionality
- SEO configuration
- Cookie consent
- GDPR-friendly forms
- CMS-driven content where appropriate
- Easy administrator management
- Performance optimization
- Mobile-friendly shopping experience

The final website must be production-ready and suitable for a real business.

---

# 2. Reference Website

Reference:

```text
https://www.boardroomlimited.com/
```

The reference website should be used only to understand:

- Information architecture
- Navigation patterns
- Content hierarchy
- Professional visual direction
- Section organization
- User journey
- Corporate design language
- General spacing and layout principles
- UX conventions

## Important Copyright Rule

DO NOT directly copy:

- HTML
- CSS
- JavaScript
- Images
- Logos
- Text
- Icons
- Illustrations
- Brand assets
- Proprietary UI components

The final website must have its own:

- Branding
- Color palette
- Typography
- Images
- Content
- UI components
- Visual identity

The target is:

> **Inspired by the quality and UX principles of the reference, not a pixel-for-pixel clone.**

---

# 3. Primary Objective

The website must make it extremely easy for a customer to:

```text
Visit Website
      ↓
Understand Business
      ↓
Browse Products
      ↓
Open Product
      ↓
Understand Product
      ↓
Add to Cart
      ↓
Checkout
      ↓
Pay
      ↓
Receive Confirmation
```

The website should minimize unnecessary clicks and confusion.

---

# 4. Recommended Platform

## Primary Platform

Use:

```text
Wix Studio
```

when available.

Wix Studio is preferred because it provides better control over:

- Responsive layouts
- Breakpoints
- Advanced layout
- CSS-like design control
- Components
- Professional responsive behavior
- Developer workflows

If the project specifically requires standard Wix Editor, the architecture must still remain compatible with Wix's native capabilities.

---

# 5. Wix Technology Stack

Recommended stack:

```text
Wix Studio
+
Wix Stores
+
Wix CMS
+
Velo by Wix
+
Wix Forms
+
Wix SEO
+
Wix Analytics
+
Wix Payments / Supported Payment Provider
```

Optional:

```text
Wix Automations
Wix Members
Wix Bookings
Third-party integrations
```

Only add apps when native Wix functionality cannot reasonably satisfy the requirement.

---

# 6. Project Architecture

Recommended logical architecture:

```text
Website
│
├── Global Navigation
│
├── Home
│
├── Shop
│   ├── Category Pages
│   ├── Product Listing
│   └── Product Detail
│
├── Cart
│
├── Checkout
│
├── About
│
├── Contact
│
├── FAQ
│
├── Legal
│   ├── Privacy Policy
│   ├── Terms
│   ├── Cookie Policy
│   └── Refund / Returns
│
├── CMS
│   ├── FAQ
│   ├── Testimonials
│   ├── Featured Content
│   └── Optional Blog
│
└── Admin
    ├── Products
    ├── Inventory
    ├── Orders
    ├── Coupons
    └── Customers
```

---

# 7. Website Sitemap

The initial sitemap should be:

```text
/
│
├── Home
│
├── Shop
│   ├── All Products
│   ├── Category 1
│   ├── Category 2
│   ├── Category 3
│   └── Product Details
│
├── About
│
├── Contact
│
├── FAQ
│
├── Cart
│
├── Checkout
│
├── Order Confirmation
│
├── Privacy Policy
│
├── Terms & Conditions
│
├── Cookie Policy
│
└── Refund / Returns
```

Additional pages may be added based on business requirements.

---

# 8. Design Philosophy

The website should feel:

```text
Professional
Modern
Trustworthy
Clean
Premium
Minimal
Easy to Navigate
Conversion Focused
```

Avoid:

```text
Excessive animations
Visual clutter
Huge unnecessary text
Overloaded navigation
Too many colors
Unnecessary popups
Slow-loading media
```

---

# 9. Brand System

Before implementing the website, define a global design system.

Create:

```text
Brand Colors
Typography
Spacing
Border Radius
Shadows
Buttons
Cards
Forms
Icons
Navigation
```

---

# 10. Color System

Do not hard-code colors individually across pages.

Create a central palette.

Example:

```text
Primary:
#XXXXXX

Secondary:
#XXXXXX

Accent:
#XXXXXX

Background:
#XXXXXX

Surface:
#XXXXXX

Text Primary:
#XXXXXX

Text Secondary:
#XXXXXX

Border:
#XXXXXX

Success:
#XXXXXX

Warning:
#XXXXXX

Error:
#XXXXXX
```

The actual colors must come from the client's branding.

---

# 11. Typography

Define:

```text
Heading Font
Body Font
Button Font
Navigation Font
```

Recommended hierarchy:

```text
H1
H2
H3
H4
Body Large
Body
Body Small
Caption
Button
```

Do not use too many font families.

Recommended:

```text
1 primary font family
1 optional accent font
```

---

# 12. Spacing System

Use a consistent spacing scale.

Example:

```text
4px
8px
12px
16px
24px
32px
48px
64px
80px
96px
120px
```

Do not randomly assign spacing to every section.

---

# 13. Global Header

The header should contain:

```text
Logo
Main Navigation
Shop
About
Contact
FAQ
Search
Cart
Optional Account
```

Desktop:

```text
┌───────────────────────────────────────────────┐
│ LOGO   Shop  About  Contact  FAQ   Search 🛒 │
└───────────────────────────────────────────────┘
```

Mobile:

```text
┌──────────────────────────┐
│ ☰   LOGO       🔍  🛒    │
└──────────────────────────┘
```

---

# 14. Header Behavior

Desktop:

- Sticky or intelligently persistent
- Clear hover states
- Cart count visible
- Strong contrast

Mobile:

- Compact
- Touch-friendly
- Hamburger navigation
- Cart always accessible
- No horizontal overflow

---

# 15. Navigation Rules

Navigation should require minimal effort.

Recommended:

```text
Home
Shop
About
Contact
FAQ
```

If product categories are numerous:

```text
Shop
  ↓
Categories
  ↓
Products
```

Avoid extremely deep navigation.

Target:

```text
Maximum 2–3 clicks
```

from homepage to any important product.

---

# 16. Homepage Architecture

Recommended homepage:

```text
Header
↓
Hero
↓
Key Value Proposition
↓
Featured Products
↓
Product Categories
↓
Why Choose Us
↓
Trust / Benefits
↓
Testimonials
↓
CTA
↓
FAQ Preview
↓
Newsletter
↓
Footer
```

---

# 17. Hero Section

The hero must communicate immediately:

```text
What the company sells
Who it is for
Why it matters
What the visitor should do next
```

Example structure:

```text
[Eyebrow]

Premium Products for [Target Audience]

Short supporting statement explaining
the key value proposition.

[ SHOP NOW ]

[ LEARN MORE ]
```

Do not overload the hero with unnecessary information.

---

# 18. Hero Image

Use optimized client-provided imagery.

Requirements:

- Correct aspect ratio
- Responsive cropping
- Proper alt text
- Compressed file size
- Web-friendly format where possible

Preferred:

```text
WebP
AVIF
Optimized JPEG/PNG when required
```

---

# 19. Product Categories

Use visually distinct category cards.

Example:

```text
┌───────────────┐
│     IMAGE     │
│               │
│   Category    │
│   View →      │
└───────────────┘
```

Each category should lead directly to relevant products.

---

# 20. Featured Products

Homepage should show selected products.

Recommended:

```text
4 products desktop
2 products tablet
1–2 products mobile
```

Each card should display:

```text
Image
Product Name
Short info
Price
Sale price if applicable
Rating if available
Add to Cart
```

---

# 21. Product Card UX

Product card states:

```text
Default
Hover
Loading
Out of Stock
Sale
New
```

Example:

```text
┌────────────────────────┐
│        [IMAGE]         │
│  SALE                  │
│                        │
├────────────────────────┤
│ Product Name           │
│ Short description      │
│                        │
│ $99                    │
│                        │
│ [ ADD TO CART ]        │
└────────────────────────┘
```

---

# 22. Product Catalogue

The Shop page must provide:

```text
Product grid
Category filtering
Sorting
Search
Price information
Availability
Pagination / load more
```

If product quantity is small, keep filtering simple.

If product quantity is large, provide:

```text
Category
Price
Availability
Attributes
```

---

# 23. Product Search

Search should support product discovery.

Search results should show:

```text
Product name
Product image
Price
Availability
```

Provide a friendly empty state:

```text
No products found.

Try another search term or browse our categories.
```

---

# 24. Product Page

Every product page should contain:

```text
Breadcrumb
Product gallery
Product title
Price
Sale price
Description
Variants
Quantity selector
Availability
Add to Cart
Buy Now if appropriate
Shipping information
Returns information
Product details
FAQ
Related products
```

---

# 25. Product Image Gallery

Desktop:

```text
Thumbnail column
+
Large primary image
```

Mobile:

```text
Swipeable image gallery
```

Images must:

- Maintain aspect ratio
- Load efficiently
- Have meaningful alt text
- Avoid layout shift

---

# 26. Product Variants

If applicable, support:

```text
Size
Color
Material
Model
Package
Quantity
```

The product page must clearly show selected variants.

Example:

```text
Color:
[ Red ] [ Blue ] [ Black ]

Size:
[ S ] [ M ] [ L ] [ XL ]
```

---

# 27. Add To Cart

The Add to Cart action must be prominent.

States:

```text
Add to Cart
↓
Adding...
↓
Added ✓
```

Provide immediate feedback.

Example:

```text
✓ Added to cart
```

Do not force users to navigate away unnecessarily.

---

# 28. Cart

Cart should clearly show:

```text
Product
Quantity
Price
Subtotal
Discount
Shipping
Tax if applicable
Total
Checkout
```

Users should be able to:

```text
Increase quantity
Decrease quantity
Remove product
Apply coupon
Continue shopping
Checkout
```

---

# 29. Cart UX

Avoid unexpected page redirects.

Recommended:

```text
Add Product
↓
Cart drawer / cart page
↓
Continue Shopping OR Checkout
```

The user must always know:

```text
How many products are in cart
Total price
Next action
```

---

# 30. Checkout

Use Wix's native secure checkout wherever possible.

Do not build a custom payment form unnecessarily.

Checkout should handle:

```text
Customer details
Billing details
Shipping
Payment
Order summary
Confirmation
```

---

# 31. Payment Gateway Architecture

The final gateway is TBD.

The website must remain flexible enough to support the selected provider.

Potential providers:

```text
Wix Payments
PayPal
Stripe
Square
```

Actual availability depends on:

- Business country
- Wix account country
- Business type
- Currency
- Payment provider availability

Do not promise a gateway before confirming regional availability.

---

# 32. Payment Principle

Use Wix's supported payment infrastructure whenever possible.

Never store:

```text
Card numbers
CVV
Raw payment credentials
```

inside custom Wix CMS collections.

Payment data must be handled by the payment provider.

---

# 33. Payment Testing

Before launch:

```text
Create test/sandbox configuration
↓
Add product
↓
Add to cart
↓
Checkout
↓
Test payment
↓
Verify order
↓
Verify confirmation
↓
Verify inventory
```

If a true sandbox environment is unavailable for the chosen Wix/payment configuration, document the provider-specific testing procedure rather than pretending a sandbox exists.

---

# 34. Inventory

Wix Stores should manage inventory.

Each product should support:

```text
SKU
Price
Inventory quantity
Variants
Availability
Out-of-stock state
```

Example:

```text
SKU: PROD-001
Stock: 42
```

---

# 35. Out-of-Stock UX

When unavailable:

```text
OUT OF STOCK
```

Disable:

```text
Add to Cart
```

Optional:

```text
Notify Me
```

Do not allow accidental purchases of unavailable products.

---

# 36. Coupons

Support:

```text
Percentage discount
Fixed amount
Product-specific discount
Category-specific discount
Minimum purchase
Expiration
Usage limits
```

Use Wix's native coupon functionality where possible.

Do not create a custom coupon system unless required.

---

# 37. Order Confirmation

After successful purchase:

```text
✓ Order Confirmed

Thank you for your order.

Order Number:
#123456

[ Continue Shopping ]
```

Where supported, customers should receive confirmation via Wix's configured communication system.

---

# 38. About Page

Recommended:

```text
Hero
↓
Company Story
↓
Mission
↓
Values
↓
Why Choose Us
↓
Team / Optional
↓
CTA
```

Keep it authentic and concise.

---

# 39. Contact Page

Include:

```text
Contact form
Email
Phone
Business address
Business hours
Social links
Map if required
```

Form fields should be minimal.

Recommended:

```text
Name
Email
Phone optional
Subject
Message
Consent
Submit
```

---

# 40. GDPR-Friendly Contact Form

Where applicable, include:

```text
☐ I agree that my information may be used
to respond to my enquiry.
```

Provide a link to:

```text
Privacy Policy
```

Do not collect unnecessary personal information.

---

# 41. FAQ

FAQ should be easy to scan.

Recommended categories:

```text
Orders
Shipping
Payments
Returns
Products
Account
```

Use accordion UI.

Example:

```text
How long does shipping take?          +
What payment methods do you accept?   +
Can I return a product?               +
```

---

# 42. CMS-Driven FAQ

Use Wix CMS where appropriate.

Recommended collection:

```text
FAQ
```

Fields:

```text
Question
Answer
Category
Order
Published
```

This allows admins to add FAQ items without redesigning the page.

---

# 43. CMS Strategy

Use Wix CMS for content that may change frequently.

Good CMS candidates:

```text
FAQ
Testimonials
Team Members
Blog
Featured Content
Store Categories if appropriate
```

Do NOT put everything into CMS just because CMS exists.

Use Wix Stores for product data.

---

# 44. SEO Architecture

Every important page must have:

```text
SEO Title
Meta Description
URL Slug
Canonical URL where appropriate
Open Graph data where supported
Image Alt Text
```

---

# 45. SEO Title Guidelines

Target approximately:

```text
50–60 characters
```

Example:

```text
Premium [Product Type] | Brand Name
```

Avoid keyword stuffing.

---

# 46. Meta Description

Target approximately:

```text
140–160 characters
```

Must communicate:

```text
What the page offers
Why it matters
Optional CTA
```

---

# 47. Product SEO

Each product should have unique:

```text
Product title
Description
SEO title
Meta description
Image alt text
URL slug
```

Avoid copying descriptions across products.

---

# 48. Image SEO

Every meaningful image should have descriptive alt text.

Bad:

```text
image1
photo
IMG_1234
```

Good:

```text
Black leather business bag with laptop compartment
```

Decorative images can use empty alt text where appropriate.

---

# 49. URL Structure

Use readable URLs.

Example:

```text
/shop
/shop/business-bags
/product/premium-leather-bag
/about
/contact
/faq
```

Avoid meaningless URLs.

---

# 50. Structured Content

Where Wix supports it, configure:

```text
Product structured data
Breadcrumbs
Organization information
FAQ structured data where appropriate
```

Do not manually add invalid schema if Wix already generates valid structured data.

---

# 51. Cookie Banner

Implement an appropriate cookie consent mechanism.

The banner should:

```text
Inform user
Explain cookie categories
Provide consent controls
Link to cookie/privacy policy
Respect user choices
```

Do not assume all analytics cookies can be loaded before consent where consent is legally required.

---

# 52. SSL

The production website must use HTTPS.

Verify:

```text
HTTP → HTTPS
No mixed content
Secure checkout
Valid SSL certificate
```

Wix hosting should handle SSL for the published site.

---

# 53. Performance Requirements

Acceptance target:

```text
Desktop:
< 3 seconds

Mobile:
< 5 seconds
```

Measured using:

```text
Google PageSpeed Insights
```

Important:

> These are performance targets, not something that can be guaranteed purely through design. Third-party scripts, Wix infrastructure, fonts, analytics, apps, and heavy client assets can affect the final score.

---

# 54. Performance Optimization

Optimize:

```text
Images
Fonts
Animations
Third-party apps
Embedded videos
Tracking scripts
Large sections
Unused content
```

Avoid:

```text
Autoplay background videos
Huge uncompressed images
Excessive animations
Too many third-party widgets
Heavy custom code
```

---

# 55. Image Optimization

Before uploading images:

```text
Resize
Compress
Convert to modern format where supported
Remove unnecessary metadata
```

Do not upload:

```text
10MB image
```

when:

```text
300–500KB
```

would provide adequate visual quality.

---

# 56. Above-the-Fold Optimization

The first viewport should prioritize:

```text
Logo
Navigation
Hero content
Primary image
Primary CTA
```

Do not load unnecessary content before it becomes visible.

---

# 57. Animation Guidelines

Animations should improve UX.

Use:

```text
Fade
Slide
Scale
Hover
Micro-interactions
```

Keep them subtle.

Recommended duration:

```text
150–400ms
```

Avoid:

```text
Long page transitions
Constant movement
Excessive parallax
Large animated backgrounds
```

---

# 58. Mobile Performance

Mobile is a primary acceptance target.

Test:

```text
Slow network
Mid-range Android
iPhone Safari
Small screen
Large screen
```

Make sure:

```text
Buttons are touch-friendly
Text is readable
Checkout is usable
Images load quickly
No horizontal scrolling
```

---

# 59. Responsive Design

Do not design desktop first and simply shrink it.

Define behavior for:

```text
Desktop
Tablet
Mobile
```

For every section ask:

```text
What happens when width decreases?
```

Possible changes:

```text
4-column → 2-column → 1-column

Horizontal nav → hamburger

Large hero → stacked hero

Side-by-side product → vertical product

Desktop filters → filter drawer
```

---

# 60. Wix Responsive Strategy

Use:

```text
Wix Studio responsive layouts
CSS Grid where supported
Flexbox
Docking
Responsive scaling
Breakpoints
```

Avoid excessive absolute positioning.

Absolute positioning should only be used when the element genuinely needs it.

---

# 61. Component Strategy

Create reusable components for:

```text
Header
Footer
Button
Product Card
Category Card
Section Heading
CTA
FAQ Item
Testimonial Card
Newsletter
Breadcrumb
```

This keeps the website consistent.

---

# 62. Global Footer

Footer should include:

```text
Logo
Short description
Shop links
Company links
Support links
Contact
Social links
Newsletter
Legal links
Copyright
```

Example:

```text
SHOP
Products
Categories

COMPANY
About
Contact

SUPPORT
FAQ
Shipping
Returns

LEGAL
Privacy
Terms
Cookies
```

---

# 63. Newsletter

Optional newsletter section:

```text
Stay updated

[ Email Address ]

[ SUBSCRIBE ]
```

Include consent language where required.

Do not subscribe users automatically without appropriate consent.

---

# 64. Trust Elements

Use trust signals where legitimate:

```text
Secure checkout
Easy returns
Fast shipping
Quality guarantee
Customer reviews
Business credentials
```

Do not invent claims.

Every trust statement must be factually supported by the business.

---

# 65. Empty States

Design proper empty states for:

```text
No search results
Empty cart
No products
No FAQ results
Out of stock
```

Example:

```text
Your cart is empty.

Explore our products and find something you'll love.

[ SHOP NOW ]
```

---

# 66. Loading States

Provide feedback for:

```text
Product loading
Cart update
Search
Form submission
Payment
```

Never make users wonder whether an action worked.

---

# 67. Error States

Examples:

```text
Payment failed
Product unavailable
Network error
Form validation error
Invalid coupon
```

Use clear language.

Bad:

```text
Error 500
```

Better:

```text
We couldn't complete your payment.
Please check your payment details and try again.
```

---

# 68. Form Validation

Validate:

```text
Required fields
Email format
Phone format where necessary
Message length
Consent
```

Show errors close to the relevant field.

---

# 69. Wix Velo

Use Velo only where Wix native functionality is insufficient.

Potential uses:

```text
Custom interactions
Dynamic CMS behavior
Custom filtering
Advanced form logic
Custom UI state
Analytics events
Special business rules
```

Do NOT use Velo to recreate functionality already provided by Wix Stores.

---

# 70. Velo Coding Principles

If custom code is required:

```text
Keep modules small
Use descriptive names
Avoid duplicated code
Avoid global variables
Validate user input
Handle errors
Comment complex logic
```

---

# 71. Velo Structure

Conceptually:

```text
Page Code
    ↓
UI Event
    ↓
Helper / Service
    ↓
Wix API
    ↓
CMS / Store
```

Do not put hundreds of lines of unrelated logic directly into page code.

---

# 72. CMS Permissions

Every CMS collection must have deliberate permissions.

For example:

```text
FAQ:
Visitors → Read
Admins → Manage

Testimonials:
Visitors → Read
Admins → Manage
```

Never make sensitive collections publicly readable.

---

# 73. Admin Security

Do not expose:

```text
API keys
Private credentials
Payment secrets
Admin tokens
```

inside frontend code.

If a secret is needed, use appropriate Wix backend functionality/secrets management.

---

# 74. Backend Code

If Velo backend code is required:

```text
backend/
```

should contain only server-side functionality.

Possible:

```text
Product helper
Email helper
Analytics helper
External API helper
```

Never expose secrets to browser code.

---

# 75. Third-Party Integrations

Before installing an app:

Ask:

```text
Is this required?
Can Wix already do this?
Does it impact performance?
Does it collect user data?
Does it add cookie requirements?
Does it lock the project to a vendor?
```

Avoid installing apps just because they look useful.

---

# 76. Analytics

Recommended:

```text
Google Analytics
Google Search Console
Wix Analytics
```

Track important events where appropriate:

```text
Product view
Search
Add to cart
Begin checkout
Purchase
Contact form submission
```

Analytics must be configured consistently with applicable privacy/consent requirements.

---

# 77. Conversion Funnel

Track:

```text
Landing
 ↓
Product View
 ↓
Add to Cart
 ↓
Checkout
 ↓
Purchase
```

This allows future optimization.

---

# 78. Accessibility

The website should provide:

```text
Semantic headings
Keyboard navigation
Visible focus states
Readable contrast
Alt text
Accessible forms
Accessible buttons
Logical tab order
```

Avoid using text embedded inside images for important information.

---

# 79. Accessibility for Buttons

Buttons should clearly communicate their action.

Good:

```text
Shop All Products
Add to Cart
Checkout
Submit Enquiry
```

Avoid:

```text
Click Here
More
Go
```

when context is unclear.

---

# 80. Accessibility for Forms

Every form input should have a clear label.

Example:

```text
Email Address
[________________]
```

Not:

```text
[ Enter email... ]
```

as the only indication.

---

# 81. Legal Pages

Before launch, confirm required legal content with the business owner/legal advisor.

Potential pages:

```text
Privacy Policy
Terms & Conditions
Cookie Policy
Shipping Policy
Returns / Refund Policy
```

Do not generate legal claims as if they were verified legal advice.

---

# 82. Content Requirements

Client supplies:

```text
Logo
Brand colors
Brand fonts if any
Product images
Product descriptions
Prices
SKU
Inventory
About copy
Contact information
FAQ content
Legal content
```

Developer is responsible for:

```text
Formatting
Layout
Consistency
Responsive presentation
SEO fields
Image placement
UX
```

---

# 83. Content Migration

For each product:

```text
Name
Description
Price
SKU
Images
Category
Variants
Inventory
SEO title
SEO description
Alt text
```

Create a consistent data-entry process.

---

# 84. Product Import

If the client provides a spreadsheet, map columns carefully.

Example:

```text
CSV Column
     ↓
Wix Product Field
```

Before importing all products:

```text
Import 3–5 test products
↓
Verify
↓
Import full catalogue
```

---

# 85. Quality Control After Content Entry

Check:

```text
Product names
Prices
Images
Variants
Inventory
Descriptions
Categories
SEO
Mobile display
```

Pay special attention to pricing and inventory.

---

# 86. SEO Pre-Launch Checklist

```text
[ ] Every important page has SEO title
[ ] Every important page has meta description
[ ] Product pages optimized
[ ] Image alt text completed
[ ] URLs are readable
[ ] Sitemap enabled
[ ] Search engine indexing configured
[ ] Canonical configuration reviewed
[ ] No accidental noindex pages
[ ] 404 behavior reviewed
```

---

# 87. Performance Pre-Launch Checklist

```text
[ ] Compress images
[ ] Remove unnecessary apps
[ ] Remove unused embeds
[ ] Optimize hero
[ ] Reduce animations
[ ] Optimize fonts
[ ] Test mobile
[ ] Test desktop
[ ] Run PageSpeed Insights
[ ] Check Core Web Vitals
```

---

# 88. Browser Testing

Test:

```text
Chrome
Edge
Firefox
Safari
Android Chrome
iOS Safari
```

At minimum verify:

```text
Homepage
Navigation
Search
Product page
Add to cart
Cart
Checkout
Forms
Mobile menu
Responsive layout
```

---

# 89. Device Testing

Recommended:

```text
320px mobile
375px mobile
390px mobile
414px mobile
768px tablet
1024px tablet
1280px desktop
1440px desktop
1920px desktop
```

---

# 90. Purchase Testing

Perform a complete test order.

```text
Open website
↓
Find product
↓
Product page
↓
Select variant
↓
Add to cart
↓
Cart
↓
Apply coupon
↓
Checkout
↓
Payment
↓
Order confirmation
↓
Admin order received
↓
Inventory updated
```

---

# 91. Payment Acceptance Criteria

At least one supported payment method must successfully complete a test transaction using the provider's supported testing/sandbox mechanism where available.

Verify:

```text
Payment success
Order creation
Order number
Customer confirmation
Admin notification
Inventory update
Transaction status
```

---

# 92. Failed Payment Test

Test:

```text
Payment declined
Payment cancelled
Session interrupted
```

Expected:

```text
User receives clear feedback
Order is not incorrectly marked as paid
User can retry
```

---

# 93. Coupon Testing

Test:

```text
Valid coupon
Expired coupon
Invalid coupon
Minimum order condition
Usage limit
Product-specific coupon
```

---

# 94. Inventory Testing

Test:

```text
Stock = 1
↓
Purchase
↓
Stock = 0
↓
Product becomes unavailable
```

Also test concurrent/rapid purchase behavior as supported by Wix.

---

# 95. Mobile Checkout Testing

This is critical.

Test checkout using:

```text
Android Chrome
iOS Safari
```

Verify:

```text
Fields are visible
Keyboard doesn't cover important fields
Payment controls work
Buttons are large enough
No horizontal overflow
```

---

# 96. Admin Handover

Provide a short written or video walkthrough covering:

```text
How to add product
How to edit product
How to change price
How to update inventory
How to add product images
How to manage variants
How to create coupon
How to view orders
How to update FAQ
How to edit homepage content
How to update contact information
How to manage SEO fields
```

---

# 97. Product Management Guide

The client should be able to:

```text
Wix Dashboard
↓
Store Products
↓
New Product
↓
Add information
↓
Add images
↓
Set price
↓
Set inventory
↓
Publish
```

The final handover guide should use the exact Wix UI available at the time of delivery because Wix may update its dashboard.

---

# 98. Content Editing Guide

Explain:

```text
Edit page
↓
Select section
↓
Edit text/image
↓
Preview
↓
Publish
```

Where CMS is used:

```text
CMS
↓
Collection
↓
Edit item
↓
Publish
```

---

# 99. Design Examples

Before implementation, collect 2–3 examples of previous Wix work if this were a client proposal.

For the actual project, the designer/developer should document:

```text
Example 1:
Homepage

Example 2:
Product page

Example 3:
Mobile experience
```

Do not claim previous work that does not exist.

---

# 100. Timeline

Recommended implementation schedule:

## Phase 1 — Discovery

```text
1–2 days
```

Tasks:

- Confirm branding
- Confirm product structure
- Review reference website
- Confirm required pages
- Confirm payment availability
- Confirm content
- Confirm legal requirements

---

## Phase 2 — UX Architecture

```text
1–2 days
```

Tasks:

- Sitemap
- Navigation
- User flow
- Product flow
- Mobile UX
- Checkout flow

---

## Phase 3 — Visual Design

```text
2–4 days
```

Tasks:

- Design system
- Homepage
- Product listing
- Product page
- About
- Contact
- FAQ
- Mobile responsive layouts

---

## Phase 4 — Wix Development

```text
4–7 days
```

Tasks:

- Wix Studio implementation
- Responsive layout
- Components
- Wix Stores
- CMS
- Forms
- SEO
- Navigation

---

## Phase 5 — E-Commerce Configuration

```text
2–3 days
```

Tasks:

- Products
- Categories
- Inventory
- Coupons
- Cart
- Checkout
- Payment gateway

---

## Phase 6 — Velo / Custom Logic

```text
1–3 days
```

Only if custom functionality is required.

---

## Phase 7 — QA

```text
2–3 days
```

Tasks:

- Desktop
- Tablet
- Mobile
- Browser testing
- Purchase testing
- Form testing
- SEO testing
- Performance testing

---

## Phase 8 — Handover

```text
1 day
```

Deliver:

- Admin guide
- Video walkthrough
- Credentials/process handover
- Final QA report

---

# 101. Estimated Total Timeline

Typical project:

```text
14–25 working days
```

Actual timeline depends on:

```text
Number of products
Content readiness
Payment provider approval
Custom functionality
Client feedback speed
Legal content readiness
Wix plan
Third-party integrations
```

---

# 102. Milestone-Based Development

Recommended milestones:

```text
Milestone 1
Discovery + sitemap

↓

Milestone 2
Homepage + design system

↓

Milestone 3
Shop + product pages

↓

Milestone 4
Cart + checkout + payment

↓

Milestone 5
Responsive optimization

↓

Milestone 6
SEO + legal + analytics

↓

Milestone 7
Testing

↓

Milestone 8
Handover
```

---

# 103. Vibe Coding Workflow

Do NOT ask an AI assistant:

```text
"Build the entire Wix website."
```

Instead work in controlled iterations.

---

# 104. Master AI Context Prompt

Use this as the initial context for the coding/design AI:

```text
You are working on a production-quality Wix Studio e-commerce website.

The website must be inspired by the UX quality and information architecture of the provided reference website, but must NOT copy its copyrighted content, assets, code, branding, or exact design.

The project uses:
- Wix Studio
- Wix Stores
- Wix CMS
- Velo only where required
- Wix native SEO
- Wix native payment/checkout infrastructure where possible

Your priorities are:

1. UX correctness
2. Responsive behavior
3. E-commerce functionality
4. Accessibility
5. Performance
6. SEO
7. Maintainability
8. Visual polish

Before making any change:
- inspect existing implementation,
- understand existing components,
- identify dependencies,
- avoid duplicating functionality,
- avoid unnecessary apps,
- avoid unnecessary Velo code,
- preserve existing working functionality.

Never:
- copy the reference site's code,
- copy copyrighted assets,
- expose secrets,
- store payment credentials,
- rebuild Wix Stores unnecessarily,
- create duplicate components,
- use arbitrary absolute positioning everywhere,
- break mobile layouts to fix desktop layouts.

Make incremental, production-quality changes.
```

---

# 105. AI Prompt — Initial Architecture

```text
Analyze the project requirements in README.md.

Create the Wix Studio implementation architecture.

Do not implement every page yet.

First define:

- Global styles
- Design tokens
- Header
- Footer
- Reusable components
- Page hierarchy
- Wix Stores strategy
- CMS collections
- SEO strategy
- Responsive strategy
- Velo requirements

For each custom Velo requirement, explain why native Wix functionality is insufficient.

Do not introduce unnecessary third-party apps.
```

---

# 106. AI Prompt — Homepage

```text
Implement the homepage based on the approved design system.

Requirements:

- Responsive desktop/tablet/mobile
- Professional hero
- Primary CTA
- Featured products
- Categories
- Benefits
- Trust section
- Testimonials if provided
- FAQ preview
- Final CTA
- Footer

Use reusable components.

Do not create one-off styling when a global component can be reused.

Verify mobile layout before considering the task complete.
```

---

# 107. AI Prompt — Product Catalogue

```text
Implement the Shop experience using Wix Stores.

Requirements:

- Product grid
- Category navigation
- Search
- Sorting
- Availability
- Responsive product cards
- Loading states
- Empty states
- Mobile-friendly filtering

Do not create a custom product database if Wix Stores already provides the required functionality.
```

---

# 108. AI Prompt — Product Page

```text
Implement the product detail experience using Wix Stores.

Include:

- Breadcrumb
- Product gallery
- Product title
- Price
- Sale price
- Variants
- Quantity
- Availability
- Add to Cart
- Product description
- Product information
- Shipping/returns information
- Related products

Ensure mobile usability.

Do not replace Wix's native checkout or product logic unnecessarily.
```

---

# 109. AI Prompt — Responsive QA

```text
Review the entire website for responsive issues.

Test conceptually at:

320px
375px
390px
414px
768px
1024px
1280px
1440px
1920px

Identify:

- Overflow
- Broken grids
- Overlapping text
- Incorrect image cropping
- Tiny buttons
- Broken navigation
- Poor spacing
- Checkout usability problems

Fix issues without breaking other breakpoints.
```

---

# 110. AI Prompt — Performance

```text
Audit the Wix website for performance.

Focus on:

- Hero image size
- Product images
- Fonts
- Animations
- Third-party apps
- Embedded content
- Custom Velo code
- Above-the-fold content
- Mobile loading

Do not remove important functionality simply to improve a score.

Prioritize meaningful performance improvements.
```

---

# 111. AI Prompt — SEO

```text
Audit the website SEO.

Check:

- Page titles
- Meta descriptions
- Product SEO
- URLs
- Alt text
- Heading hierarchy
- Internal linking
- Canonicals where relevant
- Indexability
- Sitemap
- Structured data supported by Wix

Report missing items before changing them.
```

---

# 112. AI Prompt — E-Commerce QA

```text
Perform a complete e-commerce QA review.

Test:

- Product browsing
- Product variants
- Add to cart
- Cart quantity
- Remove item
- Coupon
- Checkout
- Payment
- Order confirmation
- Inventory
- Out-of-stock state
- Mobile checkout

Identify every possible failure point.

Do not modify unrelated features.
```

---

# 113. AI Prompt — Final Audit

```text
Perform a production-readiness audit of this Wix e-commerce website.

Evaluate:

1. UX
2. Responsive design
3. Accessibility
4. SEO
5. Performance
6. E-commerce
7. Payment
8. Inventory
9. Forms
10. Privacy/cookies
11. Security
12. Maintainability
13. Admin usability

Return:

- Critical issues
- High-priority issues
- Medium issues
- Nice-to-have improvements

Do not claim something is working unless it has actually been verified.
```

---

# 114. Wix-Specific Golden Rules

## Rule 1

Use native Wix functionality first.

```text
Wix Stores
>
Custom product system
```

---

## Rule 2

Use CMS where content changes frequently.

```text
FAQ
Testimonials
Blog
```

---

## Rule 3

Do not use Velo just because it is available.

Custom code should solve a real requirement.

---

## Rule 4

Never store payment credentials in CMS.

---

## Rule 5

Do not copy the reference site's source code or assets.

---

## Rule 6

Mobile is not a secondary version.

---

## Rule 7

Do not add apps without evaluating performance and privacy impact.

---

# 115. Acceptance Criteria

The project is accepted only when all of the following are true.

## Design

```text
[ ] Professional visual design
[ ] Original branding
[ ] Reference-inspired UX
[ ] Responsive desktop
[ ] Responsive tablet
[ ] Responsive mobile
[ ] Consistent spacing
[ ] Consistent typography
[ ] Consistent components
```

---

## E-Commerce

```text
[ ] Products display correctly
[ ] Categories work
[ ] Product pages work
[ ] Variants work
[ ] Inventory works
[ ] Cart works
[ ] Coupons work
[ ] Checkout works
[ ] Payment works
[ ] Order confirmation works
```

---

## Payment

```text
[ ] At least one supported gateway configured
[ ] Test transaction completed
[ ] Order created correctly
[ ] Inventory updated
[ ] Payment status correct
```

---

## SEO

```text
[ ] Page titles
[ ] Meta descriptions
[ ] Alt text
[ ] Clean URLs
[ ] Sitemap
[ ] Indexability
[ ] Product SEO
```

---

## Privacy

```text
[ ] Cookie banner
[ ] Privacy policy
[ ] Terms
[ ] Contact consent
[ ] Appropriate analytics consent
```

---

## Performance

```text
[ ] Desktop target < 3 seconds
[ ] Mobile target < 5 seconds
[ ] PageSpeed tested
[ ] Images optimized
[ ] Apps reviewed
[ ] Heavy scripts minimized
```

---

## Handover

```text
[ ] Product management guide
[ ] Order management guide
[ ] Coupon guide
[ ] Content editing guide
[ ] SEO editing guide
[ ] Written or video walkthrough
```

---

# 116. Final QA Checklist

Before delivery:

```text
GENERAL
[ ] No broken links
[ ] No placeholder text
[ ] No lorem ipsum
[ ] No missing images
[ ] No console/Velo errors where applicable
[ ] No accidental reference-site branding

DESKTOP
[ ] Header works
[ ] Navigation works
[ ] Product grid works
[ ] Cart works
[ ] Checkout works

TABLET
[ ] Layout works
[ ] Navigation works
[ ] Product cards work

MOBILE
[ ] Menu works
[ ] Product pages work
[ ] Cart works
[ ] Checkout works
[ ] Forms work
[ ] No horizontal scrolling

STORE
[ ] Product prices correct
[ ] Inventory correct
[ ] Variants correct
[ ] Coupons correct
[ ] Out-of-stock correct

PAYMENT
[ ] Test payment
[ ] Confirmation
[ ] Order creation
[ ] Inventory update

SEO
[ ] Titles
[ ] Descriptions
[ ] Alt text
[ ] URLs
[ ] Indexing

LEGAL
[ ] Privacy
[ ] Terms
[ ] Cookies
[ ] Returns

PERFORMANCE
[ ] PageSpeed desktop
[ ] PageSpeed mobile
[ ] Image optimization

HANDOVER
[ ] Admin documentation
[ ] Video/written walkthrough
[ ] Client can add product
[ ] Client can edit content
```

---

# 117. Final Deliverables

The final delivery should include:

```text
✓ Completed Wix/Wix Studio website
✓ Responsive desktop/tablet/mobile experience
✓ Wix Stores configuration
✓ Product catalogue
✓ Product pages
✓ Cart
✓ Checkout
✓ Payment gateway
✓ Inventory
✓ Coupon system
✓ SEO configuration
✓ Cookie consent
✓ GDPR-friendly forms
✓ Legal page structure
✓ Analytics configuration where approved
✓ Performance optimization
✓ Mobile optimization
✓ Admin documentation
✓ Video walkthrough
✓ Final QA report
```

---

# 118. Recommended Handover Package

Create:

```text
HANDOVER/
│
├── Admin-Guide.pdf
├── Product-Management-Guide.pdf
├── SEO-Guide.pdf
├── Content-Editing-Guide.pdf
├── Payment-Testing-Notes.pdf
└── Video-Walkthrough-Link.txt
```

If only a simple handover is required, combine everything into one document.

---

# 119. Final Product Standard

The finished website should feel like a professional commercial e-commerce platform, not a template with products inserted.

The customer journey should be:

```text
Discover
  ↓
Understand
  ↓
Trust
  ↓
Browse
  ↓
Compare
  ↓
Purchase
  ↓
Confirmation
```

Every page should have a clear purpose.

Every major section should guide the visitor toward a useful next action.

Every interaction should provide immediate feedback.

---

# 120. Final Development Principle

The project should follow this hierarchy:

```text
                    CUSTOMER
                       │
                       ▼
                  USER EXPERIENCE
                       │
                       ▼
                 DESIGN SYSTEM
                       │
                       ▼
                WIX ARCHITECTURE
                       │
          ┌────────────┼────────────┐
          ▼            ▼            ▼
      Wix Stores      CMS          Velo
          │            │            │
          └────────────┼────────────┘
                       ▼
                 PERFORMANCE
                       │
                       ▼
                    SEO
                       │
                       ▼
                   SECURITY
                       │
                       ▼
                  HANDOVER
```

The goal is not simply to make the website "look like" the reference.

The goal is to reproduce the **quality of the user experience** while creating an original, maintainable, fast, responsive, secure, and conversion-focused Wix e-commerce website.

---

# 121. Definition of Done

The project is complete only when:

```text
Customer can discover products
        ↓
Customer can browse products
        ↓
Customer can open product details
        ↓
Customer can select variants
        ↓
Customer can add products to cart
        ↓
Customer can apply valid coupons
        ↓
Customer can complete checkout
        ↓
Payment succeeds
        ↓
Order is created
        ↓
Inventory updates
        ↓
Customer receives confirmation
```

AND:

```text
Admin can add products
Admin can edit products
Admin can update inventory
Admin can create coupons
Admin can manage orders
Admin can edit content
Admin can update FAQ
Admin can update SEO fields
```

AND:

```text
Desktop works
Tablet works
Mobile works
SEO is configured
Privacy requirements are addressed
Performance has been tested
Payment has been tested
Handover documentation has been supplied
```

---

# Project Completion

```text
PROJECT STATUS:

[ ] Discovery
[ ] UX
[ ] Design
[ ] Wix Development
[ ] Store Setup
[ ] Payment
[ ] CMS
[ ] SEO
[ ] Privacy
[ ] Performance
[ ] QA
[ ] Handover
[ ] Production Launch
```

When all critical checkboxes are complete:

```text
╔══════════════════════════════════════╗
║       PRODUCTION READY E-COMMERCE    ║
║                                      ║
║          WIX STORE v1.0              ║
╚══════════════════════════════════════╝
```

---

## End of README.md