import PageShell from '../components/PageShell';
import FxCard from '../components/FxCard';
import { VALUES } from '../data/content';

export default function About() {
  return (
    <PageShell
      id="page-about"
      metaTitle="About"
      metaDescription="Bhramastra Creative’s brings strategy, cinematic content and paid media together in one team."
      eyebrow="About the studio"
      title={<>About <span className="text-accent">us</span></>}
      lead="Bhramastra Creative’s is a marketing agency for brands that want to be remembered. We bring strategy, cinematic content and paid media together in one team."
    >
      <div className="panel-grid">
        {VALUES.map((v) => (
          <FxCard key={v.title} className="glass-card spotlight spotlight--soft">
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </FxCard>
        ))}
      </div>
    </PageShell>
  );
}
