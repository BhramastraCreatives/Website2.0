// The original site used plain hashes such as #page-about, #services and
// #contact. The React app uses hash routing (#/about). This converts any old
// link, bookmark or shared URL into the new format before the app starts,
// so existing navigation paths keep working.
export function legacyHashToRoute(hash) {
  if (!hash || hash === '#' || hash.startsWith('#/')) return null;
  const id = decodeURIComponent(hash.slice(1));
  if (id.startsWith('page-')) return '/' + id.slice(5);
  if (id === 'hero' || id === 'home') return '/';
  return '/?section=' + encodeURIComponent(id);
}

export function upgradeLegacyHash() {
  const route = legacyHashToRoute(window.location.hash);
  if (route) {
    const { pathname, search } = window.location;
    window.history.replaceState(null, '', `${pathname}${search}#${route}`);
  }
}

// Also catch old-style links followed while the app is running (for example
// a hard-coded <a href="#services"> in pasted content). This listener is
// registered before the router's, so the router only ever sees new routes.
export function watchLegacyHashes() {
  window.addEventListener('popstate', upgradeLegacyHash);
  window.addEventListener('hashchange', upgradeLegacyHash);
}
