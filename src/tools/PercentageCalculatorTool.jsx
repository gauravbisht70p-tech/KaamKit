import React, { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { formatNumber } from '../utils/format';

const MODES = [
  { id: 'of', label: 'X% of Y' },
  { id: 'whatPercent', label: 'X is what % of Y' },
  { id: 'change', label: '% Change' },
  { id: 'adjust', label: 'Add / Subtract %' },
];

export function PercentageCalculatorTool() {
  const [mode, setMode] = useState('of');
  const [a, setA] = useState('15');
  const [b, setB] = useState('2400');
  const [direction, setDirection] = useState('add');

  const computed = useMemo(() => {
    const x = Number(a);
    const y = Number(b);
    if (a === '' || b === '' || !Number.isFinite(x) || !Number.isFinite(y)) {
      return null;
    }

    if (mode === 'of') {
      const value = (x / 100) * y;
      return {
        primary: formatNumber(value, 4),
        rawCopy: String(Number(value.toFixed(4))),
        label: `${x}% of ${formatNumber(y, 4)}`,
        formula: `(${x} ÷ 100) × ${y} = ${formatNumber(value, 4)}`,
      };
    }

    if (mode === 'whatPercent') {
      if (y === 0) return { error: 'Total value cannot be zero.' };
      const value = (x / y) * 100;
      return {
        primary: `${formatNumber(value, 4)}%`,
        rawCopy: `${Number(value.toFixed(4))}%`,
        label: `${formatNumber(x, 4)} as a percentage of ${formatNumber(y, 4)}`,
        formula: `(${x} ÷ ${y}) × 100 = ${formatNumber(value, 4)}%`,
      };
    }

    if (mode === 'change') {
      if (x === 0) return { error: 'Starting value cannot be zero when calculating percentage change.' };
      const diff = y - x;
      const value = (diff / Math.abs(x)) * 100;
      const sign = value > 0 ? '+' : '';
      return {
        primary: `${sign}${formatNumber(value, 4)}%`,
        rawCopy: `${sign}${Number(value.toFixed(4))}%`,
        label: value > 0 ? 'Percentage increase' : value < 0 ? 'Percentage decrease' : 'No change',
        formula: `((${y} − ${x}) ÷ |${x}|) × 100 = ${sign}${formatNumber(value, 4)}% (difference: ${diff >= 0 ? '+' : ''}${formatNumber(diff, 4)})`,
      };
    }

    // adjust
    const delta = (x * y) / 100;
    const value = direction === 'add' ? x + delta : x - delta;
    return {
      primary: formatNumber(value, 4),
      rawCopy: String(Number(value.toFixed(4))),
      label: direction === 'add' ? `After adding ${y}%` : `After subtracting ${y}%`,
      formula: `${x} ${direction === 'add' ? '+' : '−'} (${y}% of ${x} = ${formatNumber(delta, 4)}) = ${formatNumber(value, 4)}`,
    };
  }, [mode, a, b, direction]);

  const handleReset = () => {
    setA('');
    setB('');
    setDirection('add');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-line pb-4">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMode(m.id);
              if (m.id === 'of') {
                setA('15');
                setB('2400');
              } else if (m.id === 'whatPercent') {
                setA('45');
                setB('60');
              } else if (m.id === 'change') {
                setA('120');
                setB('150');
              } else {
                setA('1000');
                setB('18');
              }
            }}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              mode === m.id
                ? 'bg-brand-600 text-white'
                : 'border border-line bg-surface text-muted hover:bg-white hover:text-ink'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pct-a" className="field-label">
            {mode === 'of'
              ? 'Percentage (%)'
              : mode === 'whatPercent'
              ? 'Part value'
              : mode === 'change'
              ? 'Original value (from)'
              : 'Base value'}
          </label>
          <input
            id="pct-a"
            type="number"
            step="any"
            value={a}
            onChange={(e) => setA(e.target.value)}
            placeholder="Enter number"
            className="field-input tabular-nums"
          />
        </div>

        <div>
          <label htmlFor="pct-b" className="field-label">
            {mode === 'of'
              ? 'Total value'
              : mode === 'whatPercent'
              ? 'Whole value'
              : mode === 'change'
              ? 'New value (to)'
              : 'Percentage (%)'}
          </label>
          <input
            id="pct-b"
            type="number"
            step="any"
            value={b}
            onChange={(e) => setB(e.target.value)}
            placeholder="Enter number"
            className="field-input tabular-nums"
          />
        </div>
      </div>

      {mode === 'adjust' && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setDirection('add')}
            className={direction === 'add' ? 'btn-primary' : 'btn-secondary'}
          >
            + Increase by %
          </button>
          <button
            type="button"
            onClick={() => setDirection('subtract')}
            className={direction === 'subtract' ? 'btn-primary' : 'btn-secondary'}
          >
            − Decrease by %
          </button>
        </div>
      )}

      <div className="panel-muted">
        {!computed ? (
          <p className="text-sm text-muted">Enter values above to calculate the result.</p>
        ) : computed.error ? (
          <p className="text-sm font-medium text-red-600">{computed.error}</p>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-muted">{computed.label}</p>
              <p className="mt-1 text-3xl font-bold tracking-tight text-ink tabular-nums">
                {computed.primary}
              </p>
              <p className="mt-1.5 font-mono text-xs text-muted">{computed.formula}</p>
            </div>
            <div className="flex items-center gap-2">
              <CopyButton text={computed.rawCopy} label="Copy result" />
              <button type="button" onClick={handleReset} className="btn-secondary">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
