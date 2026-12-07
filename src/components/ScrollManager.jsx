import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToId } from '../utils/scroll';

// On every navigation: jump to ?section=<id> or #<id> if given, otherwise to the top.
export default function ScrollManager() {
  const { key, search, hash } = useLocation();

  useEffect(() => {
    const section = new URLSearchParams(search).get('section') || decodeURIComponent(hash.slice(1));
    if (!section) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return undefined;
    }
    // Wait for the target page (possibly lazy-loaded) to render.
    let tries = 0;
    let timer;
    const attempt = () => {
      if (scrollToId(section) || tries++ > 20) return;
      timer = setTimeout(attempt, 50);
    };
    timer = setTimeout(attempt, 0);
    return () => clearTimeout(timer);
  }, [key, search, hash]);

  return null;
}
