/* ============================================================
   Contact.js — Contact page (Velo page code)
   Validates the form, POSTs to backend/contact.jsw (which
   stores only consenting submissions — GDPR) and swaps to a
   success state. Mirrors prototype contact.js + contact.html.
   ------------------------------------------------------------
   Required elements (rename in the editor to match):
   #contactForm    form container
   #contactName  #contactEmail  #contactPhone  #contactTopic
   #contactMessage (text area)  #contactConsent (checkbox)
   #contactErrorName / Email / Topic / Message / Consent (text,
     hidden until a field fails) OR one #contactErrors box
   #contactSubmit  button ("Submit enquiry")
   #contactSuccess  success panel (hidden initially)
   #contactFail     generic failure panel (hidden initially)
   ============================================================ */
import { submitContactEnquiry } from 'backend/contact.jsw';
import { logEvent } from 'backend/analytics.jsw';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

$w.onReady(function () {
  $w('#contactSubmit').onClick(async () => {
    const enquiry = {
      name: $w('#contactName').value,
      email: $w('#contactEmail').value,
      phone: $w('#contactPhone').value || '',
      topic: $w('#contactTopic').value,
      message: $w('#contactMessage').value,
      consent: $w('#contactConsent').checked,
      sourcePage: '/contact',
    };

    clearErrors();
    if (!validate(enquiry)) return;

    $w('#contactSubmit').disable = true;
    $w('#contactSubmit').label = 'Sending…';

    try {
      await submitContactEnquiry(enquiry);
      $w('#contactForm').hide();
      $w('#contactSuccess').show();
      logEvent('contact_submit', { topic: enquiry.topic }).catch(() => {});
    } catch (err) {
      if (err.errors) {
        showFieldErrors(err.errors);
      } else {
        $w('#contactFail').show();
      }
      $w('#contactSubmit').disable = false;
      $w('#contactSubmit').label = 'Submit enquiry';
    }
  });
});

function validate(e) {
  let ok = true;
  const errors = {};
  if (!e.name.trim()) { errors.name = 'Please enter your name.'; ok = false; }
  if (!e.email || !EMAIL_RE.test(e.email)) { errors.email = 'Enter a valid email address.'; ok = false; }
  if (!e.topic) { errors.topic = 'Choose a topic.'; ok = false; }
  if (!e.message.trim() || e.message.trim().length < 10) { errors.message = 'Please write a message (min. 10 characters).'; ok = false; }
  if (!e.consent) { errors.consent = 'Please accept the privacy notice.'; ok = false; }
  showFieldErrors(errors);
  return ok;
}

function showFieldErrors(errors) {
  const map = { name: 'contactErrorName', email: 'contactErrorEmail', topic: 'contactErrorTopic', message: 'contactErrorMessage', consent: 'contactErrorConsent' };
  for (const [field, text] of Object.entries(errors)) {
    const el = $w('#' + map[field]);
    if (el) { el.text = text; el.show(); }
  }
}

function clearErrors() {
  ['contactErrorName', 'contactErrorEmail', 'contactErrorTopic', 'contactErrorMessage', 'contactErrorConsent', 'contactFail']
    .forEach((id) => { const el = $w('#' + id); if (el) el.hide(); });
}
