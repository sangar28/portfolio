import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { THEMES } from '../../utils/theme';
import { cn } from '../../utils/cn';

export function ThemeToggle({ className }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === THEMES.DARK;
  const nextThemeLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={nextThemeLabel}
      aria-pressed={isDark}
      title={nextThemeLabel}
      className={cn(
        'inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 font-mono text-xs font-medium text-text transition-colors hover:border-primary hover:bg-surface-elevated',
        className
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-accent-text" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-primary" aria-hidden="true" />
      )}
      <span className="hidden sm:inline">{isDark ? 'DARK' : 'LIGHT'}</span>
    </button>
  );
}
