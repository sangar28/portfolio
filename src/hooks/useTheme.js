import { createContext, useContext } from 'react';

export const ThemeContext = createContext(null);

/**
 * Accesses the active theme state and theme-switching actions.
 * @returns {{
 *   theme: 'dark' | 'light',
 *   isDark: boolean,
 *   setTheme: (nextTheme: 'dark' | 'light') => void,
 *   toggleTheme: () => void,
 * }}
 */
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider.');
  }

  return context;
}
