import { useState } from 'react';
import { SERVICE_SHORT_NAMES } from '../data/content';
import { isEmail } from '../utils/validation';

const EMPTY = { name: '', email: '', service: '', message: '' };

// Footer enquiry form. Validates on submit and shows a thank-you message.
// Note: like the original, it does not send data anywhere yet — connect it to
// your form service or CRM in handleSubmit (see README).
export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState({ field: '', message: '' });
  const [sent, setSent] = useState(false);

  const update = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!values.name.trim()) return setError({ field: 'name', message: 'Enter your name.' });
    if (!isEmail(values.email)) return setError({ field: 'email', message: 'Enter a valid email address.' });
    if (!values.service) return setError({ field: 'service', message: 'Choose a service.' });
    setError({ field: '', message: '' });
    setSent(true);
    setValues(EMPTY);
  };

  const invalid = (field) => (error.field === field ? 'true' : undefined);

  return (
    <form className="form-stack" noValidate onSubmit={handleSubmit}>
      <input
        className="field"
        name="name"
        value={values.name}
        onChange={update}
        placeholder="Your name"
        aria-label="Your name"
        autoComplete="name"
        aria-invalid={invalid('name')}
      />
      <input
        className="field"
        name="email"
        type="email"
        value={values.email}
        onChange={update}
        placeholder="Email address"
        aria-label="Email address"
        autoComplete="email"
        inputMode="email"
        aria-invalid={invalid('email')}
      />
      <select
        className="field"
        name="service"
        value={values.service}
        onChange={update}
        aria-label="Service"
        aria-invalid={invalid('service')}
      >
        <option value="">What do you need?</option>
        {SERVICE_SHORT_NAMES.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
      <textarea
        className="field"
        name="message"
        rows={4}
        value={values.message}
        onChange={update}
        placeholder="Tell us about your project"
        aria-label="Message"
      />
      <div className="form-error" role="alert">
        {error.message}
      </div>
      <button className="btn" type="submit">
        Send enquiry
      </button>
      {sent && (
        <div className="form-success" role="status">
          Thanks. We’ll reply within one working day.
        </div>
      )}
    </form>
  );
}
