(() => {
  const sendEvent = (name, params = {}) => {
    if (typeof window.gtag !== 'function') {
      return;
    }

    const language = document.documentElement.getAttribute('lang') || 'pl';
    window.gtag('event', name, {
      language,
      page_path: window.hahPagePath || window.location.pathname,
      ...params,
    });
  };

  const isBookingLink = (href) => /\/booking(s)?\b/.test(href);

  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-order]')) {
      sendEvent('voucher_order_click');
      return;
    }

    const link = event.target.closest('a');
    if (!link) {
      return;
    }

    const href = link.getAttribute('href') || '';

    if (href.includes('manualni.com')) {
      sendEvent('training_signup_click', { href });
      return;
    }

    if (href.includes('booksy.com')) {
      sendEvent('booksy_click', { href });
      return;
    }

    if (href.startsWith('mailto:')) {
      sendEvent('contact_email_click', { href });
      return;
    }

    if (href.startsWith('tel:')) {
      sendEvent('contact_phone_click', { href });
      return;
    }

    if (isBookingLink(href)) {
      sendEvent('booking_click', { href });
    }
  });
})();
