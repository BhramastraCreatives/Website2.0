import { Link } from 'react-router-dom';
import { servicePath } from '../data/services';
import Reveal from './Reveal';
import ServiceArt from './ServiceArt';
import Arrow from './Arrow';
import './home/Services.css';

// Service card used on the home page, the services hub and related services.
// The "Explore service" link stretches over the whole card, so the card is one
// large target while screen readers hear a single, clearly named link.
export default function ServiceCard({ service, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  return (
    <Reveal as="article" fx="tilt" className="service-card">
      <div className={`art art--${service.art}`} />
      <ServiceArt art={service.art} className="service-card__art service-art--still" />
      <H>{service.title}</H>
      <p>{service.short}</p>
      <Link className="service-card__link" to={servicePath(service.slug)}>
        Explore service<span className="visually-hidden">: {service.title}</span>
        <Arrow />
      </Link>
    </Reveal>
  );
}
