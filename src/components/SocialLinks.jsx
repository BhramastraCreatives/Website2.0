import { SOCIALS } from '../data/site';

// Social profile links. Add URLs in src/data/site.js. A link without a URL
// stays visible (to keep the design) but is marked unavailable.
export default function SocialLinks({ className = '', limit }) {
  const items = limit ? SOCIALS.slice(0, limit) : SOCIALS;
  return (
    <div className={className}>
      {items.map(({ label, url }) =>
        url ? (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        ) : (
          <a key={label} role="link" aria-disabled="true" title={`${label} link coming soon`}>
            {label}
          </a>
        ),
      )}
    </div>
  );
}
