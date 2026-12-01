import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageShell from '../components/PageShell';
import CheckoutSteps from '../components/CheckoutSteps';
import OrderSummary from '../components/OrderSummary';
import { useFunnel } from '../context/FunnelContext';
import { inr } from '../utils/format';

const METHODS = ['UPI', 'Card', 'Net banking'];

export default function Payment() {
  const { total, pay } = useFunnel();
  const navigate = useNavigate();
  const [method, setMethod] = useState(METHODS[0]);

  // Demo only: no real payment is taken. Connect Razorpay or Stripe here.
  const handlePay = () => {
    pay();
    navigate('/upsell');
  };

  return (
    <PageShell
      id="page-payment"
      metaTitle="Complete your purchase"
      before={<CheckoutSteps current={1} />}
      title={<>Complete your <span className="text-accent">purchase</span></>}
    >
      <div className="split">
        <div>
          <fieldset className="payment__methods">
            <legend className="visually-hidden">Payment method</legend>
            {METHODS.map((m) => (
              <label key={m} className="option">
                <input type="radio" name="payment-method" value={m} checked={method === m} onChange={() => setMethod(m)} />
                {m}
              </label>
            ))}
          </fieldset>
          <p className="note">
            This is a demo checkout, so no real payment is taken. Connect Razorpay or Stripe to accept live payments.
          </p>
          <button className="btn" type="button" onClick={handlePay}>
            Pay {inr(total)}
          </button>
          <p className="note">
            <Link to="/checkout">← Back to details</Link>
          </p>
        </div>
        <aside className="sidebar">
          <h3>Your order</h3>
          <OrderSummary />
        </aside>
      </div>
    </PageShell>
  );
}
