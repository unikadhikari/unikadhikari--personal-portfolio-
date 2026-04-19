document.addEventListener('DOMContentLoaded', () => {
    /* --- Loader --- */
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 800);
    });

    /* --- Theme Toggle --- */
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check saved theme
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.replace('light-theme', 'dark-theme');
        themeIcon.className = 'fas fa-sun';
    }

    themeToggle.addEventListener('click', () => {
        if (document.body.classList.contains('light-theme')) {
            document.body.classList.replace('light-theme', 'dark-theme');
            themeIcon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.replace('dark-theme', 'light-theme');
            themeIcon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'light');
        }
    });

    /* --- Navbar Scroll Effects --- */
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');
    const scrollProgress = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const screenHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / screenHeight) * 100;

        // Sticky Navbar
        if (scrollTop > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }

        // Back to Top
        if (scrollTop > 500) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }

        // Scroll Progress
        scrollProgress.style.width = progress + '%';

        // Scroll Active Link
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');

        sections.forEach(section => {
            const top = window.scrollY;
            const offset = section.offsetTop - 150;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (top >= offset && top < offset + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href').includes(id)) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    /* --- Mobile Menu --- */
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const sidebar = document.querySelector('.sidebar');
    const sidebarClose = document.querySelector('.sidebar-close');
    const sidebarLinks = document.querySelectorAll('.sidebar-links a');

    menuBtn.addEventListener('click', () => {
        sidebar.classList.add('active');
    });

    sidebarClose.addEventListener('click', () => {
        sidebar.classList.remove('active');
    });

    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            sidebar.classList.remove('active');
        });
    });

    /* --- Typing Animation --- */
    const typingText = "Student | Aspiring Web Developer";
    const typingSpan = document.getElementById('typing');
    let charIndex = 0;

    function typeEffect() {
        if (charIndex < typingText.length) {
            typingSpan.textContent += typingText.charAt(charIndex);
            charIndex++;
            setTimeout(typeEffect, 100);
        }
    }
    // Start typing after loader
    setTimeout(typeEffect, 2000);

    /* --- Intersection Observer for Scroll Reveals --- */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active-reveal');
                
                // If it's a progress bar, animate it
                if (entry.target.classList.contains('skill-card')) {
                    const bar = entry.target.querySelector('.progress-bar');
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width;
                }
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-top, .reveal-left, .reveal-right, .reveal-scale, .skill-card');
    revealElements.forEach(el => revealObserver.observe(el));

    /* --- Smooth Scrolling for Navigation --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = 70;
                const position = targetElement.offsetTop - navHeight;
                window.scrollTo({
                    top: position,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* --- Form Submission (Simulation) --- */
    const contactForm = document.getElementById('portfolio-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('.btn-submit');
            const originalText = btn.textContent;
            
            btn.textContent = 'Sending...';
            btn.style.opacity = '0.7';
            btn.disabled = true;

            // Simulate server delay
            setTimeout(() => {
                btn.textContent = 'Message Sent!';
                btn.style.background = '#4ade80'; // Success Green
                btn.style.color = '#fff';
                btn.style.opacity = '1';
                contactForm.reset();
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = '#ffd100'; // Reset to Yellow
                    btn.style.color = '#000';
                    btn.disabled = false;
                }, 4000);
            }, 1500);
        });
    }
});
