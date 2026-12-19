import React, { useState, useMemo } from 'react';
import { Plus, Trash2, RotateCcw } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { calculateCgpa } from '../utils/calcUtils';

const createRow = (label = '', credits = '4', grade = '8') => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  label,
  credits,
  grade,
});

const INITIAL_ROWS = () => [
  createRow('Subject 1', '4', '9'),
  createRow('Subject 2', '4', '8'),
  createRow('Subject 3', '3', '8.5'),
  createRow('Subject 4', '3', '7.5'),
];

export function CgpaCalculatorTool() {
  const [tab, setTab] = useState('gpa');
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [cgpaInput, setCgpaInput] = useState('8.4');
  const [multiplier, setMultiplier] = useState('9.5');

  const gpaResult = useMemo(() => calculateCgpa(rows), [rows]);

  const convertedPercent = useMemo(() => {
    const val = Number(cgpaInput);
    const mult = Number(multiplier);
    if (cgpaInput === '' || multiplier === '' || !Number.isFinite(val) || !Number.isFinite(mult)) {
      return null;
    }
    if (val < 0 || val > 10 || mult <= 0) return null;
    return val * mult;
  }, [cgpaInput, multiplier]);

  const updateRow = (id, field, value) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const addRow = () => {
    setRows((prev) => [...prev, createRow(`Subject ${prev.length + 1}`, '3', '')]);
  };

  const removeRow = (id) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const handleReset = () => {
    if (tab === 'gpa') {
      setRows([createRow('Subject 1', '', ''), createRow('Subject 2', '', '')]);
    } else {
      setCgpaInput('');
      setMultiplier('9.5');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-line pb-4">
        <button
          type="button"
          onClick={() => setTab('gpa')}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            tab === 'gpa'
              ? 'bg-brand-600 text-white'
              : 'border border-line bg-surface text-muted hover:bg-white hover:text-ink'
          }`}
        >
          GPA / CGPA from Credits
        </button>
        <button
          type="button"
          onClick={() => setTab('percent')}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            tab === 'percent'
              ? 'bg-brand-600 text-white'
              : 'border border-line bg-surface text-muted hover:bg-white hover:text-ink'
          }`}
        >
          CGPA to Percentage
        </button>
      </div>

      {tab === 'gpa' ? (
        <div className="space-y-5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] text-left text-sm">
              <thead className="text-xs font-medium text-muted">
                <tr>
                  <th className="pb-2 pr-3">Subject / Semester</th>
                  <th className="w-32 pb-2 pr-3">Credits</th>
                  <th className="w-36 pb-2 pr-3">Grade Point (0–10)</th>
                  <th className="w-10 pb-2"></th>
                </tr>
              </thead>
              <tbody className="space-y-2">
                {rows.map((row, idx) => (
                  <tr key={row.id}>
                    <td className="py-1.5 pr-3">
                      <input
                        type="text"
                        value={row.label}
                        onChange={(e) => updateRow(row.id, 'label', e.target.value)}
                        placeholder={`Subject ${idx + 1}`}
                        aria-label={`Subject name ${idx + 1}`}
                        className="field-input"
                      />
                    </td>
                    <td className="py-1.5 pr-3">
                      <input
                        type="number"
                        min="0.5"
                        step="0.5"
                        value={row.credits}
                        onChange={(e) => updateRow(row.id, 'credits', e.target.value)}
                        placeholder="e.g. 4"
                        aria-label={`Credits for row ${idx + 1}`}
                        className="field-input tabular-nums"
                      />
                    </td>
                    <td className="py-1.5 pr-3">
                      <input
                        type="number"
                        min="0"
                        max="10"
                        step="0.1"
                        value={row.grade}
                        onChange={(e) => updateRow(row.id, 'grade', e.target.value)}
                        placeholder="e.g. 8.5"
                        aria-label={`Grade point for row ${idx + 1}`}
                        className="field-input tabular-nums"
                      />
                    </td>
                    <td className="py-1.5 text-right">
                      <button
                        type="button"
                        onClick={() => removeRow(row.id)}
                        disabled={rows.length <= 1}
                        aria-label={`Remove row ${idx + 1}`}
                        className="rounded-md p-2 text-muted hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={addRow} className="btn-secondary">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Row
            </button>
            <div className="flex items-center gap-2">
              <CopyButton
                text={gpaResult ? gpaResult.cgpa.toFixed(2) : ''}
                label="Copy CGPA"
                disabled={!gpaResult}
              />
              <button type="button" onClick={handleReset} className="btn-secondary">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          {gpaResult ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="stat-card border-brand-200 bg-brand-50">
                <p className="stat-label text-brand-800">Calculated CGPA</p>
                <p className="stat-value text-3xl text-brand-800">
                  {gpaResult.cgpa.toFixed(2)}
                </p>
              </div>
              <div className="stat-card">
                <p className="stat-label">Total Credits</p>
                <p className="stat-value">{gpaResult.totalCredits}</p>
              </div>
              <div className="stat-card">
                <p className="stat-label">Entries Counted</p>
                <p className="stat-value">{gpaResult.subjectCount}</p>
              </div>
            </div>
          ) : (
            <div className="panel-muted text-sm text-muted">
              Enter valid positive credits and grade points to calculate your CGPA.
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cgpa-val" className="field-label">
                Your CGPA (0 to 10)
              </label>
              <input
                id="cgpa-val"
                type="number"
                min="0"
                max="10"
                step="0.01"
                value={cgpaInput}
                onChange={(e) => setCgpaInput(e.target.value)}
                placeholder="e.g. 8.4"
                className="field-input tabular-nums"
              />
            </div>

            <div>
              <label htmlFor="cgpa-mult" className="field-label">
                Conversion multiplier
              </label>
              <input
                id="cgpa-mult"
                type="number"
                min="0.1"
                step="0.1"
                value={multiplier}
                onChange={(e) => setMultiplier(e.target.value)}
                className="field-input tabular-nums"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[
                  { label: '× 9.5 (CBSE)', val: '9.5' },
                  { label: '× 10 (Standard)', val: '10' },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setMultiplier(preset.val)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                      multiplier === preset.val
                        ? 'border-brand-600 bg-brand-50 text-brand-700'
                        : 'border-line bg-surface text-muted hover:bg-white hover:text-ink'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="panel-muted">
            {convertedPercent !== null ? (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-muted">Estimated Percentage</p>
                  <p className="mt-1 text-3xl font-bold tracking-tight text-ink tabular-nums">
                    {convertedPercent.toFixed(2)}%
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Formula: {cgpaInput} × {multiplier} = {convertedPercent.toFixed(2)}%
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <CopyButton text={`${convertedPercent.toFixed(2)}%`} label="Copy" />
                  <button type="button" onClick={handleReset} className="btn-secondary">
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Reset
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted">Enter a CGPA between 0 and 10 and a positive multiplier.</p>
            )}
          </div>
          <p className="text-xs text-muted">
            Note: Conversion formulas vary across universities. Confirm your institution&apos;s official guideline before submitting formal applications.
          </p>
        </div>
      )}
    </div>
  );
}
