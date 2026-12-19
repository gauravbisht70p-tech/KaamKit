import React, { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { calculateGst } from '../utils/calcUtils';
import { formatCurrency } from '../utils/format';

const GST_SLABS = [0, 5, 12, 18, 28];

export function GstCalculatorTool() {
  const [mode, setMode] = useState('exclusive');
  const [amount, setAmount] = useState('1000');
  const [rate, setRate] = useState('18');
  const [supplyType, setSupplyType] = useState('intra');

  const result = useMemo(
    () => calculateGst({ amount, rate, mode }),
    [amount, rate, mode]
  );

  const handleReset = () => {
    setMode('exclusive');
    setAmount('');
    setRate('18');
    setSupplyType('intra');
  };

  const summaryText = result
    ? `Net Amount: ${formatCurrency(result.netAmount)}\nGST (${rate}%): ${formatCurrency(result.gstAmount)}\nTotal Amount: ${formatCurrency(result.totalAmount)}`
    : '';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setMode('exclusive')}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            mode === 'exclusive'
              ? 'bg-brand-600 text-white'
              : 'border border-line bg-surface text-muted hover:bg-white hover:text-ink'
          }`}
        >
          Add GST (Exclusive)
        </button>
        <button
          type="button"
          onClick={() => setMode('inclusive')}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            mode === 'inclusive'
              ? 'bg-brand-600 text-white'
              : 'border border-line bg-surface text-muted hover:bg-white hover:text-ink'
          }`}
        >
          Remove GST (Inclusive)
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="gst-amount" className="field-label">
            {mode === 'exclusive' ? 'Amount (excluding GST) ₹' : 'Total amount (including GST) ₹'}
          </label>
          <input
            id="gst-amount"
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="field-input tabular-nums"
          />
        </div>

        <div>
          <label htmlFor="gst-rate" className="field-label">
            GST Rate (%)
          </label>
          <input
            id="gst-rate"
            type="number"
            min="0"
            max="100"
            step="any"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="field-input tabular-nums"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {GST_SLABS.map((slab) => (
              <button
                key={slab}
                type="button"
                onClick={() => setRate(String(slab))}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium tabular-nums transition-colors ${
                  Number(rate) === slab
                    ? 'border-brand-600 bg-brand-50 text-brand-700'
                    : 'border-line bg-surface text-muted hover:bg-white hover:text-ink'
                }`}
              >
                {slab}%
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted">Tax split:</span>
          <button
            type="button"
            onClick={() => setSupplyType('intra')}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
              supplyType === 'intra'
                ? 'border-brand-600 bg-brand-50 text-brand-700'
                : 'border-line bg-white text-muted hover:text-ink'
            }`}
          >
            Intra-state (CGST + SGST)
          </button>
          <button
            type="button"
            onClick={() => setSupplyType('inter')}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
              supplyType === 'inter'
                ? 'border-brand-600 bg-brand-50 text-brand-700'
                : 'border-line bg-white text-muted hover:text-ink'
            }`}
          >
            Inter-state (IGST)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <CopyButton text={summaryText} label="Copy breakdown" disabled={!result} />
          <button type="button" onClick={handleReset} className="btn-secondary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {result ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="stat-card">
              <p className="stat-label">Net Amount (pre-tax)</p>
              <p className="stat-value">{formatCurrency(result.netAmount)}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Total GST ({Number(rate) || 0}%)</p>
              <p className="stat-value text-brand-600">{formatCurrency(result.gstAmount)}</p>
            </div>
            <div className="stat-card border-brand-200 bg-brand-50">
              <p className="stat-label text-brand-800">Total Amount</p>
              <p className="stat-value text-brand-800">{formatCurrency(result.totalAmount)}</p>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-white p-4">
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted">
              Tax Component Breakdown
            </p>
            {supplyType === 'intra' ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm">
                <div className="flex items-center justify-between rounded-md bg-surface px-3.5 py-2.5">
                  <span className="text-muted">CGST ({result.halfRate}%)</span>
                  <span className="font-semibold text-ink tabular-nums">
                    {formatCurrency(result.cgst)}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-md bg-surface px-3.5 py-2.5">
                  <span className="text-muted">SGST ({result.halfRate}%)</span>
                  <span className="font-semibold text-ink tabular-nums">
                    {formatCurrency(result.sgst)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between rounded-md bg-surface px-3.5 py-2.5 text-sm">
                <span className="text-muted">IGST ({Number(rate) || 0}%)</span>
                <span className="font-semibold text-ink tabular-nums">
                  {formatCurrency(result.igst)}
                </span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="panel-muted text-sm text-muted">
          Enter a valid non-negative amount and GST rate to see the breakdown.
        </div>
      )}
    </div>
  );
}
