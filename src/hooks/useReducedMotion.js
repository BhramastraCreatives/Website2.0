import { useMediaQuery } from './useMediaQuery';
import { REDUCED_MOTION, FINE_POINTER } from '../utils/media';

export const useReducedMotion = () => useMediaQuery(REDUCED_MOTION);
export const useFinePointer = () => useMediaQuery(FINE_POINTER);
