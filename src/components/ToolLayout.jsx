import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronDown, Star, Shield } from 'lucide-react';
import { getCategoryById, getToolsByCategory } from '../data/tools';
import { useSEO } from '../hooks/useSEO';
import { ToolCard } from './ToolCard';

export function ToolLayout({ tool, isFavorite, onToggleFavorite, isToolFavorite, children }) {
  const [openFaq, setOpenFaq] = useState(0);
  const category = getCategoryById(tool.category);
  const Icon = tool.icon;

  useSEO({
    title: tool.name,
    description: `${tool.description} Free online tool powered by KaamKit — runs directly in your browser without signup.`,
  });

  const relatedTools = getToolsByCategory(tool.category)
    .filter((t) => t.id !== tool.id)
    .slice(0, 3);

  return (
    <div className="container-page py-7 sm:py-9">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-body">
        <Link to="/" className="font-medium transition-colors hover:text-brand-600">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
        <Link to="/tools" className="font-medium transition-colors hover:text-brand-600">
          All Tools
        </Link>
        {category && (
          <>
            <ChevronRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            <Link
              to={`/tools?category=${category.id}`}
              className="font-medium transition-colors hover:text-brand-600"
            >
              {category.name}
            </Link>
          </>
        )}
        <ChevronRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
        <span className="font-semibold text-ink" aria-current="page">
          {tool.name}
        </span>
      </nav>

      {/* Tool Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-line-subtle pb-6 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-200 bg-brand-50 text-brand-600">
            <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
                {tool.name}
              </h1>
            </div>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-body sm:text-[15px]">
              {tool.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-semibold text-body">
            <Shield className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            Runs in browser
          </span>
          <button
            type="button"
            onClick={() => onToggleFavorite(tool.id)}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? 'Remove from favourites' : 'Save to favourites'}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors duration-150 ${
              isFavorite
                ? 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100'
                : 'border-line bg-card text-body hover:border-brand-600/50 hover:bg-surface hover:text-ink'
            }`}
          >
            <Star
              className="h-3.5 w-3.5"
              fill={isFavorite ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            {isFavorite ? 'Saved' : 'Favourite'}
          </button>
        </div>
      </div>

      {/* Main Functional Tool Workspace */}
      <section aria-label={`${tool.name} workspace`} className="panel">
        {children}
      </section>

      {/* Instructions & FAQs */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {tool.instructions?.length > 0 && (
          <section className="lg:col-span-5" aria-labelledby="how-to-heading">
            <div className="rounded-xl border border-line bg-surface p-5">
              <h2 id="how-to-heading" className="text-base font-semibold tracking-tight text-ink">
                How to use
              </h2>
              <ol className="mt-4 space-y-3">
                {tool.instructions.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-body">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-brand-200 bg-brand-50 text-xs font-semibold text-brand-700">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {tool.faqs?.length > 0 && (
          <section className="lg:col-span-7" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-base font-semibold tracking-tight text-ink">
              Frequently asked questions
            </h2>
            <div className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-card">
              {tool.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-brand-600' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-line-subtle bg-surface px-4 py-3.5 text-sm leading-relaxed text-body">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-10 border-t border-line pt-8" aria-labelledby="related-heading">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 id="related-heading" className="text-base font-semibold tracking-tight text-ink">
              More in {category?.name || 'this category'}
            </h2>
            {category && (
              <Link
                to={`/tools?category=${category.id}`}
                className="text-sm font-medium text-brand-600 hover:text-brand-700"
              >
                View all
              </Link>
            )}
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((rel) => (
              <ToolCard
                key={rel.id}
                tool={rel}
                isFavorite={isToolFavorite ? isToolFavorite(rel.id) : false}
                onToggleFavorite={onToggleFavorite}
                compact
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
