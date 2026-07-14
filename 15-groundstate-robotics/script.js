/* ============================================================
   Groundstate — Robotics Fleet Management Platform
   script.js
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  /* ---- Elements ---- */
  var header = document.getElementById("header");
  var navToggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");
  var faqItems = document.querySelectorAll(".faq__item");
  var revealEls = document.querySelectorAll(".reveal");
  var footerYear = document.getElementById("footer-year");

  /* ---- Dynamic footer year ---- */
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  /* ---- Mobile nav toggle ---- */
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true" ? false : true;
      navToggle.setAttribute("aria-expanded", expanded);
      navLinks.classList.toggle("header__links--open");
    });

    // Close nav on link click (mobile)
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("header__links--open");
      });
    });

    // Close nav on Escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navLinks.classList.contains("header__links--open")) {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("header__links--open");
        navToggle.focus();
      }
    });
  }

  /* ---- Scroll-aware sticky header ---- */
  function handleScroll() {
    if (window.scrollY > 10) {
      header.classList.add("header--scrolled");
    } else {
      header.classList.remove("header--scrolled");
    }
  }

  // Throttled scroll handler
  var scrollTicking = false;
  window.addEventListener("scroll", function () {
    if (!scrollTicking) {
      window.requestAnimationFrame(function () {
        handleScroll();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  });

  // Initial check
  handleScroll();

  /* ---- Smooth in-page scroll ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = this.getAttribute("href");
      if (targetId === "#") return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerH = header.offsetHeight;
        var targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerH - 16;
        window.scrollTo({
          top: targetPos,
          behavior: "smooth"
        });
        // Update URL without jump
        history.pushState(null, "", targetId);
      }
    });
  });

  /* ---- FAQ Accordion (keyboard accessible + aria-expanded sync) ---- */
  faqItems.forEach(function (item) {
    var summary = item.querySelector(".faq__question");
    if (!summary) return;

    // Sync aria-expanded on toggle (native click, programmatic)
    item.addEventListener("toggle", function () {
      item.setAttribute("aria-expanded", item.hasAttribute("open") ? "true" : "false");
    });

    // Enter and Space toggle
    summary.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        var isOpen = item.hasAttribute("open");
        if (isOpen) {
          item.removeAttribute("open");
        } else {
          item.setAttribute("open", "");
        }
        item.setAttribute("aria-expanded", !isOpen ? "true" : "false");
      }
    });
  });

  /* ---- IntersectionObserver: reveal on scroll ---- */
  // Respect reduced motion
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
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
    // Fallback: make all visible immediately
    revealEls.forEach(function (el) {
      el.classList.add("reveal--visible");
    });
  }

  /* ---- Console signature ---- */
  console.log(
    "%c Groundstate %c Robotics Fleet Management Platform ",
    "background:#ea580c;color:#fff;padding:4px 8px;font-weight:700;border-radius:4px 0 0 4px;",
    "background:#1c2127;color:#f1f5f9;padding:4px 8px;border-radius:0 4px 4px 0;"
  );
});
