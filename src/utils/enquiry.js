import { SITE } from '../data/site';

// Delivers a form submission.
// - If VITE_FORM_ENDPOINT is set (see .env.example), the fields are POSTed
//   there as JSON. Any form service that accepts JSON works (Formspree,
//   Web3Forms, Getform, your own server…).
// - Otherwise the visitor's email app opens with the message filled in and
//   addressed to the studio, so no enquiry is silently lost.
// Resolves to 'sent' or 'email'. Throws if the endpoint rejects the request.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

export async function sendEnquiry(subject, fields) {
  if (ENDPOINT) {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ subject, ...fields }),
    });
    if (!res.ok) throw new Error(`Form endpoint returned ${res.status}`);
    return 'sent';
  }
  const body = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return 'email';
}
