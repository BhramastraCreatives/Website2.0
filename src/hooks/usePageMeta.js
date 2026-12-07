import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteMeta } from '../data/seo';

// Finds (or creates) a <meta>/<link> tag in <head> and sets one attribute.
function setHeadTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!value) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement(create.tag);
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const meta = (name, value) => setHeadTag(`meta[name="${name}"]`, { tag: 'meta', attrs: { name } }, 'content', value);
const prop = (property, value) =>
  setHeadTag(`meta[property="${property}"]`, { tag: 'meta', attrs: { property } }, 'content', value);

// Keeps the title, description, canonical URL and social tags in step with the
// current route during in-app navigation. The prerendered HTML already carries
// the same values for the first load (see data/seo.js).
export function usePageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const m = getRouteMeta(pathname);
    document.title = m.title;
    meta('description', m.description);
    meta('robots', m.noindex ? 'noindex, follow' : null);
    setHeadTag('link[rel="canonical"]', { tag: 'link', attrs: { rel: 'canonical' } }, 'href', m.canonical);
    prop('og:title', m.title);
    prop('og:description', m.description);
    prop('og:url', m.canonical);
    prop('og:image', m.image);
    meta('twitter:title', m.title);
    meta('twitter:description', m.description);
    meta('twitter:image', m.image);
  }, [pathname]);
}
