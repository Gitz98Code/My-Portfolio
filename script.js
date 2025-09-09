AOS.init({
    duration: 600,
    easing: 'ease-in-out',
    once: true
});

document.addEventListener('DOMContentLoaded', function () {
    const menuOpen = document.getElementById('menu-open');
    const menuClose = document.getElementById('menu-close');
    const navMenu = document.getElementById('nav-menu');

    // Toggle menu visibility
    function toggleMenu(open) {
        navMenu.classList.toggle('active', open);
        menuOpen.style.display = open ? 'none' : 'block';
        menuOpen.setAttribute('aria-expanded', open ? 'true' : 'false');
        (open ? menuClose : menuOpen).focus();
    }

    function updateMenuState() {
        if (window.innerWidth >= 600) {
            navMenu.classList.remove('active');
            menuOpen.style.display = 'none';
            menuOpen.setAttribute('aria-expanded', 'false');
        } else if (navMenu.classList.contains('active')) {
            menuOpen.style.display = 'none';
        } else {
            menuOpen.style.display = 'block';
        }
    }

    if (menuOpen && menuClose && navMenu) {
        updateMenuState();
        window.addEventListener('resize', debounce(updateMenuState, 100));
        menuOpen.addEventListener('click', () => toggleMenu(true));
        menuOpen.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMenu(true);
            }
        });
        menuClose.addEventListener('click', () => toggleMenu(false));
        menuClose.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMenu(false);
            }
        });

        document.querySelectorAll('nav ul li a').forEach(anchor => {
            anchor.addEventListener('click', function () {
                if (window.innerWidth < 600) toggleMenu(false);
            });
        });

        document.addEventListener('click', function (e) {
            if (!navMenu.classList.contains('active')) return;
            if (e.target.closest('#nav-menu') || e.target === menuOpen) return;
            toggleMenu(false);
        });
    }

    // Tabbed content
    const skillsTab = document.querySelector('#skills-tab');
    if (skillsTab) {
        skillsTab.checked = true;
        document.querySelector('#skills').classList.add('active');
        document.querySelector('#skills').setAttribute('aria-hidden', 'false');
    }

    document.querySelectorAll('input[name="tab"]').forEach(radio => {
        radio.addEventListener('change', function () {
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
                content.setAttribute('aria-hidden', 'true');
            });
            const targetContent = document.getElementById(this.id.replace('-tab', ''));
            if (targetContent) {
                targetContent.classList.add('active');
                targetContent.setAttribute('aria-hidden', 'false');
                targetContent.querySelector('h3')?.focus();
                AOS.refresh();
            }
            document.querySelectorAll('.tab-link').forEach(label => {
                label.setAttribute('aria-selected', 'false');
            });
            const targetLabel = document.querySelector(`label[for="${this.id}"]`);
            if (targetLabel) targetLabel.setAttribute('aria-selected', 'true');
        });
    });

    // Contact form
    const contactForm = document.querySelector('.contact-right form');
    const msg = document.getElementById('msg');
    const config = {
        formScriptURL: 'https://script.google.com/macros/s/AKfycbwQqTh--bNhxuMOT8nnspPleCc_7XN2WrsZHEh5eZue2DSQzZMkpBXK5LH2WJun9PYd/exec'
    };

    if (contactForm && msg) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = document.getElementById('email-input').value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                msg.textContent = 'Please enter a valid email address.';
                msg.style.color = '#ff0000';
                return;
            }
            fetch(config.formScriptURL, { method: 'POST', body: new FormData(contactForm) })
                .then(response => {
                    if (!response.ok) throw new Error('Network response was not ok');
                    msg.textContent = 'Message Sent Successfully.';
                    msg.style.color = '#61b752';
                    setTimeout(() => msg.textContent = '', 5000);
                    contactForm.reset();
                })
                .catch(error => {
                    msg.textContent = error.message.includes('Network')
                        ? 'Network error. Please check your connection.'
                        : 'Error sending message. Please try again.';
                    msg.style.color = '#ff0000';
                    console.error('Error!', error.message);
                });
        });
    }

    // Typing effect
    const roles = ['Backend Developer', 'Fullstack Developer'];
    let roleIndex = 0;
    let charIndex = 0;
    const typingSpeed = 150;
    const erasingSpeed = 100;
    const delayBetweenRoles = 1500;
    const animatedRole = document.getElementById('animated-role');

    function type() {
        if (charIndex < roles[roleIndex].length) {
            animatedRole.textContent += roles[roleIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, delayBetweenRoles);
        }
    }

    function erase() {
        if (charIndex > 0) {
            animatedRole.textContent = roles[roleIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(type, typingSpeed);
        }
    }

    if (animatedRole) type();

    // Animate skill bars
    const skillsSection = document.querySelector('#skills');
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            document.querySelectorAll('.skill-tags span[data-proficiency]').forEach(tag => {
                const proficiency = tag.getAttribute('data-proficiency');
                tag.style.setProperty('--progress-width', `${proficiency}%`);
            });
            observer.disconnect();
        }
    }, { threshold: 0.1 });
    observer.observe(skillsSection);

    // MOBILE TOUCH-HOVER SIMULATION
    if (/Mobi|Android/i.test(navigator.userAgent)) {
        const hoverElements = document.querySelectorAll(
            '.btn, .btn2, .social-icons a, .work, .skill-tags span, .services-list div'
        );

        let currentHover = null;

        document.addEventListener('touchmove', (e) => {
            const touch = e.touches[0];
            let el = document.elementFromPoint(touch.clientX, touch.clientY);
            el = el?.closest('.btn, .btn2, .social-icons a, .work, .skill-tags span, .services-list div');

            if (currentHover && currentHover !== el) {
                currentHover.classList.remove('touch-hover');
                currentHover = null;
            }

            if (el && !el.classList.contains('touch-hover')) {
                el.classList.add('touch-hover');
                currentHover = el;
            }
        }, { passive: true });

        ['touchend', 'touchcancel'].forEach(evt => {
            document.addEventListener(evt, () => {
                if (currentHover) {
                    currentHover.classList.remove('touch-hover');
                    currentHover = null;
                }
            }, { passive: true });
        });
    }
});

// THROTTLE FUNCTION
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

// DEBOUNCE FUNCTION
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
