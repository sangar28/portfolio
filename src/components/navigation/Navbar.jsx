import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import { ThemeToggle } from '../ui/ThemeToggle';
import { education } from '../../data/education';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { cn } from '../../utils/cn';
import { scrollToPageTop, scrollToSectionById } from '../../utils/scroll';

function BrandMark() {
  return (
    <span
      aria-hidden="true"
      className="gradient-brand inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-heading text-xs font-bold tracking-tight text-white shadow-[var(--shadow-sm)]"
    >
      SN
    </span>
  );
}

export function Navbar() {
  const { pathname, hash } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const progressBarRef = useRef(null);
  const menuButtonRef = useRef(null);

  const navItems = useMemo(() => {
    const items = [
      { id: 'home', label: 'Home', to: '/' },
      { id: 'about', label: 'About', to: '/#about' },
      ...(education.length > 0
        ? [{ id: 'education', label: 'Education', to: '/#education' }]
        : []),
      { id: 'skills', label: 'Skills', to: '/#skills' },
      { id: 'projects', label: 'Projects', to: '/#projects' },
      { id: 'experience', label: 'Experience', to: '/#experience' },
      { id: 'achievements', label: 'Achievements', to: '/#achievements' },
      { id: 'certifications', label: 'Certifications', to: '/#certifications' },
      { id: 'coding', label: 'Coding Profiles', to: '/#coding' },
      { id: 'contact', label: 'Contact', to: '/#contact' },
    ];
    return items;
  }, []);

  const sectionIds = useMemo(
    () => navItems.filter((item) => item.id !== 'home').map((item) => item.id),
    [navItems]
  );

  const isHomeRoute = pathname === '/';
  const activeSection = useActiveSection(sectionIds, isHomeRoute);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setIsScrolled(y > 16);

      if (progressBarRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, [pathname]);

  useEffect(() => {
    closeMenu();
  }, [pathname, hash, closeMenu]);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, closeMenu]);

  const handleNavClick = (item) => {
    closeMenu();

    if (item.id === 'home' && isHomeRoute) {
      scrollToPageTop();
      return;
    }

    if (item.id !== 'home' && isHomeRoute) {
      scrollToSectionById(item.id);
    }
  };

  const isItemActive = (item) => {
    if (!isHomeRoute) {
      return pathname.startsWith('/projects') && item.id === 'projects';
    }
    if (hash) {
      return hash === `#${item.id}`;
    }
    return activeSection === item.id;
  };

  const resumeButtonProps = profile.resume.available
    ? {
        href: profile.resume.path,
        download: true,
        variant: 'primary',
      }
    : {
        disabled: true,
        variant: 'primary',
        title: 'Resume PDF pending upload to public/documents/resume.pdf',
      };

  return (
    <header className="sticky top-0 z-40 py-2.5 sm:py-3">
      {/* Top viewport scroll-progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left gradient-brand transition-transform duration-75"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <Container size="wide">
        <div
          className={cn(
            'flex h-14 items-center justify-between gap-2 rounded-2xl border px-3 transition-all duration-200 sm:px-4',
            isScrolled
              ? 'glass-panel border-border-strong shadow-[var(--shadow-md)]'
              : 'glass-panel border-border/80'
          )}
        >
          <Link
            to="/"
            onClick={() => handleNavClick(navItems[0])}
            className="inline-flex shrink-0 items-center gap-2 font-heading text-sm font-bold tracking-[-0.025em] text-text transition-colors hover:text-primary xl:text-base"
          >
            <BrandMark />
            <span>{profile.brandName}</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:min-w-0">
            <ul className="flex items-center gap-0.5 rounded-full border border-border/80 bg-surface-muted/70 p-1">
              {navItems.map((item) => {
                const active = isItemActive(item);
                return (
                  <li key={item.id}>
                    <Link
                      to={item.to}
                      onClick={() => handleNavClick(item)}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'inline-flex h-7 items-center whitespace-nowrap rounded-full px-2 font-mono text-[11px] font-medium tracking-tight transition-all duration-150 xl:h-8 xl:px-2.5 xl:text-xs',
                        active
                          ? 'border border-primary/45 bg-primary-soft text-primary'
                          : 'border border-transparent text-text-secondary hover:bg-surface-elevated/80 hover:text-text'
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <ThemeToggle />

            <div className="hidden sm:block">
              <Button
                size="sm"
                leftIcon={<Download className="h-3.5 w-3.5" />}
                {...resumeButtonProps}
              >
                Download Resume
              </Button>
            </div>

            <IconButton
              ref={menuButtonRef}
              label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="rounded-full lg:hidden"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              {isMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </IconButton>
          </div>
        </div>
      </Container>

      {isMenuOpen && (
        <Container size="wide" className="mt-2 lg:hidden">
          <div
            id="mobile-navigation-drawer"
            className="glass-panel rounded-2xl border border-border-strong p-4 shadow-[var(--shadow-lg)]"
          >
            <nav aria-label="Mobile navigation" className="space-y-4">
              <ul className="grid gap-1 sm:grid-cols-2">
                {navItems.map((item) => {
                  const active = isItemActive(item);
                  return (
                    <li key={item.id}>
                      <Link
                        to={item.to}
                        onClick={() => handleNavClick(item)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex h-10 items-center rounded-xl px-3.5 font-mono text-xs font-medium tracking-wide transition-colors',
                          active
                            ? 'border border-primary/40 bg-primary-soft text-primary'
                            : 'border border-transparent text-text-secondary hover:bg-surface-elevated hover:text-text'
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-border pt-3 sm:hidden">
                <Button
                  size="sm"
                  className="w-full"
                  leftIcon={<Download className="h-3.5 w-3.5" />}
                  {...resumeButtonProps}
                >
                  Download Resume
                </Button>
              </div>
            </nav>
          </div>
        </Container>
      )}
    </header>
  );
}
