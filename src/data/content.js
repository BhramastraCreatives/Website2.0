// Page content. Kept out of the components so copy can be edited in one place.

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

// `art` picks one of the six gradient artworks (art--1 … art--6).
export const SERVICES = [
  {
    title: 'Brand Identity & Strategy',
    short: 'Positioning, naming and visual systems that make a brand impossible to confuse.',
    long: 'Positioning, naming, logo and visual systems, delivered as a brand guide your whole team can use.',
    art: 1,
  },
  {
    title: 'Social Media Management',
    short: 'Daily content, community and growth across Instagram, LinkedIn and YouTube.',
    long: 'Content calendars, daily posting, community management and monthly growth reports.',
    art: 2,
  },
  {
    title: 'Performance Marketing',
    short: 'Meta and Google Ads built around one number: return on spend.',
    long: 'Meta and Google Ads built around return on spend, with weekly optimisation.',
    art: 3,
  },
  {
    title: 'Video, Reels & Content',
    short: 'Scripted, shot and edited for the feed, from reels to brand films.',
    long: 'Scripting, shooting and editing for reels, ads and brand films.',
    art: 4,
  },
  {
    title: 'Website Design & Development',
    short: 'Fast, premium sites designed to turn visitors into enquiries.',
    long: 'Fast, premium websites and landing pages designed to turn visitors into enquiries.',
    art: 5,
  },
  {
    title: 'SEO & Growth Marketing',
    short: 'Search visibility and funnels that keep compounding after the campaign ends.',
    long: 'Search visibility, content and funnels that keep compounding after the campaign ends.',
    art: 6,
  },
];

// Short names used in the footer and the enquiry form.
export const SERVICE_SHORT_NAMES = [
  'Brand Identity',
  'Social Media',
  'Performance Ads',
  'Video & Reels',
  'Website',
  'SEO & Growth',
];

// Shown on the Work page.
export const PROJECTS = [
  { name: 'TheChessNook', tags: 'Chess · Content', result: '40K+ views', art: 4 },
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

export const CLIENTS = [
  'Noor Atelier',
  'Apex Academy',
  'Skyline Estates',
  'Tandoor Theory',
  'Flowgrid',
  'Prana Labs',
  'Veda Wear',
  'Kite Fitness',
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
  { title: 'Discover', text: 'We study your market, audience and competitors until the real opportunity is clear.' },
  { title: 'Strategize', text: 'One sharp plan with channels, budget and goals, agreed before anything is made.' },
  { title: 'Create', text: 'Design, copy and video produced in-house, built for the platform it will live on.' },
  { title: 'Amplify', text: 'We launch, measure weekly and put more spend behind whatever is working.' },
];

export const VALUES = [
  { title: 'Strike', text: 'We find the one message that matters and aim every channel at it.' },
  { title: 'Stick', text: 'Identity and content built to be recognised at a single glance.' },
  { title: 'Scale', text: 'Results are measured weekly, and budget moves to whatever is working.' },
];

export const AUDIT_GOALS = ['More leads', 'More followers', 'Better branding', 'More online sales'];

export const NEXT_STEPS = [
  { title: 'Within 24 hours', text: 'You receive an onboarding form and meet your project manager.' },
  { title: 'Day 3', text: 'Kick-off call and strategy brief.' },
  { title: 'Day 7', text: 'Your first creative is delivered for approval.' },
];
