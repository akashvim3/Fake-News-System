// =====================================================
// LEGAL PAGES NAVIGATION
// =====================================================

'use strict';

document.addEventListener('DOMContentLoaded', () => {
    initLegalNavigation();
    initSmoothScrolling();
});

// ===== LEGAL NAVIGATION HIGHLIGHTING =====
function initLegalNavigation() {
    const navLinks = document.querySelectorAll('.legal-nav a');
    const sections = document.querySelectorAll('.legal-section');

    if (navLinks.length === 0 || sections.length === 0) return;

    // Highlight current section on scroll
    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ===== SMOOTH SCROLLING FOR SECTION LINKS =====
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.legal-nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 100;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}
