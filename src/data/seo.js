// Search and social metadata for every route, in one place. Used by
// usePageMeta (in the browser, on navigation) and by scripts/prerender.mjs
// (baked into each page's HTML at build time, which is what crawlers read).
//
// Keyword map: each page targets one distinct primary search intent.
//   /                     digital marketing agency (in India); digital marketing company, digital agency
//   /services/            digital marketing services
//   /services/<slug>/     the service's own `seo.primary` (see services.js)
//   /about/               digital agency (about the team)
import { SITE } from './site';
import { SERVICE_LIST, servicePath, getService } from './services';
import { HOME_FAQ } from './content';

const BRAND = 'Bhramastra Creative’s';

export const STATIC_META = {
  '/': {
    title: `Digital Marketing Agency in India | ${BRAND}`,
    description:
      'Bhramastra Creative’s is a digital marketing agency in India for branding, social media, performance ads, video, websites and SEO, all from one team.',
    crumb: 'Home',
  },
  '/about/': {
    title: `About Our Digital Agency | ${BRAND}`,
    description:
      'Meet the digital agency behind Bhramastra Creative’s: strategy, in-house content and paid media in one accountable team, measured every week.',
    crumb: 'About',
  },
  '/services/': {
    title: `Digital Marketing Services | ${BRAND}`,
    description:
      'Digital marketing services from one team: brand identity, social media marketing, performance ads, video and reels, website design and SEO.',
    crumb: 'Services',
  },
  '/work/': {
    title: `Our Work | ${BRAND}`,
    description: 'Selected work from Bhramastra Creative’s, including content for TheChessNook that reached more than 40,000 views.',
    crumb: 'Work',
  },
  '/pricing/': {
    title: `Digital Marketing Packages & Pricing | ${BRAND}`,
    description:
      'Monthly digital marketing packages from ₹24,999: Launch, Growth and Dominate. See exactly what each includes and choose the right fit.',
    crumb: 'Pricing',
  },
  '/contact/': {
    title: `Contact Us | ${BRAND}`,
    description: 'Tell Bhramastra Creative’s what you want to achieve. Email, call or send an enquiry, and we reply within one working day.',
    crumb: 'Contact',
  },
  '/audit/': {
    title: `Free Marketing Audit | ${BRAND}`,
    description: 'Request a free marketing audit from Bhramastra Creative’s and see where your brand, social media and ads stand today.',
    crumb: 'Free audit',
  },
};

// Pages that exist only inside the checkout flow: kept out of search.
export const PRIVATE_ROUTES = ['/checkout/', '/payment/', '/upsell/', '/thanks/'];

const NOT_FOUND = {
  title: `Page not found | ${BRAND}`,
  description: 'This page doesn’t exist. Explore our digital marketing services or get in touch.',
  noindex: true,
};

// Normalise a pathname to the trailing-slash form used everywhere.
export const normalisePath = (pathname = '/') => (pathname.endsWith('/') ? pathname : `${pathname}/`);

export const absoluteUrl = (path) => `${SITE.url}${path}`;

// Breadcrumb trail for a path: [{ name, path }], starting at Home.
export function getBreadcrumbs(pathname) {
  const path = normalisePath(pathname);
  if (path === '/') return [];
  const trail = [{ name: 'Home', path: '/' }];
  const service = getServiceFromPath(path);
  if (service) {
    trail.push({ name: 'Services', path: '/services/' });
    trail.push({ name: service.title, path });
  } else if (STATIC_META[path]) {
    trail.push({ name: STATIC_META[path].crumb, path });
  } else {
    return []; // checkout steps and unknown pages get no trail
  }
  return trail;
}

function getServiceFromPath(path) {
  const match = path.match(/^\/services\/([^/]+)\/$/);
  return match ? getService(match[1]) : null;
}

// Title, description, canonical, social image and robots for a path.
export function getRouteMeta(pathname) {
  const path = normalisePath(pathname);
  const service = getServiceFromPath(path);
  if (service) {
    return {
      title: `${service.seo.title} | ${BRAND}`,
      description: service.seo.description,
      canonical: absoluteUrl(path),
      image: absoluteUrl(`/og/${service.slug}.png`),
    };
  }
  if (STATIC_META[path]) {
    return { ...STATIC_META[path], canonical: absoluteUrl(path), image: absoluteUrl('/og/default.png') };
  }
  if (PRIVATE_ROUTES.includes(path)) {
    return { title: `Checkout | ${BRAND}`, description: STATIC_META['/pricing/'].description, noindex: true };
  }
  return NOT_FOUND;
}

// ---- Structured data (JSON-LD) ----

const ORG_ID = `${SITE.url}/#organization`;

const organization = () => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: BRAND,
  alternateName: SITE.name,
  url: `${SITE.url}/`,
  logo: absoluteUrl('/logo.png'),
  image: absoluteUrl('/og/default.png'),
  description: STATIC_META['/'].description,
  email: SITE.email,
  telephone: SITE.phoneHref.replace('tel:', ''),
  areaServed: { '@type': 'Country', name: 'India' },
  knowsAbout: ['Digital marketing', 'Social media marketing', ...SERVICE_LIST.map((s) => s.title)],
});

const faqPage = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const breadcrumbList = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
});

// All JSON-LD graphs for a path, as one @graph object (or null).
export function getStructuredData(pathname) {
  const path = normalisePath(pathname);
  const graph = [];
  if (path === '/') {
    graph.push(organization(), {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: BRAND,
      publisher: { '@id': ORG_ID },
      inLanguage: 'en-IN',
    });
    graph.push(faqPage(HOME_FAQ));
  }
  const service = getServiceFromPath(path);
  if (service) {
    graph.push({
      '@type': 'Service',
      name: service.title,
      serviceType: service.seo.primary,
      description: service.seo.description,
      url: absoluteUrl(path),
      image: absoluteUrl(`/og/${service.slug}.png`),
      provider: { '@type': 'Organization', '@id': ORG_ID, name: BRAND, url: `${SITE.url}/` },
      areaServed: { '@type': 'Country', name: 'India' },
    });
    graph.push(faqPage(service.faqs));
  }
  const trail = getBreadcrumbs(path);
  if (trail.length) graph.push(breadcrumbList(trail));
  return graph.length ? { '@context': 'https://schema.org', '@graph': graph } : null;
}

// Every indexable path, for the prerender and the sitemap.
export const INDEXABLE_ROUTES = [...Object.keys(STATIC_META), ...SERVICE_LIST.map((s) => servicePath(s.slug))];
