import { Navigate } from 'react-router-dom';
import { useFunnel } from '../context/FunnelContext';

// Funnel guard (same rules as the original): checkout and payment need a
// chosen package; the upsell and thank-you pages need a completed payment.
export default function RequireFunnel({ step, children }) {
  const { pkg, paid } = useFunnel();
  const allowed = step === 'paid' ? paid : Boolean(pkg);
  return allowed ? children : <Navigate to="/pricing/" replace />;
}
