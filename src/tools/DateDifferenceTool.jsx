import React, { useState, useMemo } from 'react';
import { RotateCcw, ArrowRightLeft } from 'lucide-react';
import { Alert } from '../components/Alert';
import { calculateDateDifference } from '../utils/calcUtils';
import { formatDateISO, formatNumber } from '../utils/format';

export function DateDifferenceTool() {
  const defaultStart = useMemo(() => formatDateISO(new Date()), []);
  const defaultEnd = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return formatDateISO(d);
  }, []);

  const [startDate, setStartDate] = useState(defaultStart);
  const [endDate, setEndDate] = useState(defaultEnd);
  const [includeEnd, setIncludeEnd] = useState(false);

  const result = useMemo(() => {
    if (!startDate || !endDate) return null;
    return calculateDateDifference(startDate, endDate, includeEnd);
  }, [startDate, endDate, includeEnd]);

  const handleSwap = () => {
    setStartDate(endDate);
    setEndDate(startDate);
  };

  const handleReset = () => {
    setStartDate(defaultStart);
    setEndDate(defaultEnd);
    setIncludeEnd(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="dd-start" className="field-label">
            Start date
          </label>
          <input
            id="dd-start"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="field-input tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="dd-end" className="field-label">
            End date
          </label>
          <input
            id="dd-end"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="field-input tabular-nums"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            checked={includeEnd}
            onChange={(e) => setIncludeEnd(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
          />
          <span>Include end date (add 1 day)</span>
        </label>

        <div className="flex items-center gap-2">
          <button type="button" onClick={handleSwap} className="btn-secondary">
            <ArrowRightLeft className="h-4 w-4" aria-hidden="true" />
            Swap
          </button>
          <button type="button" onClick={handleReset} className="btn-secondary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {!result ? (
        <div className="panel-muted text-sm text-muted">
          Select both start and end dates to measure the duration.
        </div>
      ) : result.error ? (
        <Alert variant="error">{result.error}</Alert>
      ) : (
        <div className="space-y-4">
          {result.reversed && (
            <Alert variant="info">
              Start date was after the end date, so the positive duration between them is shown below.
            </Alert>
          )}

          <div className="rounded-xl border border-brand-200 bg-brand-50 p-5">
            <p className="text-xs font-medium text-brand-800">Total Duration</p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-brand-800 sm:text-3xl tabular-nums">
              {formatNumber(result.totalDays, 0)} day{result.totalDays === 1 ? '' : 's'}
            </p>
            <p className="mt-1.5 text-sm text-brand-700 tabular-nums">
              {result.years} year{result.years === 1 ? '' : 's'}, {result.months} month{result.months === 1 ? '' : 's'}, {result.days} day{result.days === 1 ? '' : 's'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="stat-card">
              <p className="stat-label">Weeks</p>
              <p className="stat-value">
                {formatNumber(result.weeks, 0)}w {result.remainingDays}d
              </p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Weekdays (Mon–Fri)</p>
              <p className="stat-value">{formatNumber(result.weekdays, 0)}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Weekends (Sat–Sun)</p>
              <p className="stat-value">{formatNumber(result.weekends, 0)}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Total Hours</p>
              <p className="stat-value">{formatNumber(result.hours, 0)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
