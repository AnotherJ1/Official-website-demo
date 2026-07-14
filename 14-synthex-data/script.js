/**
 * Synthex — Scripts
 * Vanilla ES6 — no dependencies.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* =============================================
     1. MOBILE NAV TOGGLE
     ============================================= */
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !expanded);
      navMenu.setAttribute('aria-hidden', expanded);
    });

    // Close nav on link click (mobile)
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.setAttribute('aria-hidden', 'true');
      });
    });

    // Close nav on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.setAttribute('aria-hidden', 'true');
        navToggle.focus();
      }
    });
  }

  /* =============================================
     2. FAQ ACCORDION
     ============================================= */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove('active');
          const otherBtn = other.querySelector('.faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle this item
      if (isActive) {
        item.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });

    // Keyboard: Enter/Space handled by native button
  });

  /* =============================================
     3. SMOOTH IN-PAGE SCROLL
     ============================================= */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      // Focus the target for accessibility
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  /* =============================================
     4. SCROLL-AWARE STICKY HEADER
     ============================================= */
  const header = document.querySelector('.site-header');
  let lastScrollY = 0;

  if (header) {
    const checkScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScrollY = scrollY;
    };

    // Throttle via passive scroll listener
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            checkScroll();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );

    // Check initial state
    checkScroll();
  }

  /* =============================================
     5. INTERSECTION OBSERVER — REVEAL ON SCROLL
     ============================================= */
  const revealElements = document.querySelectorAll('[data-reveal]');

  // Check if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (revealElements.length > 0 && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    // If reduced motion, reveal everything immediately
    revealElements.forEach((el) => el.classList.add('revealed'));
  }

  /* =============================================
     6. ANIMATED STAT COUNTERS
     ============================================= */
  const statValues = document.querySelectorAll('[data-count]');

  if (statValues.length > 0 && !prefersReducedMotion) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-count'), 10);
            const duration = 2000;
            const startTime = performance.now();

            const animate = (currentTime) => {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              // Ease out cubic
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.floor(eased * target);
              el.textContent = current;

              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                el.textContent = target;
              }
            };

            requestAnimationFrame(animate);
            counterObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );

    statValues.forEach((el) => counterObserver.observe(el));
  } else {
    statValues.forEach((el) => {
      el.textContent = el.getAttribute('data-count');
    });
  }

  /* =============================================
     7. DYNAMIC FOOTER YEAR
     ============================================= */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }

  /* =============================================
     8. CTA FORM HANDLING (no-op, no console errors)
     ============================================= */
  const ctaForm = document.querySelector('.cta-form');
  if (ctaForm) {
    ctaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('cta-email');
      if (input && input.value.trim()) {
        // Placeholder: In production, POST to API
        const btn = ctaForm.querySelector('.cta-submit');
        if (btn) {
          const original = btn.textContent;
          btn.textContent = 'You\'re on the list!';
          btn.disabled = true;
          setTimeout(() => {
            btn.textContent = original;
            btn.disabled = false;
            input.value = '';
          }, 3000);
        }
      }
    });
  }

  console.log('Synthex site initialized');
});
