import { useCallback, useEffect, useRef, useState } from 'react';

// Returns [ref, inView]. With `once` (default) it stops observing after the
// element first becomes visible — used for scroll reveal animations.
export function useInView({ threshold = 0.12, once = true } = {}) {
  const [inView, setInView] = useState(false);
  const observer = useRef(null);

  const ref = useCallback(
    (node) => {
      if (observer.current) observer.current.disconnect();
      if (!node) return;
      if (typeof IntersectionObserver === 'undefined') {
        setInView(true);
        return;
      }
      observer.current = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.current.disconnect();
          } else if (!once) {
            setInView(false);
          }
        },
        { threshold },
      );
      observer.current.observe(node);
    },
    [threshold, once],
  );

  useEffect(() => () => observer.current && observer.current.disconnect(), []);
  return [ref, inView];
}
