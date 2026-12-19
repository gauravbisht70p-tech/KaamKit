import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, SearchX } from 'lucide-react';
import { CATEGORIES, searchTools, getCategoryById } from '../data/tools';

export function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const itemRefs = useRef([]);
  const navigate = useNavigate();

  const results = useMemo(() => searchTools(query, category), [query, category]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setCategory('all');
      setActiveIndex(0);
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      document.body.style.overflow = 'hidden';
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = '';
      };
    }
    document.body.style.overflow = '';
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, category]);

  useEffect(() => {
    if (!isOpen) return;
    const activeEl = itemRefs.current[activeIndex];
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, isOpen, results.length]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        navigate(`/tools/${results[activeIndex].slug}`);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, results, activeIndex, navigate, onClose]);

  if (!isOpen) return null;

  const handleSelect = (tool) => {
    navigate(`/tools/${tool.slug}`);
    onClose();
  };

  const handleViewAll = () => {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category !== 'all') params.set('category', category);
    const qs = params.toString();
    navigate(qs ? `/tools?${qs}` : '/tools');
    onClose();
  };

  const handleReset = () => {
    setQuery('');
    setCategory('all');
    inputRef.current?.focus();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 px-3 pt-6 sm:px-4 sm:pt-[10vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Search tools"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-line bg-card shadow-search"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools by name or keyword..."
            aria-label="Search tools"
            className="w-full bg-transparent text-sm font-medium text-ink placeholder:font-normal placeholder:text-placeholder focus:outline-none sm:text-[15px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="rounded-md p-1 text-muted hover:bg-surface hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-md border border-line px-2 py-0.5 text-xs font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
          >
            Esc
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-line bg-surface px-4 py-2">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              category === 'all'
                ? 'bg-brand-600 text-white'
                : 'text-muted hover:bg-white hover:text-ink'
            }`}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                category === cat.id
                  ? 'bg-brand-600 text-white'
                  : 'text-muted hover:bg-white hover:text-ink'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 sm:max-h-[55vh]">
          {results.length === 0 ? (
            <div className="flex flex-col items-center px-4 py-10 text-center">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-muted">
                <SearchX className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-ink">No matching tools found</p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted">
                Try searching with another keyword like &ldquo;pdf&rdquo;, &ldquo;image&rdquo;, &ldquo;gst&rdquo;, or &ldquo;json&rdquo;.
              </p>
              <button type="button" onClick={handleReset} className="btn-secondary mt-4 px-3 py-1.5 text-xs">
                Reset filters
              </button>
            </div>
          ) : (
            <ul className="space-y-0.5" role="listbox" aria-label="Search results">
              {results.map((tool, index) => {
                const Icon = tool.icon;
                const catName = getCategoryById(tool.category)?.shortName;
                const active = index === activeIndex;
                return (
                  <li key={tool.id} role="option" aria-selected={active}>
                    <button
                      ref={(el) => {
                        itemRefs.current[index] = el;
                      }}
                      type="button"
                      onClick={() => handleSelect(tool)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        active ? 'bg-brand-50 text-ink' : 'hover:bg-surface'
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                          active
                            ? 'border-brand-200 bg-brand-100 text-brand-600'
                            : 'border-brand-100 bg-brand-50 text-brand-600'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="text-sm font-semibold text-ink">{tool.name}</span>
                          <span className="shrink-0 rounded border border-line-subtle bg-surface px-1.5 py-0.5 text-[11px] font-semibold text-muted">
                            {catName}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-body">
                          {tool.description}
                        </p>
                      </div>
                      <ArrowRight
                        className={`mt-2 h-4 w-4 shrink-0 transition-opacity ${
                          active ? 'text-brand-600 opacity-100' : 'opacity-0'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surface px-4 py-2 text-xs text-muted">
          <div className="hidden items-center gap-3 sm:flex">
            <span>
              <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium">
                ↑↓
              </kbd>{' '}
              Navigate
            </span>
            <span>
              <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium">
                Enter
              </kbd>{' '}
              Open
            </span>
          </div>
          <button
            type="button"
            onClick={handleViewAll}
            className="ml-auto font-medium text-brand-600 hover:text-brand-700"
          >
            {results.length > 0 ? `View ${results.length} in All Tools` : 'Browse All Tools'} →
          </button>
        </div>
      </div>
    </div>
  );
}
