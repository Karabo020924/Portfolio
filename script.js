// ===== Mobile nav toggle =====
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('nav-menu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', isOpen.toString());
  });
}

// ===== Dark mode toggle with persistence =====
const modeToggle = document.querySelector('.mode-toggle');
function setMode(isDark) {
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  document.body.dataset.theme = isDark ? 'dark' : 'light';
  if (modeToggle) modeToggle.setAttribute('aria-pressed', isDark.toString());
  localStorage.setItem('kam-theme', isDark ? 'dark' : 'light');
}
(function initTheme() {
  const storedTheme = localStorage.getItem('kam-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  setMode(storedTheme ? storedTheme === 'dark' : prefersDark);
})();
if (modeToggle) {
  modeToggle.addEventListener('click', () => {
    const current = localStorage.getItem('kam-theme') || 'dark';
    setMode(current !== 'dark');
  });
}

// ===== Footer year =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== Contact form =====
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
if (form && statusEl) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = (formData.get('name') || '').toString().trim();
    const email = (formData.get('email') || '').toString().trim();
    const message = (formData.get('message') || '').toString().trim();
    if (!name || !email || !message) {
      statusEl.textContent = 'Please fill in all fields.';
      statusEl.style.color = '#ef4444';
      return;
    }
    const mailto = `mailto:karaboangelangel@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\n\nFrom: ' + name + ' <' + email + '>')}`;
    window.location.href = mailto;
    statusEl.textContent = 'Thanks! Your email client should open now.';
    statusEl.style.color = '#22c55e';
    form.reset();
  });
}

// ===== Hero slide-in animation =====
window.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (hero) setTimeout(() => hero.classList.add('visible'), 100);
});

// ===== Animate skills pills on scroll =====
const skillPills = document.querySelectorAll('.pill-list li');
function animateSkills() {
  const triggerBottom = window.innerHeight * 0.85;
  skillPills.forEach((pill, index) => {
    const pillTop = pill.getBoundingClientRect().top;
    if (pillTop < triggerBottom) {
      setTimeout(() => pill.classList.add('visible'), index * 100);
    }
  });
}
window.addEventListener('scroll', animateSkills);
window.addEventListener('DOMContentLoaded', animateSkills);
