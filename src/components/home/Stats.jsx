import { useEffect, useRef } from 'react';
import { STATS } from '../../data/content';
import { prefersReducedMotion } from '../../utils/media';
import './Stats.css';

// Number that counts up (ease-out) the first time it is 60% visible.
function Counter({ value, suffix }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let frame = 0;
    const format = (v) => (value % 1 ? v.toFixed(1) : Math.round(v)) + suffix;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = prefersReducedMotion() ? 1 : 1600;
        const tick = (now) => {
          const k = Math.min(1, (now - start) / duration);
          el.textContent = format(value * (1 - Math.pow(1 - k, 3)));
          if (k < 1) frame = requestAnimationFrame(tick);
        };
        tick(start);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, suffix]);

  return (
    <b ref={ref} aria-hidden="true">
      0
    </b>
  );
}

export default function Stats() {
  return (
    <div className="container">
      <dl className="stats">
        {STATS.map((s) => (
          <div key={s.label} className="stats__item">
            <dt className="visually-hidden">{s.label}</dt>
            <dd>
              <span className="visually-hidden">
                {s.value}
                {s.suffix}
              </span>
              <Counter value={s.value} suffix={s.suffix} />
              <span className="stats__label" aria-hidden="true">
                {s.label}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
