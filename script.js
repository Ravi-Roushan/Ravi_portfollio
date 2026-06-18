/* ═══════════════════════════════════════════
   RAVI ROUSHAN — PORTFOLIO v2
   script.js
═══════════════════════════════════════════ */

/* ───── 1. STICKY HEADER ───── */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

/* ───── 2. MOBILE MENU ───── */
const mobOverlay = document.getElementById('mobOverlay');
const hamBtn     = document.getElementById('hamBtn');

function toggleMenu() {
  const isOpen = mobOverlay.classList.toggle('open');
  document.body.style.overflow = isOpen ? 'hidden' : '';
  hamBtn.setAttribute('aria-expanded', isOpen);
}

hamBtn.addEventListener('click', toggleMenu);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobOverlay.classList.contains('open')) toggleMenu();
});

/* ───── 3. SCROLL REVEAL ───── */
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children in the same parent
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
      const delay    = siblings.indexOf(entry.target) * 80;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

/* ───── 4. ACTIVE NAV HIGHLIGHT ───── */
const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(a => {
        const active = a.getAttribute('href') === `#${id}`;
        a.style.color  = active ? 'var(--violet)'  : '';
        a.style.fontWeight = active ? '600' : '';
      });
    }
  });
}, { threshold: 0.45 });

sections.forEach(sec => sectionObserver.observe(sec));

/* ───── 5. SMOOTH PROGRESS BAR ON SCROLL ───── */
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position: fixed; top: 0; left: 0; height: 2px; z-index: 9999;
  background: linear-gradient(90deg, #5B3CF5, #D97706);
  width: 0%; transition: width 0.1s linear;
  pointer-events: none;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop    = window.scrollY;
  const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
  const progress     = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${Math.min(progress, 100)}%`;
});

/* ───── 6. PROFILE CARD PARALLAX (subtle) ───── */
const profileCard = document.querySelector('.profile-card');

if (profileCard && window.innerWidth > 1024) {
  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    profileCard.style.transform = `rotateY(${dx * 4}deg) rotateX(${-dy * 4}deg) translateZ(0)`;
  });
  document.addEventListener('mouseleave', () => {
    profileCard.style.transform = 'none';
  });
}

/* ───── 7. TYPING EFFECT in hero role ───── */
const roleEl   = document.querySelector('.hero-role');
const roles    = ['Web Developer', 'Frontend Specialist', 'React Developer', 'UI Engineer'];
let roleIndex  = 0;
let charIdx    = 0;
let deleting   = false;
let roleTimer;

function typeRole() {
  const current  = roles[roleIndex % roles.length];
  const sep      = ' <span class="role-sep">·</span> Frontend Specialist';

  if (!deleting) {
    charIdx++;
    roleEl.innerHTML = current.slice(0, charIdx) + sep;
    if (charIdx === current.length) {
      deleting = true;
      roleTimer = setTimeout(typeRole, 2000);
      return;
    }
  } else {
    charIdx--;
    roleEl.innerHTML = current.slice(0, charIdx) + sep;
    if (charIdx === 0) {
      deleting = false;
      roleIndex++;
    }
  }
  roleTimer = setTimeout(typeRole, deleting ? 50 : 90);
}

// Start typing after page settles
setTimeout(typeRole, 1500);