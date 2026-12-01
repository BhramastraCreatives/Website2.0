import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageShell from '../components/PageShell';
import CheckoutSteps from '../components/CheckoutSteps';
import OrderSummary from '../components/OrderSummary';
import { useFunnel } from '../context/FunnelContext';
import { ORDER_BUMP } from '../data/packages';
import { inr } from '../utils/format';
import { isEmail, hasMinDigits } from '../utils/validation';

export default function Checkout() {
  const { bump, setBump, submitDetails } = useFunnel();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: '', email: '', phone: '', company: '' });
  const [error, setError] = useState({ field: '', message: '' });

  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!values.name.trim()) return setError({ field: 'name', message: 'Enter your name.' });
    if (!isEmail(values.email)) return setError({ field: 'email', message: 'Enter a valid email address.' });
    if (!hasMinDigits(values.phone, 10))
      return setError({ field: 'phone', message: 'Enter a phone number with at least 10 digits.' });
    setError({ field: '', message: '' });
    submitDetails(values.name);
    navigate('/payment');
  };

  const invalid = (f) => (error.field === f ? 'true' : undefined);

  return (
    <PageShell
      id="page-checkout"
      metaTitle="Secure checkout"
      before={<CheckoutSteps current={0} />}
      title={<>Secure <span className="text-accent">checkout</span></>}
    >
      <div className="split">
        <form className="form-stack" noValidate onSubmit={handleSubmit}>
          <input className="field" name="name" value={values.name} onChange={update} placeholder="Full name" aria-label="Full name" autoComplete="name" aria-invalid={invalid('name')} />
          <input className="field" name="email" type="email" value={values.email} onChange={update} placeholder="Email address" aria-label="Email address" autoComplete="email" inputMode="email" aria-invalid={invalid('email')} />
          <input className="field" name="phone" type="tel" value={values.phone} onChange={update} placeholder="Phone number" aria-label="Phone number" autoComplete="tel" aria-invalid={invalid('phone')} />
          <input className="field" name="company" value={values.company} onChange={update} placeholder="Company (optional)" aria-label="Company" autoComplete="organization" />
          <label className="option">
            <input type="checkbox" checked={bump} onChange={(e) => setBump(e.target.checked)} />
            <span>
              Add a brand audit &amp; competitor report for {inr(ORDER_BUMP.price)} (usually {inr(ORDER_BUMP.wasPrice)})
            </span>
          </label>
          <div className="form-error" role="alert">
            {error.message}
          </div>
          <button className="btn" type="submit">
            Continue to payment
          </button>
        </form>
        <aside className="sidebar">
          <h3>Your order</h3>
          <OrderSummary />
        </aside>
      </div>
    </PageShell>
  );
}
