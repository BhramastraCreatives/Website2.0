import { SERVICES } from '../../data/content';
import Reveal from '../Reveal';
import './Services.css';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="eyebrow">01 — Services</div>
        <Reveal className="section-head">
          <h2>
            What we <span className="text-accent">do</span>
          </h2>
          <span className="signature">six ways to strike</span>
        </Reveal>
        <div className="services-grid">
          {SERVICES.map((s) => (
            <Reveal as="article" key={s.title} fx="tilt" className="service-card">
              <div className={`art art--${s.art}`} />
              <span className="service-card__arrow" aria-hidden="true">
                ↗
              </span>
              <h3>{s.title}</h3>
              <p>{s.short}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
