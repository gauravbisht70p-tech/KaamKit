import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  Check,
  Star,
  Clock,
  ArrowRight,
  SearchX,
  Shield,
  Zap,
  LayoutGrid,
} from 'lucide-react';
import {
  CATEGORIES,
  TOOLS,
  POPULAR_TOOL_IDS,
  getToolsByCategory,
  searchTools,
} from '../data/tools';
import { useSEO } from '../hooks/useSEO';
import { ToolCard } from '../components/ToolCard';

const SEARCH_SUGGESTIONS = ['Merge PDF', 'Compress', 'GST', 'EMI', 'JSON', 'Attendance'];

export function HomePage({ favorites, recentIds, isFavorite, onToggleFavorite, onClearRecent }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useSEO({
    title: '',
    description:
      'Simple, fast and free online tools for your everyday tasks. Merge PDFs, resize images, calculate GST & EMI, format JSON and more right in your browser.',
  });

  const shortcutLabel = useMemo(() => {
    if (typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.platform || '')) {
      return '⌘K';
    }
    return 'Ctrl K';
  }, []);

  const popularTools = useMemo(
    () => POPULAR_TOOL_IDS.map((id) => TOOLS.find((t) => t.id === id)).filter(Boolean),
    []
  );

  const favoriteTools = useMemo(
    () => favorites.map((id) => TOOLS.find((t) => t.id === id)).filter(Boolean),
    [favorites]
  );

  const recentTools = useMemo(
    () => recentIds.map((id) => TOOLS.find((t) => t.id === id)).filter(Boolean).slice(0, 6),
    [recentIds]
  );

  const filteredTools = useMemo(() => searchTools(query), [query]);
  const isSearching = query.trim().length > 0;

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Escape' && query) {
      e.preventDefault();
      setQuery('');
    } else if (e.key === 'Enter' && isSearching && filteredTools.length > 0) {
      e.preventDefault();
      navigate(`/tools/${filteredTools[0].slug}`);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-line bg-surface transition-colors duration-150">
        <div className="container-page py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-700">
              Every small task, one simple place.
            </p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-[42px] sm:leading-[1.15]">
              Everything You Need. All in One Place.
            </h1>
            <p className="mx-auto mt-3.5 max-w-xl text-base leading-relaxed text-body">
              Simple, fast and free online tools for documents, images, calculations, text and development.
            </p>

            {/* Primary Search Bar */}
            <div className="relative mt-8">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="What do you want to do today?"
                aria-label="Search KaamKit tools"
                className="h-14 w-full rounded-xl border border-line bg-card py-3.5 pl-12 pr-20 text-base font-medium text-ink shadow-search placeholder:font-normal placeholder:text-placeholder transition-colors duration-150 hover:border-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted hover:bg-surface hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <kbd className="pointer-events-none absolute right-3.5 top-1/2 hidden -translate-y-1/2 rounded-md border border-line bg-surface px-2 py-1 font-sans text-[11px] font-semibold text-muted sm:inline-block">
                  {shortcutLabel}
                </kbd>
              )}
            </div>

            {/* Subtle Search Suggestions */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 text-xs">
              <span className="mr-1 font-semibold text-muted">Try:</span>
              {SEARCH_SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded-md border border-line bg-card px-2.5 py-1 font-medium text-body transition-colors duration-150 hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700"
                >
                  {term}
                </button>
              ))}
            </div>

            {/* Trust indicators */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-body">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                Free to use
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                No signup
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                Privacy friendly
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page space-y-12 py-10 sm:space-y-14 sm:py-12">
        {/* Live Search Results */}
        {isSearching ? (
          <section aria-label="Search results">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold tracking-tight text-ink">
                Results for &ldquo;{query.trim()}&rdquo;{' '}
                <span className="font-normal text-muted">({filteredTools.length})</span>
              </h2>
              <div className="flex items-center gap-4 text-sm">
                {filteredTools.length > 0 && (
                  <Link
                    to={`/tools?q=${encodeURIComponent(query.trim())}`}
                    className="font-medium text-muted transition-colors hover:text-ink"
                  >
                    Open in All Tools
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="font-medium text-brand-600 hover:text-brand-700"
                >
                  Clear search
                </button>
              </div>
            </div>

            {filteredTools.length === 0 ? (
              <div className="flex flex-col items-center rounded-xl border border-line bg-surface px-6 py-12 text-center">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-card text-muted">
                  <SearchX className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-base font-semibold text-ink">No tools matched your search</p>
                <p className="mt-1.5 max-w-sm text-sm text-muted">
                  Try searching for keywords like &ldquo;pdf&rdquo;, &ldquo;compress&rdquo;, &ldquo;gst&rdquo;, &ldquo;word&rdquo;, or &ldquo;json&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="btn-secondary mt-4"
                >
                  Browse all tools
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {filteredTools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    isFavorite={isFavorite(tool.id)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* Favourite Tools (shown when user has saved tools) */}
            {favoriteTools.length > 0 && (
              <section aria-labelledby="favorites-heading">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <Star
                      className="h-4 w-4 text-amber-500"
                      fill="currentColor"
                      aria-hidden="true"
                    />
                    <h2 id="favorites-heading" className="text-lg font-semibold tracking-tight text-ink">
                      Favourite Tools
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-muted">
                    {favoriteTools.length} saved
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                  {favoriteTools.map((tool) => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      isFavorite
                      onToggleFavorite={onToggleFavorite}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Recently Used Tools */}
            <section aria-labelledby="recent-heading">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted" aria-hidden="true" />
                  <h2 id="recent-heading" className="text-lg font-semibold tracking-tight text-ink">
                    Recently Used
                  </h2>
                </div>
                {recentTools.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearRecent}
                    className="text-xs font-medium text-muted transition-colors hover:text-ink"
                  >
                    Clear history
                  </button>
                )}
              </div>

              {recentTools.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                  {recentTools.map((tool) => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      isFavorite={isFavorite(tool.id)}
                      onToggleFavorite={onToggleFavorite}
                      compact
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-dashed border-line bg-surface px-5 py-4 sm:flex-row sm:items-center">
                  <p className="text-sm text-body">
                    Tools you open will appear here automatically for quick access on your device.
                  </p>
                  <Link
                    to="/tools"
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    Browse tools
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </section>

            {/* Popular Tools */}
            <section aria-labelledby="popular-heading">
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <h2 id="popular-heading" className="text-xl font-semibold tracking-tight text-ink">
                    Popular Tools
                  </h2>
                  <p className="mt-0.5 text-sm text-body">
                    Frequently used utilities to get started quickly.
                  </p>
                </div>
                <Link
                  to="/tools"
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
                >
                  All {TOOLS.length} tools
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {popularTools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    isFavorite={isFavorite(tool.id)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            </section>

            {/* Clean Category Browsing Overview */}
            <section
              id="categories"
              className="scroll-mt-20 border-t border-line-subtle pt-12"
              aria-labelledby="browse-categories-heading"
            >
              <div className="mb-5">
                <h2
                  id="browse-categories-heading"
                  className="text-xl font-semibold tracking-tight text-ink"
                >
                  Browse by Category
                </h2>
                <p className="mt-0.5 text-sm text-body">
                  Jump directly to the toolkit you need.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
                {CATEGORIES.map((category) => {
                  const CatIcon = category.icon;
                  const count = getToolsByCategory(category.id).length;
                  return (
                    <Link
                      key={category.id}
                      to={`/tools?category=${category.id}`}
                      className="group flex flex-col rounded-xl border border-line bg-card p-4 shadow-subtle transition-all duration-150 hover:border-brand-600 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-page"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-200 bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-100">
                          <CatIcon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <span className="rounded-md border border-line-subtle bg-surface px-2 py-0.5 text-xs font-semibold text-muted tabular-nums">
                          {count}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-semibold text-ink transition-colors group-hover:text-brand-600">
                        {category.shortName}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-body">
                        {category.description}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Full Category Tool Grids */}
            <div className="space-y-12">
              {CATEGORIES.map((category) => {
                const catTools = getToolsByCategory(category.id);
                const CatIcon = category.icon;
                return (
                  <section key={category.id} aria-labelledby={`cat-${category.id}`}>
                    <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink">
                          <CatIcon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h2
                            id={`cat-${category.id}`}
                            className="text-lg font-semibold tracking-tight text-ink"
                          >
                            {category.name}
                          </h2>
                          <p className="text-sm text-body">{category.description}</p>
                        </div>
                      </div>
                      <Link
                        to={`/tools?category=${category.id}`}
                        className="shrink-0 text-sm font-semibold text-brand-600 hover:text-brand-700"
                      >
                        View category
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                      {catTools.map((tool) => (
                        <ToolCard
                          key={tool.id}
                          tool={tool}
                          isFavorite={isFavorite(tool.id)}
                          onToggleFavorite={onToggleFavorite}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>

            {/* Privacy & Usability Benefits Section */}
            <section
              className="border-t border-line-subtle pt-12"
              aria-labelledby="principles-heading"
            >
              <div className="mb-5">
                <h2
                  id="principles-heading"
                  className="text-lg font-semibold tracking-tight text-ink"
                >
                  Built for privacy and everyday speed
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="panel-muted">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-200 bg-brand-50 text-brand-600">
                    <Shield className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-ink">Processed locally</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">
                    Files, images and text stay on your device. Tools run directly inside your browser using JavaScript.
                  </p>
                </div>

                <div className="panel-muted">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-200 bg-brand-50 text-brand-600">
                    <Zap className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-ink">No account needed</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">
                    Open any utility and finish your task right away with no signup forms, paywalls or clutter.
                  </p>
                </div>

                <div className="panel-muted">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-200 bg-brand-50 text-brand-600">
                    <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-ink">Consistent &amp; focused</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">
                    Every tool shares the same clean interface, keyboard shortcuts, clear validation and reset controls.
                  </p>
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
