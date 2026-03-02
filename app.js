// ========================
// PRELOADER
// ========================
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        preloader.classList.add('hidden');

        setTimeout(() => {
            ScrollTrigger.refresh(true);
        }, 400);

        startHeroAnimations();
    }, 1500);
});

// ========================
// GSAP + SCROLLTRIGGER INIT
// ========================
gsap.registerPlugin(ScrollTrigger);

// ========================
// HERO ANIMATIONS
// ========================
function startHeroAnimations() {
    // Title words slide up
    gsap.to('.hero-title .word', {
        y: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.1
    });

    // Badge fades in
    gsap.to('.hero-badge', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: 0.4,
        ease: 'power3.out'
    });

    // Role line fades in
    gsap.to('.hero-role', {
        opacity: 1,
        duration: 0.7,
        delay: 0.6,
        ease: 'power3.out'
    });

    // Description
    gsap.to('.hero-description', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: 0.75,
        ease: 'power3.out'
    });

    // CTA buttons
    gsap.to('.hero-cta', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: 0.9,
        ease: 'power3.out'
    });

    // Stats
    gsap.to('.hero-stats', {
        opacity: 1,
        duration: 0.8,
        delay: 1.1,
        ease: 'power3.out'
    });

    // Photo
    gsap.from('.hero-photo-wrap', {
        opacity: 0,
        scale: 0.95,
        duration: 1,
        delay: 0.5,
        ease: 'power3.out'
    });

    gsap.from('.photo-badge', {
        opacity: 0,
        x: 15,
        duration: 0.7,
        delay: 1.1,
        stagger: 0.15,
        ease: 'power3.out'
    });

    animateCounters();
}

// ---------- Counter Animation ----------
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2200;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
}

// ---------- Navbar Scroll ----------
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
    updateActiveNav();
});

function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        const sectionHeight = section.offsetHeight;
        const scrollPos = window.pageYOffset;

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`.nav-link[data-section="${section.id}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    });
}

// ---------- Mobile Menu ----------
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const mobileLinks = document.querySelectorAll('.mobile-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ---------- Skill Bars ----------
const skillFills = document.querySelectorAll('.skill-fill');
skillFills.forEach(fill => {
    const width = fill.getAttribute('data-width');
    fill.style.width = width + '%';
});

// ---------- ScrollTrigger Animations ----------

// Experience Section
gsap.from('#experience .section-header', {
    scrollTrigger: {
        trigger: '#experience .section-header',
        start: 'top 85%',
        toggleActions: 'play none none none'
    },
    y: 30,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out'
});

const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach((item, index) => {
    gsap.to(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: index * 0.06,
        ease: 'power3.out',
        onStart: () => item.classList.add('visible')
    });
});

gsap.to('.timeline-progress', {
    scrollTrigger: {
        trigger: '.timeline',
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: 1.5
    },
    height: '100%',
    ease: 'none'
});

// Proof / Results Section — always visible, no scroll-dependent opacity

// Contact Section
gsap.from('#contact .section-header', {
    scrollTrigger: {
        trigger: '#contact .section-header',
        start: 'top 85%',
        toggleActions: 'play none none none'
    },
    y: 30,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out'
});

gsap.from('.contact-info', {
    scrollTrigger: {
        trigger: '.contact-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
    },
    x: -20,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
});

gsap.from('.contact-form-wrap', {
    scrollTrigger: {
        trigger: '.contact-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
    },
    x: 20,
    opacity: 0,
    duration: 0.8,
    delay: 0.1,
    ease: 'power3.out'
});

// contact-method cards are animated via CSS (see styles.css)

// ========================
// SMOOTH SCROLL FOR NAV LINKS
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ========================
// CONTACT FORM
// ========================
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const btn = this.querySelector('.btn-submit');
    const originalContent = btn.innerHTML;

    btn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
        btn.innerHTML = '<span>Message Sent</span><i class="fas fa-check"></i>';
        btn.style.background = 'linear-gradient(135deg, #c4956a, #c7a888)';

        setTimeout(() => {
            btn.innerHTML = originalContent;
            btn.style.background = '';
            btn.style.pointerEvents = '';
            this.reset();
        }, 3000);
    }, 1500);
});

// ========================
// SUBTLE HOVER EFFECTS (Desktop only)
// ========================
const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

if (!isTouchDevice && window.innerWidth > 768) {
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

// ========================
// INTERSECTION OBSERVER FOR REVEAL ANIMATIONS
// ========================
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

// ========================
// ROLE TEXT — CLEAN FADE CYCLE
// ========================
const roleText = document.querySelector('.role-text');
if (roleText) {
    const phrases = [
        'Cold Caller \u00b7 SDR \u00b7 Appointment Setter',
        'Lead Generation Specialist',
        'Sales Development Representative',
        'Objection Handling Expert',
        'Business Development Manager'
    ];
    let phraseIndex = 0;

    function cycleRoles() {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        roleText.style.transition = 'opacity 0.5s ease';
        roleText.style.opacity = '0';
        setTimeout(() => {
            roleText.textContent = phrases[phraseIndex];
            roleText.style.opacity = '1';
            setTimeout(cycleRoles, 4000);
        }, 500);
    }

    setTimeout(cycleRoles, 5000);
}
