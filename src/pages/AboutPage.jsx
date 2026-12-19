import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Zap, LayoutGrid, ArrowRight } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { TOOLS } from '../data/tools';

export function AboutPage() {
  useSEO({
    title: 'About KaamKit',
    description: 'Learn what KaamKit is, how it works locally in your browser, and why we keep everyday tools simple and private.',
  });

  return (
    <div className="container-page py-12 sm:py-16">
      <div className="mx-auto max-w-3xl space-y-10">
        <div>
          <p className="text-sm font-semibold text-brand-600">About KaamKit</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Every small task, one simple place.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-body">
            KaamKit is a straightforward online toolkit built for everyday digital tasks—combining PDFs, resizing images, running quick calculations, cleaning up text, and formatting developer data without accounts, pop-ups, or unnecessary clutter.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="panel-muted">
            <Shield className="h-5 w-5 text-brand-600" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-semibold text-ink">Local by default</h2>
            <p className="mt-1 text-xs leading-relaxed text-body">
              Files and text are processed directly in your browser using JavaScript so your data stays on your device.
            </p>
          </div>
          <div className="panel-muted">
            <Zap className="h-5 w-5 text-brand-600" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-semibold text-ink">No signup required</h2>
            <p className="mt-1 text-xs leading-relaxed text-body">
              Open any tool and start working immediately. No accounts, passwords, or email verifications.
            </p>
          </div>
          <div className="panel-muted">
            <LayoutGrid className="h-5 w-5 text-brand-600" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-semibold text-ink">{TOOLS.length} focused utilities</h2>
            <p className="mt-1 text-xs leading-relaxed text-body">
              Each tool is designed to do one job reliably with clear inputs, accurate outputs, and helpful instructions.
            </p>
          </div>
        </div>

        <div className="space-y-4 border-t border-line-subtle pt-8 text-sm leading-relaxed text-body">
          <h2 className="text-lg font-semibold text-ink">How KaamKit processes your work</h2>
          <p>
            Document utilities use browser-based PDF libraries (<code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-ink">pdf-lib</code> and <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-ink">pdf.js</code>) to merge, split, compress, and render pages on your device. Image tools use the HTML5 Canvas API to resize, compress, and convert between formats.
          </p>
          <p>
            Your favourite tools and recently used tool history are saved only in your browser&apos;s local storage so they persist across visits on your own device without tracking you across websites.
          </p>
        </div>

        <div className="pt-2">
          <Link to="/tools" className="btn-primary">
            Explore all tools
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
