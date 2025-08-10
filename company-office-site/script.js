document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.style.display === 'inline-flex';
      nav.style.display = isOpen ? 'none' : 'inline-flex';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Form validation + fake submit
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  function setError(input, message) {
    const errorEl = document.querySelector(`.error[data-error-for="${input.id}"]`);
    if (errorEl) errorEl.textContent = message || '';
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = '';

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const teamSize = document.getElementById('teamSize');

      let valid = true;

      if (!name.value.trim()) { setError(name, 'Please enter your name'); valid = false; } else setError(name, '');
      if (!email.value.trim() || !validateEmail(email.value)) { setError(email, 'Enter a valid email'); valid = false; } else setError(email, '');
      if (!teamSize.value) { setError(teamSize, 'Select a team size'); valid = false; } else setError(teamSize, '');

      if (!valid) return;

      // Simulate async submit
      status.textContent = 'Submitting...';
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;

      setTimeout(() => {
        status.textContent = 'Thanks! A workspace specialist will contact you shortly.';
        submitBtn.disabled = false;
        form.reset();
      }, 900);
    });
  }
});