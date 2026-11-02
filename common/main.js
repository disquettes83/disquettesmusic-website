// Shared behaviour for every page of the disquette•s website.
(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Mobile menu
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        const setMenuOpen = (open) => {
            navLinks.classList.toggle('active', open);
            menuToggle.setAttribute('aria-expanded', String(open));
        };

        menuToggle.addEventListener('click', () => {
            setMenuOpen(!navLinks.classList.contains('active'));
        });

        navLinks.addEventListener('click', (e) => {
            if (e.target.closest('a')) setMenuOpen(false);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                setMenuOpen(false);
                menuToggle.focus();
            }
        });
    }

    // Fixed navigation once the page is scrolled past the header's data-sticky-offset
    const header = document.getElementById('header');

    if (header) {
        const scrollThreshold = Number(header.dataset.stickyOffset) || 375;
        let isSticky = false;
        let ticking = false;

        const handleNavigation = () => {
            ticking = false;

            if (window.scrollY > scrollThreshold) {
                if (!isSticky) {
                    // Lock the header's height so the content below doesn't jump
                    // when its inner bar is taken out of the flow.
                    header.style.height = header.offsetHeight + 'px';
                    header.classList.add('sticky-nav');
                    isSticky = true;
                }
            } else if (isSticky) {
                header.classList.remove('sticky-nav');
                header.style.height = '';
                isSticky = false;
            }
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(handleNavigation);
            }
        }, { passive: true });

        handleNavigation();
    }

    // "View more reviews" toggle (collaborate page)
    const showMoreBtn = document.getElementById('view-more-testimonials');

    if (showMoreBtn) {
        const hiddenTestimonials = document.querySelectorAll('.hidden-testimonial');
        const timers = [];

        showMoreBtn.addEventListener('click', () => {
            const expand = showMoreBtn.getAttribute('aria-expanded') !== 'true';

            timers.splice(0).forEach(clearTimeout);
            hiddenTestimonials.forEach((testimonial, index) => {
                if (expand) {
                    // Staggered animation
                    timers.push(setTimeout(() => testimonial.classList.add('visible'), index * 150));
                } else {
                    testimonial.classList.remove('visible');
                }
            });

            showMoreBtn.textContent = expand ? 'View less' : 'View more reviews';
            showMoreBtn.setAttribute('aria-expanded', String(expand));
        });
    }

    // Reveal process steps once they reach 80% of the viewport height (collaborate page).
    // Steps already scrolled past are revealed too, so jumping down the page never leaves them hidden.
    let pendingSteps = Array.from(document.querySelectorAll('.process-step'));

    if (pendingSteps.length && !prefersReducedMotion) {
        let ticking = false;

        const revealSteps = () => {
            ticking = false;
            const limit = window.innerHeight * 0.8;

            pendingSteps = pendingSteps.filter((step) => {
                if (step.getBoundingClientRect().top < limit) {
                    step.classList.add('is-visible');
                    return false;
                }
                return true;
            });

            if (!pendingSteps.length) window.removeEventListener('scroll', onScroll);
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(revealSteps);
            }
        };

        pendingSteps.forEach((step) => step.classList.add('reveal'));
        window.addEventListener('scroll', onScroll, { passive: true });
        revealSteps();
    }
})();
