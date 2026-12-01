import { useEffect, useRef } from 'react';
import { useFinePointer, useReducedMotion } from '../hooks/useReducedMotion';
import './PointerEffects.css';

const INTERACTIVE = 'a, button, input, select, textarea, label, .service-card, .project-card';

// Custom cursor (dot + trailing ring) and a soft ambient glow that follows
// the mouse. Only on devices with a precise pointer; never on touch screens.
export default function PointerEffects() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const dot = useRef(null);
  const ring = useRef(null);
  const glow = useRef(null);

  useEffect(() => {
    if (!fine) return undefined;
    let x = 0;
    let y = 0;
    let rx = 0;
    let ry = 0;
    let frame = 0;
    let active = false;

    const loop = () => {
      rx += (x - rx) * (reduced ? 1 : 0.16);
      ry += (y - ry) * (reduced ? 1 : 0.16);
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      frame = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!active) {
        active = true;
        rx = x;
        ry = y;
        document.body.classList.add('pointer-active');
        frame = requestAnimationFrame(loop);
      }
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`;
      if (glow.current) glow.current.style.transform = `translate(${x}px, ${y}px)`;
    };

    const onOver = (e) => {
      const hit = e.target instanceof Element && e.target.closest(INTERACTIVE);
      if (ring.current) ring.current.classList.toggle('is-hovering', Boolean(hit));
    };

    const onLeaveWindow = () => document.body.classList.remove('pointer-active');
    const onEnterWindow = () => active && document.body.classList.add('pointer-active');

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeaveWindow);
    document.documentElement.addEventListener('mouseenter', onEnterWindow);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
      document.documentElement.removeEventListener('mouseenter', onEnterWindow);
      document.body.classList.remove('pointer-active');
    };
  }, [fine, reduced]);

  if (!fine) return null;
  return (
    <>
      <div ref={glow} className="ambient-glow" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
