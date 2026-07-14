/* ========================================
   Verdex — Site Interactions
   Fully vanilla ES6, no dependencies
   ======================================== */

(function () {
  'use strict';

  /* ---------------------------------------
     Helper: check reduced motion preference
  ----------------------------------------- */
  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------
     Dynamic Footer Year
  ----------------------------------------- */
  const yearSpan = document.getElementById('footer-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------
     Mobile Nav Toggle
  ----------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('open');
    });

    // Close mobile nav on link click
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('open');
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('open');
        navToggle.focus();
      }
    });
  }

  /* ---------------------------------------
     FAQ Accordion — keyboard accessibility
  ----------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const summary = item.querySelector('.faq-question');

    if (!summary) return;

    // Sync aria-expanded when toggled
    item.addEventListener('toggle', function () {
      const open = this.hasAttribute('open');
      summary.setAttribute('aria-expanded', String(open));
    });

    // Keyboard: Enter / Space toggle
    summary.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const open = !item.hasAttribute('open');
        if (open) {
          item.setAttribute('open', '');
        } else {
          item.removeAttribute('open');
        }
        summary.setAttribute('aria-expanded', String(open));
      }
    });

    // Initialize aria-expanded
    summary.setAttribute('aria-expanded', String(item.hasAttribute('open')));
  });

  /* ---------------------------------------
     Smooth In-Page Scroll
  ----------------------------------------- */
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const headerHeight = document.getElementById('site-header')
      ? document.getElementById('site-header').offsetHeight
      : 0;

    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;

    window.scrollTo({
      top: targetPosition,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    });
  });

  /* ---------------------------------------
     Scroll-Aware Sticky Header
  ----------------------------------------- */
  const header = document.getElementById('site-header');
  let lastScrollY = 0;

  if (header) {
    // Check initial scroll
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    }

    window.addEventListener('scroll', function () {
      const scrollY = window.scrollY;
      if (scrollY > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScrollY = scrollY;
    }, { passive: true });
  }

  /* ---------------------------------------
     IntersectionObserver — Reveal on Scroll
     Respects prefers-reduced-motion
  ----------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length) {
    // If user prefers reduced motion, show all immediately
    if (prefersReducedMotion()) {
      revealElements.forEach(function (el) {
        el.classList.add('visible');
      });
    } else {
      // Use IntersectionObserver
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      };

      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      revealElements.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

})();
