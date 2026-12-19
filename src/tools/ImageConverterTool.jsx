import React, { useState, useEffect, useRef } from 'react';
import { ArrowRightLeft, Download, RotateCcw, Loader2, Archive, Trash2 } from 'lucide-react';
import { FileDropzone } from '../components/FileDropzone';
import { Alert } from '../components/Alert';
import { convertImageFile } from '../utils/imageUtils';
import { createZipFromFiles } from '../utils/pdfUtils';
import { formatBytes, downloadBlob, stripExtension } from '../utils/format';

export function ImageConverterTool({ fromLabel = 'JPG', toLabel = 'PNG', targetMime = 'image/png', accept }) {
  const [files, setFiles] = useState([]);
  const [quality, setQuality] = useState(92);
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [results, setResults] = useState([]);
  const [busy, setBusy] = useState(false);
  const [zipBusy, setZipBusy] = useState(false);
  const [error, setError] = useState('');
  const resultsRef = useRef([]);

  const isToJpg = targetMime === 'image/jpeg';

  useEffect(() => {
    resultsRef.current = results;
  }, [results]);

  useEffect(() => {
    return () => {
      resultsRef.current.forEach((r) => URL.revokeObjectURL(r.previewUrl));
    };
  }, []);

  const clearResults = () => {
    resultsRef.current.forEach((r) => URL.revokeObjectURL(r.previewUrl));
    setResults([]);
  };

  const handleAddFiles = (selected) => {
    setError('');
    clearResults();
    const valid = selected.filter((f) => f.type.startsWith('image/'));
    if (valid.length === 0) {
      setError(`Please select valid ${fromLabel} image file(s).`);
      return;
    }
    setFiles((prev) => [
      ...prev,
      ...valid.map((file) => ({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
      })),
    ]);
  };

  const removeFile = (id) => {
    clearResults();
    setFiles((prev) => prev.filter((item) => item.id !== id));
  };

  const handleConvert = async () => {
    if (files.length === 0) return;
    setError('');
    clearResults();
    setBusy(true);
    try {
      const converted = [];
      for (const item of files) {
        const out = await convertImageFile(item.file, targetMime, {
          quality: quality / 100,
          backgroundColor: bgColor,
        });
        converted.push({
          ...out,
          id: item.id,
          originalName: item.file.name,
          outputName: `${stripExtension(item.file.name)}.${out.ext}`,
        });
      }
      setResults(converted);
    } catch (err) {
      setError(err.message || `Failed to convert images to ${toLabel}.`);
    } finally {
      setBusy(false);
    }
  };

  const handleDownloadZip = async () => {
    if (results.length < 2) return;
    setZipBusy(true);
    try {
      const zipBlob = await createZipFromFiles(
        results.map((r) => ({ filename: r.outputName, blob: r.blob }))
      );
      downloadBlob(zipBlob, `kaamkit-converted-${toLabel.toLowerCase()}.zip`);
    } catch {
      setError('Failed to create ZIP archive.');
    } finally {
      setZipBusy(false);
    }
  };

  const handleReset = () => {
    clearResults();
    setFiles([]);
    setQuality(92);
    setBgColor('#FFFFFF');
    setError('');
  };

  return (
    <div className="space-y-5">
      <FileDropzone
        accept={accept}
        multiple
        onFiles={handleAddFiles}
        label={`Drop ${fromLabel} image(s) here or click to browse`}
        hint={`Convert single or multiple ${fromLabel} files to ${toLabel} inside your browser.`}
        disabled={busy}
      />

      {error && <Alert variant="error">{error}</Alert>}

      {files.length > 0 && (
        <div className="space-y-4">
          <ul className="divide-y divide-line rounded-lg border border-line bg-white">
            {files.map(({ id, file }) => (
              <li key={id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm">
                <div className="min-w-0">
                  <p className="truncate font-medium text-ink">{file.name}</p>
                  <p className="text-xs text-muted tabular-nums">{formatBytes(file.size)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(id)}
                  aria-label={`Remove ${file.name}`}
                  className="rounded-md p-1.5 text-muted hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>

          {isToJpg && (
            <div className="panel-muted grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="conv-quality" className="font-medium text-ink">
                    JPG Quality
                  </label>
                  <span className="text-muted tabular-nums">{quality}%</span>
                </div>
                <input
                  id="conv-quality"
                  type="range"
                  min="40"
                  max="100"
                  value={quality}
                  onChange={(e) => {
                    clearResults();
                    setQuality(Number(e.target.value));
                  }}
                  className="mt-2 w-full accent-brand-600"
                />
              </div>

              <div>
                <label htmlFor="conv-bg" className="field-label">
                  Background fill for transparency
                </label>
                <div className="flex items-center gap-2.5">
                  <input
                    id="conv-bg"
                    type="color"
                    value={bgColor}
                    onChange={(e) => {
                      clearResults();
                      setBgColor(e.target.value);
                    }}
                    className="h-9 w-12 cursor-pointer rounded border border-line bg-white p-0.5"
                  />
                  <span className="font-mono text-xs text-muted uppercase">{bgColor}</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={handleConvert} disabled={busy} className="btn-primary">
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Converting...
                </>
              ) : (
                <>
                  <ArrowRightLeft className="h-4 w-4" aria-hidden="true" />
                  Convert to {toLabel}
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

      {results.length > 0 && (
        <div className="space-y-4 border-t border-line pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-ink">
              Converted {results.length} file{results.length === 1 ? '' : 's'} to {toLabel}
            </p>
            {results.length > 1 && (
              <button
                type="button"
                onClick={handleDownloadZip}
                disabled={zipBusy}
                className="btn-primary"
              >
                {zipBusy ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Archive className="h-4 w-4" aria-hidden="true" />
                )}
                Download All as ZIP
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((r) => (
              <div key={r.id} className="overflow-hidden rounded-lg border border-line bg-white">
                <div className="flex h-40 items-center justify-center bg-surface p-2">
                  <img
                    src={r.previewUrl}
                    alt={r.outputName}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-line px-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{r.outputName}</p>
                    <p className="text-xs text-muted tabular-nums">
                      {formatBytes(r.originalSize)} → {formatBytes(r.newSize)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadBlob(r.blob, r.outputName)}
                    className="btn-secondary px-2.5 py-1.5 text-xs shrink-0"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Save
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
