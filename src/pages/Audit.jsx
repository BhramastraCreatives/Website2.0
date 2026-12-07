import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import { AUDIT_GOALS } from '../data/content';
import { isEmail } from '../utils/validation';
import { sendEnquiry } from '../utils/enquiry';
import { SITE } from '../data/site';

const EMPTY = { email: '', link: '', goal: AUDIT_GOALS[0] };

export default function Audit() {
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState({ field: '', message: '' });
  const [sent, setSent] = useState(''); // '', 'sent' or 'email'
  const [sending, setSending] = useState(false);

  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isEmail(values.email)) return setError({ field: 'email', message: 'Enter a valid email address.' });
    if (!values.link.trim()) return setError({ field: 'link', message: 'Enter your website or Instagram link.' });
    setError({ field: '', message: '' });
    setSending(true);
    sendEnquiry('Free marketing audit request', { Email: values.email, Link: values.link, Goal: values.goal })
      .then((how) => {
        setSent(how);
        if (how === 'sent') setValues(EMPTY);
      })
      .catch(() => setError({ field: '', message: `We couldn’t send your request. Please email ${SITE.email}.` }))
      .finally(() => setSending(false));
  };

  const invalid = (f) => (error.field === f ? 'true' : undefined);

  return (
    <PageShell
      id="page-audit"
      title={<>Free marketing <span className="text-accent">audit</span></>}
      lead="Share your website or Instagram and we will send a short report on what to fix first. It takes 48 hours and costs nothing."
    >
      <div className="split">
        <form className="form-stack" noValidate onSubmit={handleSubmit}>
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
          <input
            className="field"
            name="link"
            value={values.link}
            onChange={update}
            placeholder="Website or Instagram link"
            aria-label="Website or Instagram link"
            autoComplete="url"
            inputMode="url"
            aria-invalid={invalid('link')}
          />
          <select className="field" name="goal" value={values.goal} onChange={update} aria-label="Main goal">
            {AUDIT_GOALS.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          <div className="form-error" role="alert">
            {error.message}
          </div>
          <button className="btn" type="submit" disabled={sending} aria-busy={sending || undefined}>
            {sending ? 'Sending…' : 'Send my free audit'}
          </button>
          {sent === 'sent' && (
            <div className="form-success" role="status">
              Thanks. Your audit is on its way. Ready to act on it? <Link to="/pricing/">See our packages</Link>.
            </div>
          )}
          {sent === 'email' && (
            <div className="form-success" role="status">
              Your email app should open with your request ready. Press send and we’ll get your audit started. If nothing
              opened, email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </div>
          )}
        </form>
        <aside className="sidebar">
          <h3>What you get</h3>
          <p className="note">Three quick wins for your brand, a competitor snapshot and one recommended package, all in a short PDF.</p>
        </aside>
      </div>
    </PageShell>
  );
}
