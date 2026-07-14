/* =============================================
   Trellis — Sales AI Website Script
   Vanilla ES6, no dependencies
   ============================================= */

'use strict';

document.addEventListener('DOMContentLoaded', function () {

  // ---------- Footer Year ----------
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }

  // ---------- Mobile Nav Toggle ----------
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('open');
      document.body.style.overflow = expanded ? '' : 'hidden';
    });

    // Close nav on link click
    navMenu.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close nav on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
        navToggle.focus();
      }
    });
  }

  // ---------- FAQ Accordion ----------
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const parent = this.closest('.faq-item');
      if (!parent) return;

      const isActive = parent.classList.contains('active');

      // Close all other open FAQ items
      faqQuestions.forEach(function (otherBtn) {
        const otherParent = otherBtn.closest('.faq-item');
        if (otherParent && otherParent !== parent) {
          otherParent.classList.remove('active');
          otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle this one
      if (isActive) {
        parent.classList.remove('active');
        this.setAttribute('aria-expanded', 'false');
      } else {
        parent.classList.add('active');
        this.setAttribute('aria-expanded', 'true');
      }
    });

    // Keyboard: Enter and Space
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  });

  // ---------- Smooth Scroll ----------
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 72;
      const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerH;

      window.scrollTo({
        top: targetPos,
        behavior: 'smooth'
      });

      // Focus the target for accessibility
      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: true });
    });
  });

  // ---------- Scroll-Aware Sticky Header ----------
  const header = document.querySelector('.site-header');
  let lastScroll = 0;

  if (header) {
    window.addEventListener('scroll', function () {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = currentScroll;
    }, { passive: true });
  }

  // ---------- IntersectionObserver Reveal ----------
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealTargets = document.querySelectorAll(
      '.feature-card, .step, .testimonial-card, .pricing-card, .stat-item, .deep-dive-content, .deep-dive-visual'
    );

    revealTargets.forEach(function (el) {
      el.classList.add('reveal');
    });

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // If reduced motion or no IO, just ensure visibility
    document.querySelectorAll('.feature-card, .step, .testimonial-card, .pricing-card, .stat-item, .deep-dive-content, .deep-dive-visual')
      .forEach(function (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
  }

  console.log('Trellis site initialized successfully.');
});
