import { useMemo, useRef, useState } from 'react';
import { MANIFESTO } from '../../data/content';
import { useScroll } from '../../hooks/useScroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './Manifesto.css';

// Words light up one by one as the paragraph scrolls through the viewport.
export default function Manifesto() {
  const reduced = useReducedMotion();
  const textRef = useRef(null);
  const words = useMemo(() => MANIFESTO.text.split(' '), []);
  const [lit, setLit] = useState(0);

  useScroll(() => {
    const el = textRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.3)));
    setLit(Math.round(progress * words.length));
  });

  return (
    <section id="manifesto" className="section manifesto">
      <div className="container">
        <h2 className="visually-hidden">Our philosophy</h2>
        <p ref={textRef} className="manifesto__text">
          {words.map((word, i) => {
            const key = word.replace(/[^a-z]/gi, '').toLowerCase();
            const strong = MANIFESTO.highlight.includes(key);
            const on = reduced || i < lit;
            return (
              <span key={i}>
                <span className={`manifesto__word ${strong ? 'text-accent' : ''} ${on ? 'is-lit' : ''}`}>{word}</span>
                {i < words.length - 1 ? ' ' : ''}
              </span>
            );
          })}
        </p>
        <span className="signature">{MANIFESTO.signature}</span>
      </div>
    </section>
  );
}
