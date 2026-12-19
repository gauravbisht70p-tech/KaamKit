import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';

export function ToolCard({ tool, isFavorite = false, onToggleFavorite, compact = false }) {
  const Icon = tool.icon;

  const handleStarClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleFavorite) onToggleFavorite(tool.id);
  };

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className={`group relative flex h-full flex-col rounded-xl border border-line bg-card shadow-subtle transition-all duration-150 hover:border-brand-600 hover:shadow-card active:translate-y-[0.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-page ${
        compact ? 'p-4' : 'p-5'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-200 bg-brand-50 text-brand-600 transition-colors duration-150 group-hover:border-brand-300 group-hover:bg-brand-100">
          <Icon className="h-[19px] w-[19px]" strokeWidth={2} aria-hidden="true" />
        </div>
        {onToggleFavorite && (
          <button
            type="button"
            onClick={handleStarClick}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Remove ${tool.name} from favourites`
                : `Add ${tool.name} to favourites`
            }
            title={isFavorite ? 'Remove from favourites' : 'Save to favourites'}
            className={`-mr-1 -mt-1 inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
              isFavorite
                ? 'text-amber-500 hover:bg-amber-50'
                : 'text-muted hover:bg-surface hover:text-ink'
            }`}
          >
            <Star
              className="h-4 w-4"
              fill={isFavorite ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[15.5px] font-semibold leading-snug tracking-tight text-ink transition-colors duration-150 group-hover:text-brand-600">
            {tool.name}
          </h3>
          <ArrowRight
            className="h-4 w-4 shrink-0 -translate-x-0.5 text-brand-600 opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-body">
          {tool.description}
        </p>
      </div>
    </Link>
  );
}
