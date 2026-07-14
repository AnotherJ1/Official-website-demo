/* ============================================================
   Atlas Ops — Revenue Operations Platform
   script.js
   Vanilla JS — zero dependencies
   ============================================================ */

(function () {
  'use strict';

  /**
   * Safe query selector helper — never throws.
   * Returns null if element doesn't exist.
   */
  function qs(selector, context) {
    try {
      return (context || document).querySelector(selector);
    } catch (_) {
      return null;
    }
  }

  function qsa(selector, context) {
    try {
      return Array.from((context || document).querySelectorAll(selector));
    } catch (_) {
      return [];
    }
  }

  // ---------------------------------------------------------
  // 1. MOBILE NAV TOGGLE
  // ---------------------------------------------------------
  (function initMobileNav() {
    var toggle = qs('.nav-toggle');
    var navList = qs('.nav-list');
    if (!toggle || !navList) return;

    function syncState(expanded) {
      navList.classList.toggle('active', expanded);
      toggle.setAttribute('aria-expanded', String(expanded));
    }

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      syncState(!isOpen);
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        syncState(false);
        toggle.focus();
      }
    });

    // Close on click outside
    document.addEventListener('click', function (e) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      var header = qs('.header-inner');
      if (header && !header.contains(e.target)) {
        syncState(false);
      }
    });

    // Close nav when a nav link is clicked
    qsa('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        syncState(false);
      });
    });
  })();

  // ---------------------------------------------------------
  // 2. FAQ ACCORDION — keyboard & aria-expanded sync
  // ---------------------------------------------------------
  (function initFAQ() {
    var items = qsa('.faq-item');
    if (!items.length) return;

    items.forEach(function (item) {
      var summary = qs('.faq-question', item);
      if (!summary) return;

      // Sync aria-expanded on toggle
      item.addEventListener('toggle', function () {
        summary.setAttribute('aria-expanded', String(item.open));
      });

      // Keyboard: Enter/Space toggle the details
      summary.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.open = !item.open;
          summary.setAttribute('aria-expanded', String(item.open));
        }
      });

      // Ensure initial state
      summary.setAttribute('aria-expanded', item.open ? 'true' : 'false');
    });
  })();

  // ---------------------------------------------------------
  // 3. SMOOTH SCROLL (respects reduced-motion)
  // ---------------------------------------------------------
  (function initSmoothScroll() {
    var prefersReducedMotion = false;
    try {
      prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) { /* ignore */ }

    qsa('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId;
        try {
          targetId = anchor.getAttribute('href');
        } catch (_) { return; }
        if (!targetId || targetId === '#' || targetId === '#!') return;

        var target;
        try {
          target = document.querySelector(targetId);
        } catch (_) { return; }
        if (!target) return;

        e.preventDefault();

        var headerOffset = 80;
        try {
          var header = qs('.site-header');
          if (header) {
            headerOffset = header.offsetHeight + 16;
          }
        } catch (_) { /* use default */ }

        var targetPosition;
        try {
          targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        } catch (_) { return; }

        if (prefersReducedMotion) {
          window.scrollTo(0, targetPosition);
        } else {
          try {
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          } catch (_) {
            window.scrollTo(0, targetPosition);
          }
        }

        // Focus management
        try {
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        } catch (_) { /* ignore */ }
      });
    });
  })();

  // ---------------------------------------------------------
  // 4. SCROLL-AWARE STICKY HEADER
  // ---------------------------------------------------------
  (function initScrollHeader() {
    var header = qs('.site-header');
    if (!header) return;

    var ticking = false;

    function updateHeader() {
      var scrollY = window.pageYOffset || document.documentElement.scrollTop;
      header.classList.toggle('scrolled', scrollY > 50);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateHeader);
      }
    }, { passive: true });

    // Check initial state
    updateHeader();
  })();

  // ---------------------------------------------------------
  // 5. INTERSECTION OBSERVER — REVEAL ANIMATIONS
  // ---------------------------------------------------------
  (function initRevealAnimations() {
    var elements = qsa('.reveal');
    if (!elements.length) return;

    var prefersReducedMotion = false;
    try {
      prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) { /* ignore */ }

    if (prefersReducedMotion) {
      // Show all immediately
      elements.forEach(function (el) {
        el.setAttribute('data-reveal', 'true');
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    var observer;
    try {
      observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.setAttribute('data-reveal', 'true');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.15,
          rootMargin: '0px 0px -60px 0px'
        }
      );
    } catch (_) {
      // IntersectionObserver not supported — show all
      elements.forEach(function (el) {
        el.setAttribute('data-reveal', 'true');
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    elements.forEach(function (el) {
      observer.observe(el);
    });
  })();

  // ---------------------------------------------------------
  // 6. ANIMATED STAT COUNTERS
  // ---------------------------------------------------------
  (function initStatCounters() {
    var statEls = qsa('.stat-value');
    if (!statEls.length) return;

    var prefersReducedMotion = false;
    try {
      prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) { /* ignore */ }

    var observer;
    try {
      observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
    } catch (_) {
      // Fallback — just show the numbers
      statEls.forEach(function (el) {
        var target = parseFloat(el.getAttribute('data-target')) || 0;
        el.textContent = formatCounterValue(target, el.getAttribute('data-decimal'));
      });
      return;
    }

    function formatCounterValue(value, decimalAttr) {
      var decimals = parseInt(decimalAttr, 10) || 0;
      // If decimal attr is "1" or higher, use toFixed
      if (decimalAttr === '1' || decimalAttr === '2' || decimalAttr === '3') {
        return parseFloat(value).toFixed(decimals);
      }
      // Otherwise integer
      return Math.round(value).toString();
    }

    function animateCounter(el) {
      var target = parseFloat(el.getAttribute('data-target')) || 0;
      var decimalAttr = el.getAttribute('data-decimal') || '0';
      var decimals = parseInt(decimalAttr, 10) || 0;
      var duration = 2000;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        // Ease out cubic
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = target * eased;

        if (decimals > 0) {
          el.textContent = current.toFixed(decimals);
        } else {
          el.textContent = Math.round(current).toString();
        }

        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = formatCounterValue(target, decimalAttr);
        }
      }

      window.requestAnimationFrame(step);
    }

    // Observe all stat elements
    statEls.forEach(function (el) {
      observer.observe(el);
    });

    // Also trigger count if stat is inside a reveal — Interception handles it
    // but we need to make sure the counter observer fires after reveal visibility
  })();

  // ---------------------------------------------------------
  // 7. FOOTER DYNAMIC YEAR
  // ---------------------------------------------------------
  (function initFooterYear() {
    var yearEl = qs('#footer-year');
    if (!yearEl) return;
    yearEl.textContent = new Date().getFullYear().toString();
  })();

  // ---------------------------------------------------------
  // 8. CTA FORM — client-side validation
  // ---------------------------------------------------------
  (function initCTAForm() {
    var form = qs('.cta-form');
    if (!form) return;

    var input = qs('.cta-input', form);
    if (!input) return;

    // Remove any existing error on input
    input.addEventListener('input', function () {
      input.removeAttribute('aria-invalid');
      var error = qs('.cta-error', form);
      if (error) error.remove();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Remove old error/success
      qsa('.cta-error, .cta-success', form).forEach(function (el) { el.remove(); });

      var email = (input.value || '').trim();
      if (!email) {
        input.setAttribute('aria-invalid', 'true');
        var err = document.createElement('span');
        err.className = 'cta-error';
        err.textContent = 'Please enter your email address.';
        form.appendChild(err);
        input.focus();
        return;
      }

      // Simple email regex
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        input.setAttribute('aria-invalid', 'true');
        var err2 = document.createElement('span');
        err2.className = 'cta-error';
        err2.textContent = 'Please enter a valid email address.';
        form.appendChild(err2);
        input.focus();
        return;
      }

      // Success
      var success = document.createElement('p');
      success.className = 'cta-success';
      success.textContent = 'You\'ve been added to the waitlist. We\'ll be in touch!';
      success.setAttribute('role', 'status');
      form.innerHTML = '';
      form.appendChild(success);
    });
  })();

})();
