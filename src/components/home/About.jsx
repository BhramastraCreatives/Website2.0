import { Link } from 'react-router-dom';
import { ABOUT } from '../../data/content';
import Reveal from '../Reveal';
import Arrow from '../Arrow';
import './About.css';

// Who we are, how we work and what sets us apart.
export default function About() {
  return (
    <section id="about" className="section home-about">
      <div className="container home-about__grid">
        <Reveal>
          <h2 className="home-about__title">{ABOUT.heading}</h2>
          {ABOUT.intro.map((p) => (
            <p key={p} className="home-about__text">{p}</p>
          ))}
          <Link className="text-link" to="/about/">
            More about us <Arrow />
          </Link>
        </Reveal>
        <Reveal className="home-about__aside">
          <h3>{ABOUT.approach.heading}</h3>
          <p>{ABOUT.approach.text}</p>
          <h3>{ABOUT.difference.heading}</h3>
          <ul>
            {ABOUT.difference.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
