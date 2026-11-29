const REQUIRED = 'This field is required';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s()-]{7,}$/;

export function validateInfo({ name, email, phone }) {
  const errors = {};

  if (!name.trim()) {
    errors.name = REQUIRED;
  }

  const emailValue = email.trim();
  if (!emailValue) {
    errors.email = REQUIRED;
  } else if (!EMAIL_PATTERN.test(emailValue)) {
    errors.email = 'Invalid email address';
  }

  const phoneValue = phone.trim();
  if (!phoneValue) {
    errors.phone = REQUIRED;
  } else if (!PHONE_PATTERN.test(phoneValue)) {
    errors.phone = 'Invalid phone number';
  }

  return errors;
}
