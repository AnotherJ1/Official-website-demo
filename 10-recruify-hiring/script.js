/**
 * Recruify — AI-Powered Hiring Automation
 * script.js
 *
 * Features:
 * 1. Mobile nav toggle (aria-expanded)
 * 2. FAQ accordion (keyboard accessible)
 * 3. Smooth in-page scroll
 * 4. Scroll-aware sticky header
 * 5. IntersectionObserver reveal-on-scroll
 * 6. Dynamic footer year
 */

(function () {
  'use strict';

  /* -------------------------------------------------------
     1. MOBILE NAV TOGGLE
  ------------------------------------------------------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isOpen);
      navLinks.classList.toggle('open');
      this.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    });
  }

  /* Close mobile nav on link click */
  if (navLinks) {
    navLinks.addEventListener('click', function (e) {
      const link = e.target.closest('a');
      if (link && navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-label', 'Open navigation menu');
      }
    });
  }

  /* Close mobile nav on Escape key */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks && navToggle) {
      const isOpen = navLinks.classList.contains('open');
      if (isOpen) {
        navToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-label', 'Open navigation menu');
        navToggle.focus();
      }
    }
  });

  /* -------------------------------------------------------
     2. FAQ ACCORDION (keyboard accessible)
  ------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const summary = item.querySelector('.faq-question');

    if (!summary) return;

    /* Sync aria-expanded with open state */
    function syncExpanded() {
      const isOpen = item.hasAttribute('open');
      summary.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    /* Initial sync */
    syncExpanded();

    /* Listen for toggle events (click, keyboard Enter/Space) */
    summary.addEventListener('click', function () {
      /* After the browser toggles the details element, sync */
      requestAnimationFrame(syncExpanded);
    });

    /* Handle keyboard: Enter and Space are built-in for <summary>,
       but we also handle them to keep aria-expanded in sync */
    summary.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        /* Let browser handle the toggle, then sync */
        requestAnimationFrame(syncExpanded);
      }
    });
  });

  /* -------------------------------------------------------
     3. SMOOTH IN-PAGE SCROLL
  ------------------------------------------------------- */
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });

    /* Set focus to the target for accessibility */
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  /* -------------------------------------------------------
     4. SCROLL-AWARE STICKY HEADER
  ------------------------------------------------------- */
  const header = document.querySelector('.site-header');

  if (header) {
    let ticking = false;

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          if (window.scrollY > 10) {
            header.classList.add('scrolled');
          } else {
            header.classList.remove('scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  /* -------------------------------------------------------
     5. INTERSECTION OBSERVER — REVEAL ON SCROLL
  ------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
      }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* -------------------------------------------------------
     6. DYNAMIC FOOTER YEAR
  ------------------------------------------------------- */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }

  /* -------------------------------------------------------
     7. STAT COUNTER ANIMATION
  ------------------------------------------------------- */
  const statNumbers = document.querySelectorAll('.stat-number');

  if (statNumbers.length > 0) {
    const statObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'), 10);
            if (isNaN(target)) return;

            animateCounter(el, target);
            statObserver.unobserve(el);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.1 }
    );

    statNumbers.forEach(function (el) {
      statObserver.observe(el);
    });
  }

  function animateCounter(el, target) {
    const duration = 1800; /* ms */
    const startTime = performance.now();
    const startValue = 0;

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      /* Ease-out cubic */
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + (target - startValue) * eased);

      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }

  /* -------------------------------------------------------
     8. FORM SUBMIT (no-op for static demo)
  ------------------------------------------------------- */
  const ctaForm = document.querySelector('.cta-form');
  if (ctaForm) {
    ctaForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]');
      if (email && email.value.trim()) {
        /* In production this would POST to an API. For demo, show a friendly message. */
        const btn = this.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Thanks! Check your inbox.';
        btn.disabled = true;
        email.value = '';
        setTimeout(function () {
          btn.textContent = originalText;
          btn.disabled = false;
        }, 3000);
      }
    });
  }

})();
