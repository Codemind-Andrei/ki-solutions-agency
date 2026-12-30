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

  // 4. Contact Form Frontend Validation & Feedback
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formFeedback.hidden = true;
      formFeedback.className = 'form-feedback';

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const phone = contactForm.phone ? contactForm.phone.value.trim() : '';
      const service = contactForm.service.value;
      const message = contactForm.message.value.trim();
      const consent = contactForm.privacyConsent.checked;

      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      const phoneRegex = /^\+?[0-9\s\-()]{7,20}$/;

      if (!name || !emailRegex.test(email) || (contactForm.phone && !phoneRegex.test(phone)) || !service || !message || !consent) {
        formFeedback.textContent =
          'Bitte prüfen Sie Ihre Eingaben (gültige E-Mail-Adresse und Telefonnummer erforderlich) und bestätigen Sie den Datenschutzhinweis.';
        formFeedback.classList.add('error');
        formFeedback.hidden = false;
        return;
      }

      // Frontend-only success state (ready for n8n webhook / backend integration)
      formFeedback.textContent =
        'Vielen Dank für Ihre Anfrage! Wir melden uns innerhalb von 24 Stunden persönlich bei Ihnen.';
      formFeedback.classList.add('success');
      formFeedback.hidden = false;
      contactForm.reset();
    });
  }

  // 5. DSGVO Legal Modals
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalTriggers = document.querySelectorAll('[data-modal]');
  const allModals = document.querySelectorAll('.modal');

  const closeAllModals = () => {
    if (modalBackdrop) modalBackdrop.hidden = true;
    allModals.forEach((m) => (m.hidden = true));
  };

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-modal');
      const targetModal = document.getElementById(targetId);
      if (targetModal && modalBackdrop) {
        allModals.forEach((m) => (m.hidden = true));
        modalBackdrop.hidden = false;
        targetModal.hidden = false;
      }
    });
  });

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeAllModals();
      }
    });
  }

  document.querySelectorAll('.modal-close, .modal-confirm').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });
});
