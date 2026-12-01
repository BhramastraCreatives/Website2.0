import { useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

// Rising sparks used behind the hero and CTA. Positions are randomised once.
export default function Particles({ count = 22 }) {
  const reduced = useReducedMotion();
  const [items] = useState(() =>
    Array.from({ length: count }, () => ({
      left: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 9}s`,
      animationDuration: `${6 + Math.random() * 8}s`,
    })),
  );
  if (reduced) return null;
  return items.map((style, i) => <i key={i} className="particle" style={style} aria-hidden="true" />);
}
