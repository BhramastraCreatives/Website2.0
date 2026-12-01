import { MARQUEE_WORDS } from '../../data/content';
import './Marquee.css';

// Scrolling band of keywords. Content is repeated so the loop is seamless.
export default function Marquee() {
  const sequence = MARQUEE_WORDS.flatMap((w, i) => (i ? ['•', w] : [w]));
  const repeated = [...sequence, '•', ...sequence, '•', ...sequence, '•', ...sequence];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {repeated.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  );
}
