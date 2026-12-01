import { useMemo } from 'react';
import { useInView } from '../hooks/useInView';
import { useCardFx } from '../hooks/useCardFx';
import { mergeRefs } from '../utils/mergeRefs';

/**
 * Fades and slides its content in when it scrolls into view.
 * `fx`: 'spotlight' adds the cursor glow, 'tilt' adds glow + 3D tilt.
 */
export default function Reveal({ as: Tag = 'div', className = '', fx, children, ...rest }) {
  const [viewRef, inView] = useInView();
  const fxRef = useCardFx({ tilt: fx === 'tilt' });
  const ref = useMemo(() => (fx ? mergeRefs(viewRef, fxRef) : viewRef), [fx, viewRef, fxRef]);
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'is-visible' : ''} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
