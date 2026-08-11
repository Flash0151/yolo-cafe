/* =================================================================
   YOLO CAFE — Cafe
   main.js · v1.0
   -----------------------------------------------------------------
   - Sticky header style on scroll
   - Mobile menu toggle
   - Reveal-on-scroll animations (with reduced-motion fallback)
   - Auto year in footer
   ================================================================= */
(() => {
  'use strict';

  const doc = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Year in footer --------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky header on scroll ----------------------------- */
  const header = document.getElementById('site-header');
  if (header) {
    const setHeaderState = () => {
      const scrolled = window.scrollY > 24;
      header.classList.toggle('is-scrolled', scrolled);
    };
    setHeaderState();
    window.addEventListener('scroll', setHeaderState, { passive: true });
  }

  /* ---------- Mobile menu toggle ---------------------------------- */
  const toggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  const closeMobileMenu = () => {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const openMobileMenu = () => {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
    // Allow paint before transition
    requestAnimationFrame(() => mobileMenu.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  };

  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      expanded ? closeMobileMenu() : openMobileMenu();
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => closeMobileMenu());
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMobileMenu();
        toggle.focus();
      }
    });

    // Close on resize to desktop
    let lastIsDesktop = window.matchMedia('(min-width: 1025px)').matches;
    window.addEventListener('resize', () => {
      const isDesktop = window.matchMedia('(min-width: 1025px)').matches;
      if (!isDesktop && lastIsDesktop) closeMobileMenu();
      lastIsDesktop = isDesktop;
    });
  }

  /* ---------- Language switch: persist choice before navigating ---- */
  const langLinks = document.querySelectorAll('.lang-switch, .mobile-action-lang');
  langLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const lang = link.getAttribute('data-lang');
      if (!lang) return;
      try {
        localStorage.setItem('adore-lang', lang);
      } catch (e) {
        /* storage may be unavailable (private mode) — navigation still works */
      }
    });
  });

  /* ---------- Reveal-on-scroll (IntersectionObserver) -------------- */
  if ('IntersectionObserver' in window && !reduceMotion) {
    const reveal = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(reveal, {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px',
    });

    document.querySelectorAll('.reveal, .reveal-stagger').forEach((el) => observer.observe(el));

    // Auto-tag common candidates so the user doesn't need to add classes
    const autoTag = [
      '.section-head',
      '.about-media',
      '.about-text',
      '.feature-card',
      '.menu-category',
      '.gallery-item',
      '.review-card',
      '.location-info',
      '.location-map',
      '.hours-card',
      '.contact-text',
      '.contact-actions > *',
    ];
    autoTag.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el, idx) => {
        // Stagger groups of similar items
        const parent = el.parentElement;
        const siblings = parent ? parent.querySelectorAll(sel) : [];
        if (siblings.length > 1) {
          el.classList.add('reveal-stagger');
          el.style.setProperty('--reveal-delay', `${(idx % 4) * 90}ms`);
          // Re-trigger as a group via parent observer behaviour
        } else {
          el.classList.add('reveal');
        }
      });
    });

    // Re-observe auto-tagged elements
    document.querySelectorAll('.reveal, .reveal-stagger').forEach((el) => {
      if (!el.classList.contains('is-visible')) observer.observe(el);
    });
  } else {
    // No IO or reduced motion: show everything immediately
    document.querySelectorAll('.reveal, .reveal-stagger').forEach((el) => {
      el.classList.add('is-visible');
    });
  }

  /* ---------- Smooth-scroll polyfill (safe noop) ------------------- */
  // Native CSS scroll-behavior + scroll-padding handles it; nothing to do.
})();
