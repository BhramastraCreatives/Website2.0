import { useCallback, useRef } from 'react';
import { hasFinePointer, prefersReducedMotion } from '../utils/media';

// Pointer effects for cards on mouse/trackpad devices:
//  - spotlight: sets --mx / --my so a radial glow follows the cursor
//  - tilt: subtle 3D tilt (skipped when the visitor prefers reduced motion)
// Touch devices get neither, matching the original site.
export function useCardFx({ tilt = false } = {}) {
  const cleanup = useRef(null);

  return useCallback(
    (node) => {
      if (cleanup.current) {
        cleanup.current();
        cleanup.current = null;
      }
      if (!node || !hasFinePointer()) return;
      const canTilt = tilt && !prefersReducedMotion();

      const onMove = (e) => {
        const r = node.getBoundingClientRect();
        node.style.setProperty('--mx', `${e.clientX - r.left}px`);
        node.style.setProperty('--my', `${e.clientY - r.top}px`);
        if (canTilt) {
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          node.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateY(-4px)`;
        }
      };
      const onEnter = () => {
        if (canTilt) node.style.transition = 'transform .15s ease-out';
      };
      const onLeave = () => {
        if (canTilt) {
          node.style.transform = '';
          node.style.transition = '';
        }
      };

      node.addEventListener('mousemove', onMove);
      node.addEventListener('mouseenter', onEnter);
      node.addEventListener('mouseleave', onLeave);
      cleanup.current = () => {
        node.removeEventListener('mousemove', onMove);
        node.removeEventListener('mouseenter', onEnter);
        node.removeEventListener('mouseleave', onLeave);
      };
    },
    [tilt],
  );
}
