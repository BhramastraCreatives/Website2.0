// Single source of truth for brand and contact details.
// Update these values once and every page, the footer and the menu follow.

export const SITE = {
  name: 'BHRAMASTRA CREATIVE’S',
  shortName: 'Bhramastra Creative’s',
  tagline: 'We build brands that command attention and convert it into growth.',
  email: 'hello@bhramastra.com',
  // TODO: replace the placeholder phone number with the real one.
  phoneDisplay: '+91 00000 00000',
  phoneHref: 'tel:+910000000000',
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

// Main navigation. `to` is a router path.
export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
];
