import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, SearchX } from 'lucide-react';
import { CATEGORIES, TOOLS, searchTools, getCategoryById } from '../data/tools';
import { useSEO } from '../hooks/useSEO';
import { ToolCard } from '../components/ToolCard';

export function AllToolsPage({ isFavorite, onToggleFavorite }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const activeCategory = searchParams.get('category') || 'all';

  useSEO({
    title: 'All Tools',
    description: `Browse all ${TOOLS.length} free browser-based utilities across documents, images, calculators, text and developer tools.`,
  });

  const filtered = useMemo(
    () => searchTools(query, activeCategory),
    [query, activeCategory]
  );

  const isFiltered = query.trim().length > 0 || activeCategory !== 'all';
  const activeCatObj = activeCategory !== 'all' ? getCategoryById(activeCategory) : null;

  const updateParams = (nextQ, nextCat) => {
    const params = {};
    if (nextQ) params.q = nextQ;
    if (nextCat && nextCat !== 'all') params.category = nextCat;
    setSearchParams(params, { replace: true });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && query) {
      e.preventDefault();
      updateParams('', activeCategory);
    }
  };

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="border-b border-line-subtle pb-6">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {activeCatObj ? activeCatObj.name : 'All Tools'}
            </h1>
            <p className="mt-1 text-sm leading-relaxed text-body sm:text-[15px]">
              {activeCatObj
                ? activeCatObj.description
                : `Browse and filter ${TOOLS.length} free utilities for everyday work.`}
            </p>
          </div>
          <p className="text-xs font-semibold text-muted sm:text-sm tabular-nums">
            Showing {filtered.length} of {TOOLS.length} tool{TOOLS.length === 1 ? '' : 's'}
          </p>
        </div>

        {/* Balanced Filter & Search Bar */}
        <div className="mt-5 flex flex-col gap-3 rounded-xl border border-line bg-surface p-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filters */}
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="tablist"
            aria-label="Filter tools by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => updateParams(query, 'all')}
              className={`inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-lg px-3 text-sm transition-colors duration-150 ${
                activeCategory === 'all'
                  ? 'bg-brand-600 font-semibold text-white shadow-subtle'
                  : 'font-medium text-body hover:bg-card hover:text-ink'
              }`}
            >
              All ({TOOLS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const count = TOOLS.filter((t) => t.category === cat.id).length;
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => updateParams(query, cat.id)}
                  className={`inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-lg px-3 text-sm transition-colors duration-150 ${
                    selected
                      ? 'bg-brand-600 font-semibold text-white shadow-subtle'
                      : 'font-medium text-body hover:bg-card hover:text-ink'
                  }`}
                >
                  {cat.shortName} ({count})
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full shrink-0 lg:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => updateParams(e.target.value, activeCategory)}
              onKeyDown={handleKeyDown}
              placeholder="Search by name or keyword..."
              aria-label="Filter tools"
              className="field-input h-9 pl-9 pr-9"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateParams('', activeCategory)}
                aria-label="Clear filter"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:bg-surface hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center rounded-xl border border-line bg-surface px-6 py-12 text-center">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-card text-muted">
              <SearchX className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="text-base font-semibold text-ink">No matching tools found</p>
            <p className="mt-1.5 max-w-sm text-sm text-muted">
              Try clearing your search term or switching to another category.
            </p>
            <button
              type="button"
              onClick={() => updateParams('', 'all')}
              className="btn-secondary mt-4"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {filtered.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                isFavorite={isFavorite(tool.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </div>

      {isFiltered && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-muted">Other categories:</span>
            {CATEGORIES.filter((cat) => cat.id !== activeCategory).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => updateParams('', cat.id)}
                className="rounded-md border border-line bg-surface px-2.5 py-1 font-medium text-ink transition-colors duration-150 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
              >
                {cat.shortName}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => updateParams('', 'all')}
            className="text-xs font-medium text-brand-600 hover:text-brand-700"
          >
            Show all {TOOLS.length} tools
          </button>
        </div>
      )}
    </div>
  );
}
