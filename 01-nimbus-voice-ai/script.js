/* ============================================================
   NIMBUS — AI Voice Agents for Customer Support
   script.js
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ----- ELEMENTS ----- */
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('mobile-nav-toggle');
  const siteNav = document.getElementById('site-nav');
  const navLinks = siteNav.querySelectorAll('.nav-link');
  const faqItems = document.querySelectorAll('.faq-item');
  const ctaForm = document.querySelector('.cta-form');
  const footerYear = document.getElementById('footer-year');

  /* ============================================================
     1. MOBILE NAV TOGGLE
     ============================================================ */
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isOpen);
      siteNav.classList.toggle('open');
    });

    // Close nav when a link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('open');
      });
    });

    // Close nav on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && siteNav.classList.contains('open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('open');
        navToggle.focus();
      }
    });

    // Trap focus inside mobile nav when open
    siteNav.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || !siteNav.classList.contains('open')) return;
      const focusable = siteNav.querySelectorAll('a[href]');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  /* ============================================================
     2. FAQ ACCORDION — keyboard accessible
     ============================================================ */
  faqItems.forEach((item) => {
    const summary = item.querySelector('.faq-question');

    summary.addEventListener('click', (e) => {
      e.preventDefault();
      const isOpen = item.hasAttribute('open');
      // Toggle this item
      if (isOpen) {
        item.removeAttribute('open');
        summary.setAttribute('aria-expanded', 'false');
      } else {
        item.setAttribute('open', '');
        summary.setAttribute('aria-expanded', 'true');
      }
    });

    // Keyboard: Enter or Space to toggle
    summary.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        summary.click();
      }
    });

    // Ensure initial aria-expanded
    summary.setAttribute('aria-expanded', item.hasAttribute('open') ? 'true' : 'false');
  });

  /* ============================================================
     3. SMOOTH IN-PAGE SCROLL
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
      const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: targetPos,
        behavior: 'smooth',
      });

      // Update URL hash without scrolling
      history.pushState(null, '', targetId);
    });
  });

  /* ============================================================
     4. SCROLL-AWARE HEADER
     ============================================================ */
  let lastScrollY = 0;
  let ticking = false;

  const updateHeader = () => {
    const scrollY = window.pageYOffset;
    if (scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScrollY = scrollY;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });

  // Initial check
  updateHeader();

  /* ============================================================
     5. INTERSECTION OBSERVER — reveal on scroll
     ============================================================ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    document.querySelectorAll('.reveal').forEach((el) => {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: reveal everything immediately
    document.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('revealed');
    });
  }

  /* ============================================================
     6. CTA FORM — simple validation / prevent default
     ============================================================ */
  if (ctaForm) {
    ctaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = ctaForm.querySelector('.cta-input');
      const email = input.value.trim();
      if (!email) {
        input.style.borderColor = '#ef4444';
        input.focus();
        return;
      }
      // Basic email validation
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        input.style.borderColor = '#ef4444';
        input.focus();
        return;
      }
      input.style.borderColor = '';
      // In production, this would POST to an API
      ctaForm.innerHTML = '<p style="color:#22c55e;font-weight:600;font-size:16px;">Thanks! We\'ll be in touch soon.</p>';
    });

    // Reset error state on input
    ctaForm.querySelector('.cta-input').addEventListener('input', (e) => {
      e.target.style.borderColor = '';
    });
  }

  /* ============================================================
     7. DYNAMIC FOOTER YEAR
     ============================================================ */
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  /* ============================================================
     8. CLOSE MOBILE NAV ON RESIZE ABOVE BREAKPOINT
     ============================================================ */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth > 768 && siteNav.classList.contains('open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('open');
      }
    }, 200);
  }, { passive: true });

  console.log('Nimbus site initialized successfully.');
});
