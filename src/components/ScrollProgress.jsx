import { useRef } from 'react';
import { useScroll } from '../hooks/useScroll';
import './ScrollProgress.css';

// Thin gradient bar at the top showing how far down the page you are.
export default function ScrollProgress() {
  const bar = useRef(null);
  useScroll(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
  });
  return <div ref={bar} className="scroll-progress" aria-hidden="true" />;
}
