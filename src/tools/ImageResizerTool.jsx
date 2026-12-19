import React, { useState, useEffect, useRef } from 'react';
import { Maximize2, Download, RotateCcw, Lock, Unlock, Loader2 } from 'lucide-react';
import { FileDropzone } from '../components/FileDropzone';
import { Alert } from '../components/Alert';
import { loadImageFromFile, resizeImageFile } from '../utils/imageUtils';
import { formatBytes, downloadBlob, stripExtension } from '../utils/format';

const PRESETS = [
  { label: '1920 × 1080', w: 1920, h: 1080 },
  { label: '1280 × 720', w: 1280, h: 720 },
  { label: '1080 × 1080', w: 1080, h: 1080 },
  { label: '800 × 600', w: 800, h: 600 },
];

export function ImageResizerTool() {
  const [file, setFile] = useState(null);
  const [orig, setOrig] = useState(null); // { width, height, url }
  const [mode, setMode] = useState('pixels');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [percent, setPercent] = useState(50);
  const [lockRatio, setLockRatio] = useState(true);
  const [outputFormat, setOutputFormat] = useState('original');
  const [quality, setQuality] = useState(90);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const origUrlRef = useRef(null);
  const resultUrlRef = useRef(null);

  useEffect(() => {
    return () => {
      if (origUrlRef.current) URL.revokeObjectURL(origUrlRef.current);
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    };
  }, []);

  const clearResult = () => {
    if (resultUrlRef.current) {
      URL.revokeObjectURL(resultUrlRef.current);
      resultUrlRef.current = null;
    }
    setResult(null);
  };

  const handleFile = async ([selected]) => {
    setError('');
    clearResult();
    if (!selected) return;
    if (!selected.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    try {
      const loaded = await loadImageFromFile(selected);
      if (origUrlRef.current) URL.revokeObjectURL(origUrlRef.current);
      origUrlRef.current = loaded.url;
      setFile(selected);
      setOrig({ width: loaded.width, height: loaded.height, url: loaded.url });
      setWidth(String(loaded.width));
      setHeight(String(loaded.height));
      setPercent(50);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleWidthChange = (val) => {
    clearResult();
    setWidth(val);
    const num = Number(val);
    if (lockRatio && orig && Number.isFinite(num) && num > 0) {
      setHeight(String(Math.max(1, Math.round((num * orig.height) / orig.width))));
    }
  };

  const handleHeightChange = (val) => {
    clearResult();
    setHeight(val);
    const num = Number(val);
    if (lockRatio && orig && Number.isFinite(num) && num > 0) {
      setWidth(String(Math.max(1, Math.round((num * orig.width) / orig.height))));
    }
  };

  const applyPreset = (p) => {
    clearResult();
    setMode('pixels');
    setLockRatio(false);
    setWidth(String(p.w));
    setHeight(String(p.h));
  };

  const handleResize = async () => {
    if (!file || !orig) return;
    setError('');
    clearResult();

    let targetW;
    let targetH;
    if (mode === 'percent') {
      const factor = Number(percent) / 100;
      if (!Number.isFinite(factor) || factor <= 0 || factor > 5) {
        setError('Please enter a percentage between 1% and 500%.');
        return;
      }
      targetW = Math.max(1, Math.round(orig.width * factor));
      targetH = Math.max(1, Math.round(orig.height * factor));
    } else {
      targetW = Number(width);
      targetH = Number(height);
      if (!Number.isFinite(targetW) || !Number.isFinite(targetH) || targetW < 1 || targetH < 1) {
        setError('Width and height must be positive numbers.');
        return;
      }
      if (targetW > 12000 || targetH > 12000) {
        setError('Maximum supported dimension is 12,000 pixels.');
        return;
      }
    }

    setBusy(true);
    try {
      const out = await resizeImageFile(file, {
        width: targetW,
        height: targetH,
        outputFormat,
        quality: quality / 100,
      });
      resultUrlRef.current = out.previewUrl;
      setResult(out);
    } catch (err) {
      setError(err.message || 'Could not resize image.');
    } finally {
      setBusy(false);
    }
  };

  const handleReset = () => {
    clearResult();
    if (origUrlRef.current) {
      URL.revokeObjectURL(origUrlRef.current);
      origUrlRef.current = null;
    }
    setFile(null);
    setOrig(null);
    setWidth('');
    setHeight('');
    setPercent(50);
    setLockRatio(true);
    setOutputFormat('original');
    setQuality(90);
    setError('');
  };

  return (
    <div className="space-y-5">
      {!file && (
        <FileDropzone
          accept="image/png,image/jpeg,image/webp,image/*"
          onFiles={handleFile}
          label="Drop an image here or click to browse"
          hint="Supports JPG, PNG and WebP. Resized locally in your browser."
        />
      )}

      {error && <Alert variant="error">{error}</Alert>}

      {file && orig && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm">
              <div className="min-w-0">
                <p className="truncate font-medium text-ink">{file.name}</p>
                <p className="text-xs text-muted tabular-nums">
                  Original: {orig.width} × {orig.height} px · {formatBytes(file.size)}
                </p>
              </div>
              <button type="button" onClick={handleReset} className="btn-secondary px-2.5 py-1.5 text-xs shrink-0">
                Change
              </button>
            </div>

            <div className="flex gap-2 rounded-lg bg-surface p-1 border border-line">
              <button
                type="button"
                onClick={() => setMode('pixels')}
                className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  mode === 'pixels' ? 'bg-white text-ink shadow-subtle' : 'text-muted hover:text-ink'
                }`}
              >
                By pixels
              </button>
              <button
                type="button"
                onClick={() => setMode('percent')}
                className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  mode === 'percent' ? 'bg-white text-ink shadow-subtle' : 'text-muted hover:text-ink'
                }`}
              >
                By percentage
              </button>
            </div>

            {mode === 'pixels' ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="resize-width" className="field-label">
                      Width (px)
                    </label>
                    <input
                      id="resize-width"
                      type="number"
                      min="1"
                      max="12000"
                      value={width}
                      onChange={(e) => handleWidthChange(e.target.value)}
                      className="field-input tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="resize-height" className="field-label">
                      Height (px)
                    </label>
                    <input
                      id="resize-height"
                      type="number"
                      min="1"
                      max="12000"
                      value={height}
                      onChange={(e) => handleHeightChange(e.target.value)}
                      className="field-input tabular-nums"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setLockRatio((prev) => !prev)}
                  className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
                >
                  {lockRatio ? (
                    <Lock className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  ) : (
                    <Unlock className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{lockRatio ? 'Aspect ratio locked' : 'Aspect ratio unlocked'}</span>
                </button>

                <div>
                  <p className="mb-1.5 text-xs font-medium text-muted">Quick presets</p>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESETS.map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => applyPreset(p)}
                        className="rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:border-slate-300 hover:bg-white tabular-nums"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="resize-pct" className="font-medium text-ink">
                    Scale percentage
                  </label>
                  <span className="font-medium text-muted tabular-nums">{percent}%</span>
                </div>
                <input
                  id="resize-pct"
                  type="range"
                  min="10"
                  max="200"
                  value={percent}
                  onChange={(e) => {
                    clearResult();
                    setPercent(Number(e.target.value));
                  }}
                  className="mt-2 w-full accent-brand-600"
                />
                <p className="mt-1.5 text-xs text-muted tabular-nums">
                  Output dimensions: {Math.max(1, Math.round((orig.width * percent) / 100))} ×{' '}
                  {Math.max(1, Math.round((orig.height * percent) / 100))} px
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="resize-format" className="field-label">
                  Output format
                </label>
                <select
                  id="resize-format"
                  value={outputFormat}
                  onChange={(e) => {
                    clearResult();
                    setOutputFormat(e.target.value);
                  }}
                  className="field-select"
                >
                  <option value="original">Keep original</option>
                  <option value="image/jpeg">JPG</option>
                  <option value="image/png">PNG</option>
                  <option value="image/webp">WebP</option>
                </select>
              </div>
              {outputFormat !== 'image/png' && (
                <div>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <label htmlFor="resize-quality" className="font-medium text-ink">
                      Quality
                    </label>
                    <span className="text-xs text-muted tabular-nums">{quality}%</span>
                  </div>
                  <input
                    id="resize-quality"
                    type="range"
                    min="30"
                    max="100"
                    value={quality}
                    onChange={(e) => {
                      clearResult();
                      setQuality(Number(e.target.value));
                    }}
                    className="mt-2 w-full accent-brand-600"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button type="button" onClick={handleResize} disabled={busy} className="btn-primary">
                {busy ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Resizing...
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    Resize Image
                  </>
                )}
              </button>
              <button type="button" onClick={handleReset} className="btn-secondary">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex h-full flex-col rounded-xl border border-line bg-surface p-4">
              <p className="mb-3 text-xs font-medium text-muted">
                {result ? 'Resized preview' : 'Original preview'}
              </p>
              <div className="flex min-h-[240px] flex-1 items-center justify-center rounded-lg border border-line bg-white p-3">
                <img
                  src={result ? result.previewUrl : orig.url}
                  alt={result ? 'Resized image preview' : 'Original image preview'}
                  className="max-h-72 max-w-full object-contain"
                />
              </div>
              {result && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="text-xs text-muted tabular-nums">
                    <span className="font-medium text-ink">
                      {result.width} × {result.height} px
                    </span>{' '}
                    · {formatBytes(result.blob.size)} · {result.ext.toUpperCase()}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      downloadBlob(
                        result.blob,
                        `${stripExtension(file.name)}-${result.width}x${result.height}.${result.ext}`
                      )
                    }
                    className="btn-primary"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Image
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
