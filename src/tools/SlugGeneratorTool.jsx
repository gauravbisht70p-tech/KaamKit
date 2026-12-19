import React, { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { generateSlug } from '../utils/devUtils';

export function SlugGeneratorTool() {
  const [input, setInput] = useState('10 Simple Ways to Organize Your Daily Work & Save Time!');
  const [separator, setSeparator] = useState('-');
  const [lowercase, setLowercase] = useState(true);
  const [removeStopWords, setRemoveStopWords] = useState(false);
  const [removeNumbers, setRemoveNumbers] = useState(false);
  const [maxLength, setMaxLength] = useState('');

  const slug = useMemo(
    () =>
      generateSlug(input, {
        separator,
        lowercase,
        removeStopWords,
        removeNumbers,
        maxLength: Number(maxLength) > 0 ? Number(maxLength) : 0,
      }),
    [input, separator, lowercase, removeStopWords, removeNumbers, maxLength]
  );

  const handleReset = () => {
    setInput('');
    setSeparator('-');
    setLowercase(true);
    setRemoveStopWords(false);
    setRemoveNumbers(false);
    setMaxLength('');
  };

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="slug-input" className="field-label">
          Title or text
        </label>
        <input
          id="slug-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a blog post title, heading or product name..."
          className="field-input"
        />
      </div>

      <div className="panel-muted grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="slug-sep" className="field-label">
              Separator
            </label>
            <select
              id="slug-sep"
              value={separator}
              onChange={(e) => setSeparator(e.target.value)}
              className="field-select"
            >
              <option value="-">Hyphen (-)</option>
              <option value="_">Underscore (_)</option>
            </select>
          </div>
          <div>
            <label htmlFor="slug-maxlen" className="field-label">
              Max length (optional)
            </label>
            <input
              id="slug-maxlen"
              type="number"
              min="1"
              max="200"
              value={maxLength}
              onChange={(e) => setMaxLength(e.target.value)}
              placeholder="No limit"
              className="field-input tabular-nums"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-2 text-sm">
          <label className="inline-flex cursor-pointer items-center gap-2 text-ink">
            <input
              type="checkbox"
              checked={lowercase}
              onChange={(e) => setLowercase(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
            />
            <span>Convert to lowercase</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-ink">
            <input
              type="checkbox"
              checked={removeStopWords}
              onChange={(e) => setRemoveStopWords(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
            />
            <span>Remove common stop words (a, the, of, and...)</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-ink">
            <input
              type="checkbox"
              checked={removeNumbers}
              onChange={(e) => setRemoveNumbers(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
            />
            <span>Remove numbers</span>
          </label>
        </div>
      </div>

      <div className="rounded-xl border border-brand-200 bg-brand-50 p-4">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-brand-800">
          <span>Generated Slug</span>
          <span className="tabular-nums">{slug.length} characters</span>
        </div>
        <p className="mt-2 break-all font-mono text-base font-medium text-ink">
          {slug || <span className="text-muted">Your slug will appear here...</span>}
        </p>
        {slug && (
          <p className="mt-2 truncate font-mono text-xs text-muted">
            https://example.com/{slug}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <CopyButton text={slug} label="Copy slug" disabled={!slug} variant="primary" />
        <button type="button" onClick={handleReset} className="btn-secondary">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset
        </button>
      </div>
    </div>
  );
}
