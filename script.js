// Rok w stopce
const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// Mobile nav
const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

if (navToggle && header) {
  navToggle.addEventListener('click', () => {
    header.classList.toggle('nav-open');
  });
}

// Scroll header + to-top visibility
const toTopBtn = document.querySelector('.to-top');

window.addEventListener('scroll', () => {
  const y = window.scrollY || window.pageYOffset;

  if (y > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  if (toTopBtn) {
    toTopBtn.style.display = y > 300 ? 'flex' : 'none';
  }
});

// Scroll to top
if (toTopBtn) {
  toTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// GSAP
gsap.registerPlugin(ScrollTrigger);

// ===== SLIDES: blur rolka + aktywny slajd =====
const slides = gsap.utils.toArray('.section.slide');

slides.forEach((section) => {
  const inner = section.querySelector('.section-inner');
  const text = section.querySelector('.section-text');
  const media = section.querySelector('.section-media');

  if (!inner) return;

  // Stan początkowy (już ustawiony w CSS, ale nadpisujemy dla GSAP)
  gsap.set(inner, {
    transformOrigin: '50% 50%',
    scale: 0.9,
    opacity: 0.55,
    filter: 'blur(3px)',
  });

  // Sterowanie klasą is-active – gdy slajd jest w centrum okna
  ScrollTrigger.create({
    trigger: section,
    start: 'top 65%',
    end: 'bottom 35%',
    onEnter: () => section.classList.add('is-active'),
    onEnterBack: () => section.classList.add('is-active'),
    onLeave: () => section.classList.remove('is-active'),
    onLeaveBack: () => section.classList.remove('is-active'),
  });

  // Tekst – wjazd z lewej
  if (text) {
    gsap.fromTo(
      text,
      { x: -30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          end: 'bottom 45%',
          scrub: true,
        },
      }
    );
  }

  // Media – wjazd z prawej
  if (media) {
    gsap.fromTo(
      media,
      { x: 30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          end: 'bottom 45%',
          scrub: true,
        },
      }
    );
  }
});

// ===== TIMELINE – sekwencyjne wejście =====
gsap.from('.timeline-item', {
  opacity: 0,
  y: 40,
  duration: 0.7,
  ease: 'power2.out',
  stagger: 0.2,
  scrollTrigger: {
    trigger: '#journey',
    start: 'top 80%',
  },
});

// ===== CERTIFICATES – lekka pętla pozioma + flip po kliknięciu =====
const certTrack = document.querySelector('.cert-track');
const certCards = gsap.utils.toArray('.cert-card');

if (certTrack && certCards.length) {
  const totalWidth = certCards.length * 260; // przybliżenie

  gsap.to(certTrack, {
    x: () => -totalWidth / 2,
    ease: 'none',
    duration: 40,
    repeat: -1,
  });

  // flip / zoom po kliknięciu
  certCards.forEach((card) => {
    card.addEventListener('click', () => {
      const isOpen = card.classList.contains('is-open');

      certCards.forEach((c) => c.classList.remove('is-open'));
      if (!isOpen) card.classList.add('is-open');
    });
  });
}
