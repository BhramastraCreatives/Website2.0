import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import ServiceCard from '../components/ServiceCard';
import Faq from '../components/Faq';
import ContactLink from '../components/ContactLink';
import { SERVICE_LIST } from '../data/services';
import { HOME_FAQ } from '../data/content';
import './Services.css';

export default function ServicesPage() {
  return (
    <PageShell
      id="page-services"
      title={<>Digital marketing <span className="text-accent">services</span></>}
      lead="Everything a brand needs to be seen, trusted and chosen."
    >
      <div className="services-grid">
        {SERVICE_LIST.map((s) => (
          <ServiceCard key={s.slug} service={s} headingLevel={2} />
        ))}
      </div>

      <section className="services-hub__together">
        <h2>Better together</h2>
        <p>
          Every service works alone, or combined in our <Link to="/pricing/">packages</Link>.
        </p>
        <div className="button-row">
          <ContactLink className="btn">Start a project</ContactLink>
          <Link className="btn btn--ghost" to="/audit/">Get a free audit</Link>
        </div>
      </section>

      <section className="services-hub__faq">
        <h2>Questions about our services</h2>
        <Faq items={HOME_FAQ.slice(1, 5)} />
      </section>
    </PageShell>
  );
}
