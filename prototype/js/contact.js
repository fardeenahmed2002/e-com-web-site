/* ================================================================
   contact.js — validates the contact form and shows a success state
   (prototype only; wire to a form backend or Wix in production).
   ================================================================ */
'use strict';

defer(() => {
  const form = $qs('[data-contact-form]');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;

    const name = form.name, email = form.email, topic = form.topic, message = form.message, consent = form.consent;

    if (!name.value.trim()) { setFieldError(name, 'Please enter your name.'); ok = false; } else clearFieldError(name);
    if (!email.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { setFieldError(email, 'Enter a valid email address.'); ok = false; } else clearFieldError(email);
    if (!topic.value) { setFieldError(topic, 'Choose a topic.'); ok = false; } else clearFieldError(topic);
    if (!message.value.trim()) { setFieldError(message, 'Please write a message.'); ok = false; } else clearFieldError(message);
    if (!consent.checked) { setFieldError(consent, 'Please accept the privacy notice.'); ok = false; } else clearFieldError(consent);

    if (!ok) return;

    form.hidden = true;
    const success = $qs('[data-contact-success]');
    if (success) success.hidden = false;
    toast('Message sent — we\'ll reply within one business day.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
