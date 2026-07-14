/* ============================================================
   Helix — AI-Driven Drug Discovery Platform
   script.js — Production-ready
   ============================================================ */

(function () {
  "use strict";

  // ===== Mobile Nav Toggle =====
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const mobilePanel = document.getElementById("mobile-nav-panel");

  if (toggleBtn && mobilePanel) {
    toggleBtn.addEventListener("click", function () {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
      mobilePanel.classList.toggle("open");
      document.body.style.overflow = expanded ? "" : "hidden";
    });

    // Close mobile menu on link click
    mobilePanel.querySelectorAll(".mobile-nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        toggleBtn.setAttribute("aria-expanded", "false");
        mobilePanel.classList.remove("open");
        document.body.style.overflow = "";
      });
    });

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobilePanel.classList.contains("open")) {
        toggleBtn.setAttribute("aria-expanded", "false");
        mobilePanel.classList.remove("open");
        document.body.style.overflow = "";
        toggleBtn.focus();
      }
    });
  }

  // ===== FAQ Accordion =====
  var faqButtons = document.querySelectorAll(".faq-question");

  faqButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var answerId = btn.getAttribute("aria-controls");
      var answer = document.getElementById(answerId);

      // Close all others
      faqButtons.forEach(function (otherBtn) {
        var otherAnswerId = otherBtn.getAttribute("aria-controls");
        var otherAnswer = document.getElementById(otherAnswerId);
        if (otherBtn !== btn) {
          otherBtn.setAttribute("aria-expanded", "false");
          if (otherAnswer) {
            otherAnswer.classList.remove("open");
          }
        }
      });

      // Toggle this one
      btn.setAttribute("aria-expanded", String(!expanded));
      if (answer) {
        answer.classList.toggle("open");
      }
    });

    // Keyboard: Enter and Space
    btn.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        btn.click();
      }
    });
  });

  // ===== Smooth In-Page Scroll =====
  document.addEventListener("click", function (e) {
    var target = e.target.closest('a[href^="#"]');
    if (!target) return;

    var href = target.getAttribute("href");
    if (href === "#" || href === "") return;

    var section = document.querySelector(href);
    if (!section) return;

    e.preventDefault();

    var headerHeight = document.getElementById("site-header")
      ? document.getElementById("site-header").offsetHeight
      : 64;
    var targetPos = section.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;

    window.scrollTo({
      top: targetPos,
      behavior: "smooth",
    });

    // Update focus for accessibility
    section.setAttribute("tabindex", "-1");
    section.focus({ preventScroll: true });
  });

  // ===== Scroll-Aware Sticky Header =====
  var header = document.getElementById("site-header");
  var lastScrollY = 0;

  if (header) {
    // Initial check
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    }

    window.addEventListener(
      "scroll",
      function () {
        if (window.scrollY > 50) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
        lastScrollY = window.scrollY;
      },
      { passive: true }
    );
  }

  // ===== IntersectionObserver Reveal-On-Scroll =====
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    // Observe sections with reveal-section class
    document.querySelectorAll(".reveal-section").forEach(function (el) {
      revealObserver.observe(el);
    });

    // Observe individual items with reveal-item class
    document.querySelectorAll(".reveal-item").forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: reveal everything immediately
    document.querySelectorAll(".reveal-section, .reveal-item").forEach(function (el) {
      el.classList.add("reveal-visible");
    });
  }

  // ===== Animated Counter (Stats) =====
  var statNumbers = document.querySelectorAll(".stat-number");

  if (statNumbers.length > 0 && "IntersectionObserver" in window && !prefersReducedMotion) {
    var counted = false;

    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !counted) {
            counted = true;
            animateCounters();
            counterObserver.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    var statsSection = document.querySelector(".stats");
    if (statsSection) {
      counterObserver.observe(statsSection);
    }

    function animateCounters() {
      statNumbers.forEach(function (el) {
        var target = parseInt(el.getAttribute("data-target"), 10);
        if (isNaN(target)) return;

        var duration = Math.min(2000, 20 + target * 2);
        var startTime = null;

        function step(timestamp) {
          if (!startTime) startTime = timestamp;
          var progress = Math.min(1, (timestamp - startTime) / duration);
          // Ease out
          var eased = 1 - Math.pow(1 - progress, 3);
          var current = Math.floor(eased * target);

          // For large numbers, format with commas
          if (target >= 1000) {
            el.textContent = current.toLocaleString();
          } else {
            el.textContent = current;
          }

          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = target.toLocaleString();
          }
        }

        requestAnimationFrame(step);
      });
    }
  } else {
    // Fallback: show target values immediately
    statNumbers.forEach(function (el) {
      var target = el.getAttribute("data-target");
      if (target) el.textContent = parseInt(target, 10).toLocaleString();
    });
  }

  // ===== Dynamic Footer Year =====
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }

  // ===== Console greeting (non-essential) =====
  console.log(
    "%c Helix %c AI-Driven Drug Discovery Platform ",
    "background:#2563eb;color:#fff;padding:4px 8px;border-radius:4px 0 0 4px;font-weight:bold;font-size:14px;",
    "background:#101a33;color:#fff;padding:4px 8px;border-radius:0 4px 4px 0;font-size:14px;"
  );
})();
