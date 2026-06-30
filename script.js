/* ============================================================
   VERITAS LEGAL — Script Principal
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────
     1. NAVIGARE ÎNTRE PAGINI (SPA-style)
  ────────────────────────────────────────── */
  const pages = {
    acasa:   document.getElementById('page-acasa'),
    domenii: document.getElementById('page-domenii'),
    echipa:  document.getElementById('page-echipa'),
    contact: document.getElementById('page-contact'),
  };

  const navLinks = document.querySelectorAll('.nav-link');
  const allPageLinks = document.querySelectorAll('[data-page-link]');
  const mobileMenu = document.getElementById('mobileMenu');
  const hamburger = document.getElementById('hamburger');

  function showPage(pageId) {
    Object.entries(pages).forEach(([key, el]) => {
      if (!el) return;
      el.classList.toggle('page-hidden', key !== pageId);
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.pageLink === pageId);
    });

    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');

    // Re-trigger reveal animations for the newly shown page
    requestAnimationFrame(() => {
      observeRevealElements();
    });

    // Update document title for better UX/SEO context
    const titles = {
      acasa: 'Veritas Legal — Cabinet de Avocatură București',
      domenii: 'Domenii de Practică — Veritas Legal',
      echipa: 'Echipa Noastră — Veritas Legal',
      contact: 'Contact — Veritas Legal',
    };
    document.title = titles[pageId] || titles.acasa;

    history.replaceState(null, '', pageId === 'acasa' ? '#' : '#' + pageId);
  }

  allPageLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const pageId = link.dataset.pageLink;
      if (pages[pageId]) showPage(pageId);
    });
  });

  // Load page from hash on first load
  const initialHash = window.location.hash.replace('#', '');
  if (initialHash && pages[initialHash]) {
    showPage(initialHash);
  }

  /* ──────────────────────────────────────────
     2. NAVBAR STICKY — STARE SCROLLED
  ────────────────────────────────────────── */
  const navbar = document.getElementById('navbar');
  function handleNavbarScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 16);
  }
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ──────────────────────────────────────────
     3. MENIU MOBIL
  ────────────────────────────────────────── */
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open');
  });

  /* ──────────────────────────────────────────
     4. ANIMAȚII LA SCROLL (Intersection Observer)
  ────────────────────────────────────────── */
  let revealObserver;

  function observeRevealElements() {
    if (revealObserver) revealObserver.disconnect();

    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    // Only elements not currently visible and inside a non-hidden page
    document.querySelectorAll('.fade-up:not(.visible), .fade-in:not(.visible)').forEach(el => {
      const parentPage = el.closest('.page');
      if (parentPage && parentPage.classList.contains('page-hidden')) return;
      revealObserver.observe(el);
    });
  }

  observeRevealElements();

  /* ──────────────────────────────────────────
     5. FAQ ACCORDION
  ────────────────────────────────────────── */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      // Close all in the same grid (optional: comment out for multi-open)
      item.classList.toggle('open', !wasOpen);
    });
  });

  /* ──────────────────────────────────────────
     6. FORMULAR DE CONTACT
  ────────────────────────────────────────── */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      // Simulare trimitere (în producție: fetch către backend / API)
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Se trimite...';
      submitBtn.disabled = true;

      setTimeout(() => {
        formSuccess.style.display = 'block';
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;

        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        setTimeout(() => {
          formSuccess.style.display = 'none';
        }, 6000);
      }, 900);
    });
  }

  /* ──────────────────────────────────────────
     7. SMOOTH SCROLL pentru ancore interne (#)
  ────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]:not([data-page-link])').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

});