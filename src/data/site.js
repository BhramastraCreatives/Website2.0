// Single source of truth for brand and contact details.
// Update these values once and every page, the footer and the menu follow.

export const SITE = {
  name: 'BHRAMASTRA CREATIVE’S',
  // Canonical address (no trailing slash). Used for canonical URLs, the sitemap and social cards.
  url: 'https://www.bhramastracreatives.com',
  shortName: 'Bhramastra Creative’s',
  tagline: 'We build brands that command attention and convert it into growth.',
  email: 'hellobhramastra@gmail.com',
  phoneDisplay: '+91 81122 05757',
  phoneHref: 'tel:+918112205757',
  year: 2026,
};

// TODO: add the real profile URLs. While a URL is empty, the link is shown
// but marked as unavailable (see components/SocialLinks.jsx).
export const SOCIALS = [
  { label: 'Instagram', url: '' },
  { label: 'LinkedIn', url: '' },
  { label: 'YouTube', url: '' },
  { label: 'X', url: '' },
];

// Main navigation. `to` is a router path. Paths end in "/" to match the
// prerendered folders (about/index.html), which GitHub Pages serves at /about/.
export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about/' },
  { label: 'Services', to: '/services/' },
  { label: 'Work', to: '/work/' },
  { label: 'Pricing', to: '/pricing/' },
  { label: 'Contact', to: '/contact/' },
];
