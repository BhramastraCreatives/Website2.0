// Build step 3 of 3 (see "build" in package.json): writes a real HTML file for
// every public page, so search engines and social previews get the full
// content, title, description, canonical URL and structured data without
// running JavaScript. Also writes 404.html, sitemap.xml and robots.txt.
//
//   dist/index.html                      → /
//   dist/services/index.html             → /services/
//   dist/services/<slug>/index.html      → /services/<slug>/
//   dist/checkout/index.html (…)         → empty app shell, noindex
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, getRouteMeta, getStructuredData, INDEXABLE_ROUTES, PRIVATE_ROUTES } = ssr;

const SITE_URL = 'https://www.bhramastracreatives.com';
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Preload the two fonts used above the fold so the hero text paints in its
// real face without a late swap.
const assets = fs.readdirSync(path.join(dist, 'assets'));
const preloadFonts = [/^syncopate-latin-700-normal-.*\.woff2$/, /^space-grotesk-latin-500-normal-.*\.woff2$/]
  .map((re) => assets.find((f) => re.test(f)))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`);

// Each page's lazy-loaded script, preloaded so the page becomes interactive
// sooner (the HTML is already visible; this only speeds up hydration).
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite', 'manifest.json'), 'utf8'));
const PAGE_SOURCE = {
  '/about/': 'About', '/services/': 'Services', '/work/': 'Work', '/pricing/': 'Pricing',
  '/contact/': 'Contact', '/audit/': 'Audit', '/404/': 'NotFound',
};
function chunkFiles(key, seen = new Set()) {
  const entry = manifest[key];
  if (!entry || seen.has(key)) return [];
  seen.add(key);
  return [entry.file, ...(entry.imports || []).filter((k) => !manifest[k].isEntry).flatMap((k) => chunkFiles(k, seen))];
}
function modulePreloads(route) {
  const name = route.startsWith('/services/') && route !== '/services/' ? 'ServicePage' : PAGE_SOURCE[route];
  if (!name) return [];
  return [...new Set(chunkFiles(`src/pages/${name}.jsx`))]
    .filter((f) => !template.includes(`/${f}`)) // Vite already preloads shared chunks
    .map((f) => `<link rel="modulepreload" href="/${f}" />`);
}

function headFor(route) {
  const m = getRouteMeta(route);
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    ...preloadFonts,
    ...modulePreloads(route),
  ];
  if (m.noindex) tags.push('<meta name="robots" content="noindex, follow" />');
  if (m.canonical) {
    tags.push(
      `<link rel="canonical" href="${esc(m.canonical)}" />`,
      '<meta property="og:type" content="website" />',
      '<meta property="og:site_name" content="Bhramastra Creative’s" />',
      '<meta property="og:locale" content="en_IN" />',
      `<meta property="og:title" content="${esc(m.title)}" />`,
      `<meta property="og:description" content="${esc(m.description)}" />`,
      `<meta property="og:url" content="${esc(m.canonical)}" />`,
      `<meta property="og:image" content="${esc(m.image)}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:title" content="${esc(m.title)}" />`,
      `<meta name="twitter:description" content="${esc(m.description)}" />`,
      `<meta name="twitter:image" content="${esc(m.image)}" />`,
    );
  }
  const data = getStructuredData(route);
  if (data) tags.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`);
  return tags.join('\n    ');
}

// data-route tells main.jsx which page this HTML is, so it only hydrates when
// the address matches ("*" for the 404 page, which matches any address).
function page(route, html, marker = route) {
  return template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace('<!--app-head-->', headFor(route))
    .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-route="${marker}">${html}</div>`);
}

function write(file, contents) {
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, contents);
}

const fileFor = (route) => (route === '/' ? 'index.html' : `${route.slice(1)}index.html`);

for (const route of INDEXABLE_ROUTES) {
  write(fileFor(route), page(route, await render(route)));
  console.log(`prerendered ${route}`);
}

// Checkout steps depend on what the visitor chose, so they ship as an empty
// shell that the app fills in. They stay out of search.
for (const route of PRIVATE_ROUTES) write(fileFor(route), page(route, ''));

// GitHub Pages serves 404.html (with a 404 status) for any unknown address.
write('404.html', page('/404/', await render('/404/'), '*'));

const today = new Date().toISOString().slice(0, 10);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${INDEXABLE_ROUTES.map((r) => `  <url><loc>${SITE_URL}${r}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`,
);

write(
  'robots.txt',
  `User-agent: *
Allow: /
${PRIVATE_ROUTES.map((r) => `Disallow: ${r}`).join('\n')}

Sitemap: ${SITE_URL}/sitemap.xml
`,
);

// The build manifest was only needed above; don't publish it.
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true });

console.log(`wrote ${INDEXABLE_ROUTES.length} pages, ${PRIVATE_ROUTES.length} shells, 404.html, sitemap.xml, robots.txt`);
