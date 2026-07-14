/**
 * Payglide — script.js
 * Vanilla ES6: mobile nav, FAQ accordion, smooth scroll,
 * scroll-aware header, IntersectionObserver reveal, footer year.
 * No console errors.
 */
(function () {
  "use strict";

  /* ============================================================
     DOM References
     ============================================================ */
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.getElementById("nav-list");
  const faqItems = document.querySelectorAll(".faq-item");
  const revealEls = document.querySelectorAll(".reveal");
  const yearSpan = document.getElementById("footer-year");

  /* ============================================================
     Mobile Nav Toggle
     ============================================================ */
  if (navToggle && navList) {
    navToggle.addEventListener("click", function () {
      const expanded = this.getAttribute("aria-expanded") === "true";
      this.setAttribute("aria-expanded", !expanded);
      navList.classList.toggle("open");

      // Trap focus inside nav when open
      if (!expanded) {
        const firstLink = navList.querySelector(".nav-link");
        if (firstLink) firstLink.focus();
      }
    });

    // Close nav on Escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navList.classList.contains("open")) {
        navToggle.setAttribute("aria-expanded", "false");
        navList.classList.remove("open");
        navToggle.focus();
      }
    });

    // Close nav when a nav link is clicked
    navList.addEventListener("click", function (e) {
      const link = e.target.closest(".nav-link");
      if (link) {
        navToggle.setAttribute("aria-expanded", "false");
        navList.classList.remove("open");
      }
    });

    // Close nav on click outside
    document.addEventListener("click", function (e) {
      if (
        navList.classList.contains("open") &&
        !header.contains(e.target)
      ) {
        navToggle.setAttribute("aria-expanded", "false");
        navList.classList.remove("open");
      }
    });
  }

  /* ============================================================
     Scroll-Aware Sticky Header
     ============================================================ */
  let lastScrollY = 0;
  let ticking = false;

  function updateHeader() {
    const scrollY = window.scrollY;
    if (scrollY > 10) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    lastScrollY = scrollY;
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  });

  // Initial check
  updateHeader();

  /* ============================================================
     Smooth In-Page Scroll
     ============================================================ */
  document.addEventListener("click", function (e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute("href");
    if (targetId === "#" || targetId === "") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-height")) || 68;
    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });

    // Update focus for accessibility
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });

  /* ============================================================
     FAQ Accordion (Keyboard Accessible)
     ============================================================ */
  faqItems.forEach(function (item) {
    const summary = item.querySelector(".faq-question");

    if (!summary) return;

    // Sync aria-expanded when opened/closed
    item.addEventListener("toggle", function () {
      const isOpen = this.open;
      summary.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Keyboard: Enter/Space toggle (already native for <summary>, but
    // we add additional role-based a11y)
    summary.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        // Native <details> handles toggle; we just prevent page scroll on Space
        if (e.key === " ") {
          e.preventDefault();
        }
      }
    });

    // Close other open FAQs when one opens (accordion behavior)
    summary.addEventListener("click", function () {
      // If this item is being opened, close all others
      if (!item.open) {
        faqItems.forEach(function (other) {
          if (other !== item && other.open) {
            other.open = false;
            const otherSummary = other.querySelector(".faq-question");
            if (otherSummary) {
              otherSummary.setAttribute("aria-expanded", "false");
            }
          }
        });
      }
    });
  });

  /* ============================================================
     IntersectionObserver Reveal-on-Scroll
     ============================================================ */
  // Check reduced motion preference
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealEls.length > 0 && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // If reduced motion, reveal everything immediately
    revealEls.forEach(function (el) {
      el.classList.add("revealed");
    });
  }

  /* ============================================================
     Dynamic Footer Year
     ============================================================ */
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }

  /* ============================================================
     Stats Counter Animation (IntersectionObserver, once)
     ============================================================ */
  const statValues = document.querySelectorAll(".stat-value[data-target]");

  if (statValues.length > 0 && !prefersReducedMotion) {
    function animateStat(el) {
      const target = parseFloat(el.getAttribute("data-target"));
      const suffix = el.nextElementSibling
        ? el.nextElementSibling.textContent.trim()
        : "";
      const isDecimal = target % 1 !== 0;
      const duration = 1500;
      const start = performance.now();

      function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // ease-out quad
        const eased = 1 - (1 - progress) * (1 - progress);
        const current = eased * target;

        if (isDecimal) {
          el.textContent = current.toFixed(2);
        } else {
          el.textContent = Math.floor(current).toString();
        }

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target % 1 === 0 ? target.toFixed(0) : target.toFixed(2);
        }
      }

      requestAnimationFrame(step);
    }

    const statObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateStat(entry.target);
            statObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    statValues.forEach(function (el) {
      statObserver.observe(el);
    });
  } else if (statValues.length > 0) {
    // Show target values immediately if reduced motion
    statValues.forEach(function (el) {
      el.textContent = el.getAttribute("data-target");
    });
  }
})();
