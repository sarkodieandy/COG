const body = document.documentElement;
const navToggle = document.querySelector('#nav-toggle');
const navMenu = document.querySelector('#nav-menu');
const darkToggle = document.querySelector('#dark-toggle');
const counters = document.querySelectorAll('[data-counter]');
const modalTriggers = document.querySelectorAll('[data-modal-target]');
const modals = document.querySelectorAll('[data-modal]');
const autoScrollAreas = document.querySelectorAll('[data-auto-scroll]');

function initAOS() {
  if (window.AOS) {
    window.AOS.init({ duration: 800, once: true, easing: 'ease-out-quart' });
  }
}

function smoothNav() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        navMenu?.classList.add('hidden');
      }
    });
  });
}

function handleNavToggle() {
  navToggle?.addEventListener('click', () => {
    navMenu?.classList.toggle('hidden');
    navMenu?.classList.toggle('flex');
  });
}

function loadTheme() {
  const saved = localStorage.getItem('gp-theme');
  if (saved === 'dark') body.classList.add('dark');
}

function handleDarkToggle() {
  darkToggle?.addEventListener('click', () => {
    body.classList.toggle('dark');
    localStorage.setItem('gp-theme', body.classList.contains('dark') ? 'dark' : 'light');
  });
}

function animateCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = Number(el.dataset.counter || 0);
        const duration = 1200;
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          el.textContent = Math.floor(progress * target).toLocaleString();
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach((c) => observer.observe(c));
}

function modalController() {
  modalTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.modalTarget;
      document.querySelector(`[data-modal="${id}"]`)?.classList.remove('hidden');
    });
  });
  modals.forEach((modal) => {
    modal.querySelectorAll('[data-close]').forEach((close) => {
      close.addEventListener('click', () => modal.classList.add('hidden'));
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
  });
}

function newsletterForm() {
  const form = document.querySelector('#newsletter-form');
  const toast = document.querySelector('#toast');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    toast?.classList.remove('hidden');
    setTimeout(() => toast?.classList.add('hidden'), 3000);
    form.reset();
  });
}

function initAutoScroll() {
  autoScrollAreas.forEach((area) => {
    const speed = Number(area.dataset.autoScroll) || 1;
    let direction = 1;
    let rafId;
    const step = () => {
      area.scrollLeft += direction * speed;
      if (area.scrollLeft + area.clientWidth >= area.scrollWidth - 2) direction = -1;
      if (area.scrollLeft <= 2) direction = 1;
      rafId = requestAnimationFrame(step);
    };
    const start = () => { if (!rafId) rafId = requestAnimationFrame(step); };
    const stop = () => { cancelAnimationFrame(rafId); rafId = null; };
    area.addEventListener('mouseenter', stop);
    area.addEventListener('mouseleave', start);
    start();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  initAOS();
  smoothNav();
  handleNavToggle();
  handleDarkToggle();
  animateCounters();
  modalController();
  newsletterForm();
  initAutoScroll();
});
