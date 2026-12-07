import { Link } from 'react-router-dom';
import { HOME_FAQ } from '../../data/content';
import Faq from '../Faq';
import Arrow from '../Arrow';
import './HomeFaq.css';

export default function HomeFaq() {
  return (
    <section id="faq" className="section">
      <div className="container home-faq">
        <div>
          <h2 className="home-faq__title">
            Questions, <span className="text-accent">answered</span>
          </h2>
          <p className="home-faq__text">Ask us anything; we reply within one working day.</p>
          <Link className="text-link" to="/contact/">
            Contact us <Arrow />
          </Link>
        </div>
        <Faq items={HOME_FAQ} />
      </div>
    </section>
  );
}
