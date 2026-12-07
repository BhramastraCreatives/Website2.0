// Older versions of the site used hash URLs: first plain hashes such as
// #page-about and #services, then hash routing such as #/about. The site now
// uses clean URLs (/about/). This turns any old link, bookmark or shared URL
// into its clean equivalent before the app starts.
export function legacyHashToRoute(hash) {
  if (!hash || hash === '#') return null;
  if (hash.startsWith('#/')) {
    const route = hash.slice(1);
    const [path, search = ''] = route.split('?');
    const clean = path === '/' ? '/' : `${path.replace(/\/$/, '')}/`;
    return search ? `${clean}?${search}` : clean;
  }
  const id = decodeURIComponent(hash.slice(1));
  if (id.startsWith('page-')) return `/${id.slice(5)}/`;
  if (id === 'hero' || id === 'home') return '/';
  return null; // a normal in-page anchor such as #contact
}

// Rewrites the address bar if it holds an old-style URL. Returns true if it did.
export function upgradeLegacyHash() {
  const route = legacyHashToRoute(window.location.hash);
  if (!route) return false;
  window.history.replaceState(null, '', route);
  return true;
}
