/* ════════════════════════════════
   WISH A WISH – SCRIPT
════════════════════════════════ */

/* ── Navbar scroll ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
});

/* ── Active nav link on scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => observer.observe(s));

/* ── Hamburger menu ── */
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open');
  document.body.style.overflow = navLinksEl.classList.contains('open') ? 'hidden' : '';
});
navLinksEl.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ── Menu tabs ── */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + tab).classList.add('active');
  });
});

/* ── Animated counters ── */
const animateCounter = (el) => {
  const target = +el.dataset.target;
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 16);
};

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(animateCounter);
      counterObserver.disconnect();
    }
  });
}, { threshold: 0.5 });
const statsBar = document.querySelector('.stats-bar');
if (statsBar) counterObserver.observe(statsBar);

/* ── Gallery lightbox ── */
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lbImg');
let currentIdx = 0;

const openLightbox = (idx) => {
  currentIdx = idx;
  lbImg.src = galleryItems[idx].dataset.src;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
};
const closeLightbox = () => {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
};
const navLightbox = (dir) => {
  currentIdx = (currentIdx + dir + galleryItems.length) % galleryItems.length;
  lbImg.style.opacity = '0';
  setTimeout(() => {
    lbImg.src = galleryItems[currentIdx].dataset.src;
    lbImg.style.opacity = '1';
  }, 150);
};

galleryItems.forEach((item, i) => item.addEventListener('click', () => openLightbox(i)));
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => navLightbox(-1));
document.getElementById('lbNext').addEventListener('click', () => navLightbox(1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft')  navLightbox(-1);
  if (e.key === 'ArrowRight') navLightbox(1);
});

/* ── Guest counter ── */
let guestCount = 2;
const guestDisplay = document.getElementById('guestCount');
document.getElementById('guestMinus').addEventListener('click', () => {
  if (guestCount > 1) guestDisplay.textContent = --guestCount;
});
document.getElementById('guestPlus').addEventListener('click', () => {
  if (guestCount < 20) guestDisplay.textContent = ++guestCount;
});

/* ── Set min date for reservation ── */
const resDateInput = document.getElementById('resDate');
if (resDateInput) {
  const today = new Date().toISOString().split('T')[0];
  resDateInput.min = today;
}

/* ── Reservation form ── */
const form = document.getElementById('reservationForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  const fields = [
    { id: 'resName',  msg: 'Please enter your name.' },
    { id: 'resPhone', msg: 'Please enter your phone number.' },
    { id: 'resDate',  msg: 'Please select a date.' },
    { id: 'resTime',  msg: 'Please select a time.' },
  ];

  fields.forEach(f => {
    const el  = document.getElementById(f.id);
    const err = el.nextElementSibling;
    if (!el.value.trim()) {
      err.textContent = f.msg;
      el.style.borderColor = '#e07070';
      valid = false;
    } else {
      err.textContent = '';
      el.style.borderColor = '';
    }
  });

  if (!valid) return;

  const btn = form.querySelector('[type="submit"]');
  btn.textContent = 'Confirming…';
  btn.disabled = true;

  setTimeout(() => {
    form.reset();
    guestCount = 2;
    guestDisplay.textContent = '2';
    btn.textContent = 'Confirm Reservation';
    btn.disabled = false;
    document.getElementById('resSuccess').classList.remove('hidden');
    setTimeout(() => document.getElementById('resSuccess').classList.add('hidden'), 6000);
  }, 1400);
});

/* ── Clear field error on input ── */
form.querySelectorAll('input, select').forEach(el => {
  el.addEventListener('input', () => {
    el.style.borderColor = '';
    const err = el.nextElementSibling;
    if (err && err.classList.contains('field-error')) err.textContent = '';
  });
});

/* ── Back to top ── */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Fade-in on scroll ── */
const fadeEls = document.querySelectorAll('.menu-card, .contact-card, .review-card, .feature, .special-small');
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      fadeObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity .5s ease ${(i % 6) * 0.07}s, transform .5s ease ${(i % 6) * 0.07}s`;
  fadeObserver.observe(el);
});
