import {useCallback, useEffect, useState} from 'react';
import {Navbar} from './components/Navbar';
import {Home} from './components/Home';
import {About} from './components/About';
import {Skills} from './components/Skills';
import {Contact} from './components/Contact';
import {Footer} from './components/Footer';
import {NAV_ITEMS, type SectionId} from './data/profile';
import {normalizeSectionId, resolveActiveSection} from './utils/navigation';
import {
  THEME_STORAGE_KEY,
  resolveInitialTheme,
  toggleTheme,
  type Theme,
} from './utils/theme';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'light';
  }
  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    stored = null;
  }
  const prefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  return resolveInitialTheme(stored, prefersDark);
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<SectionId>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return normalizeSectionId(window.location.hash);
    }
    return 'home';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors in restricted iframe environments.
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => toggleTheme(prev));
  }, []);

  const handleNavigate = useCallback((id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) {
      return;
    }

    setActiveSection(id);
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });

    if (window.history.replaceState) {
      window.history.replaceState(null, '', `#${id}`);
    }
  }, []);

  useEffect(() => {
    const updateActiveFromScroll = () => {
      const metrics = NAV_ITEMS.map((item) => {
        const element = document.getElementById(item.id);
        return {
          id: item.id,
          top: element ? element.offsetTop : 0,
        };
      });

      const nextActive = resolveActiveSection(
        metrics,
        window.scrollY,
        window.innerHeight,
        document.documentElement.scrollHeight,
        140
      );

      setActiveSection(nextActive);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, {passive: true});
    window.addEventListener('resize', updateActiveFromScroll);

    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('.section-reveal')
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.removeAttribute('data-reveal');
            observer.unobserve(entry.target);
          }
        }
      },
      {threshold: 0.06, rootMargin: '0px 0px -24px 0px'}
    );

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top >= window.innerHeight - 24) {
        el.setAttribute('data-reveal', 'hidden');
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#EAEAEA] text-[#171717] transition-colors duration-300 dark:bg-[#090909] dark:text-[#FFFFFF]">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-[4px] focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FFFFFF] dark:focus:bg-[#EAEAEA] dark:focus:text-[#171717]"
      >
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main>
        <Home onNavigate={handleNavigate} />
        <About />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
