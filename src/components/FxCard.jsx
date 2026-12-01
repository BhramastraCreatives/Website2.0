import { useCardFx } from '../hooks/useCardFx';

// A card with the cursor spotlight (and optional tilt), without reveal.
export default function FxCard({ as: Tag = 'div', tilt = false, className = '', children, ...rest }) {
  const ref = useCardFx({ tilt });
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
