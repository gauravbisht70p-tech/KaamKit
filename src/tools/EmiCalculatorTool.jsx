import React, { useState, useMemo } from 'react';
import { RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { calculateEmi } from '../utils/calcUtils';
import { formatCurrency } from '../utils/format';

export function EmiCalculatorTool() {
  const [principal, setPrincipal] = useState('500000');
  const [rate, setRate] = useState('9.5');
  const [tenure, setTenure] = useState('5');
  const [tenureUnit, setTenureUnit] = useState('years');
  const [showSchedule, setShowSchedule] = useState(false);

  const tenureMonths = tenureUnit === 'years' ? Number(tenure) * 12 : Number(tenure);

  const result = useMemo(
    () => calculateEmi({ principal, annualRate: rate, tenureMonths }),
    [principal, rate, tenureMonths]
  );

  const handleReset = () => {
    setPrincipal('');
    setRate('');
    setTenure('');
    setTenureUnit('years');
    setShowSchedule(false);
  };

  const summaryText = result
    ? `Monthly EMI: ${formatCurrency(result.emi)}\nPrincipal: ${formatCurrency(result.principal)}\nTotal Interest: ${formatCurrency(result.totalInterest)}\nTotal Payment: ${formatCurrency(result.totalPayment)}`
    : '';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="emi-principal" className="field-label">
            Loan Amount (₹)
          </label>
          <input
            id="emi-principal"
            type="number"
            min="1"
            step="any"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            placeholder="e.g. 500000"
            className="field-input tabular-nums"
          />
        </div>

        <div>
          <label htmlFor="emi-rate" className="field-label">
            Annual Interest Rate (%)
          </label>
          <input
            id="emi-rate"
            type="number"
            min="0"
            max="100"
            step="0.05"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="e.g. 9.5"
            className="field-input tabular-nums"
          />
        </div>

        <div>
          <label htmlFor="emi-tenure" className="field-label">
            Loan Tenure
          </label>
          <div className="flex gap-2">
            <input
              id="emi-tenure"
              type="number"
              min="1"
              max={tenureUnit === 'years' ? 50 : 600}
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              placeholder="e.g. 5"
              className="field-input tabular-nums"
            />
            <select
              aria-label="Tenure unit"
              value={tenureUnit}
              onChange={(e) => setTenureUnit(e.target.value)}
              className="field-select w-28 shrink-0"
            >
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2">
        <CopyButton text={summaryText} label="Copy summary" disabled={!result} />
        <button type="button" onClick={handleReset} className="btn-secondary">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset
        </button>
      </div>

      {result ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="stat-card border-brand-200 bg-brand-50">
              <p className="stat-label text-brand-800">Monthly EMI</p>
              <p className="stat-value text-brand-800">{formatCurrency(result.emi)}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Principal Amount</p>
              <p className="stat-value">{formatCurrency(result.principal)}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Total Interest</p>
              <p className="stat-value">{formatCurrency(result.totalInterest)}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Total Payable ({result.months} mo)</p>
              <p className="stat-value">{formatCurrency(result.totalPayment)}</p>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-white p-4">
            <div className="mb-2 flex items-center justify-between text-xs font-medium">
              <span className="text-ink">
                Principal ({result.principalShare.toFixed(1)}%)
              </span>
              <span className="text-muted">
                Interest ({result.interestShare.toFixed(1)}%)
              </span>
            </div>
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full bg-brand-600"
                style={{ width: `${result.principalShare}%` }}
              />
              <div
                className="h-full bg-slate-400"
                style={{ width: `${result.interestShare}%` }}
              />
            </div>
          </div>

          <div className="rounded-lg border border-line bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => setShowSchedule((prev) => !prev)}
              className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium text-ink hover:bg-surface"
            >
              <span>Yearly repayment schedule ({result.yearlySchedule.length} years)</span>
              {showSchedule ? <ChevronUp className="h-4 w-4 text-muted" /> : <ChevronDown className="h-4 w-4 text-muted" />}
            </button>
            {showSchedule && (
              <div className="overflow-x-auto border-t border-line">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface text-xs font-medium text-muted">
                    <tr>
                      <th className="px-4 py-2.5">Year</th>
                      <th className="px-4 py-2.5 text-right">Principal</th>
                      <th className="px-4 py-2.5 text-right">Interest</th>
                      <th className="px-4 py-2.5 text-right">Total Paid</th>
                      <th className="px-4 py-2.5 text-right">Remaining Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line tabular-nums">
                    {result.yearlySchedule.map((row) => (
                      <tr key={row.year} className="hover:bg-surface/60">
                        <td className="px-4 py-2.5 font-medium text-ink">Year {row.year}</td>
                        <td className="px-4 py-2.5 text-right text-ink">{formatCurrency(row.principalPaid)}</td>
                        <td className="px-4 py-2.5 text-right text-muted">{formatCurrency(row.interestPaid)}</td>
                        <td className="px-4 py-2.5 text-right text-ink">{formatCurrency(row.totalPaid)}</td>
                        <td className="px-4 py-2.5 text-right text-muted">{formatCurrency(row.endingBalance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="panel-muted text-sm text-muted">
          Enter a positive loan amount, interest rate (0% or higher), and tenure to compute your EMI.
        </div>
      )}
    </div>
  );
}
