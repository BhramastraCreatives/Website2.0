import { useEffect } from 'react';
import { SITE } from '../data/site';

const DEFAULT_TITLE = `${SITE.name} | Marketing Agency`;
const DEFAULT_DESCRIPTION =
  'BHRAMASTRA CREATIVE’S is a premium, results-driven creative marketing agency. Strike where it matters.';

// Sets the document title and meta description for the current page.
export function usePageMeta(title, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name}` : DEFAULT_TITLE;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description]);
}
