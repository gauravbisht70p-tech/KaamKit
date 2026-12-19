import React, { useState, useMemo } from 'react';
import { RotateCcw, Download } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { cleanSpaces } from '../utils/textUtils';
import { downloadText, formatNumber } from '../utils/format';

export function RemoveExtraSpacesTool() {
  const [input, setInput] = useState('');
  const [options, setOptions] = useState({
    collapseSpaces: true,
    trimLines: true,
    removeBlankLines: true,
    removeLineBreaks: false,
    tabsToSpaces: true,
  });

  const output = useMemo(() => cleanSpaces(input, options), [input, options]);
  const removedChars = Math.max(0, input.length - output.length);

  const toggle = (key) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleReset = () => {
    setInput('');
    setOptions({
      collapseSpaces: true,
      trimLines: true,
      removeBlankLines: true,
      removeLineBreaks: false,
      tabsToSpaces: true,
    });
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="res-input" className="field-label">
            Original text ({formatNumber(input.length, 0)} chars)
          </label>
          <textarea
            id="res-input"
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste text with   extra spaces,   tabs or blank lines..."
            className="field-textarea"
          />
        </div>

        <div>
          <label htmlFor="res-output" className="field-label">
            Cleaned text ({formatNumber(output.length, 0)} chars)
          </label>
          <textarea
            id="res-output"
            rows={8}
            readOnly
            value={output}
            placeholder="Cleaned output appears here automatically..."
            className="field-textarea bg-surface"
          />
        </div>
      </div>

      <div className="panel-muted">
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted">
          Cleanup options
        </p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { key: 'collapseSpaces', label: 'Collapse multiple spaces into one' },
            { key: 'trimLines', label: 'Trim leading & trailing spaces' },
            { key: 'tabsToSpaces', label: 'Convert tabs to spaces' },
            { key: 'removeBlankLines', label: 'Remove blank lines' },
            { key: 'removeLineBreaks', label: 'Remove all line breaks (join)' },
          ].map((opt) => (
            <label key={opt.key} className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                checked={options[opt.key]}
                onChange={() => toggle(opt.key)}
                className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted tabular-nums">
          Removed <strong className="text-ink">{formatNumber(removedChars, 0)}</strong> extra character{removedChars === 1 ? '' : 's'}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <CopyButton text={output} label="Copy cleaned text" disabled={!output} variant="primary" />
          <button
            type="button"
            onClick={() => downloadText(output, 'kaamkit-cleaned.txt')}
            disabled={!output}
            className="btn-secondary"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download .txt
          </button>
          <button type="button" onClick={handleReset} disabled={!input} className="btn-secondary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
