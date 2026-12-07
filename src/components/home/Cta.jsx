import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useFinePointer } from '../../hooks/useReducedMotion';
import { scrollToId } from '../../utils/scroll';
import Particles from '../Particles';
import './Cta.css';

// Closing call to action with a "magnetic" button that leans toward the cursor.
export default function Cta() {
  const fine = useFinePointer();
  const button = useRef(null);

  const onMove = (e) => {
    const el = button.current;
    if (!fine || !el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    if (Math.hypot(dx, dy) < 240) el.style.transform = `translate(${dx * 0.3}px, ${dy * 0.3}px)`;
  };
  const onLeave = () => {
    if (button.current) button.current.style.transform = '';
  };

  return (
    <section id="cta" className="section cta grain" onMouseMove={onMove} onMouseLeave={onLeave}>
      <h2 className="cta__title">
        Ready to
        <br />
        <span className="text-outline">light it up?</span>
      </h2>
      <p className="cta__text">
        Tell us your goals, or start with a <Link to="/audit/">free audit</Link>.
      </p>
      <button ref={button} type="button" className="cta__button" onClick={() => scrollToId('contact')}>
        Let’s talk
      </button>
      <Particles />
    </section>
  );
}
