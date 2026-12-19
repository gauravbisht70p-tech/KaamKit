import React, { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { Alert } from '../components/Alert';
import { calculateAttendance } from '../utils/calcUtils';

const TARGETS = [70, 75, 80, 85, 90];

export function AttendanceCalculatorTool() {
  const [total, setTotal] = useState('40');
  const [attended, setAttended] = useState('32');
  const [target, setTarget] = useState('75');
  const [nextAttend, setNextAttend] = useState('0');
  const [nextMiss, setNextMiss] = useState('0');

  const result = useMemo(() => {
    if (total === '' || attended === '' || target === '') return null;
    return calculateAttendance({ attended, total, targetPercent: target });
  }, [attended, total, target]);

  const simulated = useMemo(() => {
    if (!result || result.error) return null;
    const addA = Math.max(0, Number(nextAttend) || 0);
    const addM = Math.max(0, Number(nextMiss) || 0);
    if (addA === 0 && addM === 0) return null;
    const newA = result.attended + addA;
    const newT = result.total + addA + addM;
    return {
      newA,
      newT,
      percent: (newA / newT) * 100,
    };
  }, [result, nextAttend, nextMiss]);

  const handleReset = () => {
    setTotal('');
    setAttended('');
    setTarget('75');
    setNextAttend('0');
    setNextMiss('0');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="att-attended" className="field-label">
            Classes attended
          </label>
          <input
            id="att-attended"
            type="number"
            min="0"
            step="1"
            value={attended}
            onChange={(e) => setAttended(e.target.value)}
            placeholder="e.g. 32"
            className="field-input tabular-nums"
          />
        </div>

        <div>
          <label htmlFor="att-total" className="field-label">
            Total classes held
          </label>
          <input
            id="att-total"
            type="number"
            min="1"
            step="1"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
            placeholder="e.g. 40"
            className="field-input tabular-nums"
          />
        </div>

        <div>
          <label htmlFor="att-target" className="field-label">
            Target percentage (%)
          </label>
          <input
            id="att-target"
            type="number"
            min="1"
            max="100"
            step="1"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="field-input tabular-nums"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {TARGETS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTarget(String(t))}
                className={`rounded-md border px-2 py-0.5 text-xs font-medium tabular-nums ${
                  Number(target) === t
                    ? 'border-brand-600 bg-brand-50 text-brand-700'
                    : 'border-line bg-surface text-muted hover:bg-white hover:text-ink'
                }`}
              >
                {t}%
              </button>
            ))}
          </div>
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
          Enter attended classes, total classes held, and your target percentage.
        </div>
      ) : result.error ? (
        <Alert variant="error">{result.error}</Alert>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="stat-card">
              <p className="stat-label">Current Attendance</p>
              <p
                className={`stat-value text-3xl ${
                  result.status === 'safe' ? 'text-emerald-600' : 'text-red-600'
                }`}
              >
                {result.currentPercent.toFixed(2)}%
              </p>
              <p className="mt-1 text-xs text-muted tabular-nums">
                {result.attended} attended out of {result.total} classes
              </p>
            </div>

            <div className="stat-card">
              <p className="stat-label">Status vs {result.targetPercent}% target</p>
              {result.status === 'safe' ? (
                <>
                  <p className="stat-value text-emerald-700">
                    Can miss {result.canMiss} class{result.canMiss === 1 ? '' : 'es'}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {result.canMiss > 0
                      ? `Attendance would stay at ${result.afterMissPercent.toFixed(2)}%.`
                      : 'Right on the boundary — missing the next class drops you below target.'}
                  </p>
                </>
              ) : result.status === 'impossible' ? (
                <>
                  <p className="stat-value text-red-700">100% no longer reachable</p>
                  <p className="mt-1 text-xs text-muted">
                    Since at least one class was missed, exact 100% attendance is not mathematically possible.
                  </p>
                </>
              ) : (
                <>
                  <p className="stat-value text-red-700">
                    Attend next {result.mustAttend} class{result.mustAttend === 1 ? '' : 'es'}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Attending consecutively brings you to {result.afterAttendPercent.toFixed(2)}%.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-line bg-surface p-4">
            <p className="text-sm font-medium text-ink">Quick &ldquo;What if?&rdquo; simulator</p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="sim-attend" className="mb-1 block text-xs font-medium text-muted">
                  Upcoming classes you attend
                </label>
                <input
                  id="sim-attend"
                  type="number"
                  min="0"
                  step="1"
                  value={nextAttend}
                  onChange={(e) => setNextAttend(e.target.value)}
                  className="field-input tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="sim-miss" className="mb-1 block text-xs font-medium text-muted">
                  Upcoming classes you miss
                </label>
                <input
                  id="sim-miss"
                  type="number"
                  min="0"
                  step="1"
                  value={nextMiss}
                  onChange={(e) => setNextMiss(e.target.value)}
                  className="field-input tabular-nums"
                />
              </div>
            </div>
            {simulated && (
              <p className="mt-3 text-sm text-ink tabular-nums">
                Projected attendance:{' '}
                <strong
                  className={
                    simulated.percent >= result.targetPercent
                      ? 'text-emerald-700'
                      : 'text-red-700'
                  }
                >
                  {simulated.percent.toFixed(2)}%
                </strong>{' '}
                ({simulated.newA}/{simulated.newT} classes)
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
