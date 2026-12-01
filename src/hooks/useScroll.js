import { useEffect, useRef } from 'react';

// Calls `handler` on scroll (and resize), at most once per animation frame.
// The latest handler is always used without re-subscribing.
export function useScroll(handler, { runOnMount = true } = {}) {
  const saved = useRef(handler);
  saved.current = handler;

  useEffect(() => {
    let frame = 0;
    const run = () => {
      frame = 0;
      saved.current();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    if (runOnMount) run();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [runOnMount]);
}
