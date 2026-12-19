import React, { useState } from 'react';
import { FileText, FileDown, Download, RotateCcw, Loader2 } from 'lucide-react';
import { FileDropzone } from '../components/FileDropzone';
import { Alert } from '../components/Alert';
import { getPdfInfo, compressPdfFile } from '../utils/pdfUtils';
import { formatBytes, formatPercentSaved, downloadBlob, stripExtension } from '../utils/format';

export function CompressPdfTool() {
  const [file, setFile] = useState(null);
  const [info, setInfo] = useState(null);
  const [mode, setMode] = useState('lossless');
  const [quality, setQuality] = useState(65);
  const [scale, setScale] = useState(1.25);
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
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
    } catch (err) {
      setError(err.message);
      setFile(null);
      setInfo(null);
    } finally {
      setBusy(false);
    }
  };

  const handleCompress = async () => {
    if (!file) return;
    setError('');
    setResult(null);
    setProgress(0);
    setBusy(true);
    try {
      const out = await compressPdfFile(
        file,
        {
          mode,
          quality: quality / 100,
          scale,
        },
        setProgress
      );
      setResult(out);
    } catch (err) {
      setError(err.message || 'Failed to compress PDF.');
    } finally {
      setBusy(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setInfo(null);
    setMode('lossless');
    setQuality(65);
    setScale(1.25);
    setProgress(0);
    setResult(null);
    setError('');
  };

  const isLarger = result && result.blob.size >= file?.size;

  return (
    <div className="space-y-5">
      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          onFiles={handleFile}
          label="Drop a PDF file here or click to browse"
          hint="Compressed locally in your browser without uploading your document."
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
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setMode('lossless');
                setResult(null);
              }}
              className={`rounded-lg border p-3.5 text-left transition-colors ${
                mode === 'lossless'
                  ? 'border-brand-600 bg-brand-50'
                  : 'border-line bg-white hover:bg-surface'
              }`}
            >
              <p className={`text-sm font-medium ${mode === 'lossless' ? 'text-brand-700' : 'text-ink'}`}>
                Lossless Optimization
              </p>
              <p className="mt-1 text-xs text-muted">
                Strips metadata and optimizes object streams. Keeps text sharp and selectable.
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('strong');
                setResult(null);
              }}
              className={`rounded-lg border p-3.5 text-left transition-colors ${
                mode === 'strong'
                  ? 'border-brand-600 bg-brand-50'
                  : 'border-line bg-white hover:bg-surface'
              }`}
            >
              <p className={`text-sm font-medium ${mode === 'strong' ? 'text-brand-700' : 'text-ink'}`}>
                Strong Compression (Rasterize)
              </p>
              <p className="mt-1 text-xs text-muted">
                Re-encodes pages as compressed JPEG images. Best for scans; text becomes image-based.
              </p>
            </button>
          </div>

          {mode === 'strong' && (
            <div className="panel-muted grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="pdf-quality" className="font-medium text-ink">
                    JPEG Quality
                  </label>
                  <span className="font-medium text-muted tabular-nums">{quality}%</span>
                </div>
                <input
                  id="pdf-quality"
                  type="range"
                  min="30"
                  max="90"
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="mt-2 w-full accent-brand-600"
                />
                <div className="mt-1 flex justify-between text-xs text-muted">
                  <span>Smaller file</span>
                  <span>Higher clarity</span>
                </div>
              </div>

              <div>
                <label htmlFor="pdf-scale" className="field-label">
                  Page Resolution
                </label>
                <select
                  id="pdf-scale"
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="field-select"
                >
                  <option value={1}>Standard (1.0x — smallest)</option>
                  <option value={1.25}>Balanced (1.25x — recommended)</option>
                  <option value={1.5}>Sharp (1.5x — larger)</option>
                </select>
              </div>
            </div>
          )}

          {busy && progress > 0 && (
            <div>
              <div className="mb-1 flex justify-between text-xs text-muted">
                <span>Processing PDF pages...</span>
                <span className="tabular-nums">{progress}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full bg-brand-600 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={handleCompress} disabled={busy} className="btn-primary">
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Compressing...
                </>
              ) : (
                <>
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  Compress PDF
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

      {result && file && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="stat-card">
              <p className="stat-label">Original size</p>
              <p className="stat-value">{formatBytes(file.size)}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Output size</p>
              <p className="stat-value">{formatBytes(result.blob.size)}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Difference</p>
              <p className={`stat-value ${isLarger ? 'text-amber-600' : 'text-emerald-600'}`}>
                {formatPercentSaved(file.size, result.blob.size)}
              </p>
            </div>
          </div>

          {isLarger ? (
            <Alert variant="info" title="This PDF is already well optimized">
              {mode === 'lossless'
                ? 'Lossless optimization could not shrink this file further. Try "Strong Compression" if it contains large scanned pages or images.'
                : 'The compressed output is not smaller than the original. Lower the JPEG quality or resolution scale and try again.'}
            </Alert>
          ) : (
            <Alert variant="success" title="Compression complete">
              Your PDF was reduced from {formatBytes(file.size)} to {formatBytes(result.blob.size)}.
            </Alert>
          )}

          <button
            type="button"
            onClick={() => downloadBlob(result.blob, `${stripExtension(file.name)}-compressed.pdf`)}
            className="btn-primary"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download PDF
          </button>
        </div>
      )}
    </div>
  );
}
