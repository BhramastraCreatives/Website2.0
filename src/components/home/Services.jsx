import { Link } from 'react-router-dom';
import { SERVICE_LIST, servicePath } from '../../data/services';
import Reveal from '../Reveal';
import ServiceCard from '../ServiceCard';
import Arrow from '../Arrow';
import './Services.css';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <Reveal className="section-head">
          <h2>
            What we <span className="text-accent">do</span>
          </h2>
          <span className="signature">six ways to strike</span>
        </Reveal>
        <p className="section-lead">
          From brand to <Link to={servicePath('social-media-marketing')}>social media marketing</Link>, ads and search.
        </p>
        <div className="services-grid">
          {SERVICE_LIST.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
        <div className="services-more">
          <Link className="text-link" to="/services/">
            Compare all services <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
