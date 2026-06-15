/* ==============================================
   CURSOR GLOW — follows mouse
   ============================================== */
const cursorGlow = document.getElementById('cursor-glow');
if (cursorGlow) {
  document.addEventListener('mousemove', e => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top  = e.clientY + 'px';
  }, { passive: true });
}

/* ==============================================
   SCROLL PROGRESS BAR
   ============================================== */
const progressBar = document.getElementById('scroll-progress');

function updateProgress() {
  if (!progressBar) return;
  const scrolled = window.scrollY;
  const total    = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + '%';
}

/* ==============================================
   HEADER — shadow + bg on scroll
   ============================================== */
const header = document.getElementById('site-header');

function updateHeader() {
  if (header) header.classList.toggle('scrolled', window.scrollY > 30);
}

/* ==============================================
   BACK TO TOP
   ============================================== */
const backToTop = document.getElementById('backToTop');

function updateBTT() {
  if (!backToTop) return;
  backToTop.classList.toggle('visible', window.scrollY > 450);
}

backToTop && backToTop.addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);

/* Combined passive scroll handler */
window.addEventListener('scroll', () => {
  updateProgress();
  updateHeader();
  updateBTT();
}, { passive: true });

/* ==============================================
   MOBILE NAV
   ============================================== */
const nav       = document.getElementById('nav');
const navToggle = document.querySelector('.nav-toggle');

function closeNav() {
  if (!nav || !navToggle) return;
  nav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
}

// Close on nav link click
document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', closeNav));

// Close when clicking outside
document.addEventListener('click', e => {
  if (nav && nav.classList.contains('open') &&
      !nav.contains(e.target) &&
      !e.target.closest('.nav-toggle')) {
    closeNav();
  }
});

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeNav();
});

/* ==============================================
   ACTIVE NAV — Intersection Observer
   ============================================== */
const sections = document.querySelectorAll('main section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(l =>
        l.classList.toggle('active', l.getAttribute('href') === `#${id}`)
      );
    }
  });
}, { rootMargin: '-35% 0px -35% 0px', threshold: 0 });

sections.forEach(s => sectionObs.observe(s));

/* ==============================================
   SCROLL REVEAL
   ============================================== */
const revealObs = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .reveal-stagger')
        .forEach(el => revealObs.observe(el));

/* ==============================================
   TYPING ANIMATION
   ============================================== */
const roles = [
  'Full Stack Apps',
  'AI Solutions',
  'ServiceNow Workflows',
  'Scalable Systems',
  'Intelligent UX'
];

const typingEl = document.getElementById('typing');
let rIdx = 0, cIdx = 0, isDeleting = false;

function tick() {
  if (!typingEl) return;
  const word = roles[rIdx];

  if (!isDeleting) {
    typingEl.textContent = word.slice(0, ++cIdx);
    if (cIdx === word.length) {
      isDeleting = true;
      setTimeout(tick, 1600);
      return;
    }
  } else {
    typingEl.textContent = word.slice(0, cIdx--);
    if (cIdx < 0) {
      isDeleting = false;
      rIdx = (rIdx + 1) % roles.length;
      cIdx = 0;
      setTimeout(tick, 380);
      return;
    }
  }
  setTimeout(tick, isDeleting ? 48 : 95);
}

/* ==============================================
   STAT COUNTER ANIMATION
   ============================================== */
function animateCount(el) {
  const raw      = el.dataset.target;
  const target   = parseFloat(raw);
  const isFloat  = raw.includes('.');
  const duration = 1800;
  const start    = performance.now();

  const easeOut = t => 1 - Math.pow(1 - t, 3);

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const val      = easeOut(progress) * target;
    el.textContent = isFloat
      ? val.toFixed(2)
      : Math.floor(val) + '+';
    if (progress < 1) requestAnimationFrame(frame);
    else el.textContent = isFloat ? target.toFixed(2) : target + '+';
  }
  requestAnimationFrame(frame);
}

// Trigger counters when stat section comes into view
const statCards = document.querySelectorAll('.stat-card');
const counterObs = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const h3 = entry.target.querySelector('h3');
      if (!h3) return;
      // Read the text to determine target
      const txt = h3.textContent.trim().replace('+','');
      const num = parseFloat(txt);
      if (!isNaN(num)) {
        h3.dataset.target = txt;
        h3.textContent = '0';
        animateCount(h3);
      }
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statCards.forEach(c => counterObs.observe(c));

/* ==============================================
   MAGNETIC BUTTONS
   ============================================== */
function initMagnetic() {
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const dx   = (e.clientX - rect.left - rect.width  / 2) * 0.28;
      const dy   = (e.clientY - rect.top  - rect.height / 2) * 0.28;
      el.style.transform = `translate(${dx}px, ${dy}px) translateY(-2px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

/* ==============================================
   PROJECT CARD TILT
   ============================================== */
function initTilt() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x    = (e.clientX - rect.left) / rect.width  - 0.5;
      const y    = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ==============================================
   SKILL TAG RIPPLE
   ============================================== */
document.querySelectorAll('.skill-tag, .tech-tag').forEach(tag => {
  tag.style.cursor = 'default';
  tag.addEventListener('click', e => {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute; border-radius:50%;
      background:rgba(79,172,254,0.4);
      width:6px; height:6px;
      transform:scale(0);
      animation:rippleOut 0.5s ease-out forwards;
      left:${e.offsetX}px; top:${e.offsetY}px;
      pointer-events:none;
    `;
    tag.style.position = 'relative';
    tag.style.overflow = 'hidden';
    tag.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

// Inject ripple keyframe
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleOut {
    to { transform: scale(20); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

/* ==============================================
   TOAST
   ============================================== */
function showToast(msg, duration = 3500) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

/* ==============================================
   CONTACT FORM
   ============================================== */
const contactForm = document.getElementById('contactForm');

contactForm && contactForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!e.target.checkValidity()) { e.target.reportValidity(); return; }

  const btn = document.getElementById('submitBtn');
  const orig = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
    Sending…`;

  setTimeout(() => {
    e.target.reset();
    btn.disabled  = false;
    btn.innerHTML = orig;
    showToast('✅ Message sent! Aravind will get back to you soon.');
  }, 1200);
});

/* ==============================================
   SMOOTH ANCHOR SCROLL (for any # link)
   ============================================== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ==============================================
   INIT on DOMContentLoaded
   ============================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Start typing
  if (typingEl) setTimeout(tick, 600);

  // Initial state checks
  updateProgress();
  updateHeader();
  updateBTT();

  // Interactions
  initMagnetic();
  initTilt();

  // Hero content staggered entrance
  const heroItems = document.querySelectorAll('.hero-content .reveal');
  heroItems.forEach((el, i) => {
    el.style.transitionDelay = `${i * 120}ms`;
    // Trigger immediately since hero is in view
    requestAnimationFrame(() => el.classList.add('visible'));
  });

  // Hero image entrance
  const heroImg = document.querySelector('.hero-image.reveal');
  if (heroImg) {
    heroImg.style.transitionDelay = '300ms';
    requestAnimationFrame(() => heroImg.classList.add('visible'));
  }
});

/* ==============================================
   PAGE LOAD — fade in body
   ============================================== */
window.addEventListener('load', () => {
  document.body.style.transition = 'opacity 0.4s ease';
  document.body.style.opacity    = '1';
});
document.body.style.opacity = '0';
