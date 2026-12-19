import React, { useState, useEffect, useRef } from 'react';
import { ImageDown, Download, RotateCcw, Loader2 } from 'lucide-react';
import { FileDropzone } from '../components/FileDropzone';
import { Alert } from '../components/Alert';
import { compressImageFile } from '../utils/imageUtils';
import { formatBytes, formatPercentSaved, downloadBlob, stripExtension } from '../utils/format';

export function ImageCompressorTool() {
  const [file, setFile] = useState(null);
  const [quality, setQuality] = useState(72);
  const [outputFormat, setOutputFormat] = useState('image/jpeg');
  const [maxWidth, setMaxWidth] = useState('');
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const previewUrlRef = useRef(null);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  const clearResult = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setResult(null);
  };

  const runCompression = async (targetFile, q, fmt, mWidth) => {
    if (!targetFile) return;
    setError('');
    setBusy(true);
    try {
      const out = await compressImageFile(targetFile, {
        quality: q / 100,
        outputFormat: fmt,
        maxWidth: Number(mWidth) > 0 ? Number(mWidth) : 0,
      });
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = out.previewUrl;
      setResult(out);
    } catch (err) {
      setError(err.message || 'Could not compress this image.');
    } finally {
      setBusy(false);
    }
  };

  const handleFile = async ([selected]) => {
    setError('');
    clearResult();
    if (!selected) return;
    if (!selected.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    const defaultFmt = selected.type === 'image/webp' ? 'image/webp' : 'image/jpeg';
    setFile(selected);
    setOutputFormat(defaultFmt);
    await runCompression(selected, quality, defaultFmt, maxWidth);
  };

  const handleReset = () => {
    clearResult();
    setFile(null);
    setQuality(72);
    setOutputFormat('image/jpeg');
    setMaxWidth('');
    setError('');
  };

  const isLarger = result && result.newSize >= result.originalSize;

  return (
    <div className="space-y-5">
      {!file && (
        <FileDropzone
          accept="image/jpeg,image/png,image/webp,image/*"
          onFiles={handleFile}
          label="Drop an image here or click to browse"
          hint="Supports JPG, PNG and WebP. Compressed locally in your browser."
        />
      )}

      {error && <Alert variant="error">{error}</Alert>}

      {file && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm">
            <div className="min-w-0">
              <p className="truncate font-medium text-ink">{file.name}</p>
              <p className="text-xs text-muted tabular-nums">Original size: {formatBytes(file.size)}</p>
            </div>
            <button type="button" onClick={handleReset} className="btn-secondary px-2.5 py-1.5 text-xs">
              Change image
            </button>
          </div>

          <div className="panel-muted grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="comp-quality" className="font-medium text-ink">
                  Quality
                </label>
                <span className="font-medium text-muted tabular-nums">{quality}%</span>
              </div>
              <input
                id="comp-quality"
                type="range"
                min="20"
                max="95"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="mt-2 w-full accent-brand-600"
              />
              <div className="mt-1 flex justify-between text-xs text-muted">
                <span>Smaller</span>
                <span>Sharper</span>
              </div>
            </div>

            <div>
              <label htmlFor="comp-format" className="field-label">
                Output format
              </label>
              <select
                id="comp-format"
                value={outputFormat}
                onChange={(e) => setOutputFormat(e.target.value)}
                className="field-select"
              >
                <option value="image/jpeg">JPG (Recommended)</option>
                <option value="image/webp">WebP (Smallest size)</option>
                <option value="image/png">PNG (Lossless)</option>
              </select>
            </div>

            <div>
              <label htmlFor="comp-maxw" className="field-label">
                Max width (px, optional)
              </label>
              <input
                id="comp-maxw"
                type="number"
                min="100"
                max="8000"
                value={maxWidth}
                onChange={(e) => setMaxWidth(e.target.value)}
                placeholder="Keep original width"
                className="field-input tabular-nums"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => runCompression(file, quality, outputFormat, maxWidth)}
              disabled={busy}
              className="btn-primary"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Compressing...
                </>
              ) : (
                <>
                  <ImageDown className="h-4 w-4" aria-hidden="true" />
                  Apply Compression
                </>
              )}
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      )}

      {result && file && (
        <div className="space-y-4 border-t border-line pt-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="stat-card">
              <p className="stat-label">Original size</p>
              <p className="stat-value">{formatBytes(result.originalSize)}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Compressed size</p>
              <p className="stat-value">{formatBytes(result.newSize)}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Difference</p>
              <p className={`stat-value ${isLarger ? 'text-amber-600' : 'text-emerald-600'}`}>
                {formatPercentSaved(result.originalSize, result.newSize)}
              </p>
            </div>
          </div>

          {isLarger && (
            <Alert variant="info">
              The output is not smaller than your original file. Try lowering the quality slider, switching to WebP, or capping the max width.
            </Alert>
          )}

          <div className="flex flex-col items-center justify-center rounded-xl border border-line bg-surface p-4">
            <img
              src={result.previewUrl}
              alt="Compressed image preview"
              className="max-h-72 max-w-full rounded border border-line bg-white object-contain"
            />
            <p className="mt-2.5 text-xs text-muted tabular-nums">
              {result.width} × {result.height} px · {result.ext.toUpperCase()}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              downloadBlob(result.blob, `${stripExtension(file.name)}-compressed.${result.ext}`)
            }
            className="btn-primary"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Compressed Image
          </button>
        </div>
      )}
    </div>
  );
}
