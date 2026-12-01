import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useUi } from '../../context/UiContext';
import { useScroll } from '../../hooks/useScroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import Particles from '../Particles';
import './Hero.css';

// Splits a word into letters that rise in one by one, and roll on hover.
function SplitWord({ text, className, startIndex }) {
  return (
    <span className={className} aria-hidden="true">
      {text.split('').map((c, i) => (
        <span className="char" key={i}>
          <span className="char__inner" style={{ '--i': startIndex + i }}>
            <span className="char__roll" data-c={c}>
              {c}
            </span>
          </span>
        </span>
      ))}
    </span>
  );
}

function HeroVisual({ visualRef }) {
  return (
    <div className="hero__visual" ref={visualRef} aria-hidden="true">
      <svg viewBox="0 0 400 400">
        <defs>
          <radialGradient id="hero-glow" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#ff5468" stopOpacity=".35" />
            <stop offset="1" stopColor="#ff5468" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="url(#hero-glow)" />
        <g className="hero__ring hero__ring--outer" fill="none" stroke="#ff5468" strokeOpacity=".45">
          <circle cx="200" cy="200" r="180" strokeDasharray="2 10" />
          <circle cx="200" cy="200" r="150" strokeDasharray="40 14" strokeOpacity=".3" />
        </g>
        <g className="hero__ring hero__ring--inner" fill="none" stroke="#8e96ff" strokeOpacity=".4">
          <circle cx="200" cy="200" r="120" strokeDasharray="6 8" />
          <path d="M200 20 V60 M200 340 V380 M20 200 H60 M340 200 H380" />
        </g>
        <g className="hero__emblem">
          <use href="#bc-logo" x="110" y="110" width="180" height="180" />
        </g>
      </svg>
    </div>
  );
}

export default function Hero() {
  const { ready } = useUi();
  const reduced = useReducedMotion();
  const visual = useRef(null);

  // Gentle parallax on the emblem (desktop only — CSS disables it on mobile).
  useScroll(() => {
    if (reduced || !visual.current || window.scrollY > window.innerHeight * 1.5) return;
    visual.current.style.transform = `translateY(calc(-50% + ${window.scrollY * 0.14}px))`;
  });

  const animated = !reduced;

  return (
    <header id="hero" className="hero grain">
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <HeroVisual visualRef={visual} />

      <div className="container hero__content">
        <div className="eyebrow hero__eyebrow">Creative marketing studio</div>
        <h1 className={`hero__title ${animated ? 'is-split' : ''} ${ready ? 'is-ready' : ''}`}>
          <span className="visually-hidden">Bhramastra Creative’s</span>
          {animated ? (
            <>
              <SplitWord text="Bhramastra" className="hero__line1" startIndex={0} />
              <SplitWord text="Creative’s" className="hero__line2" startIndex={10} />
            </>
          ) : (
            <>
              <span className="hero__line1" aria-hidden="true">Bhramastra</span>
              <span className="hero__line2" aria-hidden="true">Creative’s</span>
            </>
          )}
        </h1>
        <p className="hero__lead">We build brands that command attention and convert it into growth.</p>
        <div className="button-row hero__actions">
          <Link className="btn" to="/audit">
            Get a free audit
          </Link>
          <Link className="btn btn--ghost" to="/pricing">
            See packages
          </Link>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <i />
        Scroll
      </div>
      <Particles />
    </header>
  );
}
