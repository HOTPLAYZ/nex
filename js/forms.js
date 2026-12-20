(() => {
  'use strict';
  const config = window.COMPANY_CONFIG || {};
  const forms = document.querySelectorAll('[data-inquiry-form]');
  const isConfiguredEmail = value => typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && !value.startsWith('ADD_');
  const isConfiguredWhatsApp = value => typeof value === 'string' && /^\d{8,15}$/.test(value) && !value.startsWith('ADD_');

  function setStatus(form, message, type = '') {
    const status = form.querySelector('.form-status');
    if (!status) return;
    status.textContent = message;
    status.className = `form-status${type ? ` is-${type}` : ''}`;
  }

  function validateForm(form) {
    let firstInvalid = null;
    form.querySelectorAll('.field').forEach(field => {
      const control = field.querySelector('input, select, textarea');
      const error = field.querySelector('.field-error');
      if (!control || !error) return;
      control.removeAttribute('aria-invalid');
      error.textContent = '';
      if (!control.checkValidity()) {
        control.setAttribute('aria-invalid', 'true');
        error.textContent = control.validity.valueMissing ? 'This field is required.' :
          control.validity.typeMismatch ? 'Enter a valid email address or URL.' :
          control.validity.tooShort ? `Please enter at least ${control.minLength} characters.` :
          'Please check this field.';
        firstInvalid ||= control;
      }
    });
    const consent = form.querySelector('input[type="checkbox"][required]');
    if (consent && !consent.checked) firstInvalid ||= consent;
    if (firstInvalid) {
      firstInvalid.focus();
      setStatus(form, 'Please review the highlighted fields and complete the required acknowledgement.', 'error');
      return false;
    }
    return true;
  }

  function buildMessage(form) {
    const title = form.dataset.inquiryForm === 'engineer' ? 'Nexlancer Engineer Network Application' : 'Nexlancer Project Inquiry';
    const lines = [title, ''];
    new FormData(form).forEach((value, key) => {
      const text = String(value).trim();
      if (text) lines.push(`${key}: ${text}`);
    });
    lines.push('', 'Sent through the Nexlancer Technologies website.');
    return { subject: title, body: lines.join('\n') };
  }

  forms.forEach(form => {
    form.addEventListener('input', event => {
      const control = event.target;
      if (control.matches('input, select, textarea')) {
        control.removeAttribute('aria-invalid');
        const error = control.closest('.field')?.querySelector('.field-error');
        if (error) error.textContent = '';
      }
    });

    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!validateForm(form)) return;
      const { subject, body } = buildMessage(form);

      if (isConfiguredEmail(config.email)) {
        const mailto = `mailto:${config.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setStatus(form, 'Your email application should open with a prepared draft. The request has not been sent yet; review the message and press Send in your email app.', 'success');
        window.location.href = mailto;
        return;
      }

      if (isConfiguredWhatsApp(config.whatsapp)) {
        const whatsappUrl = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(body)}`;
        setStatus(form, 'WhatsApp should open with a prepared message. The request has not been sent yet; review it and press Send in WhatsApp.', 'success');
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        return;
      }

      setStatus(form, 'This form is not connected yet. Nexlancer must add a valid company email or WhatsApp number in js/config.js before inquiries can be prepared. Your information has not been sent or stored.', 'error');
    });
  });
})();
