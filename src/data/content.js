// Page content. Kept out of the components so copy can be edited in one place.

import { SERVICE_LIST } from './services';
import chessNookLogo from '../assets/thechessnook-logo.webp';

export const MARQUEE_WORDS = ['STRATEGY', 'CREATIVE', 'PERFORMANCE', 'CONTENT', 'BRANDING'];

export const MANIFESTO = {
  text: 'We don’t make noise. We make impact. Every campaign is built to strike, stick and scale.',
  highlight: ['impact', 'strike', 'stick', 'scale'],
  signature: '— the Bhramastra way',
};

// Not shown for now (the Stats section is hidden on the home page).
export const STATS = [
  { value: 150, suffix: '+', label: 'Campaigns launched' },
  { value: 10, suffix: 'M+', label: 'Audience reached' },
  { value: 3.5, suffix: 'x', label: 'Average ROAS' },
  { value: 60, suffix: '+', label: 'Brands empowered' },
];

// Service cards and short names come from the full service pages (services.js).
// `art` picks one of the six gradient artworks (art--1 … art--6).
export const SERVICES = SERVICE_LIST;

// Short names used in the footer and the enquiry form.
export const SERVICE_SHORT_NAMES = SERVICE_LIST.map((s) => s.shortName);

// Shown on the Work page.
export const PROJECTS = [
  {
    name: 'TheChessNook',
    tags: 'Chess · Content',
    result: '15K+ views',
    art: 4,
    url: 'https://www.thechessnook.com/1',
    // Optional client logo shown on the card: src plus its pixel size (stops layout shift).
    logo: { src: chessNookLogo, width: 640, height: 577 },
  },
];

// Earlier sample case studies, kept for later. To restore them, add these
// entries back into PROJECTS.
export const SAMPLE_PROJECTS = [
  { name: 'Noor Atelier', tags: 'Fashion · Social', result: '+240% reach', art: 2 },
  { name: 'Apex Academy', tags: 'Education · Performance', result: '4.1x ROAS', art: 3 },
  { name: 'Skyline Estates', tags: 'Real estate · Branding', result: '+90 leads / mo', art: 1 },
  { name: 'Tandoor Theory', tags: 'Food · Video', result: '2.3M views', art: 4 },
  { name: 'Flowgrid', tags: 'SaaS · Web', result: '+68% sign-ups', art: 5 },
  { name: 'Prana Labs', tags: 'Wellness · SEO', result: 'Page 1 in 90 days', art: 6 },
];

// Gallery tiles: [art number, label]
export const GALLERY_TILES = [
  [1, 'Branding'],
  [4, 'Video'],
  [3, 'Performance'],
  [2, 'Social'],
  [6, 'Growth'],
  [5, 'Web'],
];
export const GALLERY_ROW_A = [0, 1, 2, 3, 4, 5];
export const GALLERY_ROW_B = [5, 3, 1, 4, 2, 0];

export const PROCESS_STEPS = [
  { title: 'Discover', text: 'We find the real opportunity in your market.' },
  { title: 'Strategize', text: 'One plan, agreed before anything is made.' },
  { title: 'Create', text: 'Design, copy and video, made in-house.' },
  { title: 'Amplify', text: 'Launch, measure weekly, back what works.' },
];

export const VALUES = [
  { title: 'Strike', text: 'One message, every channel aimed at it.' },
  { title: 'Stick', text: 'Recognised at a single glance.' },
  { title: 'Scale', text: 'Budget moves to whatever is working.' },
];

export const AUDIT_GOALS = ['More leads', 'More followers', 'Better branding', 'More online sales'];

export const NEXT_STEPS = [
  { title: 'Within 24 hours', text: 'You receive an onboarding form and meet your project manager.' },
  { title: 'Day 3', text: 'Kick-off call and strategy brief.' },
  { title: 'Day 7', text: 'Your first creative is delivered for approval.' },
];

// Home page "About" section and the About page.
export const ABOUT = {
  heading: 'A digital marketing agency built for impact',
  intro: [
    'Digital marketing for brands that want to be remembered.',
    'One digital marketing company in place of five freelancers.',
  ],
  approach: {
    heading: 'Our approach',
    text: 'One sharp plan, made in-house, measured every week.',
  },
  difference: {
    heading: 'What makes us different',
    items: [
      'Strategy, creative and paid media under one roof',
      'Design, copy and video produced in-house',
      'Results reviewed weekly, reported monthly',
      'Clear packages with published prices',
    ],
  },
};

// "Why choose us": strengths that describe how the studio actually works.
export const WHY_US = [
  { title: 'Strategy first', text: 'One agreed plan before anything is made.' },
  { title: 'Creative in-house', text: 'Design, copy and video by our own team.' },
  { title: 'Measured every week', text: 'Weekly reviews and a clear monthly report.' },
  { title: 'One accountable team', text: 'Every channel, one point of contact.' },
  { title: 'Transparent pricing', text: 'Packages and prices, published openly.' },
  { title: 'Quick to start', text: 'Your first creative is ready by day 7.' },
];

// Home page FAQ. Answers only use facts stated elsewhere on the site.
export const HOME_FAQ = [
  { q: 'What does a digital marketing agency do?', a: 'It plans and runs your branding, social media, ads, video, website and SEO.' },
  { q: 'Which services does Bhramastra Creative’s offer?', a: 'Brand identity, social media, performance ads, video, websites and SEO.' },
  { q: 'How much do your digital marketing packages cost?', a: 'From ₹24,999 a month; Growth is ₹49,999 and Dominate ₹99,999.' },
  { q: 'How quickly can we get started?', a: 'Onboarding within 24 hours, kick-off on day 3, first creative on day 7.' },
  { q: 'How will we know if the marketing is working?', a: 'We review results weekly and report monthly against agreed goals.' },
  { q: 'Can I start with a free audit?', a: 'Yes. Request a free audit before you commit to anything.' },
];
