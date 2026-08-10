# 📦 Wix CMS Collections — Meridian Supply Co.

Schemas + seed data for the CMS collections used across the site.
**Everything below is original placeholder content** — replace with the client's
verified copy and product photography before launch.

---

## Collections in this folder

| File | Collection | Used by |
|---|---|---|
| `faq.collection.json` | `FAQ` | FAQ page (accordion + search + category filter) |
| `testimonials.collection.json` | `Testimonials` | Home page testimonial band, About trust section |
| `team.collection.json` | `Team` | About page team grid |
| `featured-content.collection.json` | `FeaturedContent` | Home page "Featured products" (controls which products appear) |

> `Stores/Products` is **not** defined here — it is created automatically by **Wix Stores**
> when you enable the Stores app and enter the catalogue from `CONTENT.md` (or the
> product list in `prototype/js/data.js`).

---

## How to create these in Wix Studio

1. Open **CMS** (Content Manager) → **Collections** → **Create Collection**.
2. Add each field from the `.json` schema (name, type, required, max length, etc.).
3. Switch to the collection's **Content** tab and paste the `seed` rows (each JSON object
   = one row). Keep the `_id`-free import — Wix assigns IDs.
4. For **FeaturedContent → productRef**, create a **reference** field pointing to the
   **Products** collection created by Wix Stores, then link each row to the matching product.
5. Set collection **permissions**:
   - `FAQ`, `Testimonials`, `Team`, `FeaturedContent`: **Read** for everyone (site visitors).
   - Write access for **admin only**.
6. Use the Velo code in `../velo/` to bind these collections to the pages.

---

## Import tips

- Wix also supports **CSV import** (Content tab → Import). The `seed` arrays below map
  1:1 to CSV columns; text containing commas/quotes must be CSV-quoted.
- Field names are camelCase; keep them exactly as in the schemas so the Velo code
  (`velo/pages/*.js`, `velo/backend/*.jsw`) works without edits.
- `sortOrder` drives display order. `visible` lets you hide a row without deleting it.

---

## GDPR / privacy note

None of these collections collect personal data — they are content only. The **Contact
Enquiries** collection (created in `velo/backend/contact.jsw`) **does** store personal
data and must be covered by the privacy policy (`prototype/privacy.html`), set to auto-purge
after 12 months, and its permissions restricted to admin.
