import { useNavigate } from 'react-router-dom';
import PageShell from '../components/PageShell';
import { useFunnel } from '../context/FunnelContext';
import { UPSELL } from '../data/packages';
import { inr } from '../utils/format';

export default function Upsell() {
  const { acceptUpsell } = useFunnel();
  const navigate = useNavigate();

  const accept = () => {
    acceptUpsell();
    navigate('/thanks');
  };

  return (
    <PageShell
      id="page-upsell"
      metaTitle="Add a reel pack"
      before={<span className="signature">Order placed. One more thing</span>}
      title={<>Add a <span className="text-accent">reel pack</span></>}
      lead={`Get 10 scroll-stopping reels, scripted, shot and edited, for ${inr(UPSELL.price)} instead of ${inr(UPSELL.wasPrice)}. This price is only available right now.`}
    >
      <div className="button-row">
        <button className="btn" type="button" onClick={accept}>
          Yes, add it for {inr(UPSELL.price)}
        </button>
        <button className="btn btn--ghost" type="button" onClick={() => navigate('/thanks')}>
          No thanks
        </button>
      </div>
    </PageShell>
  );
}
