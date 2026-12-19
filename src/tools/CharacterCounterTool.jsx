import React, { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { analyzeText } from '../utils/textUtils';
import { formatNumber } from '../utils/format';

const LIMITS = [
  { name: 'SEO Meta Title', limit: 60 },
  { name: 'SEO Meta Description', limit: 160 },
  { name: 'Standard SMS', limit: 160 },
  { name: 'X / Twitter Post', limit: 280 },
  { name: 'LinkedIn Post', limit: 3000 },
];

export function CharacterCounterTool() {
  const [text, setText] = useState('');
  const stats = useMemo(() => analyzeText(text), [text]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="stat-card border-brand-200 bg-brand-50">
          <p className="stat-label text-brand-800">Characters</p>
          <p className="stat-value text-brand-800">{formatNumber(stats.characters, 0)}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">No spaces</p>
          <p className="stat-value">{formatNumber(stats.charactersNoSpaces, 0)}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Letters</p>
          <p className="stat-value">{formatNumber(stats.letters, 0)}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Digits</p>
          <p className="stat-value">{formatNumber(stats.digits, 0)}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Spaces</p>
          <p className="stat-value">{formatNumber(stats.spaces, 0)}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">UTF-8 Bytes</p>
          <p className="stat-value">{formatNumber(stats.bytes, 0)}</p>
        </div>
      </div>

      <div>
        <label htmlFor="cc-input" className="field-label">
          Enter or paste text
        </label>
        <textarea
          id="cc-input"
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste text to inspect exact character counts and platform limits..."
          className="field-textarea leading-relaxed"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted tabular-nums">
          Words: <strong className="text-ink">{formatNumber(stats.words, 0)}</strong> · Punctuation &amp; symbols:{' '}
          <strong className="text-ink">{formatNumber(stats.punctuation, 0)}</strong>
        </p>
        <div className="flex items-center gap-2">
          <CopyButton text={text} label="Copy text" disabled={!text} />
          <button type="button" onClick={() => setText('')} disabled={!text} className="btn-secondary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-line bg-surface p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
          Common Length Limits
        </h3>
        <div className="mt-3 space-y-3">
          {LIMITS.map(({ name, limit }) => {
            const pct = Math.min(100, (stats.characters / limit) * 100);
            const over = stats.characters > limit;
            return (
              <div key={name}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-ink">{name}</span>
                  <span className={`tabular-nums ${over ? 'font-semibold text-red-600' : 'text-muted'}`}>
                    {formatNumber(stats.characters, 0)} / {formatNumber(limit, 0)}
                    {over ? ` (${formatNumber(stats.characters - limit, 0)} over)` : ''}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full transition-all ${over ? 'bg-red-500' : 'bg-brand-600'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
