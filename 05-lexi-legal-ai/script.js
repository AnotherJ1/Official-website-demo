/**
 * Lexi — AI Contract Review & Legal Analysis
 * Script: Mobile nav, FAQ accordion, smooth scroll, scroll header,
 *         IntersectionObserver reveal, live year.
 * No external dependencies.
 */
(function () {
    'use strict';

    /* ------------------------------------------------------------------ */
    /*  1. Mobile nav toggle                                               */
    /* ------------------------------------------------------------------ */
    const navToggle = document.getElementById('nav-toggle');
    const primaryNav = document.getElementById('primary-nav');

    if (navToggle && primaryNav) {
        navToggle.addEventListener('click', function () {
            const expanded = this.getAttribute('aria-expanded') === 'true';
            const newState = !expanded;
            this.setAttribute('aria-expanded', newState);
            primaryNav.classList.toggle('open', newState);
        });

        // Close nav when a link is clicked (mobile)
        primaryNav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navToggle.setAttribute('aria-expanded', 'false');
                primaryNav.classList.remove('open');
            });
        });

        // Close nav on Escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && primaryNav.classList.contains('open')) {
                navToggle.setAttribute('aria-expanded', 'false');
                primaryNav.classList.remove('open');
                navToggle.focus();
            }
        });
    }

    /* ------------------------------------------------------------------ */
    /*  2. FAQ accordion (keyboard accessible)                            */
    /* ------------------------------------------------------------------ */
    document.querySelectorAll('.faq-question').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const expanded = this.getAttribute('aria-expanded') === 'true';
            const answerId = this.getAttribute('aria-controls');
            const answer = document.getElementById(answerId);

            if (!answer) return;

            // Close all other FAQ items
            document.querySelectorAll('.faq-question').forEach(function (other) {
                if (other !== btn) {
                    other.setAttribute('aria-expanded', 'false');
                    const otherAnswerId = other.getAttribute('aria-controls');
                    const otherAnswer = document.getElementById(otherAnswerId);
                    if (otherAnswer) {
                        otherAnswer.classList.remove('open');
                        otherAnswer.hidden = true;
                    }
                }
            });

            // Toggle this one
            const newState = !expanded;
            this.setAttribute('aria-expanded', newState);
            answer.hidden = !newState;
            answer.classList.toggle('open', newState);
        });

        // Keyboard: Enter and Space open/close
        btn.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    /* ------------------------------------------------------------------ */
    /*  3. Smooth scroll for in-page links                                 */
    /* ------------------------------------------------------------------ */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = parseInt(getComputedStyle(document.documentElement).scrollPaddingTop, 10) || 68;
                const rect = target.getBoundingClientRect();
                const top = rect.top + window.pageYOffset - headerOffset;
                const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });

                // Focus the target for accessibility
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            }
        });
    });

    /* ------------------------------------------------------------------ */
    /*  4. Scroll-aware sticky header                                     */
    /* ------------------------------------------------------------------ */
    const header = document.getElementById('site-header');
    let scrollTicking = false;

    function updateHeaderScroll() {
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        scrollTicking = false;
    }

    window.addEventListener('scroll', function () {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateHeaderScroll);
            scrollTicking = true;
        }
    }, { passive: true });

    // Initial check
    updateHeaderScroll();

    /* ------------------------------------------------------------------ */
    /*  5. IntersectionObserver reveal-on-scroll                           */
    /* ------------------------------------------------------------------ */

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && window.IntersectionObserver) {
        const revealElements = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        // Either reduced motion or no IO support — show everything immediately
        document.querySelectorAll('.reveal').forEach(function (el) {
            el.classList.add('visible');
        });
    }

    /* ------------------------------------------------------------------ */
    /*  6. Animated stat counters                                         */
    /* ------------------------------------------------------------------ */
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');

    if (statNumbers.length && window.IntersectionObserver) {
        const statObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const raw = el.getAttribute('data-count');
                    const target = parseFloat(raw);
                    const decimals = raw.indexOf('.') !== -1 ? 1 : 0;
                    animateCounter(el, target, decimals);
                    statObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(function (el) {
            statObserver.observe(el);
        });
    } else {
        // Fallback: show target values immediately
        statNumbers.forEach(function (el) {
            el.textContent = el.getAttribute('data-count');
        });
    }

    function animateCounter(el, target, decimals) {
        const duration = 1200; // ms
        const start = performance.now();

        function step(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out quad
            const eased = 1 - (1 - progress) * (1 - progress);
            const current = eased * target;
            el.textContent = decimals > 0 ? current.toFixed(decimals) : Math.round(current);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                el.textContent = target.toFixed(decimals);
            }
        }

        window.requestAnimationFrame(step);
    }

    /* ------------------------------------------------------------------ */
    /*  7. Dynamic footer year                                            */
    /* ------------------------------------------------------------------ */
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

})();
