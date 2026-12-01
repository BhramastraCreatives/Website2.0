import { Link, useNavigate } from 'react-router-dom';
import PageShell from '../components/PageShell';
import FxCard from '../components/FxCard';
import { PACKAGES } from '../data/packages';
import { useFunnel } from '../context/FunnelContext';
import { inr } from '../utils/format';
import './Pricing.css';

export default function Pricing() {
  const { choosePackage } = useFunnel();
  const navigate = useNavigate();

  const choose = (id) => {
    choosePackage(id);
    navigate('/checkout');
  };

  return (
    <PageShell
      id="page-pricing"
      metaTitle="Packages & pricing"
      metaDescription="Monthly marketing packages from ₹24,999. No long contracts, and you can upgrade any time."
      eyebrow="Pricing"
      title={<>Packages &amp; <span className="text-accent">pricing</span></>}
      lead="Choose a monthly package. No long contracts, and you can upgrade any time."
    >
      <div className="pricing-grid">
        {Object.values(PACKAGES).map((pkg) => (
          <FxCard
            as="article"
            key={pkg.id}
            tilt
            className={`price-card glass-card spotlight spotlight--soft ${pkg.popular ? 'price-card--popular' : ''}`}
          >
            {pkg.popular && <span className="price-card__badge">Most popular</span>}
            <h3>{pkg.name}</h3>
            <div className="price-card__price">
              {inr(pkg.price)}
              <small> /month</small>
            </div>
            <ul>
              {pkg.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <button type="button" className="btn" onClick={() => choose(pkg.id)}>
              Choose {pkg.name}
            </button>
          </FxCard>
        ))}
      </div>
      <p className="note pricing__note">
        Not sure yet? <Link to="/audit">Get a free marketing audit first.</Link>
      </p>
    </PageShell>
  );
}
