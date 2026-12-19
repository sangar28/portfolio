import { useCallback, useEffect, useMemo, useState } from 'react';
import { ThemeContext } from '../../hooks/useTheme';
import {
  THEMES,
  applyThemeToDocument,
  getStoredTheme,
  isValidTheme,
  persistTheme,
  resolveInitialTheme,
} from '../../utils/theme';

export function ThemeProvider({ children, defaultTheme }) {
  const [theme, setThemeState] = useState(() => {
    if (isValidTheme(defaultTheme)) {
      return defaultTheme;
    }
    return resolveInitialTheme();
  });

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
    const handleSystemChange = (event) => {
      // Only follow OS theme changes when the user has not explicitly saved a preference.
      if (getStoredTheme() === null) {
        setThemeState(event.matches ? THEMES.LIGHT : THEMES.DARK);
      }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, []);

  const setTheme = useCallback((nextTheme) => {
    if (!isValidTheme(nextTheme)) {
      return;
    }
    persistTheme(nextTheme);
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next = current === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
      persistTheme(next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === THEMES.DARK,
      setTheme,
      toggleTheme,
    }),
    [theme, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
