import React, { useState, useEffect, useRef } from 'react';
import { FileText, FileImage, Download, RotateCcw, Loader2, Archive } from 'lucide-react';
import { FileDropzone } from '../components/FileDropzone';
import { Alert } from '../components/Alert';
import { renderPdfToImages, createZipFromFiles } from '../utils/pdfUtils';
import { formatBytes, downloadBlob, stripExtension } from '../utils/format';

export function PdfToImagesTool() {
  const [file, setFile] = useState(null);
  const [format, setFormat] = useState('image/png');
  const [scale, setScale] = useState(2);
  const [pageRange, setPageRange] = useState('');
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [zipBusy, setZipBusy] = useState(false);
  const [error, setError] = useState('');
  const [images, setImages] = useState([]);
  const imagesRef = useRef([]);

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(() => {
    return () => {
      imagesRef.current.forEach((img) => URL.revokeObjectURL(img.previewUrl));
    };
  }, []);

  const cleanupImages = () => {
    imagesRef.current.forEach((img) => URL.revokeObjectURL(img.previewUrl));
    setImages([]);
  };

  const handleFile = ([selected]) => {
    setError('');
    cleanupImages();
    if (!selected) return;
    if (selected.type !== 'application/pdf' && !selected.name.toLowerCase().endsWith('.pdf')) {
      setError('Please select a valid PDF file (.pdf).');
      return;
    }
    setFile(selected);
  };

  const handleConvert = async () => {
    if (!file) return;
    setError('');
    cleanupImages();
    setProgress(0);
    setBusy(true);
    try {
      const { images: rendered } = await renderPdfToImages(
        file,
        { format, scale, quality: 0.92, pageRange },
        setProgress
      );
      setImages(rendered);
    } catch (err) {
      setError(err.message || 'Could not convert PDF pages to images.');
    } finally {
      setBusy(false);
    }
  };

  const handleDownloadAll = async () => {
    if (!images.length || !file) return;
    setZipBusy(true);
    try {
      const base = stripExtension(file.name);
      const zipBlob = await createZipFromFiles(
        images.map((img) => ({
          filename: `${base}-page-${img.pageNumber}.${img.ext}`,
          blob: img.blob,
        }))
      );
      downloadBlob(zipBlob, `${base}-images.zip`);
    } catch {
      setError('Failed to create ZIP archive.');
    } finally {
      setZipBusy(false);
    }
  };

  const handleReset = () => {
    cleanupImages();
    setFile(null);
    setFormat('image/png');
    setScale(2);
    setPageRange('');
    setProgress(0);
    setError('');
  };

  return (
    <div className="space-y-5">
      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          onFiles={handleFile}
          label="Drop a PDF file here or click to browse"
          hint="Pages are rendered to PNG or JPG directly inside your browser."
          disabled={busy}
        />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-surface p-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">{file.name}</p>
              <p className="text-xs text-muted">{formatBytes(file.size)}</p>
            </div>
          </div>
          <button type="button" onClick={handleReset} className="btn-secondary text-xs px-3 py-1.5">
            Change file
          </button>
        </div>
      )}

      {error && <Alert variant="error">{error}</Alert>}

      {file && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="pdf-img-format" className="field-label">
                Output format
              </label>
              <select
                id="pdf-img-format"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="field-select"
              >
                <option value="image/png">PNG (Lossless, crisp text)</option>
                <option value="image/jpeg">JPG (Smaller file size)</option>
              </select>
            </div>

            <div>
              <label htmlFor="pdf-img-scale" className="field-label">
                Resolution scale
              </label>
              <select
                id="pdf-img-scale"
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="field-select"
              >
                <option value={1}>1x (Fast preview)</option>
                <option value={1.5}>1.5x (Standard)</option>
                <option value={2}>2x (High quality)</option>
                <option value={3}>3x (Print quality)</option>
              </select>
            </div>

            <div>
              <label htmlFor="pdf-img-range" className="field-label">
                Pages (optional)
              </label>
              <input
                id="pdf-img-range"
                type="text"
                value={pageRange}
                onChange={(e) => setPageRange(e.target.value)}
                placeholder="All pages (e.g. 1-3, 5)"
                className="field-input"
              />
            </div>
          </div>

          {busy && progress > 0 && (
            <div>
              <div className="mb-1 flex justify-between text-xs text-muted">
                <span>Rendering pages...</span>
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
            <button type="button" onClick={handleConvert} disabled={busy} className="btn-primary">
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Converting...
                </>
              ) : (
                <>
                  <FileImage className="h-4 w-4" aria-hidden="true" />
                  Convert to Images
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

      {images.length > 0 && (
        <div className="space-y-4 border-t border-line pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-ink">
              Rendered {images.length} image{images.length === 1 ? '' : 's'}
            </p>
            <button
              type="button"
              onClick={handleDownloadAll}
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
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((img) => (
              <div
                key={img.pageNumber}
                className="overflow-hidden rounded-lg border border-line bg-white"
              >
                <div className="flex h-48 items-center justify-center bg-surface p-2">
                  <img
                    src={img.previewUrl}
                    alt={`Page ${img.pageNumber}`}
                    className="max-h-full max-w-full rounded border border-line object-contain bg-white"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-line px-3 py-2.5">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink">Page {img.pageNumber}</p>
                    <p className="text-xs text-muted tabular-nums">
                      {img.width}×{img.height} · {formatBytes(img.size)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      downloadBlob(
                        img.blob,
                        `${stripExtension(file.name)}-page-${img.pageNumber}.${img.ext}`
                      )
                    }
                    className="btn-secondary px-2.5 py-1.5 text-xs"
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
