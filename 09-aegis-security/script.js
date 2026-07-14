/* ============================================================
   AEGIS — AI-Powered Cyber Threat Detection & Autonomous Response
   script.js
   ============================================================ */

(function () {
  'use strict';

  /* -------------------------------------------------------
     1. FOOTER YEAR
  ------------------------------------------------------- */
  var yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* -------------------------------------------------------
     2. MOBILE NAV TOGGLE
  ------------------------------------------------------- */
  var toggleBtn = document.getElementById('mobile-nav-toggle');
  var mainNav = document.getElementById('main-nav');

  if (toggleBtn && mainNav) {
    toggleBtn.addEventListener('click', function () {
      var isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      var nextState = !isOpen;
      toggleBtn.setAttribute('aria-expanded', String(nextState));
      mainNav.classList.toggle('open', nextState);
    });

    // Close nav when any nav link is clicked
    var navLinks = mainNav.querySelectorAll('.nav-link');
    Array.prototype.forEach.call(navLinks, function (link) {
      link.addEventListener('click', function () {
        toggleBtn.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('open');
      });
    });

    // Close nav on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mainNav.classList.contains('open')) {
        toggleBtn.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('open');
        toggleBtn.focus();
      }
    });
  }

  /* -------------------------------------------------------
     3. FAQ ACCORDION (keyboard accessible)
  ------------------------------------------------------- */
  var faqItems = document.querySelectorAll('.faq-item');

  Array.prototype.forEach.call(faqItems, function (item) {
    var summary = item.querySelector('.faq-question');
    if (!summary) return;

    // Sync aria-expanded when toggled
    summary.addEventListener('click', function () {
      // The browser toggles the 'open' attribute on <details> after click
      // We track it synchronously
      var expanded = item.hasAttribute('open');
      summary.setAttribute('aria-expanded', String(expanded));
    });

    // Set initial state
    summary.setAttribute('aria-expanded', String(item.hasAttribute('open')));

    // Keyboard: Enter/Space toggle via summary's default behavior
    // Allow roving via Arrow Down/Up if desired; native Tab works fine
  });

  /* -------------------------------------------------------
     4. SMOOTH IN-PAGE SCROLL
  ------------------------------------------------------- */
  document.addEventListener('click', function (e) {
    var target = e.target.closest('a[href^="#"]');
    if (!target) return;

    var href = target.getAttribute('href');
    if (href === '#') return;

    var id = href.slice(1);
    var el = document.getElementById(id);
    if (!el) return;

    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* -------------------------------------------------------
     5. SCROLL-AWARE STICKY HEADER
  ------------------------------------------------------- */
  var header = document.getElementById('site-header');
  if (header) {
    var tickScheduled = false;

    function updateHeader() {
      tickScheduled = false;
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', function () {
      if (!tickScheduled) {
        tickScheduled = true;
        requestAnimationFrame(updateHeader);
      }
    }, { passive: true });

    // Check initial state
    updateHeader();
  }

  /* -------------------------------------------------------
     6. INTERSECTION OBSERVER — REVEAL ON SCROLL
  ------------------------------------------------------- */

  // Respect reduced-motion: observer is a no-op if user prefers reduced motion
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    var revealElements = document.querySelectorAll('.reveal');

    var observer = new IntersectionObserver(function (entries) {
      Array.prototype.forEach.call(entries, function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Optionally unobserve after revealing
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    Array.prototype.forEach.call(revealElements, function (el) {
      observer.observe(el);
    });
  } else {
    // If reduced motion or no IO support, reveal everything immediately
    var allReveal = document.querySelectorAll('.reveal');
    Array.prototype.forEach.call(allReveal, function (el) {
      el.classList.add('visible');
    });
  }

  /* -------------------------------------------------------
     7. METRICS COUNTER ANIMATION
  ------------------------------------------------------- */
  var metricValues = document.querySelectorAll('.metric-value');

  if (metricValues.length > 0 && 'IntersectionObserver' in window && !prefersReducedMotion) {
    var countingStarted = false;

    function animateMetrics() {
      if (countingStarted) return;
      countingStarted = true;

      Array.prototype.forEach.call(metricValues, function (el) {
        var target = parseFloat(el.getAttribute('data-target'));
        if (isNaN(target)) return;

        var current = 0;
        var duration = 2000; // ms
        var startTime = null;

        function step(timestamp) {
          if (!startTime) startTime = timestamp;
          var progress = Math.min((timestamp - startTime) / duration, 1);
          // Ease out cubic
          var eased = 1 - Math.pow(1 - progress, 3);
          var value = eased * target;

          // Format
          if (target % 1 !== 0) {
            // Decimal (e.g. 99.7%)
            el.textContent = value.toFixed(1);
          } else {
            // Integer
            el.textContent = Math.round(value);
          }

          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = target % 1 !== 0 ? target.toFixed(1) : Math.round(target);
          }
        }

        requestAnimationFrame(step);
      });
    }

    // Observe the metrics section
    var metricsSection = document.querySelector('.metrics-grid');
    if (metricsSection) {
      var metricsObserver = new IntersectionObserver(function (entries) {
        Array.prototype.forEach.call(entries, function (entry) {
          if (entry.isIntersecting) {
            animateMetrics();
            metricsObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });

      metricsObserver.observe(metricsSection);
    }
  } else {
    // Show final values immediately
    Array.prototype.forEach.call(metricValues, function (el) {
      var target = el.getAttribute('data-target');
      if (target) {
        el.textContent = target;
      }
    });
  }

  /* -------------------------------------------------------
     8. CONSOLE BRANDING (Easter egg — harmless)
  ------------------------------------------------------- */
  console.log(
    '%c Aegis Security ' +
    '%c AI-Powered Threat Detection & Autonomous Response ',
    'background:#dc2626;color:#fff;padding:6px 10px;font-weight:700;font-size:14px;border-radius:4px 0 0 4px;',
    'background:#111318;color:#e8eaed;padding:6px 10px;font-size:13px;border-radius:0 4px 4px 0;border:1px solid #2a2e35;'
  );

})();
