/**
 * Vitalis — script.js
 * Core interactivity: mobile nav, FAQ accordion, smooth scroll,
 * scroll-aware header, IntersectionObserver reveals, stats counter, footer year.
 * No external dependencies. No console errors.
 */

(function () {
  "use strict";

  /* ============================
     DOM Ready
     ============================ */
  document.addEventListener("DOMContentLoaded", function () {

    /* ---------- Footer year ---------- */
    var yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear().toString();
    }

    /* ---------- Mobile nav toggle ---------- */
    var toggleBtn = document.querySelector(".nav-toggle");
    var navMenu = document.getElementById("nav-menu");
    var navLinks = navMenu ? navMenu.querySelectorAll("a") : [];

    if (toggleBtn && navMenu) {
      toggleBtn.addEventListener("click", function () {
        var expanded = toggleBtn.getAttribute("aria-expanded") === "true";
        toggleBtn.setAttribute("aria-expanded", String(!expanded));
        navMenu.classList.toggle("open");
      });

      // Close nav on link click (mobile)
      navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          toggleBtn.setAttribute("aria-expanded", "false");
          navMenu.classList.remove("open");
        });
      });

      // Close nav on Escape key
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && navMenu.classList.contains("open")) {
          toggleBtn.setAttribute("aria-expanded", "false");
          navMenu.classList.remove("open");
          toggleBtn.focus();
        }
      });
    }

    /* ---------- FAQ Accordion ---------- */
    var faqButtons = document.querySelectorAll(".faq-question");

    faqButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var expanded = btn.getAttribute("aria-expanded") === "true";
        var answerId = btn.getAttribute("aria-controls");
        var answer = document.getElementById(answerId);

        // Close all other open FAQs
        faqButtons.forEach(function (otherBtn) {
          if (otherBtn !== btn) {
            var otherExpanded = otherBtn.getAttribute("aria-expanded") === "true";
            if (otherExpanded) {
              otherBtn.setAttribute("aria-expanded", "false");
              var otherAnswerId = otherBtn.getAttribute("aria-controls");
              var otherAnswer = document.getElementById(otherAnswerId);
              if (otherAnswer) {
                otherAnswer.hidden = true;
              }
            }
          }
        });

        // Toggle this one
        btn.setAttribute("aria-expanded", String(!expanded));
        if (answer) {
          answer.hidden = expanded;
        }
      });

      // Keyboard: Enter/Space triggers click
      btn.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          btn.click();
        }
      });
    });

    /* ---------- Smooth scroll for anchor links ---------- */
    document.addEventListener("click", function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var targetId = link.getAttribute("href");
      if (targetId === "#" || !targetId) return;
      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      var headerHeight = getHeaderHeight();
      var targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: targetPos,
        behavior: "smooth"
      });

      // Update focus for screen readers
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });

    /* ---------- Scroll-aware sticky header ---------- */
    var header = document.querySelector(".site-header");
    var lastScrollY = 0;

    if (header) {
      window.addEventListener(
        "scroll",
        function () {
          var scrollY = window.pageYOffset;
          if (scrollY > 20) {
            header.classList.add("scrolled");
          } else {
            header.classList.remove("scrolled");
          }
          lastScrollY = scrollY;
        },
        { passive: true }
      );
    }

    /* ---------- IntersectionObserver reveals ---------- */
    var revealEls = document.querySelectorAll(".reveal");
    var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (revealEls.length && !prefersReducedMotion) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: "0px 0px -40px 0px"
        }
      );

      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      // If reduced motion or no elements, reveal immediately
      revealEls.forEach(function (el) {
        el.classList.add("visible");
      });
    }

    /* ---------- Stats counter animation ---------- */
    var statValues = document.querySelectorAll(".stat-value[data-count]");
    if (statValues.length && !prefersReducedMotion) {
      var statObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var el = entry.target;
              var target = parseFloat(el.getAttribute("data-count"));
              var isDecimal = target % 1 !== 0;
              var duration = 1500;
              var startTime = null;

              function animate(timestamp) {
                if (!startTime) startTime = timestamp;
                var progress = Math.min((timestamp - startTime) / duration, 1);
                // ease-out
                var eased = 1 - Math.pow(1 - progress, 3);
                var current = eased * target;

                if (isDecimal) {
                  el.textContent = current.toFixed(1);
                } else {
                  el.textContent = Math.round(current).toString();
                }

                if (progress < 1) {
                  requestAnimationFrame(animate);
                } else {
                  if (isDecimal) {
                    el.textContent = target.toFixed(1);
                  } else {
                    el.textContent = Math.round(target).toString();
                  }
                }
              }

              // Add trailing "+" for non-decimal numbers over 100
              statObserver.unobserve(el);
              requestAnimationFrame(animate);
            }
          });
        },
        { threshold: 0.5 }
      );

      statValues.forEach(function (el) {
        statObserver.observe(el);
      });
    } else {
      // Set static values if reduced motion
      statValues.forEach(function (el) {
        el.textContent = el.getAttribute("data-count");
      });
    }
  });

  /* ---------- Helper ---------- */
  function getHeaderHeight() {
    var header = document.querySelector(".site-header");
    return header ? header.offsetHeight : 72;
  }
})();
