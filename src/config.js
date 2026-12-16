// Backend of the Academy Management System. Public endpoints only: GET /public/courses, POST /public/applications.
export const API_BASE = (import.meta.env.VITE_API_BASE || '/api/v1').replace(/\/$/, '');
export const API_KEY = import.meta.env.VITE_PUBLIC_FORM_API_KEY || '';

export const CONTACT = {
  whatsapp: import.meta.env.VITE_WHATSAPP || '',
  phone: import.meta.env.VITE_PHONE || '',
  email: import.meta.env.VITE_EMAIL || '',
  facebook: import.meta.env.VITE_FACEBOOK || '',
  instagram: import.meta.env.VITE_INSTAGRAM || '',
};
