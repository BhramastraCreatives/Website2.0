import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useUi } from '../../context/UiContext';
import { useScroll } from '../../hooks/useScroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { LOGO_LAYERS, ROTATIONS } from '../../data/logo';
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

// The logo lotus drawn inline (rather than via the #bc-logo symbol) so each
// petal can move: hover opens it slightly, click or Enter blooms it fully.
function Lotus() {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((o) => !o);

  return (
    <g
      className={`lotus ${open ? 'is-open' : ''}`}
      transform="translate(110 110) scale(2.8125)"
      role="button"
      tabIndex={0}
      aria-pressed={open}
      aria-label={open ? 'Close the lotus' : 'Bloom the lotus'}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      }}
    >
      <circle className="lotus__focus" cx="32" cy="32" r="31.6" />
      <circle cx="32" cy="32" r="29.5" fill="#070a1a" stroke="url(#bc-shine)" strokeWidth="2" />
      <circle cx="32" cy="32" r="26.5" fill="none" stroke="#3a35c8" strokeWidth=".8" />
      <circle className="lotus__glow" cx="32" cy="32" r="27" fill="url(#lotus-glow)" />
      <g transform="translate(32 32)" strokeLinejoin="round">
        {LOGO_LAYERS.map((layer, i) => (
          <g
            key={i}
            className={`lotus__layer ${layer.fill === 'none' ? 'lotus__layer--line' : ''}`}
            style={{
              '--d': i,
              '--lift': layer.bloom.lift,
              '--grow': layer.bloom.grow,
              '--twist': layer.bloom.twist,
            }}
            fill={layer.fill}
            stroke={layer.stroke}
            strokeWidth={layer.strokeWidth}
            strokeOpacity={layer.strokeOpacity}
          >
            {layer.scales.flatMap((s) =>
              ROTATIONS.map((r) => (
                <g key={`${s}-${r}`} transform={`rotate(${r + layer.offset})`}>
                  <g className="lotus__petal">
                    <use href="#bc-petal-path" transform={`scale(${s})`} />
                    {layer.bright && (
                      <use className="lotus__bright" href="#bc-petal-path" transform={`scale(${s})`} fill={layer.bright} />
                    )}
                  </g>
                </g>
              )),
            )}
          </g>
        ))}
        <circle className="lotus__heart" r="2.4" fill="url(#bc-shine)" />
      </g>
    </g>
  );
}

function HeroVisual({ visualRef }) {
  return (
    <div className="hero__visual" ref={visualRef}>
      <svg viewBox="0 0 400 400" focusable="false">
        <defs>
          <radialGradient id="hero-glow" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#ff5468" stopOpacity=".35" />
            <stop offset="1" stopColor="#ff5468" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lotus-glow" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#ffc4cc" stopOpacity=".9" />
            <stop offset=".45" stopColor="#ff5468" stopOpacity=".45" />
            <stop offset="1" stopColor="#4b44d6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="url(#hero-glow)" aria-hidden="true" />
        <g className="hero__ring hero__ring--outer" fill="none" stroke="#ff5468" strokeOpacity=".45" aria-hidden="true">
          <circle cx="200" cy="200" r="180" strokeDasharray="2 10" />
          <circle cx="200" cy="200" r="150" strokeDasharray="40 14" strokeOpacity=".3" />
        </g>
        <g className="hero__ring hero__ring--inner" fill="none" stroke="#8e96ff" strokeOpacity=".4" aria-hidden="true">
          <circle cx="200" cy="200" r="120" strokeDasharray="6 8" />
          <path d="M200 20 V60 M200 340 V380 M20 200 H60 M340 200 H380" />
        </g>
        <g className="hero__emblem">
          <Lotus />
        </g>
      </svg>
    </div>
  );
}

export default function Hero() {
  const { ready } = useUi();
  const reduced = useReducedMotion();
  const visual = useRef(null);
  // The page arrives as prerendered HTML. React keeps the server's attributes
  // while it attaches, so the letter animation only starts once the hero has
  // mounted; otherwise an early "ready" would be lost.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const go = ready && mounted;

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
        {/* The wordmark is display type; the page's H1 is the headline below it */}
        <p className={`hero__title ${animated ? 'is-split' : ''} ${go ? 'is-ready' : ''}`}>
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
        </p>
        <h1 className="hero__headline">Digital marketing agency for brands that refuse to blend in</h1>
        <p className="hero__lead">We build brands that command attention and convert it into growth.</p>
        <div className="button-row hero__actions">
          <Link className="btn" to="/audit/">
            Get a free audit
          </Link>
          <Link className="btn btn--ghost" to="/pricing/">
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
