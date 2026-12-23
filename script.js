// Vectra Core Systems LLC — script.js

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation');
  };

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navLinks.classList.toggle('open', !isOpen);
  });

  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      hamburger.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1100) closeMenu();
  });
}

const packageSelect = document.getElementById('package');
const requestedPackage = new URLSearchParams(window.location.search).get('package');
if (packageSelect && requestedPackage && [...packageSelect.options].some(option => option.value === requestedPackage)) {
  packageSelect.value = requestedPackage;
}

document.querySelectorAll('.js-contact-form').forEach(form => {
  const submitButton = form.querySelector('button[type="submit"]');
  const status = form.querySelector('.form-status');

  form.querySelectorAll('input[required], select[required], textarea[required]').forEach(field => {
    const error = document.getElementById(`${field.id}-error`);
    const updateValidityMessage = () => {
      if (!error) return;
      if (field.validity.valid) {
        field.removeAttribute('aria-invalid');
        error.textContent = '';
      } else {
        field.setAttribute('aria-invalid', 'true');
        error.textContent = field.validationMessage;
      }
    };
    field.addEventListener('invalid', updateValidityMessage);
    field.addEventListener('input', updateValidityMessage);
    field.addEventListener('change', updateValidityMessage);
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    status.textContent = 'Sending your request...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (response.ok) {
        form.reset();
        status.textContent = 'Thank you. Your request was sent successfully.';
      } else {
        status.textContent = 'We could not send your request. Please try again or email contracts@vectracoresystems.com.';
      }
    } catch {
      status.textContent = 'Connection error. Please try again or email contracts@vectracoresystems.com.';
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = form.id === 'commercialContactForm' ? 'Send Request' : 'Send Message';
    }
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// Animate cards on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.card, .service-card, .govcon-card, .cap-group').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
