/**
 * Orbital — Geospatial Intelligence Website
 * Vanilla ES6 — no dependencies, no console errors.
 */
(function () {
  "use strict";

  /* =============================================
     1. MOBILE NAV TOGGLE (aria-expanded)
     ============================================= */
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const expanded = this.getAttribute("aria-expanded") === "true";
      this.setAttribute("aria-expanded", String(!expanded));
      navMenu.classList.toggle("open");
    });

    // Close on link click (mobile)
    navMenu.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("open");
      });
    });

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (
        e.key === "Escape" &&
        navToggle.getAttribute("aria-expanded") === "true"
      ) {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("open");
        navToggle.focus();
      }
    });
  }

  /* =============================================
     2. FAQ ACCORDION (keyboard accessible)
     ============================================= */
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(function (item) {
    const summary = item.querySelector(".faq-question");

    if (!summary) return;

    // Sync aria-expanded with open/close
    function syncAria() {
      summary.setAttribute(
        "aria-expanded",
        String(item.hasAttribute("open"))
      );
    }

    // Toggle on Enter/Space
    summary.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (item.hasAttribute("open")) {
          item.removeAttribute("open");
        } else {
          item.setAttribute("open", "");
        }
        syncAria();
      }
    });

    // Toggle on click
    summary.addEventListener("click", function (e) {
      // details element handles toggle natively, but we need syncAria
      // Use requestAnimationFrame to read state after native toggle
      requestAnimationFrame(syncAria);
    });

    // Initial state
    syncAria();
  });

  /* =============================================
     3. SMOOTH IN-PAGE SCROLL
     ============================================= */
  document.addEventListener("click", function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link) return;

    var targetId = link.getAttribute("href");
    if (targetId === "#") return;

    var target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    var headerOffset = 72;
    var targetTop =
      target.getBoundingClientRect().top + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: targetTop,
      behavior: "smooth",
    });

    // Close mobile nav if open
    if (navToggle && navToggle.getAttribute("aria-expanded") === "true") {
      navToggle.setAttribute("aria-expanded", "false");
      navMenu.classList.remove("open");
    }
  });

  /* =============================================
     4. SCROLL-AWARE STICKY HEADER
     ============================================= */
  var header = document.querySelector(".site-header");
  var scrollThreshold = 50;

  function updateHeader() {
    if (window.pageYOffset > scrollThreshold) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  // Throttled scroll listener
  var scrollTimer = null;
  window.addEventListener(
    "scroll",
    function () {
      if (scrollTimer) return;
      scrollTimer = setTimeout(function () {
        updateHeader();
        scrollTimer = null;
      }, 50);
    },
    { passive: true }
  );

  // Check initial state
  updateHeader();

  /* =============================================
     5. INTERSECTION OBSERVER — REVEAL ON SCROLL
     ============================================= */
  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    document.querySelectorAll(".reveal").forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: make all visible immediately
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("visible");
    });
  }

  /* =============================================
     6. COUNTER ANIMATION (stats)
     ============================================= */
  var statValues = document.querySelectorAll(".stat-value[data-count]");

  if (statValues.length && "IntersectionObserver" in window && !reduceMotion) {
    var counted = new Set();

    var countObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !counted.has(entry.target)) {
            counted.add(entry.target);
            animateCounter(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    statValues.forEach(function (el) {
      countObserver.observe(el);
    });
  } else {
    statValues.forEach(function (el) {
      el.textContent = el.getAttribute("data-count");
    });
  }

  function animateCounter(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var duration = 1800;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out quad
      var eased = 1 - (1 - progress) * (1 - progress);
      var current = eased * target;

      // Format: if target is decimal, show one decimal place
      if (target % 1 !== 0) {
        el.textContent = current.toFixed(1);
      } else {
        el.textContent = Math.round(current);
      }

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target % 1 !== 0 ? target.toFixed(1) : target;
      }
    }

    requestAnimationFrame(step);
  }

  /* =============================================
     7. DYNAMIC FOOTER YEAR
     ============================================= */
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
})();
