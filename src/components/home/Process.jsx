import { useRef, useState } from 'react';
import { PROCESS_STEPS } from '../../data/content';
import { useScroll } from '../../hooks/useScroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './Process.css';

// Timeline steps light up as each reaches 62% of the viewport height.
export default function Process() {
  const reduced = useReducedMotion();
  const listRef = useRef(null);
  const [active, setActive] = useState(0);

  useScroll(() => {
    if (!listRef.current) return;
    const steps = listRef.current.children;
    let count = 0;
    for (const el of steps) if (el.getBoundingClientRect().top < window.innerHeight * 0.62) count += 1;
    setActive(count);
  });

  return (
    <section id="process" className="section">
      <div className="container process">
        <h2 className="process__title">
          How we <span className="text-accent">strike</span>
        </h2>
        <ol className="process__steps" ref={listRef}>
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.title} className={`process__step ${reduced || i < active ? 'is-active' : ''}`}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
