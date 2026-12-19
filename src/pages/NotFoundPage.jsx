import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export function NotFoundPage() {
  useSEO({
    title: 'Page Not Found',
    description: 'The requested page could not be found on KaamKit.',
  });

  return (
    <div className="container-page py-20 sm:py-28">
      <div className="mx-auto max-w-md text-center">
        <p className="text-sm font-semibold text-brand-600">404</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Page not found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-body">
          The page or tool you are looking for does not exist or may have moved.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link to="/tools" className="btn-secondary">
            <Search className="h-4 w-4" aria-hidden="true" />
            Browse All Tools
          </Link>
        </div>
      </div>
    </div>
  );
}
