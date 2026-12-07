import { WHY_US } from '../../data/content';
import Reveal from '../Reveal';
import './WhyUs.css';

// Strengths that describe how the studio works. No invented numbers.
export default function WhyUs() {
  return (
    <section id="why" className="section section--alt">
      <div className="container why">
        <Reveal className="why__head">
          <h2>
            Why choose <span className="text-accent">us</span>
          </h2>
          <p>What working with our digital marketing company looks like.</p>
        </Reveal>
        <ul className="why__list">
          {WHY_US.map((w, i) => (
            <Reveal as="li" key={w.title} className="why__item" style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
