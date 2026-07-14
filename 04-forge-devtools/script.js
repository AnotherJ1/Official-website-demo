/* =============================================================
   Forge — script.js
   ============================================================= */

(function () {
  'use strict';

  // ----- DOM refs -----
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.mobile-nav-toggle');
  const navList = document.getElementById('nav-list');
  const faqItems = document.querySelectorAll('.faq-item');
  const revealTargets = document.querySelectorAll('.reveal');
  const footerYear = document.getElementById('footer-year');
  const ctaForm = document.querySelector('.cta-form');

  // ----- Mobile Nav Toggle -----
  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isOpen);
      navList.classList.toggle('open');
      document.body.classList.toggle('nav-open');
    });

    // Close mobile nav on link click
    navList.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        navList.classList.remove('open');
        document.body.classList.remove('nav-open');
      });
    });

    // Close mobile nav on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        navToggle.setAttribute('aria-expanded', 'false');
        navList.classList.remove('open');
        document.body.classList.remove('nav-open');
      }
    });
  }

  // ----- Scroll-Aware Sticky Header -----
  function handleHeaderScroll() {
    if (header) {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // ----- Smooth In-Page Scroll -----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ----- FAQ Accordion (Keyboard Accessible) -----
  faqItems.forEach(function (item) {
    const summary = item.querySelector('.faq-question');
    if (!summary) return;

    // Keep ARIA in sync
    function syncAria() {
      const isOpen = item.hasAttribute('open');
      summary.setAttribute('aria-expanded', isOpen);
    }

    // <details> fires a toggle event natively
    item.addEventListener('toggle', syncAria);

    // Ensure initial state
    syncAria();

    // Keyboard: Enter/Space toggle (handled by browser for <summary> but
    // we add an extra guard for custom interactions)
    summary.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        // Browser handles the toggle — just prevent scroll on Space
        if (e.key === ' ') {
          e.preventDefault();
        }
      }
    });
  });

  // ----- IntersectionObserver Reveal-on-Scroll -----
  function setupRevealObserver() {
    // If reduced motion is preferred, reveal everything immediately
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      revealTargets.forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    if (!('IntersectionObserver' in window)) {
      revealTargets.forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Add .reveal class to elements we want to animate
  document.querySelectorAll(
    '.bento-card, .step, .deep-dive-card, .testimonial-card, .pricing-card, .faq-item, .stat-item'
  ).forEach(function (el) {
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal');
    }
  });

  setupRevealObserver();

  // ----- Dynamic Footer Year -----
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear().toString();
  }

  // ----- CTA Form Handler (no remote post, just demo) -----
  if (ctaForm) {
    ctaForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var emailInput = this.querySelector('input[type="email"]');
      if (emailInput && emailInput.value.trim()) {
        // In production this would POST to an API
        var btn = this.querySelector('button[type="submit"]');
        var originalText = btn.textContent;
        btn.textContent = 'You\'re on the list!';
        btn.disabled = true;
        emailInput.value = '';
        setTimeout(function () {
          btn.textContent = originalText;
          btn.disabled = false;
        }, 3000);
      }
    });
  }

  // ----- Stat Counter Animation -----
  function animateStats() {
    var statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var target = parseInt(el.getAttribute('data-target'), 10);
            if (isNaN(target)) return;

            var duration = 2000;
            var start = performance.now();

            function step(now) {
              var elapsed = now - start;
              var progress = Math.min(elapsed / duration, 1);
              // Ease-out cubic
              var eased = 1 - Math.pow(1 - progress, 3);
              var current = Math.round(eased * target);
              el.textContent = current.toLocaleString();

              if (progress < 1) {
                requestAnimationFrame(step);
              } else {
                el.textContent = target.toLocaleString();
              }
            }

            requestAnimationFrame(step);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach(function (el) {
      observer.observe(el);
    });
  }

  animateStats();

})();
