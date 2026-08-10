# 🎨 Design System — Meridian Supply Co.

Global design tokens and component rules for the Wix Studio build and the reference
prototype. **Do not hard-code values in pages** — always reference the tokens below
(use Wix Studio theme variables / the `:root` custom properties in the prototype).

---

## 1. Color System

```text
PRIMARY (Navy)
  --navy-900: #0B2236
  --navy-800: #0E2E48
  --navy-700: #123B5A        ← primary
  --navy-600: #1B4A6E
  --navy-100: #E3ECF3

SECONDARY / ACCENT (Brass)
  --brass-600: #A67E3F       ← hover
  --brass-500: #B99153       ← accent
  --brass-100: #F0E5D3

NEUTRALS
  --bg:          #FFFFFF
  --surface-alt: #F6F4F0     ← warm off-white
  --surface-dark:#0E2E48     ← dark bands / footer
  --text:        #1C2733
  --text-2:      #5C6874
  --text-3:      #8A949E
  --border:      #E5E1DA
  --border-2:    #D6D0C6

STATUS
  --success: #2F7D5B
  --warning: #B8862D
  --error:   #C0392B
```

**Usage rules**

- Navy = primary actions, links, headings, dark sections.
- Brass = accent only (hero CTA, sale badges, ratings, highlights). Never >10% of a screen.
- Backgrounds alternate `#FFFFFF` ↔ `#F6F4F0` between major sections.
- Text must meet WCAG AA contrast on its background.

---

## 2. Typography

| Role | Font | Weight | Size | Line-height |
|---|---|---|---|---|
| Display / H1 | Fraunces | 500 | 44–64px | 1.05 |
| H2 | Fraunces | 500 | 34–40px | 1.1 |
| H3 | Fraunces | 500 | 26px | 1.2 |
| H4 | Inter | 600 | 19px | 1.3 |
| Body large | Inter | 400 | 18px | 1.6 |
| Body | Inter | 400 | 16px | 1.6 |
| Body small | Inter | 400 | 14px | 1.55 |
| Caption | Inter | 500 | 12px | 1.4 |
| Button | Inter | 600 | 13px | 1 | uppercase, letter-spacing 0.09em |
| Nav | Inter | 500 | 13px | 1 | uppercase, letter-spacing 0.08em |

Rules: 2 families max (Fraunces + Inter). Headings balanced; body at 16px minimum.
Never set body below 14px except captions/labels.

---

## 3. Spacing Scale

```text
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 80 · 96 · 120
```

- Section padding: **96px** desktop / **64px** mobile (page rhythm).
- Card gaps: 24px (grid) / 16px (dense lists).
- Inner card padding: 20–24px.

---

## 4. Border Radius · Shadows

```text
--radius-sm: 4px    (inputs, small elements)
--radius-md: 8px    (cards, buttons)
--radius-lg: 16px   (drawers, modals on mobile)
--radius-full: 999px (pills, badges, round buttons)

Shadows (subtle only):
  --shadow-1: 0 1px 2px rgba(11,34,54,0.06), 0 4px 12px rgba(11,34,54,0.06)
  --shadow-2: 0 2px 4px rgba(11,34,54,0.08), 0 12px 32px rgba(11,34,54,0.12)
```

---

## 5. Buttons

| Variant | Fill | Text | Border | Hover |
|---|---|---|---|---|
| Primary | navy-700 | white | — | navy-800, shadow-2 |
| Accent | brass-500 | white | — | brass-600 |
| Secondary | transparent | navy-700 | 1px border-2 | border navy, bg navy-100 |
| Ghost | transparent | navy-700 | — | bg navy-100 |

- Height: 48px (min touch target). Padding 0 24px. Radius `--radius-md`.
- Text: Button style (uppercase, 13px, ls 0.09em).
- Every button states the action ("Add to Cart", "Checkout", "Submit Enquiry") — never "Click Here".

**Add-to-Cart state machine:** `Add to Cart` → `Adding…` (disabled) → `Added ✓` (swap label + icon, then revert after 2s).

---

## 6. Cards

- **Product card:** image (aspect 1:1, object-fit cover) → name (body) → short info (small) → price row. Badges top-left (SALE / NEW / OUT OF STOCK). Hover: image zoom 1.04 (400ms ease), shadow-2, "Add to Cart" slides up on image.
- **Category card:** image (4:3) with overlay, name + "View →".
- **Testimonial card:** quote mark, text, 5-star rating, author + role.
- **FAQ item:** bordered accordion, chevron rotates, 250ms ease.

---

## 7. Forms

- Every field has a **visible label** (above input, body-small, weight 500).
- Inputs: 48px, bg white, 1px border, radius-sm; focus: 2px navy ring + `outline-offset`.
- Inline error text below field (13px, error color) with `aria-invalid="true"`.
- Checkboxes: custom square (18px), navy checked state, labels clickable.
- Form field feedback: success state per spec §66.

---

## 8. Header & Footer

**Header** (sticky, translucent on scroll): utility bar (announcement) → main bar:
`Logo | Nav (Shop · About · Contact · FAQ) | Search · Cart(count)`. Mobile: hamburger,
logo, search + cart icons; slide-in drawer nav. Cart count is a brass pill.

**Footer** (navy-800 bg, white text): brand blurb + social → link columns
(SHOP / COMPANY / SUPPORT / LEGAL) → contact block → newsletter (with consent) →
bottom bar (copyright + payment/legal chips).

---

## 9. Icons

Use a **single consistent icon set** (inline SVG, stroke 1.5, 24px). Only needed icons:
search, cart, user, menu, close, chevron-down, arrow-right, star, check, plus, minus,
trash, shield, truck, refresh (returns), lock, mail, phone, pin, clock, facebook,
instagram, linkedin, twitter/x.

---

## 10. Motion

- Durations **150–400ms**; easing `cubic-bezier(0.22, 1, 0.36, 1)`.
- Use: fades, subtle slides, hovers, micro-interactions. **Avoid** parallax, autoplay video, constant movement.
- Respect `prefers-reduced-motion`.

---

## 11. Components (build as Wix components)

`header` · `footer` · `button` · `product-card` · `category-card` · `section-heading`
(eyebrow + title + optional link) · `cta-band` · `faq-item` · `testimonial-card` ·
`newsletter` · `breadcrumb` · `badge` (SALE/NEW/OOS) · `input` · `drawer` · `toast` ·
`cookie-banner` · `rating-stars`

---

## 12. Responsive Behavior

| Element | Desktop | Tablet (≤1024) | Mobile (≤640) |
|---|---|---|---|
| Product grid | 4 col | 2–3 col | 1–2 col |
| Categories | 4 col | 2 col | 1 col (scroll-snap) |
| Nav | inline | inline (compact) | hamburger drawer |
| Hero | split 1:1 | stacked | stacked, text-first |
| Shop filters | sidebar | sidebar | slide-in drawer |
| Gallery | thumbs + main | thumbs + main | swipeable |
| Footer columns | 5 | 3 | 1–2 |

No horizontal overflow at any width (320px minimum test width).
