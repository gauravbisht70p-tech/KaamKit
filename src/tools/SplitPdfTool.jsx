import React, { useState } from 'react';
import { FileText, Scissors, Download, RotateCcw, Loader2 } from 'lucide-react';
import { FileDropzone } from '../components/FileDropzone';
import { Alert } from '../components/Alert';
import { getPdfInfo, splitPdfFile } from '../utils/pdfUtils';
import { formatBytes, downloadBlob, stripExtension } from '../utils/format';

export function SplitPdfTool() {
  const [file, setFile] = useState(null);
  const [info, setInfo] = useState(null);
  const [mode, setMode] = useState('extract');
  const [rangeInput, setRangeInput] = useState('1');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);

  const handleFile = async ([selected]) => {
    setError('');
    setResult(null);
    if (!selected) return;
    if (selected.type !== 'application/pdf' && !selected.name.toLowerCase().endsWith('.pdf')) {
      setError('Please select a valid PDF file (.pdf).');
      return;
    }

    setBusy(true);
    try {
      const pdfInfo = await getPdfInfo(selected);
      setFile(selected);
      setInfo(pdfInfo);
      setRangeInput(pdfInfo.pageCount > 1 ? `1-${Math.min(2, pdfInfo.pageCount)}` : '1');
    } catch (err) {
      setError(err.message);
      setFile(null);
      setInfo(null);
    } finally {
      setBusy(false);
    }
  };

  const handleSplit = async () => {
    if (!file) return;
    setError('');
    setResult(null);
    setBusy(true);
    try {
      const out = await splitPdfFile(file, mode, rangeInput, stripExtension(file.name));
      setResult(out);
    } catch (err) {
      setError(err.message || 'Could not split this PDF.');
    } finally {
      setBusy(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setInfo(null);
    setMode('extract');
    setRangeInput('1');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-5">
      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          onFiles={handleFile}
          label="Drop a PDF file here or click to browse"
          hint="Your file stays private and is split locally in your browser."
          disabled={busy}
        />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-surface p-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">{info.name}</p>
              <p className="text-xs text-muted">
                {info.pageCount} page{info.pageCount === 1 ? '' : 's'} · {formatBytes(info.size)}
              </p>
            </div>
          </div>
          <button type="button" onClick={handleReset} className="btn-secondary text-xs px-3 py-1.5">
            Change file
          </button>
        </div>
      )}

      {error && <Alert variant="error">{error}</Alert>}

      {file && info && (
        <div className="space-y-4">
          <div>
            <span className="field-label">Split mode</span>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {[
                {
                  id: 'extract',
                  title: 'Extract pages',
                  desc: 'Save selected pages as one PDF',
                },
                {
                  id: 'ranges',
                  title: 'Split by ranges',
                  desc: 'One PDF per range (ZIP)',
                },
                {
                  id: 'all',
                  title: 'Every page',
                  desc: 'Separate file per page (ZIP)',
                },
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    setMode(option.id);
                    setResult(null);
                    setError('');
                  }}
                  className={`rounded-lg border p-3 text-left transition-colors ${
                    mode === option.id
                      ? 'border-brand-600 bg-brand-50'
                      : 'border-line bg-white hover:bg-surface'
                  }`}
                >
                  <p className={`text-sm font-medium ${mode === option.id ? 'text-brand-700' : 'text-ink'}`}>
                    {option.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{option.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {mode !== 'all' && (
            <div>
              <label htmlFor="split-range" className="field-label">
                Page numbers / ranges (1 to {info.pageCount})
              </label>
              <input
                id="split-range"
                type="text"
                value={rangeInput}
                onChange={(e) => {
                  setRangeInput(e.target.value);
                  setResult(null);
                }}
                placeholder="e.g. 1-3, 5, 7-9"
                className="field-input max-w-md"
              />
              <p className="mt-1.5 text-xs text-muted">
                {mode === 'extract'
                  ? 'Example: "1-2, 4" creates one PDF containing pages 1, 2 and 4.'
                  : 'Example: "1-2, 3-5" creates two separate PDFs inside a ZIP archive.'}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={handleSplit} disabled={busy} className="btn-primary">
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Splitting...
                </>
              ) : (
                <>
                  <Scissors className="h-4 w-4" aria-hidden="true" />
                  Split PDF
                </>
              )}
            </button>
            <button type="button" onClick={handleReset} disabled={busy} className="btn-secondary">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      )}

      {result && (
        <Alert variant="success" title="PDF split complete">
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <span>
              Created <strong>{result.fileCount}</strong> file{result.fileCount === 1 ? '' : 's'} ({formatBytes(result.blob.size)}).
            </span>
            <button
              type="button"
              onClick={() => downloadBlob(result.blob, result.filename)}
              className="btn-primary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download {result.filename.endsWith('.zip') ? 'ZIP' : 'PDF'}
            </button>
          </div>
        </Alert>
      )}
    </div>
  );
}
