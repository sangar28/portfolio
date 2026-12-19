import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToSectionById } from '../../utils/scroll';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      const frame = window.requestAnimationFrame(() => {
        scrollToSectionById(targetId);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    return undefined;
  }, [pathname, hash]);

  return null;
}
