import { BookOpen, GlobeHemisphereWest, List, MagnifyingGlass, Stack, X } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';

export type AppRoute = 'checker' | 'fcrn';

interface HeaderProps {
  route: AppRoute;
  fcrnCount: number;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function Header({ route, fcrnCount, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (next: AppRoute, hash?: string) => {
    setMenuOpen(false);
    onNavigate(next, hash);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex h-[54px] max-w-[1200px] items-center justify-between rounded-full px-3 transition-all duration-500 sm:h-[58px] sm:px-4 ${
          scrolled ? 'glass-nav glass-nav--scrolled' : 'glass-nav'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-weighted)' }}
      >
        {/* Left brand mark */}
        <button
          type="button"
          onClick={() => go('checker')}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full px-1.5 py-1 text-left transition-opacity duration-300 hover:opacity-85"
        >
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#FFFFFF" />
            <rect x="7" y="8" width="5" height="16" rx="1.5" fill="#30134F" />
            <rect x="14" y="8" width="11" height="4.5" rx="1.5" fill="#30134F" />
            <rect x="14" y="14.5" width="7.5" height="4.5" rx="1.5" fill="#7441A0" />
            <rect x="23" y="14.5" width="2" height="9.5" rx="1" fill="#7441A0" />
          </svg>
          <span className="text-sm font-semibold tracking-wide text-white sm:text-base">
            FILESURE
          </span>
          <span className="hidden rounded-full border border-[rgba(232,216,250,0.28)] bg-[rgba(255,255,255,0.10)] px-2 py-0.5 caption-5 font-medium text-[var(--lavender-200)] whitespace-nowrap lg:inline-flex">
            CIN Checker
          </span>
        </button>

        {/* Right glass navigation pill items */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          <button
            type="button"
            onClick={() => go('checker')}
            aria-current={route === 'checker' ? 'page' : undefined}
            className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 title-4 transition-colors duration-300 lg:px-3.5 ${
              route === 'checker'
                ? 'bg-[rgba(232,216,250,0.20)] text-white shadow-[inset_0_-2px_0_0_#B88DE5]'
                : 'text-[var(--lavender-200)] hover:bg-white/10 hover:text-white'
            }`}
          >
            <MagnifyingGlass size={15} weight={route === 'checker' ? 'bold' : 'regular'} />
            <span>Checker</span>
          </button>

          <button
            type="button"
            onClick={() => go('fcrn')}
            aria-current={route === 'fcrn' ? 'page' : undefined}
            className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 title-4 transition-colors duration-300 lg:px-3.5 ${
              route === 'fcrn'
                ? 'bg-[rgba(232,216,250,0.20)] text-white shadow-[inset_0_-2px_0_0_#B88DE5]'
                : 'text-[var(--lavender-200)] hover:bg-white/10 hover:text-white'
            }`}
          >
            <GlobeHemisphereWest size={15} weight={route === 'fcrn' ? 'bold' : 'regular'} />
            <span>FCRN Info</span>
            {fcrnCount > 0 && (
              <span className="rounded-full bg-[var(--lavender-400)] px-2 py-0.5 caption-3 font-mono-code text-[var(--purple-950)]">
                {fcrnCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => go('checker', 'reference')}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 title-4 text-[var(--lavender-200)] transition-colors duration-300 hover:bg-white/10 hover:text-white lg:px-3.5"
          >
            <BookOpen size={15} />
            <span>Format guide</span>
          </button>

          <button
            type="button"
            onClick={() => go(route, 'resources')}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 title-4 text-[var(--lavender-200)] transition-colors duration-300 hover:bg-white/10 hover:text-white lg:px-3.5"
          >
            <Stack size={15} />
            <span>Resources</span>
          </button>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[rgba(232,216,250,0.28)] bg-white/10 text-white transition-colors duration-300 hover:bg-white/20 md:hidden"
        >
          {menuOpen ? <X size={18} /> : <List size={18} />}
        </button>
      </div>

      {/* Full-height frosted mobile panel */}
      {menuOpen && (
        <div
          className="fixed inset-x-0 top-0 bottom-0 z-50 flex flex-col p-4 md:hidden"
          style={{
            backgroundColor: 'rgba(34, 12, 58, 0.94)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
          }}
        >
          <div className="flex h-[54px] items-center justify-between px-2">
            <span className="text-base font-semibold tracking-wide text-white">FILESURE</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[rgba(232,216,250,0.28)] bg-white/10 text-white"
            >
              <X size={18} />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => go('checker')}
              className={`motion-enter flex w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-3.5 text-left title-3 ${
                route === 'checker'
                  ? 'border-[var(--lavender-400)] bg-[rgba(116,65,160,0.45)] text-white'
                  : 'border-[rgba(232,216,250,0.22)] bg-white/8 text-[var(--lavender-200)]'
              }`}
            >
              <span className="inline-flex items-center gap-2.5">
                <MagnifyingGlass size={18} />
                CIN and LLPIN checker
              </span>
            </button>

            <button
              type="button"
              onClick={() => go('fcrn')}
              style={{ animationDelay: '60ms' }}
              className={`motion-enter flex w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-3.5 text-left title-3 ${
                route === 'fcrn'
                  ? 'border-[var(--lavender-400)] bg-[rgba(116,65,160,0.45)] text-white'
                  : 'border-[rgba(232,216,250,0.22)] bg-white/8 text-[var(--lavender-200)]'
              }`}
            >
              <span className="inline-flex items-center gap-2.5">
                <GlobeHemisphereWest size={18} />
                Foreign company FCRN Info
              </span>
              {fcrnCount > 0 && (
                <span className="rounded-full bg-[var(--lavender-400)] px-2 py-0.5 caption-3 font-mono-code text-[var(--purple-950)]">
                  {fcrnCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => go('checker', 'reference')}
              style={{ animationDelay: '120ms' }}
              className="motion-enter flex w-full cursor-pointer items-center gap-2.5 rounded-2xl border border-[rgba(232,216,250,0.22)] bg-white/8 px-4 py-3.5 text-left title-3 text-[var(--lavender-200)]"
            >
              <BookOpen size={18} />
              Format guide and codes
            </button>

            <button
              type="button"
              onClick={() => go(route, 'resources')}
              style={{ animationDelay: '180ms' }}
              className="motion-enter flex w-full cursor-pointer items-center gap-2.5 rounded-2xl border border-[rgba(232,216,250,0.22)] bg-white/8 px-4 py-3.5 text-left title-3 text-[var(--lavender-200)]"
            >
              <Stack size={18} />
              Resources
            </button>

            <a
              href="https://www.filesure.in"
              target="_blank"
              rel="noreferrer"
              style={{ animationDelay: '240ms' }}
              className="motion-enter mt-3 inline-flex w-full items-center justify-center rounded-full border border-[var(--lavender-400)] bg-[rgba(116,65,160,0.45)] px-4 py-3 button-sm text-white"
            >
              Visit filesure.in
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
