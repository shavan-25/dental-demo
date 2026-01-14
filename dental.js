// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Update current time
function updateCurrentTime() {
    const now = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayName = days[now.getDay()];
    
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    const minutesStr = minutes < 10 ? '0' + minutes : minutes;
    
    const timeString = `Today, ${dayName}, ${hours}:${minutesStr}${ampm}`;
    document.getElementById('currentTime').textContent = timeString;
}

// Update time on page load
updateCurrentTime();

// Update time every minute
setInterval(updateCurrentTime, 60000);

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Book appointment button handlers
document.querySelectorAll('.btn-appointment-nav, .btn-appointment-hero').forEach(button => {
    button.addEventListener('click', () => {
        alert('Thank you for your interest! Please contact us to book your appointment.\n\nPhone: (555) 123-4567\nEmail: info@lumedental.com');
    });
});

// Contact Us button: scroll to contacts section or open mail client as fallback
document.querySelectorAll('.btn-contact-nav, .btn-contact-hero').forEach(button => {
    button.addEventListener('click', () => {
        const target = document.querySelector('#contacts');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.location.href = 'mailto:info@lumedental.com';
        }
    });
});

// Add scroll effect to navbar
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

/* ------------------- Parallax (scroll + mouse) ------------------- */
(function() {
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image');
    const heroContent = document.querySelector('.hero-content');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ticking = false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function updateParallax() {
        // stronger page background move
        const bgY = window.scrollY * 0.18; // moves slower than scroll but stronger now
        document.documentElement.style.setProperty('--bg-translate', `${bgY}px`);

        if (hero && heroImage) {
            const rect = hero.getBoundingClientRect();
            const offset = -rect.top * 0.28; // stronger vertical parallax for image
            const mx = (mouseX - window.innerWidth / 2) / window.innerWidth * 28; // px horizontal stronger
            const my = (mouseY - window.innerHeight / 2) / window.innerHeight * 14; // px vertical stronger

            // rotation values for 3D tilt
            const rotateY = (mouseX - window.innerWidth / 2) / window.innerWidth * 4; // deg
            const rotateX = (window.innerHeight / 2 - mouseY) / window.innerHeight * 2.5; // deg

            if (!prefersReduced) {
                heroImage.style.transform = `translate3d(${mx}px, ${offset + my}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            } else {
                heroImage.style.transform = `translate3d(0, ${offset}px, 0)`;
            }
        }

        if (hero && heroContent) {
            const rect = hero.getBoundingClientRect();
            const contentOffset = -rect.top * 0.12; // a bit stronger
            const contentMx = (mouseX - window.innerWidth / 2) / window.innerWidth * 12;
            if (!prefersReduced) {
                heroContent.style.transform = `translate3d(${contentMx}px, ${contentOffset}px, 0)`;
            } else {
                heroContent.style.transform = `translate3d(0, ${contentOffset}px, 0)`;
            }
        }

        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        requestTick();
    }, { passive: true });

    // entrance animation: add class after short delay on load
    if (!prefersReduced) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.querySelector('.hero')?.classList.add('is-animated');
            }, 260);
        });
    } else {
        // if reduced motion, immediately mark animated (no transitions)
        document.querySelector('.hero')?.classList.add('is-animated');
    }

    // initialize
    requestTick();
})();

/* ---------- Page entry preloader ---------- */
(function() {
    const preloader = document.querySelector('.page-preloader');
    if (!preloader) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function removePreloader() {
        // remove element after transition ends
        preloader.addEventListener('transitionend', () => {
            preloader.remove();
        }, { once: true });
    }

    if (prefersReduced) {
        // remove immediately if user prefers reduced motion
        preloader.remove();
    } else {
        // Wait for full load, then fade out the preloader
        window.addEventListener('load', () => {
            // small delay so users see an entry flash then it fades
            setTimeout(() => {
                preloader.classList.add('is-hidden');
                removePreloader();
            }, 180); // short delay before starting the fade
        });

        // fallback: if load didn't fire within 6s, hide anyway
        setTimeout(() => {
            if (document.contains(preloader) && !preloader.classList.contains('is-hidden')) {
                preloader.classList.add('is-hidden');
                removePreloader();
            }
        }, 10000);
    }
})();
