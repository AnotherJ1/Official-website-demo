/* ============================================================
   Voltcell — Battery & Energy-Storage Analytics Platform
   Script
   ============================================================ */

(function () {
  'use strict';

  /* ==========================================================
     Utility
     ========================================================== */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ==========================================================
     MOBILE NAV TOGGLE
     ========================================================== */
  (function initNav() {
    const toggle = $('#nav-toggle');
    const menu   = $('#nav-menu');

    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
      const isOpen = menu.classList.toggle('open');
      this.setAttribute('aria-expanded', isOpen);
      this.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    // Close on escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation menu');
        toggle.focus();
      }
    });

    // Close on click outside
    document.addEventListener('click', function (e) {
      if (!menu.classList.contains('open')) return;
      if (!toggle.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation menu');
      }
    });
  })();

  /* ==========================================================
     FAQ ACCORDION (keyboard accessible)
     ========================================================== */
  (function initFaq() {
    const questions = $$('.faq-question');

    questions.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const item = this.closest('.faq-item');
        if (!item) return;
        const isActive = item.classList.contains('active');

        // Close all items
        questions.forEach(function (q) {
          q.closest('.faq-item').classList.remove('active');
          q.setAttribute('aria-expanded', 'false');
        });

        // Toggle current
        if (!isActive) {
          item.classList.add('active');
          this.setAttribute('aria-expanded', 'true');
        }
      });

      // Keyboard: Enter / Space are native for <button>, but
      // also handle arrow keys for enhanced navigation
      btn.addEventListener('keydown', function (e) {
        const items = $$('.faq-item');
        const current = this.closest('.faq-item');
        const idx = items.indexOf(current);

        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = items[idx - 1];
          if (prev) {
            prev.querySelector('.faq-question').focus();
          } else {
            // Wrap to last
            items[items.length - 1].querySelector('.faq-question').focus();
          }
        }

        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          const next = items[idx + 1];
          if (next) {
            next.querySelector('.faq-question').focus();
          } else {
            items[0].querySelector('.faq-question').focus();
          }
        }

        if (e.key === 'Home') {
          e.preventDefault();
          items[0].querySelector('.faq-question').focus();
        }

        if (e.key === 'End') {
          e.preventDefault();
          items[items.length - 1].querySelector('.faq-question').focus();
        }
      });
    });
  })();

  /* ==========================================================
     SMOOTH IN-PAGE SCROLL
     ========================================================== */
  (function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerHeight = 64; // --header-height
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: top,
        behavior: 'smooth',
      });

      // Close mobile nav if open
      const menu = $('#nav-menu');
      const toggle = $('#nav-toggle');
      if (menu && menu.classList.contains('open')) {
        menu.classList.remove('open');
        if (toggle) {
          toggle.setAttribute('aria-expanded', 'false');
          toggle.setAttribute('aria-label', 'Open navigation menu');
        }
      }
    });
  })();

  /* ==========================================================
     SCROLL-AWARE HEADER
     ========================================================== */
  (function initScrollHeader() {
    const header = $('#site-header');
    if (!header) return;

    let ticking = false;

    function updateHeader() {
      if (window.pageYOffset > 16) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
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
  })();

  /* ==========================================================
     INTERSECTION OBSERVER — REVEAL ON SCROLL
     ========================================================== */
  (function initReveal() {
    const elements = $$('.reveal');
    if (!elements.length) return;

    // Respect reduced motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      elements.forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px',
    });

    elements.forEach(function (el) { observer.observe(el); });
  })();

  /* ==========================================================
     STAT COUNTERS (animated on scroll)
     ========================================================== */
  (function initCounters() {
    const counters = $$('.stat-number');
    if (!counters.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animateCounter(el) {
      const target = parseFloat(el.getAttribute('data-target'));
      if (isNaN(target)) return;

      // If reduced motion, set immediately
      if (prefersReduced) {
        el.textContent = target.toFixed(target % 1 === 0 ? 0 : 1);
        return;
      }

      const duration = 2000;
      const start = performance.now();
      const startVal = 0;

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = startVal + (target - startVal) * eased;
        el.textContent = current.toFixed(target % 1 === 0 ? 0 : 1);

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = target.toFixed(target % 1 === 0 ? 0 : 1);
        }
      }

      requestAnimationFrame(update);
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) { observer.observe(el); });
  })();

  /* ==========================================================
     DYNAMIC FOOTER YEAR
     ========================================================== */
  (function initFooterYear() {
    const yearEl = $('#footer-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear().toString();
    }
  })();

})();
