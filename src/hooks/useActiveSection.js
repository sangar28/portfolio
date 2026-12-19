import { useEffect, useState } from 'react';

/**
 * Tracks the currently visible homepage section ID using IntersectionObserver.
 * Falls back to 'home' when at the top of the page or when section elements are absent.
 * @param {string[]} sectionIds
 * @param {boolean} enabled
 * @returns {string}
 */
export function useActiveSection(sectionIds, enabled = true) {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      return undefined;
    }

    const handleScrollTop = () => {
      if (window.scrollY < 96) {
        setActiveId('home');
      }
    };

    window.addEventListener('scroll', handleScrollTop, { passive: true });

    if (typeof window.IntersectionObserver !== 'function') {
      return () => window.removeEventListener('scroll', handleScrollTop);
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) {
      setActiveId('home');
      return () => window.removeEventListener('scroll', handleScrollTop);
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
    };
  }, [sectionIds, enabled]);

  return activeId;
}
