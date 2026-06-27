/**
 * Dhanush K R — Portfolio
 * Main JavaScript: navigation, animations, form handling
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initTypedText();
  initAOS();
  initSkillBars();
  initContactForm();
  initBackToTop();
  initActiveNavLinks();
  setCurrentYear();
});

/* ---- Navbar scroll effect ---- */
function initNavbar() {
  const navbar = document.getElementById('mainNav');
  if (!navbar) return;

  const toggleScrolled = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };

  toggleScrolled();
  window.addEventListener('scroll', toggleScrolled, { passive: true });

  const navLinks = document.querySelectorAll('.nav-link, .nav-cta');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const collapse = document.getElementById('navMenu');
      if (collapse?.classList.contains('show')) {
        bootstrap.Collapse.getInstance(collapse)?.hide();
      }
    });
  });
}

/* ---- Typed text effect in hero ---- */
function initTypedText() {
  const element = document.getElementById('typed-text');
  if (!element) return;

  const phrases = [
    'QA Automation Engineer',
    'Selenium & Playwright Expert',
    'Test Framework Architect',
    'Quality Assurance Specialist'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 80;
  const deleteSpeed = 40;
  const pauseDuration = 2000;

  function type() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      element.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      element.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === current.length) {
      delay = pauseDuration;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  type();
}

/* ---- AOS (Animate On Scroll) ---- */
function initAOS() {
  if (typeof AOS === 'undefined') return;

  AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80,
    disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  });
}

/* ---- Skill bar animation on scroll ---- */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-bar-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const width = fill.dataset.width;
          fill.style.setProperty('--fill-width', `${width}%`);
          fill.classList.add('animated');
          observer.unobserve(fill);
        }
      });
    },
    { threshold: 0.5 }
  );

  fills.forEach(fill => observer.observe(fill));
}

/* ---- Contact form (mailto fallback) ---- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
      showFormFeedback(form, 'Please fill in all fields.', 'error');
      return;
    }

    const mailtoSubject = encodeURIComponent(subject);
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:dhanushkrajagopal@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    showFormFeedback(form, 'Opening your email client...', 'success');
    form.reset();
  });
}

function showFormFeedback(form, message, type) {
  let feedback = form.querySelector('.form-feedback');
  if (!feedback) {
    feedback = document.createElement('div');
    feedback.className = 'form-feedback mt-3 text-center';
    form.appendChild(feedback);
  }

  feedback.textContent = message;
  feedback.style.color = type === 'error' ? '#f87171' : '#34d399';
  feedback.style.fontSize = '0.9rem';
  feedback.style.fontWeight = '500';

  setTimeout(() => {
    feedback.textContent = '';
  }, 4000);
}

/* ---- Back to top button ---- */
function initBackToTop() {
  const button = document.getElementById('backToTop');
  if (!button) return;

  window.addEventListener('scroll', () => {
    button.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---- Active nav link highlighting ---- */
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach(section => observer.observe(section));
}

/* ---- Footer year ---- */
function setCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
