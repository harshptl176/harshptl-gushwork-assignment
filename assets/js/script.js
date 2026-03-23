document.addEventListener('DOMContentLoaded', () => {
    const navbarToggler = document.getElementById('navbarToggler');
    const navbarClose = document.getElementById('navbarClose');
    const navbarNav = document.getElementById('navbarNav');
    const navbarBackdrop = document.getElementById('navbarBackdrop');

    const openMenu = () => {
        navbarNav.classList.add('show');
        navbarBackdrop.classList.add('show');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        navbarNav.classList.remove('show');
        navbarBackdrop.classList.remove('show');
        document.body.style.overflow = '';
    };

    if (navbarToggler) {
        navbarToggler.addEventListener('click', openMenu);
    }

    if (navbarClose) {
        navbarClose.addEventListener('click', closeMenu);
    }

    if (navbarBackdrop) {
        navbarBackdrop.addEventListener('click', closeMenu);
    }

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const answer = question.nextElementSibling;

            const isActive = item.classList.contains('active');

            // Close all
            document.querySelectorAll('.faq-item').forEach(faqItem => {
                faqItem.classList.remove('active');
                faqItem.querySelector('.faq-answer').style.display = 'none';
            });

            // Toggle current
            if (!isActive) {
                item.classList.add('active');
                answer.style.display = 'block';
            }
        });
    });

    // Applications Carousel logic
    const track = document.getElementById('applications-track');
    if (track) {
        const scrollAmount = 350; // Approximates card width

        ['app-prev', 'app-prev-mob'].forEach(id => {
            const btn = document.getElementById(id);
            if (btn) {
                btn.addEventListener('click', () => {
                    track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
                });
            }
        });

        ['app-next', 'app-next-mob'].forEach(id => {
            const btn = document.getElementById(id);
            if (btn) {
                btn.addEventListener('click', () => {
                    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
                });
            }
        });
    }

    // Drag to scroll functionality for carousels
    function makeTrackDraggable(trackId) {
        const track = document.getElementById(trackId);
        if (!track) return;

        let isDown = false;
        let startX;
        let scrollLeft;

        track.addEventListener('mousedown', (e) => {
            isDown = true;
            track.style.cursor = 'grabbing';
            track.style.scrollSnapType = 'none'; // Disable snapping temporarily while dragging
            startX = e.pageX - track.offsetLeft;
            scrollLeft = track.scrollLeft;
        });

        track.addEventListener('mouseleave', () => {
            isDown = false;
            track.style.cursor = '';
            track.style.scrollSnapType = '';
        });

        track.addEventListener('mouseup', () => {
            isDown = false;
            track.style.cursor = '';
            track.style.scrollSnapType = '';
        });

        track.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - track.offsetLeft;
            const walk = (x - startX) * 1.5; // Drag speed multiplier
            track.scrollLeft = scrollLeft - walk;
        });
    }

    // Apply drag to both carousels
    makeTrackDraggable('applications-track');
    makeTrackDraggable('testimonials-track');

    // Mobile dropdown toggle
    const dropdownToggles = document.querySelectorAll('.dropdown .nav-link');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function (e) {
            if (window.innerWidth <= 800) {
                e.preventDefault();
                const menu = this.nextElementSibling;
                if (menu && menu.classList.contains('dropdown-menu')) {
                    menu.classList.toggle('active');
                }
            }
        });
    });

    // Sticky Header Scroll Logic
    const header = document.querySelector('header');
    let lastScrollY = window.pageYOffset;

    const updateHeader = () => {
        const currentScrollY = window.pageYOffset;

        // Add shadow when scrolled
        if (currentScrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }

        // Hide on scroll down, show on scroll up
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            // Scrolling down and passed 100px
            header.classList.add('header-hidden');
        } else {
            // Scrolling up
            header.classList.remove('header-hidden');
        }

        lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', updateHeader);
    
    // Initial check on load
    updateHeader();

    // Handle Resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 800) {
            closeMenu();
            // Ensure header is visible on desktop resize
            header.classList.remove('header-hidden');
        }
    });
});
