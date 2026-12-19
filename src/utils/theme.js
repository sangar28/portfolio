export const THEME_STORAGE_KEY = 'sangara-theme';

export const THEMES = Object.freeze({
  DARK: 'dark',
  LIGHT: 'light',
});

export const THEME_META_COLORS = Object.freeze({
  [THEMES.DARK]: '#0B0F19',
  [THEMES.LIGHT]: '#F7F8FC',
});

/**
 * Checks whether a value is a supported theme identifier.
 * @param {unknown} value
 * @returns {value is 'dark' | 'light'}
 */
export function isValidTheme(value) {
  return value === THEMES.DARK || value === THEMES.LIGHT;
}

/**
 * Reads the persisted theme preference from localStorage safely.
 * @returns {'dark' | 'light' | null}
 */
export function getStoredTheme() {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isValidTheme(saved) ? saved : null;
  } catch {
    return null;
  }
}

/**
 * Resolves the user's OS/browser color scheme preference.
 * Defaults to 'dark' when matchMedia is unavailable.
 * @returns {'dark' | 'light'}
 */
export function getSystemTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return THEMES.DARK;
  }

  return window.matchMedia('(prefers-color-scheme: light)').matches
    ? THEMES.LIGHT
    : THEMES.DARK;
}

/**
 * Determines the initial theme: stored preference first, then system preference.
 * @returns {'dark' | 'light'}
 */
export function resolveInitialTheme() {
  return getStoredTheme() ?? getSystemTheme();
}

/**
 * Applies the active theme token attributes to the document root and theme-color meta tag.
 * @param {'dark' | 'light'} theme
 */
export function applyThemeToDocument(theme) {
  if (typeof document === 'undefined' || !isValidTheme(theme)) {
    return;
  }

  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', THEME_META_COLORS[theme]);
  }
}

/**
 * Persists a user-selected theme to localStorage safely.
 * @param {'dark' | 'light'} theme
 */
export function persistTheme(theme) {
  if (typeof window === 'undefined' || !isValidTheme(theme)) {
    return;
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}
