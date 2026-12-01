const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export const isEmail = (value) => EMAIL_RE.test(value.trim());
export const hasMinDigits = (value, min = 10) => value.replace(/\D/g, '').length >= min;
