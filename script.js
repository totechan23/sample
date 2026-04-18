// ---------------------------------
// Scroll Reveal Animation
// ---------------------------------
const revealElements = document.querySelectorAll('.reveal-up');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

// ---------------------------------
// Contact Form Validation
// ---------------------------------
const form = document.getElementById('contactForm');
const successMessage = document.getElementById('formSuccess');

const validators = {
  name: (value) => value.trim().length >= 2 || 'Please enter at least 2 characters.',
  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) || 'Please enter a valid email address.',
  goal: (value) => value.trim() !== '' || 'Please select your primary goal.',
  message: (value) => value.trim().length >= 10 || 'Message should be at least 10 characters.',
};

const showError = (field, message) => {
  const row = field.closest('.form-row');
  const errorText = row.querySelector('.error-text');
  row.classList.add('error');
  errorText.textContent = message;
};

const clearError = (field) => {
  const row = field.closest('.form-row');
  const errorText = row.querySelector('.error-text');
  row.classList.remove('error');
  errorText.textContent = '';
};

const validateField = (field) => {
  const validate = validators[field.name];
  if (!validate) return true;

  const result = validate(field.value);
  if (result === true) {
    clearError(field);
    return true;
  }

  showError(field, result);
  return false;
};

form.querySelectorAll('input, select, textarea').forEach((field) => {
  field.addEventListener('input', () => validateField(field));
  field.addEventListener('blur', () => validateField(field));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  successMessage.textContent = '';

  const fields = [...form.querySelectorAll('input, select, textarea')];
  const isValid = fields.every((field) => validateField(field));

  if (!isValid) return;

  successMessage.textContent = 'Thanks! Your request has been submitted. We will contact you shortly.';
  form.reset();
});
