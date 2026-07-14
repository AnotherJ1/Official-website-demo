/* ==========================================================
   Draftloop — script.js
   Vanilla ES6: mobile nav, FAQ accordion, smooth scroll,
   scroll-aware header, reveal-on-scroll, dynamic year
   ========================================================== */

(function () {
  'use strict';

  /* ---------- DYNAMIC FOOTER YEAR ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- MOBILE NAV TOGGLE ---------- */
  const toggleBtn = document.getElementById('mobile-toggle');
  const mainNav = document.getElementById('main-nav');

  if (toggleBtn && mainNav) {
    toggleBtn.addEventListener('click', function () {
      const isOpen = mainNav.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', isOpen);
      toggleBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      // prevent body scroll when nav is open
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close nav when a nav link is clicked
    mainNav.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', 'Open menu');
        document.body.style.overflow = '';
      });
    });

    // Close nav on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mainNav.classList.contains('open')) {
        mainNav.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', 'Open menu');
        document.body.style.overflow = '';
      }
    });
  }

  /* ---------- FAQ ACCORDION (keyboard accessible) ---------- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const summary = item.querySelector('.faq-question');

    if (!summary) return;

    // Sync aria-expanded with open/close
    function syncAria() {
      summary.setAttribute('aria-expanded', item.open);
    }

    // Initial sync
    syncAria();

    summary.addEventListener('click', function (e) {
      e.preventDefault();
      const isOpening = !item.open;
      // Close all other items
      faqItems.forEach(function (other) {
        if (other !== item && other.open) {
          other.open = false;
          const otherSummary = other.querySelector('.faq-question');
          if (otherSummary) {
            otherSummary.setAttribute('aria-expanded', 'false');
          }
        }
      });
      item.open = isOpening;
      syncAria();
    });

    // Keyboard: Enter/Space on summary
    summary.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        summary.click();
      }
    });
  });

  /* ---------- SMOOTH IN-PAGE SCROLL ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = parseInt(getComputedStyle(document.documentElement).scrollPaddingTop, 10) || 68;
        const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ---------- SCROLL-AWARE STICKY HEADER ---------- */
  const header = document.getElementById('site-header');

  if (header) {
    const scrollThreshold = 50;

    function handleScroll() {
      if (window.pageYOffset > scrollThreshold) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Throttled scroll handler
    let ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    // Check initial state
    handleScroll();
  }

  /* ---------- INTERSECTION OBSERVER: REVEAL ON SCROLL ---------- */
  const revealElements = document.querySelectorAll('.reveal');

  // Respect reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (revealElements.length && !prefersReducedMotion) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else if (prefersReducedMotion) {
    // Show everything immediately if user prefers reduced motion
    revealElements.forEach(function (el) {
      el.classList.add('revealed');
    });
  }

  /* ---------- STAT COUNTER ANIMATION ---------- */
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');

  if (statNumbers.length && !prefersReducedMotion) {
    const counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'), 10);
          const duration = 2000; // ms
          const startTime = performance.now();

          function animateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);

            // For large numbers, add commas
            el.textContent = target > 999 && current < target
              ? current.toLocaleString()
              : progress < 1 ? current : target.toLocaleString();

            if (progress < 1) {
              requestAnimationFrame(animateCounter);
            } else {
              el.textContent = target.toLocaleString();
            }
          }

          requestAnimationFrame(animateCounter);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(function (el) {
      counterObserver.observe(el);
    });
  } else if (prefersReducedMotion) {
    statNumbers.forEach(function (el) {
      el.textContent = parseInt(el.getAttribute('data-count'), 10).toLocaleString();
    });
  }

})();
