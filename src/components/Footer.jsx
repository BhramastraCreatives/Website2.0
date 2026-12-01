import { Link } from 'react-router-dom';
import { SITE } from '../data/site';
import { SERVICE_SHORT_NAMES } from '../data/content';
import Logo from './Logo';
import ContactForm from './ContactForm';
import SocialLinks from './SocialLinks';
import './Footer.css';

const EXPLORE = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
];

const FOOTER_SERVICE_LABELS = SERVICE_SHORT_NAMES.map((s) => (s === 'Website' ? 'Web Design' : s));

export default function Footer() {
  const backToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0 });
  };

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__contact">
            <h2 className="footer__title">
              Start a <span className="text-accent">project</span>
            </h2>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
            <SocialLinks className="footer__social" />
          </div>
          <ContactForm />
        </div>

        <div className="footer__links">
          <div className="footer__brand">
            <Logo />
            <p>A premium creative marketing agency. {SITE.tagline}</p>
          </div>
          <div>
            <h4>Explore</h4>
            {EXPLORE.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </div>
          <div>
            <h4>Services</h4>
            {FOOTER_SERVICE_LABELS.map((label) => (
              <Link key={label} to="/?section=services">
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h4>Connect</h4>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
            <SocialLinks className="footer__connect-social" limit={2} />
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          BHRAMASTRA
        </div>
      </div>

      <div className="footer__bottom">
        <span>
          © {SITE.year} {SITE.name}. All rights reserved.
        </span>
        <a href="#/" onClick={backToTop}>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
