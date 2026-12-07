import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import FxCard from '../components/FxCard';
import ContactLink from '../components/ContactLink';
import { ABOUT, VALUES, WHY_US } from '../data/content';
import './About.css';

export default function About() {
  return (
    <PageShell
      id="page-about"
      title={<>About <span className="text-accent">us</span></>}
      lead={ABOUT.intro[0]}
    >
      <div className="about-split">
        <div>
          <p className="about-split__text">{ABOUT.intro[1]}</p>
          <h2>{ABOUT.approach.heading}</h2>
          <p className="about-split__text">{ABOUT.approach.text}</p>
        </div>
        <div className="about-diff">
          <h2>{ABOUT.difference.heading}</h2>
          <ul>
            {ABOUT.difference.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <h2 className="about-values__title">
        Strike, stick, <span className="text-accent">scale</span>
      </h2>
      <div className="panel-grid">
        {VALUES.map((v) => (
          <FxCard key={v.title} className="glass-card spotlight spotlight--soft">
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </FxCard>
        ))}
      </div>

      <section className="about-why">
        <h2>Why brands work with our digital agency</h2>
        <dl>
          {WHY_US.map((w) => (
            <div key={w.title}>
              <dt>{w.title}</dt>
              <dd>{w.text}</dd>
            </div>
          ))}
        </dl>
        <div className="button-row">
          <ContactLink className="btn">Start a project</ContactLink>
          <Link className="btn btn--ghost" to="/services/">Explore our services</Link>
        </div>
      </section>
    </PageShell>
  );
}
