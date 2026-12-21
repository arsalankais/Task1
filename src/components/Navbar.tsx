import {useEffect, useRef, useState} from 'react';
import {Menu, Moon, Sun, X} from 'lucide-react';
import {NAV_ITEMS, PROFILE, type SectionId} from '../data/profile';
import type {Theme} from '../utils/theme';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 12);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: SectionId
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
  };

  const isDark = theme === 'dark';

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[#EAEAEA]/90 backdrop-blur-md transition-all duration-300 dark:bg-[#090909]/90 ${
        isScrolled || menuOpen
          ? 'border-b border-[#D5D5D5] shadow-[0_8px_24px_-18px_rgba(17,17,17,0.18)] dark:border-[#303030] dark:shadow-[0_10px_28px_-18px_rgba(0,0,0,0.6)]'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 md:px-10 lg:h-[72px]">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Arsalan Kais — Home"
          className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-[#171717] transition-colors duration-300 dark:text-[#FFFFFF]"
        >
          <span
            aria-hidden="true"
            className="font-display inline-flex h-9 w-9 items-center justify-center rounded-[5px] bg-[#111111] text-[13px] font-bold tracking-[-0.02em] text-[#FFFFFF] shadow-[0_8px_20px_-10px_rgba(17,17,17,0.58)] ring-1 ring-inset ring-white/15 transition-transform duration-300 ease-out group-hover:scale-105 group-active:scale-95 dark:bg-[#EAEAEA] dark:text-[#090909] dark:shadow-[0_8px_20px_-10px_rgba(0,0,0,0.5)]"
          >
            {PROFILE.monogram}
          </span>
          <span className="font-display text-[15px] font-semibold tracking-[-0.015em] transition-opacity duration-200 group-hover:opacity-75">
            {PROFILE.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`nav-underline inline-block whitespace-nowrap py-1 text-[14px] font-medium tracking-[-0.005em] transition-colors duration-200 ${
                      isActive
                        ? 'text-[#171717] dark:text-[#FFFFFF]'
                        : 'text-[#666666] hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-[#EAEAEA]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] border border-[#D5D5D5] bg-[#FFFFFF] text-[#111111] shadow-[0_6px_16px_-10px_rgba(17,17,17,0.16)] transition-all duration-200 ease-out hover:border-[#111111]/55 hover:bg-[#DCDCDC] active:scale-90 dark:border-[#303030] dark:bg-[#1E1E1E] dark:text-[#EAEAEA] dark:shadow-[0_6px_16px_-10px_rgba(0,0,0,0.45)] dark:hover:border-[#EAEAEA]/60 dark:hover:bg-[#292929]"
          >
            {isDark ? (
              <Sun
                key="sun"
                className="theme-icon-pop h-[18px] w-[18px]"
                aria-hidden="true"
              />
            ) : (
              <Moon
                key="moon"
                className="theme-icon-pop h-[18px] w-[18px]"
                aria-hidden="true"
              />
            )}
          </button>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#D5D5D5] bg-[#FFFFFF] text-[#171717] shadow-[0_6px_16px_-10px_rgba(17,17,17,0.16)] transition-all duration-200 ease-out hover:border-[#111111]/55 hover:bg-[#DCDCDC] active:scale-90 md:hidden dark:border-[#303030] dark:bg-[#1E1E1E] dark:text-[#FFFFFF] dark:shadow-[0_6px_16px_-10px_rgba(0,0,0,0.45)] dark:hover:border-[#EAEAEA]/60 dark:hover:bg-[#292929]"
          >
            {menuOpen ? (
              <X className="theme-icon-pop h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="theme-icon-pop h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle mocha scroll progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-[-1px] left-0 h-[1.5px] origin-left bg-[#111111] transition-colors duration-300 dark:bg-[#EAEAEA]"
        style={{transform: `scaleX(${scrollProgress})`}}
      />

      {/* Smooth accordion mobile navigation drawer */}
      <div
        id="mobile-navigation"
        data-open={menuOpen}
        aria-hidden={!menuOpen}
        className="mobile-drawer border-t border-[#D5D5D5] bg-[#EAEAEA] md:hidden dark:border-[#303030] dark:bg-[#090909]"
        style={{borderTopWidth: menuOpen ? 1 : 0}}
      >
        <div>
          <nav aria-label="Mobile navigation" className="px-6 py-3">
            <ul className="flex flex-col divide-y divide-[#D5D5D5] dark:divide-[#303030]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      tabIndex={menuOpen ? 0 : -1}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-[48px] items-center justify-between text-[15px] font-medium transition-all duration-200 hover:translate-x-1 ${
                        isActive
                          ? 'text-[#111111] dark:text-[#EAEAEA]'
                          : 'text-[#666666] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#FFFFFF]'
                      }`}
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
