import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS, SITE } from '../data/site';
import { useUi } from '../context/UiContext';
import { useScroll } from '../hooks/useScroll';
import Logo, { LogoMark } from './Logo';
import ContactLink from './ContactLink';
import SocialLinks from './SocialLinks';
import './Navbar.css';

export default function Navbar() {
  const { menuOpen, setMenuOpen } = useUi();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useScroll(() => setScrolled(window.scrollY > 40));

  // Close the menu whenever the route changes.
  useEffect(() => setMenuOpen(false), [location.key, setMenuOpen]);

  // Lock page scroll while the full-screen menu is open; Escape closes it.
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, setMenuOpen]);

  // Close the mobile menu if the window grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 821px)');
    const onChange = (e) => e.matches && setMenuOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [setMenuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <nav className={`nav ${scrolled ? 'is-scrolled' : ''}`} aria-label="Main">
      <div className="nav__topbar">
        <span>Now booking new projects</span>
        <span>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
        </span>
      </div>

      <div className="nav__row">
        <Logo onClick={close} />

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <div className={`nav__links ${menuOpen ? 'is-open' : ''}`} id="site-menu">
          {NAV_LINKS.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) => `nav__link ${isActive ? 'is-current' : ''}`}
              style={{ '--i': i }}
              onClick={close}
            >
              <span className="nav__index" aria-hidden="true">
                0{i + 1}
              </span>
              {link.label}
            </NavLink>
          ))}
          <ContactLink className="btn nav__cta" style={{ '--i': NAV_LINKS.length - 1 }}>
            Start a Project
          </ContactLink>

          <div className="nav__menu-footer" style={{ '--i': NAV_LINKS.length }}>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
            <SocialLinks className="nav__social" limit={3} />
          </div>
          <LogoMark className="nav__watermark" />
        </div>
      </div>
    </nav>
  );
}
