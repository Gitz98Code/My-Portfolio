AOS.init({
    duration: 600,
    easing: 'ease-in-out',
    once: true
});

document.addEventListener('DOMContentLoaded', function () {
    const menuOpen = document.getElementById('menu-open');
    const menuClose = document.getElementById('menu-close');
    const navMenu = document.getElementById('nav-menu');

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

        menuOpen.addEventListener('click', function () {
            navMenu.classList.add('active');
            menuOpen.style.display = 'none';
            menuOpen.setAttribute('aria-expanded', 'true');
            menuClose.focus();
        });

        menuOpen.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                navMenu.classList.add('active');
                menuOpen.style.display = 'none';
                menuOpen.setAttribute('aria-expanded', 'true');
                menuClose.focus();
            }
        });

        menuClose.addEventListener('click', function () {
            navMenu.classList.remove('active');
            menuOpen.style.display = 'block';
            menuOpen.setAttribute('aria-expanded', 'false');
            menuOpen.focus();
        });

        menuClose.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                navMenu.classList.remove('active');
                menuOpen.style.display = 'block';
                menuOpen.setAttribute('aria-expanded', 'false');
                menuOpen.focus();
            }
        });

        document.querySelectorAll('nav ul li a').forEach(anchor => {
            anchor.addEventListener('click', function () {
                if (window.innerWidth < 600) {
                    navMenu.classList.remove('active');
                    menuOpen.style.display = 'block';
                    menuOpen.setAttribute('aria-expanded', 'false');
                }
            });
        });

        document.addEventListener('click', function (e) {
            if (!navMenu.classList.contains('active')) return;
            if (e.target.closest('#nav-menu') || e.target === menuOpen) return;
            navMenu.classList.remove('active');
            if (window.innerWidth < 600) {
                menuOpen.style.display = 'block';
                menuOpen.setAttribute('aria-expanded', 'false');
            }
        });
    }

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
                AOS.refresh(); 
            }

            document.querySelectorAll('.tab-link').forEach(label => {
                label.setAttribute('aria-selected', 'false');
            });
            const targetLabel = document.querySelector(`label[for="${this.id}"]`);
            if (targetLabel) {
                targetLabel.setAttribute('aria-selected', 'true');
                targetLabel.focus();
            }
        });
    });

    const contactForm = document.querySelector('.contact-right form');
    const msg = document.getElementById('msg');
    const scriptURL = 'https://script.google.com/macros/s/AKfycbwQqTh--bNhxuMOT8nnspPleCc_7XN2WrsZHEh5eZue2DSQzZMkpBXK5LH2WJun9PYd/exec';

    if (contactForm && msg) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            fetch(scriptURL, { method: 'POST', body: new FormData(contactForm) })
                .then(response => {
                    msg.textContent = 'Message Sent Successfully.';
                    msg.style.color = '#61b752';
                    setTimeout(() => {
                        msg.textContent = '';
                    }, 5000);
                    contactForm.reset();
                })
                .catch(error => {
                    msg.textContent = 'Error sending message. Please try again.';
                    msg.style.color = '#ff0000';
                    console.error('Error!', error.message);
                });
        });
    }

    // Typing and deleting animation for role text 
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

    if (animatedRole) {
        type();
    }

    // Animate skill progress bars
    document.querySelectorAll('.skill-tags span[data-proficiency]').forEach(tag => {
        const proficiency = tag.getAttribute('data-proficiency');
        tag.style.setProperty('--progress-width', '0%');
        setTimeout(() => {
            tag.style.setProperty('--progress-width', `${proficiency}%`);
        }, 500);
    });
});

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