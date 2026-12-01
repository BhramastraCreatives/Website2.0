import PageShell from '../components/PageShell';
import FxCard from '../components/FxCard';
import { SERVICES } from '../data/content';
import './Services.css';

export default function ServicesPage() {
  return (
    <PageShell
      id="page-services"
      metaTitle="Services"
      metaDescription="Brand identity, social media, performance marketing, video, websites and SEO from one studio."
      eyebrow="What we offer"
      title={<>Our <span className="text-accent">services</span></>}
      lead="Everything a brand needs to be seen, trusted and chosen, from one studio."
    >
      {SERVICES.map((s) => (
        <FxCard key={s.title} className="glass-card spotlight spotlight--soft service-row">
          <h3>{s.title}</h3>
          <p>{s.long}</p>
        </FxCard>
      ))}
    </PageShell>
  );
}
