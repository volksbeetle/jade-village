// ==========================================
// JADE VILLAGE — APP.JS
// ==========================================

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── ACTIVE NAV HIGHLIGHT ──
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const observerNav = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => a.classList.remove('active-nav'));
      const match = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      match?.classList.add('active-nav');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observerNav.observe(s));

// ── TABS ──
const tabBtns    = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));

    btn.classList.add('active');
    document.getElementById(`tab-${target}`)?.classList.add('active');
  });
});

// ── SCROLL FADE-UP ANIMATIONS ──
const fadeEls = document.querySelectorAll(
  '.character-card, .learn-card, .myth-card, .tip-item, .resource-card, ' +
  '.brain-fact, .type-card, .stat-item, .pho-tip, .twins-tip, .bamboo-tip'
);

fadeEls.forEach(el => el.classList.add('fade-up'));

const observerFade = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      observerFade.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observerFade.observe(el));

// ── FUN NOODLE CURSOR TRAIL (desktop only) ──
if (window.matchMedia('(min-width: 900px)').matches) {
  const trail = ['🍜','⚡','🌿','🎋','🥢','✨','💛','🏮'];
  let idx = 0;

  document.addEventListener('click', (e) => {
    const emoji = document.createElement('span');
    emoji.textContent = trail[idx % trail.length];
    idx++;
    Object.assign(emoji.style, {
      position: 'fixed',
      left: `${e.clientX}px`,
      top:  `${e.clientY}px`,
      fontSize: '1.6rem',
      pointerEvents: 'none',
      zIndex: '9999',
      transition: 'opacity 0.8s ease, transform 0.8s ease',
      transform: 'translateY(0)',
      opacity: '1',
    });
    document.body.appendChild(emoji);
    requestAnimationFrame(() => {
      emoji.style.opacity  = '0';
      emoji.style.transform = 'translateY(-50px) scale(1.5)';
    });
    setTimeout(() => emoji.remove(), 800);
  });
}

// ── SMOOTH CHARACTER ENTRANCE on load ──
window.addEventListener('load', () => {
  document.querySelectorAll('.hero-char').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 300 + i * 200);
  });
});
