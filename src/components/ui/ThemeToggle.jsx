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
        'inline-flex h-9 items-center gap-2 rounded-full border border-border-strong bg-surface-elevated/80 px-3.5 font-mono text-xs font-medium text-text transition-all duration-200 hover:border-primary/60 hover:bg-surface',
        className
      )}
    >
      <span
        className={cn(
          'inline-flex h-5 w-5 items-center justify-center rounded-full',
          isDark ? 'bg-accent-soft text-accent-text' : 'bg-primary-soft text-primary'
        )}
      >
        {isDark ? (
          <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </span>
      <span className="hidden sm:inline">{isDark ? 'DARK' : 'LIGHT'}</span>
    </button>
  );
}
