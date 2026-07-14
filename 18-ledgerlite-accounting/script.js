/* ========================================================================
   Ledgerlite — Fully Static Marketing Site
   script.js
   ======================================================================== */

(function () {
    'use strict';

    // ------------------------------------------------------------------
    // DOM references — guard all queries
    // ------------------------------------------------------------------
    const header = document.querySelector('.site-header');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileNav = document.getElementById('mobile-menu');
    const faqItems = document.querySelectorAll('.faq-item');
    const revealElements = document.querySelectorAll('.reveal');
    const statNumbers = document.querySelectorAll('.stat-number');
    const yearEl = document.getElementById('footer-year');
    const allLinks = document.querySelectorAll('a[href^="#"]');

    let statCounted = false;

    // ------------------------------------------------------------------
    // 1. Mobile nav toggle
    // ------------------------------------------------------------------
    if (mobileToggle && mobileNav) {
        function setNavState(expanded) {
            mobileToggle.setAttribute('aria-expanded', String(expanded));
            if (expanded) {
                mobileNav.removeAttribute('hidden');
                document.body.style.overflow = 'hidden';
            } else {
                mobileNav.setAttribute('hidden', '');
                document.body.style.overflow = '';
            }
        }

        mobileToggle.addEventListener('click', function () {
            const expanded = this.getAttribute('aria-expanded') === 'true';
            setNavState(!expanded);
        });

        // Close mobile nav on Escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && mobileToggle.getAttribute('aria-expanded') === 'true') {
                setNavState(false);
                mobileToggle.focus();
            }
        });

        // Close mobile nav when a link inside it is clicked
        mobileNav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                setNavState(false);
            });
        });
    }

    // ------------------------------------------------------------------
    // 2. FAQ accordion — keyboard support + ARIA sync
    // ------------------------------------------------------------------
    faqItems.forEach(function (item) {
        const summary = item.querySelector('.faq-question');

        if (!summary) return;

        // Sync aria-expanded with open/close state
        function syncAria() {
            const isOpen = item.hasAttribute('open');
            summary.setAttribute('aria-expanded', String(isOpen));
        }

        // Toggle handler
        summary.addEventListener('click', function (e) {
            e.preventDefault();
            const isOpen = item.hasAttribute('open');
            if (isOpen) {
                item.removeAttribute('open');
            } else {
                item.setAttribute('open', '');
            }
            syncAria();
        });

        // Keyboard: Enter / Space
        summary.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                summary.click();
            }
        });

        // Set initial state (closed by default)
        if (!item.hasAttribute('open')) {
            summary.setAttribute('aria-expanded', 'false');
        } else {
            summary.setAttribute('aria-expanded', 'true');
        }
    });

    // ------------------------------------------------------------------
    // 3. Smooth scroll — respects reduced motion
    // ------------------------------------------------------------------
    function prefersReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    allLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            const headerOffset = header ? header.offsetHeight : 72;
            const targetTop = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;

            if (prefersReducedMotion()) {
                window.scrollTo({ top: targetTop });
            } else {
                window.scrollTo({
                    top: targetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ------------------------------------------------------------------
    // 4. Scroll-aware sticky header
    // ------------------------------------------------------------------
    if (header) {
        function updateHeader() {
            if (window.scrollY > 20) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Throttled scroll listener
        let ticking = false;
        window.addEventListener('scroll', function () {
            if (!ticking) {
                window.requestAnimationFrame(function () {
                    updateHeader();
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Check initial state
        updateHeader();
    }

    // ------------------------------------------------------------------
    // 5. IntersectionObserver — reveal animations
    // ------------------------------------------------------------------
    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(function (el) {
            revealObserver.observe(el);
        });
    } else {
        // Fallback: show all if observer not supported
        revealElements.forEach(function (el) {
            el.classList.add('revealed');
        });
    }

    // ------------------------------------------------------------------
    // 6. Animated stat counters
    // ------------------------------------------------------------------
    function animateCounter(el, target, precision) {
        const duration = 2000; // ms
        const startTime = performance.now();
        const startVal = 0;

        function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentVal = startVal + (target - startVal) * eased;

            el.textContent = currentVal.toFixed(precision);

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                el.textContent = target.toFixed(precision);
            }
        }

        window.requestAnimationFrame(step);
    }

    function shouldCountStats() {
        if (statNumbers.length === 0) return false;
        if (statCounted) return false;

        // Check if any stat is in viewport
        const rect = statNumbers[0].getBoundingClientRect();
        const winHeight = window.innerHeight || document.documentElement.clientHeight;
        return rect.top < winHeight - 50;
    }

    function triggerStatCount() {
        if (statCounted) return;
        if (!shouldCountStats()) return;

        statCounted = true;

        statNumbers.forEach(function (el) {
            const rawTarget = el.getAttribute('data-target');
            const precision = parseInt(el.getAttribute('data-precision') || '0', 10);
            const target = parseFloat(rawTarget);

            if (isNaN(target)) return;

            animateCounter(el, target, precision);
        });
    }

    // Use IntersectionObserver for stat counters if available
    if ('IntersectionObserver' in window && statNumbers.length > 0) {
        const statsSection = document.querySelector('.stats');
        if (statsSection) {
            const statsObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting && !statCounted) {
                        triggerStatCount();
                        statsObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });

            statsObserver.observe(statsSection);
        }
    }

    // Fallback: trigger on scroll if observer not available
    if (!('IntersectionObserver' in window) || !document.querySelector('.stats')) {
        window.addEventListener('scroll', function () {
            triggerStatCount();
        });
        // Also check on load
        window.addEventListener('load', function () {
            triggerStatCount();
        });
        triggerStatCount();
    }

    // ------------------------------------------------------------------
    // 7. Dynamic footer year
    // ------------------------------------------------------------------
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear().toString();
    }

    // ------------------------------------------------------------------
    // 8. Post-load reveal re-check (handles edge cases)
    // ------------------------------------------------------------------
    window.addEventListener('load', function () {
        // If any reveal elements are already in view, reveal them
        if ('IntersectionObserver' in window) {
            revealElements.forEach(function (el) {
                const rect = el.getBoundingClientRect();
                const winHeight = window.innerHeight || document.documentElement.clientHeight;
                if (rect.top < winHeight - 60 && !el.classList.contains('revealed')) {
                    el.classList.add('revealed');
                }
            });
        }
    });

})();