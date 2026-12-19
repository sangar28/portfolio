/**
 * Returns 'auto' when the user prefers reduced motion, otherwise 'smooth'.
 * @returns {'auto' | 'smooth'}
 */
export function getScrollBehavior() {
  if (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return 'auto';
  }
  return 'smooth';
}

/**
 * Scrolls the window smoothly (or instantly under reduced motion) to the top.
 */
export function scrollToPageTop() {
  if (typeof window === 'undefined' || typeof window.scrollTo !== 'function') {
    return;
  }
  window.scrollTo({ top: 0, behavior: getScrollBehavior() });
}

/**
 * Scrolls smoothly to an element matching the given DOM ID if present.
 * @param {string} elementId
 * @returns {boolean} True if the element existed and scroll was triggered.
 */
export function scrollToSectionById(elementId) {
  if (typeof document === 'undefined' || !elementId) {
    return false;
  }

  const target = document.getElementById(elementId);
  if (!target || typeof target.scrollIntoView !== 'function') {
    return false;
  }

  target.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
  return true;
}
