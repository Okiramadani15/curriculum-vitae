gsap.registerPlugin(ScrollTrigger);

/* ============================================================
   NAVBAR
   ============================================================ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 16);
}, { passive: true });

// Active nav link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

sections.forEach(sec => {
  ScrollTrigger.create({
    trigger: sec,
    start: 'top 55%',
    end: 'bottom 55%',
    onEnter:     () => highlight(sec.id),
    onEnterBack: () => highlight(sec.id)
  });
});

function highlight(id) {
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
}

/* ============================================================
   HAMBURGER
   ============================================================ */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ============================================================
   EXPERIENCE ACCORDION
   ============================================================ */
const expItems = document.querySelectorAll('.exp-item');

expItems.forEach((item, index) => {
  // Wrap inner content for grid animation
  const body = item.querySelector('.exp-body');
  const inner = document.createElement('div');
  inner.className = 'exp-body-inner';
  while (body.firstChild) inner.appendChild(body.firstChild);
  body.appendChild(inner);

  // Open first 3 by default
  if (index < 3) item.classList.add('open');

  item.querySelector('.exp-head').addEventListener('click', () => {
    item.classList.toggle('open');
  });
});

/* ============================================================
   HERO ENTRANCE (simple, clean)
   ============================================================ */
gsap.from('.hero-eyebrow', {
  opacity: 0, y: 14, duration: 0.6, ease: 'power2.out', delay: 0.15
});

gsap.from('.hero-title', {
  opacity: 0, y: 24, duration: 0.7, ease: 'power2.out', delay: 0.3
});

gsap.from('.hero-desc', {
  opacity: 0, y: 18, duration: 0.6, ease: 'power2.out', delay: 0.45
});

gsap.from('.hero-btns', {
  opacity: 0, y: 14, duration: 0.5, ease: 'power2.out', delay: 0.55
});

gsap.from('.photo-box', {
  opacity: 0, scale: 0.96, duration: 0.8, ease: 'power2.out', delay: 0.35
});

gsap.from('.card-top', {
  opacity: 0, x: -16, duration: 0.5, ease: 'back.out(1.5)', delay: 0.75
});

gsap.from('.card-bot', {
  opacity: 0, x: 16, duration: 0.5, ease: 'back.out(1.5)', delay: 0.85
});

/* ============================================================
   SCROLL ANIMATIONS
   ============================================================ */
function onScroll(selector, vars = {}) {
  gsap.utils.toArray(selector).forEach((el, i) => {
    gsap.from(el, {
      opacity: 0,
      y: vars.y ?? 24,
      duration: vars.duration ?? 0.6,
      ease: 'power2.out',
      delay: i * (vars.stagger ?? 0),
      scrollTrigger: {
        trigger: el,
        start: vars.start ?? 'top 88%',
        toggleActions: 'play none none none'
      }
    });
  });
}

onScroll('.sec-label',   { y: 10, duration: 0.4 });
onScroll('.sec-title',   { y: 20, duration: 0.5 });
onScroll('.about-heading', { y: 28, duration: 0.6 });
onScroll('.col-right p', { y: 16, duration: 0.5, stagger: 0.08 });
onScroll('.stat',        { y: 20, duration: 0.5, stagger: 0.08 });
onScroll('.skill-row',   { y: 16, duration: 0.45, stagger: 0.05 });
onScroll('.exp-item',    { y: 12, duration: 0.4, stagger: 0.04 });
onScroll('.proj-card',   { y: 24, duration: 0.55, stagger: 0.07 });
onScroll('.contact-title', { y: 32, duration: 0.7 });
onScroll('.contact-sub, .contact-email, .contact-links', { y: 18, duration: 0.5, stagger: 0.08 });

/* ============================================================
   FLOATING BADGES — subtle loop
   ============================================================ */
gsap.to('.card-top', {
  y: -8, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1
});

gsap.to('.card-bot', {
  y: 6, duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1
});

/* ============================================================
   SERVICE WORKER (PWA)
   ============================================================ */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js');
  });
}
