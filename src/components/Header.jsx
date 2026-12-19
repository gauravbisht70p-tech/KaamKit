import React, { useState, useEffect, useMemo } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Search, Menu, X, Sun, Moon } from 'lucide-react';
import { Logo } from './Logo';
import { SearchModal } from './SearchModal';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/tools', label: 'All Tools' },
  { to: '/#categories', label: 'Categories', isHash: true },
  { to: '/about', label: 'About' },
];

export function Header({ isDark = false, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  const shortcutLabel = useMemo(() => {
    if (typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.platform || '')) {
      return '⌘K';
    }
    return 'Ctrl K';
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const isK = e.key?.toLowerCase() === 'k' || e.code === 'KeyK';
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && isK) {
        e.preventDefault();
        setMenuOpen(false);
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line-subtle bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150">
        <div className="container-page flex h-16 items-center justify-between gap-3">
          <Link to="/" className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-card" aria-label="KaamKit Home">
            <Logo />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) =>
              item.isHash ? (
                <Link
                  key={item.to}
                  to={item.to}
                  className="inline-flex h-9 items-center rounded-lg px-3.5 text-sm font-medium text-body transition-colors duration-150 hover:bg-surface hover:text-ink"
                >
                  {item.label}
                </Link>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `inline-flex h-9 items-center rounded-lg px-3.5 text-sm transition-colors duration-150 ${
                      isActive
                        ? 'border border-brand-200 bg-brand-50 font-semibold text-brand-700'
                        : 'border border-transparent font-medium text-body hover:bg-surface hover:text-ink'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={`Search tools (${shortcutLabel})`}
              className="inline-flex h-9 min-w-[36px] items-center justify-center gap-2 rounded-lg border border-line bg-surface px-2.5 text-sm font-medium text-body transition-colors duration-150 hover:border-brand-600/60 hover:bg-card hover:text-ink sm:px-3"
            >
              <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-line bg-card px-1.5 py-0.5 font-sans text-[11px] font-semibold text-muted lg:inline">
                {shortcutLabel}
              </kbd>
            </button>

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-body transition-colors duration-150 hover:border-brand-600/60 hover:bg-card hover:text-ink"
              >
                {isDark ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-150 hover:bg-card md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-line bg-card px-4 py-3 md:hidden"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) =>
                item.isHash ? (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[42px] items-center rounded-lg px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex min-h-[42px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        isActive ? 'bg-brand-50 text-brand-700' : 'text-ink hover:bg-surface'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="flex min-h-[42px] items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-ink transition-colors hover:bg-surface"
              >
                <Search className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>Search all tools</span>
              </button>
            </div>
          </nav>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
