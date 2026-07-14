/**
 * Frameon — AI-Powered Marketing Video Generation
 * script.js
 *
 * Features:
 * - Mobile nav toggle (aria-expanded)
 * - FAQ accordion (keyboard accessible)
 * - Smooth in-page scroll
 * - Scroll-aware sticky header
 * - IntersectionObserver reveal-on-scroll (respects reduced-motion)
 * - Animated stat counters
 * - Dynamic footer year
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ */
  /*  DOM Cache                                                          */
  /* ------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const footerYear = document.getElementById('footer-year');
  const allNavLinks = document.querySelectorAll('.nav-link, .nav-cta');
  const allFaqItems = document.querySelectorAll('.faq-item');
  const allReveals = document.querySelectorAll('.reveal');
  const statNumbers = document.querySelectorAll('.stat-number');

  /* ------------------------------------------------------------------ */
  /*  Footer Year                                                        */
  /* ------------------------------------------------------------------ */
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------ */
  /*  Mobile Nav Toggle                                                  */
  /* ------------------------------------------------------------------ */
  if (navToggle && primaryNav) {
    function toggleNav(expanded) {
      const isOpen = expanded !== undefined ? expanded : navToggle.getAttribute('aria-expanded') === 'false';
      navToggle.setAttribute('aria-expanded', String(isOpen));
      primaryNav.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    navToggle.addEventListener('click', function () {
      toggleNav();
    });

    // Close nav on any nav link click
    allNavLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        toggleNav(false);
      });
    });

    // Close nav on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && primaryNav.classList.contains('open')) {
        toggleNav(false);
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Smooth Scroll for anchor links                                     */
  /* ------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ------------------------------------------------------------------ */
  /*  Scroll-aware Sticky Header                                         */
  /* ------------------------------------------------------------------ */
  let lastScrollY = 0;
  let ticking = false;

  function updateHeader() {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScrollY = scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });

  // Initial check
  updateHeader();

  /* ------------------------------------------------------------------ */
  /*  FAQ Accordion (keyboard accessible)                                */
  /* ------------------------------------------------------------------ */
  allFaqItems.forEach(function (details) {
    const summary = details.querySelector('.faq-question');
    if (!summary) return;

    // Sync aria-expanded on toggle
    details.addEventListener('toggle', function () {
      const isOpen = details.hasAttribute('open');
      summary.setAttribute('aria-expanded', String(isOpen));
    });

    // Keyboard: Enter and Space toggle (native <details> already handles this,
    // but we ensure focus and a11y attributes are correct)
    summary.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        // Native details/summary handles the toggle; we just prevent page scroll on Space
        if (e.key === ' ') e.preventDefault();
      }
    });

    // Initial aria-expanded
    summary.setAttribute('aria-expanded', String(details.hasAttribute('open')));
  });

  /* ------------------------------------------------------------------ */
  /*  IntersectionObserver — Reveal on Scroll                            */
  /* ------------------------------------------------------------------ */

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window && allReveals.length > 0) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    allReveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // If reduced motion or no IO support, just make all revealed
    allReveals.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Animated Stat Counters                                            */
  /* ------------------------------------------------------------------ */
  if (statNumbers.length > 0 && 'IntersectionObserver' in window) {
    let animated = false;

    const statObserver = new IntersectionObserver(
      function (entries) {
        if (animated) return;
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animated = true;
            animateStats();
            statObserver.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    statObserver.observe(statNumbers[0].closest('.stats-grid') || statNumbers[0]);

    function animateStats() {
      const duration = 2000; // ms
      const frameRate = 16;  // ~60fps

      statNumbers.forEach(function (el) {
        const target = parseInt(el.getAttribute('data-count'), 10);
        if (isNaN(target) || target <= 0) return;

        const start = performance.now();

        function step(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);
          el.textContent = String(current);

          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = String(target);
          }
        }

        requestAnimationFrame(step);
      });
    }
  } else {
    // Fallback: just show the target numbers
    statNumbers.forEach(function (el) {
      const target = el.getAttribute('data-count');
      if (target) el.textContent = target;
    });
  }

})();
