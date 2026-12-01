import { useFunnel } from '../context/FunnelContext';
import { ORDER_BUMP, UPSELL } from '../data/packages';
import { inr } from '../utils/format';
import './OrderSummary.css';

export default function OrderSummary() {
  const { package: pkg, bump, upsell, total } = useFunnel();
  return (
    <div className="order-summary">
      <div className="order-summary__line">
        <span>{pkg ? `${pkg.name} package` : 'No package chosen'}</span>
        <b>{pkg ? inr(pkg.price) : ''}</b>
      </div>
      {bump && (
        <div className="order-summary__line">
          <span>{ORDER_BUMP.label}</span>
          <b>{inr(ORDER_BUMP.price)}</b>
        </div>
      )}
      {upsell && (
        <div className="order-summary__line">
          <span>{UPSELL.label}</span>
          <b>{inr(UPSELL.price)}</b>
        </div>
      )}
      <div className="order-summary__line order-summary__line--total">
        <span>Total</span>
        <b>{inr(total)}</b>
      </div>
    </div>
  );
}
