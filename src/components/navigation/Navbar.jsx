import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, Menu, Terminal, X } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import { ThemeToggle } from '../ui/ThemeToggle';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { cn } from '../../utils/cn';
import { scrollToPageTop, scrollToSectionById } from '../../utils/scroll';

const SECTION_NAV_ITEMS = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: '/#about' },
  { id: 'skills', label: 'Skills', to: '/#skills' },
  { id: 'projects', label: 'Projects', to: '/#projects' },
  { id: 'experience', label: 'Experience', to: '/#experience' },
  { id: 'achievements', label: 'Achievements', to: '/#achievements' },
  { id: 'contact', label: 'Contact', to: '/#contact' },
];

const SECTION_IDS = SECTION_NAV_ITEMS.filter((item) => item.id !== 'home').map((item) => item.id);

export function Navbar() {
  const { pathname, hash } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const isHomeRoute = pathname === '/';
  const activeSection = useActiveSection(SECTION_IDS, isHomeRoute);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
        variant: 'outline',
        title: 'Resume PDF pending upload to public/documents/resume.pdf',
      };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-colors duration-200',
        isScrolled
          ? 'border-border-strong bg-bg/95 shadow-[var(--shadow-sm)]'
          : 'border-border bg-bg'
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => handleNavClick(SECTION_NAV_ITEMS[0])}
          className="inline-flex shrink-0 items-center gap-2.5 font-heading text-lg font-bold tracking-tight text-text transition-colors hover:text-primary"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface">
            <Terminal className="h-4 w-4 text-primary" aria-hidden="true" />
          </span>
          <span>{profile.brandName}</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:gap-1">
          <ul className="flex items-center gap-1">
            {SECTION_NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    onClick={() => handleNavClick(item)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'inline-flex h-9 items-center rounded-lg px-3 font-mono text-xs font-medium tracking-wide transition-colors',
                      active
                        ? 'border border-primary/40 bg-primary-soft text-primary'
                        : 'border border-transparent text-text-secondary hover:bg-surface hover:text-text'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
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
            className="lg:hidden"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </IconButton>
        </div>
      </Container>

      {isMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-border bg-surface lg:hidden"
        >
          <Container className="py-4">
            <nav aria-label="Mobile navigation" className="space-y-4">
              <ul className="grid gap-1 sm:grid-cols-2">
                {SECTION_NAV_ITEMS.map((item) => {
                  const active = isItemActive(item);
                  return (
                    <li key={item.id}>
                      <Link
                        to={item.to}
                        onClick={() => handleNavClick(item)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex h-10 items-center rounded-lg px-3 font-mono text-xs font-medium tracking-wide transition-colors',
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
          </Container>
        </div>
      )}
    </header>
  );
}
