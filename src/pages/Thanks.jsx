import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import CheckoutSteps from '../components/CheckoutSteps';
import OrderSummary from '../components/OrderSummary';
import FxCard from '../components/FxCard';
import { useFunnel } from '../context/FunnelContext';
import { NEXT_STEPS } from '../data/content';

export default function Thanks() {
  const { name, id } = useFunnel();
  return (
    <PageShell
      id="page-thanks"
      metaTitle="Order confirmed"
      before={<CheckoutSteps current={2} />}
      title={<>Thank you, <span className="text-accent">{name || 'there'}</span></>}
      lead={<>Your order <b>{id}</b> is confirmed. Here is what happens next.</>}
    >
      <div className="panel-grid">
        {NEXT_STEPS.map((s) => (
          <FxCard key={s.title} className="glass-card spotlight spotlight--soft">
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </FxCard>
        ))}
      </div>
      <div className="button-row thanks__actions">
        <Link className="btn" to="/contact">
          Book your kick-off call
        </Link>
        <Link className="btn btn--ghost" to="/">
          Back to home
        </Link>
      </div>
      <aside className="sidebar thanks__summary">
        <h3>Order summary</h3>
        <OrderSummary />
      </aside>
    </PageShell>
  );
}
