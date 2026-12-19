import React, { useState, useMemo } from 'react';
import { RotateCcw, Download } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { analyzeText, formatReadingTime } from '../utils/textUtils';
import { formatNumber, downloadText } from '../utils/format';

export function WordCounterTool() {
  const [text, setText] = useState('');
  const stats = useMemo(() => analyzeText(text), [text]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="stat-card">
          <p className="stat-label">Words</p>
          <p className="stat-value">{formatNumber(stats.words, 0)}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Characters</p>
          <p className="stat-value">{formatNumber(stats.characters, 0)}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">No spaces</p>
          <p className="stat-value">{formatNumber(stats.charactersNoSpaces, 0)}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Sentences</p>
          <p className="stat-value">{formatNumber(stats.sentences, 0)}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Paragraphs</p>
          <p className="stat-value">{formatNumber(stats.paragraphs, 0)}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Lines</p>
          <p className="stat-value">{formatNumber(stats.lines, 0)}</p>
        </div>
      </div>

      <div>
        <label htmlFor="wc-input" className="field-label">
          Enter or paste your text
        </label>
        <textarea
          id="wc-input"
          rows={10}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste an article, essay or paragraph here..."
          className="field-textarea leading-relaxed"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
          <span>
            Reading time: <strong className="text-ink">{formatReadingTime(stats.readingMinutes)}</strong>
          </span>
          <span>
            Speaking time: <strong className="text-ink">{formatReadingTime(stats.speakingMinutes)}</strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <CopyButton text={text} label="Copy text" disabled={!text} />
          <button
            type="button"
            onClick={() => downloadText(text, 'kaamkit-text.txt')}
            disabled={!text}
            className="btn-secondary"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download .txt
          </button>
          <button type="button" onClick={() => setText('')} disabled={!text} className="btn-secondary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {stats.topKeywords.length > 0 && (
        <div className="rounded-lg border border-line bg-surface p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
            Top Keywords (excluding common stop words)
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {stats.topKeywords.map((kw) => (
              <div
                key={kw.word}
                className="flex items-center justify-between rounded-md border border-line bg-white px-3 py-2 text-sm"
              >
                <span className="truncate font-medium text-ink">{kw.word}</span>
                <span className="shrink-0 text-xs text-muted tabular-nums">
                  {kw.count} ({kw.density.toFixed(1)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
