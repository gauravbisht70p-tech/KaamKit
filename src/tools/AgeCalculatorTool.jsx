import React, { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { Alert } from '../components/Alert';
import { calculateAge } from '../utils/calcUtils';
import { formatDateISO, formatNumber } from '../utils/format';

export function AgeCalculatorTool() {
  const todayIso = useMemo(() => formatDateISO(new Date()), []);
  const [dob, setDob] = useState('2000-01-01');
  const [asOf, setAsOf] = useState(todayIso);

  const result = useMemo(() => {
    if (!dob || !asOf) return null;
    return calculateAge(dob, asOf);
  }, [dob, asOf]);

  const handleReset = () => {
    setDob('');
    setAsOf(todayIso);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="age-dob" className="field-label">
            Date of birth
          </label>
          <input
            id="age-dob"
            type="date"
            value={dob}
            max={asOf || undefined}
            onChange={(e) => setDob(e.target.value)}
            className="field-input tabular-nums"
          />
        </div>

        <div>
          <label htmlFor="age-asof" className="field-label">
            Age as of date
          </label>
          <input
            id="age-asof"
            type="date"
            value={asOf}
            onChange={(e) => setAsOf(e.target.value)}
            className="field-input tabular-nums"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button type="button" onClick={handleReset} className="btn-secondary">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset
        </button>
      </div>

      {!result ? (
        <div className="panel-muted text-sm text-muted">
          Select a date of birth to calculate your exact age.
        </div>
      ) : result.error ? (
        <Alert variant="error">{result.error}</Alert>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-brand-200 bg-brand-50 p-5">
            <p className="text-xs font-medium text-brand-800">Exact Age</p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-brand-800 sm:text-3xl tabular-nums">
              {result.years} <span className="text-base font-medium">years</span>, {result.months}{' '}
              <span className="text-base font-medium">months</span>, {result.days}{' '}
              <span className="text-base font-medium">days</span>
            </p>
            <p className="mt-1.5 text-sm text-brand-700">
              Born on a <strong>{result.bornWeekday}</strong>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="stat-card">
              <p className="stat-label">Total Months</p>
              <p className="stat-value">{formatNumber(result.totalMonths, 0)}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Total Weeks</p>
              <p className="stat-value">{formatNumber(result.totalWeeks, 0)}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Total Days</p>
              <p className="stat-value">{formatNumber(result.totalDays, 0)}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Total Hours (approx.)</p>
              <p className="stat-value">{formatNumber(result.totalHours, 0)}</p>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink">
            {result.isBirthdayToday ? (
              <span>Happy Birthday! Today matches your birth date.</span>
            ) : (
              <span>
                Next birthday is in <strong>{formatNumber(result.daysToNextBirthday, 0)} days</strong>{' '}
                (on a <strong>{result.nextBirthdayWeekday}</strong>).
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
