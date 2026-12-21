(() => {
  const STORAGE_KEY = 'hah_cookie_consent';
  // 'accepted-v2' = statystyki + pomiar reklam (layout.njk). Starsze 'accepted' obejmowało tylko statystyki – pytamy ponownie.
  const CHOICES = ['accepted-v2', 'rejected'];

  const init = () => {
    const banner = document.querySelector('[data-cookie-banner]');

    if (!banner) {
      return;
    }

    const acceptButton = banner.querySelector('[data-cookie-accept]');
    const rejectButton = banner.querySelector('[data-cookie-reject]');

    const getConsent = () => {
      try {
        return localStorage.getItem(STORAGE_KEY);
      } catch (error) {
        return null;
      }
    };

    const setConsent = (value) => {
      try {
        localStorage.setItem(STORAGE_KEY, value);
      } catch (error) {
        // Ignore storage errors (private mode, blocked storage, etc.).
      }

      banner.classList.remove('is-visible');
      banner.setAttribute('hidden', '');
      document.documentElement.dataset.cookieConsent = value;

      window.dispatchEvent(
        new CustomEvent('cookie-consent-change', {
          detail: { value },
        })
      );
    };

    const showBanner = () => {
      banner.removeAttribute('hidden');
      requestAnimationFrame(() => {
        banner.classList.add('is-visible');
      });
    };

    const currentConsent = getConsent();

    if (!CHOICES.includes(currentConsent)) {
      showBanner();
    } else {
      document.documentElement.dataset.cookieConsent = currentConsent;
    }

    if (acceptButton) {
      acceptButton.addEventListener('click', () => setConsent('accepted-v2'));
    }

    if (rejectButton) {
      rejectButton.addEventListener('click', () => setConsent('rejected'));
    }

    // Link „Ustawienia cookies” w stopce – ponownie pokazuje baner, żeby można było zmienić lub wycofać zgodę.
    document.querySelectorAll('[data-cookie-settings]').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        showBanner();
      });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
