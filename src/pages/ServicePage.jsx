import { Link, useParams } from 'react-router-dom';
import { getService } from '../data/services';
import Breadcrumbs from '../components/Breadcrumbs';
import ContactLink from '../components/ContactLink';
import Faq from '../components/Faq';
import Reveal from '../components/Reveal';
import ServiceArt from '../components/ServiceArt';
import ServiceCard from '../components/ServiceCard';
import Arrow from '../components/Arrow';
import NotFound from './NotFound';
import './ServicePage.css';

function Check() {
  return (
    <svg className="svc-check" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M2.5 8.5 L6.5 12 L13.5 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

// One template for every service; all copy comes from data/services.js.
export default function ServicePage() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFound />;
  const { hero, intro, meaning, problems, included, benefits, process, why, examples, faqs, cta } = service;

  return (
    <main id={`service-${service.slug}`} className="svc">
      <header className="svc-hero">
        <div className="container svc-hero__grid">
          <div className="svc-hero__copy">
            <Breadcrumbs />
            <h1 className="svc-hero__title">{hero.h1}</h1>
            <p className="svc-hero__lead">{hero.lead}</p>
            <div className="button-row">
              <ContactLink className="btn">Start a project</ContactLink>
              <Link className="btn btn--ghost" to="/audit/">
                Get a free audit
              </Link>
            </div>
          </div>
          <div className="svc-hero__art art-frame">
            <div className={`art art--${service.art}`} />
            <ServiceArt art={service.art} label={`${service.title} illustration`} />
          </div>
        </div>
      </header>

      <section className="section svc-intro">
        <div className="container">
          <div className="svc-intro__lead">
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Reveal className="svc-split">
            <h2 className="svc-h2">{meaning.heading}</h2>
            <div className="svc-prose">
              {meaning.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container svc-split">
          <h2 className="svc-h2">{problems.heading}</h2>
          <ul className="svc-problems">
            {problems.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="svc-h2 svc-h2--wide">{included.heading}</h2>
          <div className="svc-included">
            {included.items.map((item) => (
              <Reveal key={item.title} className="svc-included__item">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section svc-benefits">
        <div className="container svc-split">
          <h2 className="svc-h2">{benefits.heading}</h2>
          <ul className="svc-benefits__list">
            {benefits.items.map((item) => (
              <li key={item}>
                <Check />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="svc-h2 svc-h2--wide">{process.heading}</h2>
          <ol className="svc-process">
            {process.steps.map((step, i) => (
              <Reveal as="li" key={step.title} className="svc-process__step" style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className="svc-process__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="svc-h2 svc-h2--wide">{why.heading}</h2>
          <div className="svc-why">
            {why.items.map((item) => (
              <div key={item.title} className="svc-why__item">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container svc-split">
          <div>
            <h2 className="svc-h2">{examples.heading}</h2>
            <p className="svc-examples__text">{examples.text}</p>
            <Link className="text-link" to="/work/">
              See our work <Arrow />
            </Link>
          </div>
          <ul className="svc-deliverables">
            {examples.items.map((item) => (
              <li key={item}>
                <Check />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container svc-split">
          <h2 className="svc-h2">{service.title}: FAQs</h2>
          <Faq items={faqs} />
        </div>
      </section>

      <section className="svc-cta grain">
        <div className="container svc-cta__inner">
          <h2 className="svc-cta__title">{cta.heading}</h2>
          <p>{cta.text}</p>
          <div className="button-row">
            <ContactLink className="btn">Start a project</ContactLink>
            <Link className="btn btn--ghost" to="/pricing/">
              See packages
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="svc-related__head">
            <h2 className="svc-h2">Related services</h2>
            <Link className="text-link" to="/services/">
              All services <Arrow />
            </Link>
          </div>
          <div className="services-grid">
            {service.related.map((s) => {
              const rel = getService(s);
              return <ServiceCard key={s} service={rel} />;
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

