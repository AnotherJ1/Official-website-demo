/* ============================================================
   Cortex — Vector Database & AI Data Infrastructure
   script.js — Vanilla ES6
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  'use strict';

  // ----- ELEMENTS -----
  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mainNav = document.getElementById('main-nav');
  const faqQuestions = document.querySelectorAll('.faq-question');
  const codeTabs = document.querySelectorAll('.code-tab');
  const codePanels = document.querySelectorAll('.code-panel');
  const statValues = document.querySelectorAll('.stat-value');
  const reveals = document.querySelectorAll('.reveal');
  const footerYear = document.getElementById('footer-year');

  // ----- 1. FOOTER YEAR -----
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  // ----- 2. MOBILE NAV TOGGLE -----
  function toggleMobileNav(force) {
    const isOpen = typeof force === 'boolean' ? force : mobileToggle.getAttribute('aria-expanded') === 'false';
    mobileToggle.setAttribute('aria-expanded', isOpen);
    mobileToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mainNav.classList.toggle('open', isOpen);
    mobileOverlay.classList.toggle('open', isOpen);
    mobileOverlay.setAttribute('aria-hidden', !isOpen);
    mobileOverlay.toggleAttribute('inert', !isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  mobileToggle.addEventListener('click', function () {
    toggleMobileNav();
  });

  mobileOverlay.addEventListener('click', function () {
    toggleMobileNav(false);
  });

  // Close mobile nav on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mainNav.classList.contains('open')) {
      toggleMobileNav(false);
      mobileToggle.focus();
    }
  });

  // Close mobile nav on link click
  mainNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      toggleMobileNav(false);
    });
  });

  // ----- 3. SMOOTH IN-PAGE SCROLL -----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = header ? header.offsetHeight : 70;
        const targetTop = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: targetTop,
          behavior: 'smooth'
        });
        // Focus management for accessibility
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });
  });

  // ----- 4. SCROLL-AWARE STICKY HEADER -----
  function updateHeaderOnScroll() {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  // Throttled scroll handler
  let scrollTicking = false;
  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      window.requestAnimationFrame(function () {
        updateHeaderOnScroll();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  updateHeaderOnScroll();

  // ----- 5. FAQ ACCORDION -----
  faqQuestions.forEach(function (question) {
    question.addEventListener('click', function () {
      toggleFaqItem(this);
    });

    question.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFaqItem(this);
      }
    });
  });

  function toggleFaqItem(question) {
    const item = question.closest('.faq-item');
    const answer = document.getElementById(question.getAttribute('aria-controls'));
    const isOpen = question.getAttribute('aria-expanded') === 'true';

    // Close all other items
    faqQuestions.forEach(function (q) {
      const otherItem = q.closest('.faq-item');
      const otherAnswer = document.getElementById(q.getAttribute('aria-controls'));
      if (q !== question) {
        q.setAttribute('aria-expanded', 'false');
        otherItem.classList.remove('active');
        if (otherAnswer) {
          otherAnswer.hidden = true;
        }
      }
    });

    // Toggle this one
    question.setAttribute('aria-expanded', !isOpen);
    item.classList.toggle('active', !isOpen);
    if (answer) {
      answer.hidden = isOpen;
    }
  }

  // ----- 6. CODE TABS -----
  codeTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const lang = this.getAttribute('data-lang');
      // Deactivate all
      codeTabs.forEach(function (t) {
        t.setAttribute('aria-selected', 'false');
      });
      codePanels.forEach(function (p) {
        p.hidden = true;
      });
      // Activate selected
      this.setAttribute('aria-selected', 'true');
      const panel = document.getElementById('panel-' + lang);
      if (panel) {
        panel.hidden = false;
      }
    });
  });

  // ----- 7. INTERSECTION OBSERVER — REVEAL ON SCROLL -----
  if ('IntersectionObserver' in window) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve after reveal to save resources
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach(function (el) {
      if (prefersReducedMotion) {
        el.classList.add('visible');
      } else {
        observer.observe(el);
      }
    });
  } else {
    // Fallback: show everything
    reveals.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ----- 8. STAT COUNTER ANIMATION -----
  let statsAnimated = false;

  function animateStats() {
    if (statsAnimated) return;
    statsAnimated = true;

    statValues.forEach(function (stat) {
      const target = parseFloat(stat.getAttribute('data-target'));
      if (isNaN(target)) return;

      const suffix = stat.textContent.replace(/[\d.]/g, '').trim() || '';
      const duration = 2000;
      const startTime = performance.now();

      function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);

        // Format with 2 decimals if target has decimals
        if (target % 1 !== 0) {
          stat.textContent = current.toFixed(2) + suffix;
        } else {
          stat.textContent = current + suffix;
        }

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          // Final value
          if (target % 1 !== 0) {
            stat.textContent = target + suffix;
          } else {
            stat.textContent = target + suffix;
          }
        }
      }

      requestAnimationFrame(update);
    });
  }

  // Observe stats section for counter animation
  const statsSection = document.getElementById('stats');
  if (statsSection && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateStats();
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
  }

  // ----- 9. TOUCH / NO-JS FALLBACKS -----
  // Ensure FAQ panels start closed correctly
  faqQuestions.forEach(function (q) {
    if (q.getAttribute('aria-expanded') !== 'true') {
      const answer = document.getElementById(q.getAttribute('aria-controls'));
      if (answer) answer.hidden = true;
    }
  });

  console.log('Cortex site initialized.');
});
