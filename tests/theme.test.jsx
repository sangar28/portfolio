import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../src/components/common/ThemeProvider';
import { ThemeToggle } from '../src/components/ui/ThemeToggle';
import { useTheme } from '../src/hooks/useTheme';
import { THEME_STORAGE_KEY } from '../src/utils/theme';

function mockMatchMedia(prefersLight) {
  window.matchMedia = vi.fn().mockImplementation((query) => ({
    matches: query.includes('prefers-color-scheme: light') ? prefersLight : !prefersLight,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

describe('Theme system', () => {
  beforeEach(() => {
    window.localStorage.clear();
    mockMatchMedia(false);
  });

  it('respects system theme when no stored preference exists', () => {
    mockMatchMedia(true);

    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(screen.getByRole('button', { name: /switch to dark theme/i })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it('loads persisted theme from localStorage', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light');

    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('toggles theme, updates document attribute, and persists selection', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    expect(document.documentElement.dataset.theme).toBe('dark');

    const toggleButton = screen.getByRole('button', { name: /switch to light theme/i });
    expect(toggleButton).toHaveAttribute('aria-pressed', 'true');

    await user.click(toggleButton);

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
    expect(screen.getByRole('button', { name: /switch to dark theme/i })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it('throws when useTheme is called outside ThemeProvider', () => {
    function OrphanConsumer() {
      useTheme();
      return null;
    }

    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<OrphanConsumer />)).toThrow(
      'useTheme must be used within a ThemeProvider.'
    );
    consoleSpy.mockRestore();
  });
});
