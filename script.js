document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year in Footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  const mobileServicesToggle = document.getElementById('mobileServicesToggle');
  const mobileServicesList = document.getElementById('mobileServicesList');
  if (mobileServicesToggle && mobileServicesList) {
    mobileServicesToggle.addEventListener('click', () => {
      const isExpanded = mobileServicesToggle.getAttribute('aria-expanded') === 'true';
      mobileServicesToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileServicesList.hidden = isExpanded;
    });
  }

  // 3. Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Contact Form: validate, POST to /api/contact, show success only after delivery
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.setAttribute('action', '/api/contact');
    contactForm.setAttribute('method', 'post');

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      formFeedback.hidden = true;
      formFeedback.className = 'form-feedback';

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const phoneField = contactForm.phone;
      const phone = phoneField ? phoneField.value.trim() : '';
      const phoneRequired = Boolean(phoneField && phoneField.required);
      const service = contactForm.service.value;
      const message = contactForm.message.value.trim();
      const consent = contactForm.privacyConsent.checked;
      const honeypot = contactForm.website ? contactForm.website.value.trim() : '';

      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      const phoneRegex = /^\+?[0-9\s\-()]{7,20}$/;

      const phoneInvalid = phoneRequired ? !phoneRegex.test(phone) : Boolean(phone) && !phoneRegex.test(phone);

      if (!name || !emailRegex.test(email) || phoneInvalid || !service || !message || !consent) {
        formFeedback.textContent = phoneRequired
          ? 'Bitte prüfen Sie Ihre Eingaben (gültige E-Mail-Adresse und Telefonnummer erforderlich) und bestätigen Sie den Datenschutzhinweis.'
          : 'Bitte prüfen Sie Ihre Eingaben (gültige E-Mail-Adresse erforderlich) und bestätigen Sie den Datenschutzhinweis.';
        formFeedback.classList.add('error');
        formFeedback.hidden = false;
        return;
      }

      const submitBtn = contactForm.querySelector('[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name,
            email,
            phone,
            phoneRequired,
            service,
            message,
            privacyConsent: consent,
            website: honeypot,
          }),
        });

        const payload = await response.json().catch(() => ({}));
        if (!response.ok || !payload.success) {
          throw new Error(payload.error || 'send_failed');
        }

        formFeedback.textContent =
          'Vielen Dank für Ihre Anfrage! Wir melden uns innerhalb von 24 Stunden persönlich bei Ihnen.';
        formFeedback.classList.add('success');
        formFeedback.hidden = false;
        contactForm.reset();
      } catch (error) {
        formFeedback.textContent =
          (error && error.message && error.message !== 'send_failed' && error.message !== 'Failed to fetch')
            ? error.message
            : 'Ihre Anfrage konnte gerade nicht gesendet werden. Bitte versuchen Sie es später erneut oder schreiben Sie an info@ki-solutions.agency.';
        formFeedback.classList.add('error');
        formFeedback.hidden = false;
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
});
