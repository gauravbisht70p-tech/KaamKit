import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { CATEGORIES } from '../data/tools';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface transition-colors duration-150">
      <div className="container-page py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              to="/"
              aria-label="KaamKit Home"
              className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <Logo />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-body">
              Every small task, one simple place. Free, fast and privacy-friendly tools that run directly in your browser.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Categories</h3>
            <ul className="mt-3 space-y-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/tools?category=${cat.id}`}
                    className="text-sm font-medium text-body transition-colors hover:text-brand-600"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Product</h3>
            <ul className="mt-3 space-y-2.5">
              <li>
                <Link to="/" className="text-sm font-medium text-body transition-colors hover:text-brand-600">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tools" className="text-sm font-medium text-body transition-colors hover:text-brand-600">
                  All Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm font-medium text-body transition-colors hover:text-brand-600">
                  About KaamKit
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm font-medium text-body transition-colors hover:text-brand-600">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Legal</h3>
            <ul className="mt-3 space-y-2.5">
              <li>
                <Link to="/privacy" className="text-sm font-medium text-body transition-colors hover:text-brand-600">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-sm font-medium text-body transition-colors hover:text-brand-600">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs font-medium text-muted sm:flex-row sm:items-center">
          <p>© {year} KaamKit. All rights reserved.</p>
          <p>Files and inputs are processed locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
