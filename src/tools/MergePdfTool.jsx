import React, { useState } from 'react';
import {
  FileText,
  ArrowUp,
  ArrowDown,
  Trash2,
  Download,
  RotateCcw,
  Loader2,
  Files,
} from 'lucide-react';
import { FileDropzone } from '../components/FileDropzone';
import { Alert } from '../components/Alert';
import { getPdfInfo, mergePdfFiles } from '../utils/pdfUtils';
import { formatBytes, downloadBlob } from '../utils/format';

export function MergePdfTool() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);

  const handleAddFiles = async (selectedFiles) => {
    setError('');
    setResult(null);
    const pdfs = selectedFiles.filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );

    if (pdfs.length === 0) {
      setError('Please select valid PDF files (.pdf).');
      return;
    }

    const rejectedCount = selectedFiles.length - pdfs.length;
    const loaded = [];
    const errors = [];

    for (const file of pdfs) {
      try {
        const info = await getPdfInfo(file);
        loaded.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          file,
          name: info.name,
          size: info.size,
          pageCount: info.pageCount,
        });
      } catch (err) {
        errors.push(err.message);
      }
    }

    if (loaded.length > 0) {
      setItems((prev) => [...prev, ...loaded]);
    }
    if (errors.length > 0) {
      setError(errors[0]);
    } else if (rejectedCount > 0) {
      setError(`${rejectedCount} non-PDF file(s) were skipped.`);
    }
  };

  const moveItem = (index, direction) => {
    setResult(null);
    setItems((prev) => {
      const next = [...prev];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const removeItem = (id) => {
    setResult(null);
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleMerge = async () => {
    setError('');
    setResult(null);
    if (items.length < 2) {
      setError('Add at least 2 PDF files to merge them together.');
      return;
    }

    setBusy(true);
    try {
      const merged = await mergePdfFiles(items.map((i) => i.file));
      setResult(merged);
    } catch (err) {
      setError(err.message || 'Failed to merge PDF files.');
    } finally {
      setBusy(false);
    }
  };

  const handleReset = () => {
    setItems([]);
    setResult(null);
    setError('');
  };

  const totalPages = items.reduce((sum, i) => sum + i.pageCount, 0);
  const totalSize = items.reduce((sum, i) => sum + i.size, 0);

  return (
    <div className="space-y-5">
      <FileDropzone
        accept="application/pdf,.pdf"
        multiple
        onFiles={handleAddFiles}
        label="Drop PDF files here or click to browse"
        hint="Select two or more PDFs. Everything is merged locally in your browser."
        disabled={busy}
      />

      {error && <Alert variant="error">{error}</Alert>}

      {items.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="font-medium text-ink">
              {items.length} file{items.length === 1 ? '' : 's'} selected · {totalPages} page{totalPages === 1 ? '' : 's'} · {formatBytes(totalSize)}
            </span>
            <button type="button" onClick={handleReset} className="btn-ghost text-xs">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear all
            </button>
          </div>

          <ul className="divide-y divide-line rounded-lg border border-line bg-white">
            {items.map((item, idx) => (
              <li key={item.id} className="flex items-center gap-3 px-3.5 py-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface text-xs font-semibold text-muted">
                  {idx + 1}
                </span>
                <FileText className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{item.name}</p>
                  <p className="text-xs text-muted">
                    {item.pageCount} page{item.pageCount === 1 ? '' : 's'} · {formatBytes(item.size)}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveItem(idx, -1)}
                    disabled={idx === 0 || busy}
                    aria-label={`Move ${item.name} up`}
                    className="rounded-md p-1.5 text-muted hover:bg-surface hover:text-ink disabled:opacity-30"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, 1)}
                    disabled={idx === items.length - 1 || busy}
                    aria-label={`Move ${item.name} down`}
                    className="rounded-md p-1.5 text-muted hover:bg-surface hover:text-ink disabled:opacity-30"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    disabled={busy}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-md p-1.5 text-muted hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleMerge}
              disabled={busy || items.length < 2}
              className="btn-primary"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Merging...
                </>
              ) : (
                <>
                  <Files className="h-4 w-4" aria-hidden="true" />
                  Merge PDFs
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
        <Alert variant="success" title="PDFs merged successfully">
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <span>
              Combined document has <strong>{result.pageCount} pages</strong> ({formatBytes(result.blob.size)}).
            </span>
            <button
              type="button"
              onClick={() => downloadBlob(result.blob, 'kaamkit-merged.pdf')}
              className="btn-primary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Merged PDF
            </button>
          </div>
        </Alert>
      )}
    </div>
  );
}
