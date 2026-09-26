// Smooth scroll for nav links (fallback for older browsers)
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Mobile hamburger menu
(function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  const isOpen = () => menu.classList.contains('open');

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Close after choosing a link
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  // Close when tapping outside the nav
  document.addEventListener('click', (e) => {
    if (isOpen() && !e.target.closest('.site-nav')) setOpen(false);
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
})();

// Scroll reveal animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('section, .event-card, .day').forEach((el) => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Countdown to check-in (Mon Dec 7, 2026, 3:00 PM Israel Standard Time)
(function initCountdown() {
  const countdownEl = document.getElementById('countdown');
  const pastEl = document.getElementById('countdown-past');
  if (!countdownEl || !pastEl) return;

  const target = new Date('2026-12-07T15:00:00+02:00').getTime();
  let timer;

  const setUnit = (name, value) => {
    const el = countdownEl.querySelector('[data-unit="' + name + '"]');
    if (el) el.textContent = value;
  };

  const update = () => {
    const diff = target - Date.now();
    if (diff <= 0) {
      clearInterval(timer);
      countdownEl.hidden = true;
      pastEl.hidden = false;
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    setUnit('days', days);
    setUnit('hours', String(hours).padStart(2, '0'));
    setUnit('minutes', String(minutes).padStart(2, '0'));
    setUnit('seconds', String(seconds).padStart(2, '0'));
    countdownEl.hidden = false;
  };

  update();
  timer = setInterval(update, 1000);
})();
