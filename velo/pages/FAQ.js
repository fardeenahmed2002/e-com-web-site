/* ============================================================
   FAQ.js — FAQ page (Velo page code)
   Renders the FAQ accordion from the CMS `FAQ` collection with
   a live search box and a category filter. Mirrors the
   prototype faq.js behaviour (accordion + search + chips).
   ------------------------------------------------------------
   Required elements (rename in the editor to match):
   #faqSearch     text input (placeholder: "Search questions…")
   #faqCategory   dropdown / radio group; options are set in code
   #faqRepeater   repeater, one accordion item with:
                   #faqBox (container) #faqTitle #faqChevron
                   #faqAnswer (collapsible container, rich text)
   #faqEmpty      text element shown when a filter matches nothing
   ============================================================ */
import wixData from 'wix-data';
import { siteConfig } from 'backend/site-config.jsw';

let allFaqs = [];

$w.onReady(async function () {
  await loadFaqs();

  $w('#faqSearch').onInput(filterFaqs);
  $w('#faqCategory').onChange(filterFaqs);
});

async function loadFaqs() {
  const results = await wixData.query(siteConfig.collections.faq)
    .eq('visible', true)
    .ascending('sortOrder')
    .find();
  allFaqs = results.items;

  // Build the category dropdown from the data (plus "All").
  const cats = ['All', ...new Set(allFaqs.map((f) => f.category))];
  $w('#faqCategory').options = cats.map((c) => ({ label: c, value: c }));

  render(allFaqs);
}

function filterFaqs() {
  const term = ($w('#faqSearch').value || '').toLowerCase();
  const cat = $w('#faqCategory').value || 'All';

  const filtered = allFaqs.filter((f) =>
    (cat === 'All' || f.category === cat) &&
    (!term || (f.title + ' ' + f.answer).toLowerCase().includes(term))
  );
  render(filtered);
}

function render(faqs) {
  $w('#faqRepeater').data = faqs.map((f, i) => ({
    _id: f._id,
    title: f.title,
    answer: f.answer,     // rich text is rendered via .html
    index: i,
  }));

  const empty = faqs.length === 0;
  $w('#faqEmpty').visible = empty;
  $w('#faqRepeater').visible = !empty;
}

$w('#faqRepeater').onItemReady(($item, itemData) => {
  $item('#faqTitle').text = itemData.title;
  $item('#faqAnswer').html = itemData.answer;

  $item('#faqBox').onClick(() => {
    const open = !$item('#faqAnswer').collapsed;
    $item('#faqAnswer').collapsed = open;          // animates open/close
    $item('#faqChevron').rotation = open ? 180 : 0;
  });
});
