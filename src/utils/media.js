// Safe matchMedia helpers (work during tests / non-browser environments).
const mq = (query) => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query) : null);

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
export const FINE_POINTER = '(hover: hover) and (pointer: fine)';

export const matches = (query) => Boolean(mq(query)?.matches);
export const prefersReducedMotion = () => matches(REDUCED_MOTION);
export const hasFinePointer = () => matches(FINE_POINTER);
