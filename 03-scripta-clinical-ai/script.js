/* =========================================================
   Scripta — Ambient AI Clinical Documentation Scribe
   script.js
   ========================================================= */

(function () {
  'use strict';

  /* ------------------------------------------------
     1. Mobile Nav Toggle
  ------------------------------------------------ */
  const toggleBtn = document.getElementById('mobile-nav-toggle');
  const mainNav = document.getElementById('main-nav');

  if (toggleBtn && mainNav) {
    toggleBtn.addEventListener('click', function () {
      const isOpen = this.getAttribute('aria-expanded') === 'true';
      const newState = !isOpen;

      this.setAttribute('aria-expanded', String(newState));
      mainNav.classList.toggle('open', newState);

      // Toggle visibility of menu / close icons
      const menuIcon = this.querySelector('.menu-icon');
      const closeIcon = this.querySelector('.close-icon');
      if (menuIcon) menuIcon.hidden = newState;
      if (closeIcon) closeIcon.hidden = !newState;

      // Update aria-label
      this.setAttribute(
        'aria-label',
        newState ? 'Close navigation menu' : 'Open navigation menu'
      );
    });

    // Close mobile nav when a nav link is clicked
    mainNav.addEventListener('click', function (e) {
      const link = e.target.closest('.nav-link');
      if (link) {
        toggleBtn.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('open');
        const menuIcon = toggleBtn.querySelector('.menu-icon');
        const closeIcon = toggleBtn.querySelector('.close-icon');
        if (menuIcon) menuIcon.hidden = false;
        if (closeIcon) closeIcon.hidden = true;
        toggleBtn.setAttribute('aria-label', 'Open navigation menu');
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mainNav.classList.contains('open')) {
        toggleBtn.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('open');
        const menuIcon = toggleBtn.querySelector('.menu-icon');
        const closeIcon = toggleBtn.querySelector('.close-icon');
        if (menuIcon) menuIcon.hidden = false;
        if (closeIcon) closeIcon.hidden = true;
        toggleBtn.setAttribute('aria-label', 'Open navigation menu');
        toggleBtn.focus();
      }
    });
  }

  /* ------------------------------------------------
     2. FAQ Accordion (keyboard accessible)
  ------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const button = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (!button || !answer) return;

    button.addEventListener('click', function () {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';

      // Close all other items
      faqItems.forEach(function (other) {
        const otherBtn = other.querySelector('.faq-question');
        const otherAnswer = other.querySelector('.faq-answer');
        if (otherBtn && otherAnswer && otherBtn !== button) {
          otherBtn.setAttribute('aria-expanded', 'false');
          otherAnswer.hidden = true;
        }
      });

      // Toggle current
      this.setAttribute('aria-expanded', String(!isExpanded));
      answer.hidden = isExpanded;
    });

    // Enter and Space keys work natively on buttons, but ensure it's clearly a button
    button.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const allButtons = Array.from(
          document.querySelectorAll('.faq-question')
        );
        const idx = allButtons.indexOf(this);
        let target;
        if (e.key === 'ArrowDown') {
          target = allButtons[Math.min(idx + 1, allButtons.length - 1)];
        } else {
          target = allButtons[Math.max(idx - 1, 0)];
        }
        if (target) target.focus();
      }
    });
  });

  /* ------------------------------------------------
     3. Smooth In-Page Scroll
  ------------------------------------------------ */
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const headerHeight = getComputedStyle(document.documentElement).getPropertyValue('--header-height').trim();
    const offset = parseInt(headerHeight, 10) || 72;

    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });

    // Update URL hash without causing a jump
    history.pushState(null, '', targetId);
  });

  /* ------------------------------------------------
     4. Scroll-Aware Sticky Header
  ------------------------------------------------ */
  const header = document.getElementById('site-header');

  if (header) {
    let ticking = false;

    function updateHeader() {
      header.classList.toggle('scrolled', window.scrollY > 20);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    });

    // Check initial scroll position
    updateHeader();
  }

  /* ------------------------------------------------
     5. IntersectionObserver Reveal-on-Scroll
  ------------------------------------------------ */

  // Check if user prefers reduced motion
  let prefersReducedMotion = false;
  if (window.matchMedia) {
    prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Listen for changes
    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', function (e) {
      prefersReducedMotion = e.matches;
    });
  }

  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    // If reduced motion is preferred, reveal all immediately
    if (prefersReducedMotion) {
      revealElements.forEach(function (el) {
        el.classList.add('visible');
      });
    } else {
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
          threshold: 0.1,
          rootMargin: '0px 0px -40px 0px',
        }
      );

      revealElements.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  /* ------------------------------------------------
     6. Animated Counter (Stats Section)
  ------------------------------------------------ */
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  if (statNumbers.length > 0 && !prefersReducedMotion) {
    const counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.getAttribute('data-target'));
            const decimal = target % 1 !== 0;
            const duration = 1800;
            const startTime = performance.now();

            function animate(currentTime) {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              // Ease out cubic
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = eased * target;

              el.textContent = decimal
                ? current.toFixed(1)
                : Math.floor(current).toString();

              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                el.textContent = decimal ? target.toFixed(1) : target.toString();
              }
            }

            requestAnimationFrame(animate);
            counterObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach(function (el) {
      counterObserver.observe(el);
    });
  } else if (statNumbers.length > 0) {
    // Reduced motion: show final values immediately
    statNumbers.forEach(function (el) {
      el.textContent = el.getAttribute('data-target');
    });
  }

  /* ------------------------------------------------
     7. Dynamic Footer Year
  ------------------------------------------------ */
  const yearSpan = document.getElementById('footer-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }

})();
