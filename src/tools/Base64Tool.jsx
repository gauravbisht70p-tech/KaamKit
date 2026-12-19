import React, { useState, useMemo } from 'react';
import { ArrowRightLeft, RotateCcw, Download } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { FileDropzone } from '../components/FileDropzone';
import { Alert } from '../components/Alert';
import { encodeBase64, decodeBase64 } from '../utils/devUtils';
import { downloadText, formatBytes } from '../utils/format';

export function Base64Tool() {
  const [mode, setMode] = useState('encode'); // encode | decode | file
  const [input, setInput] = useState('');
  const [urlSafe, setUrlSafe] = useState(false);
  const [fileResult, setFileResult] = useState(null);
  const [fileError, setFileError] = useState('');

  const computed = useMemo(() => {
    if (mode === 'file' || !input) return { output: '', error: '' };
    try {
      const output = mode === 'encode' ? encodeBase64(input, urlSafe) : decodeBase64(input);
      return { output, error: '' };
    } catch (err) {
      return { output: '', error: err.message || 'Invalid input.' };
    }
  }, [mode, input, urlSafe]);

  const handleSwap = () => {
    if (computed.error || !computed.output) return;
    setInput(computed.output);
    setMode((prev) => (prev === 'encode' ? 'decode' : 'encode'));
  };

  const handleFile = ([file]) => {
    setFileError('');
    setFileResult(null);
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setFileError('File is larger than 10 MB. Please choose a smaller file for browser Base64 conversion.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setFileResult({
        name: file.name,
        size: file.size,
        dataUrl: String(reader.result || ''),
      });
    };
    reader.onerror = () => {
      setFileError('Could not read the selected file.');
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setInput('');
    setFileResult(null);
    setFileError('');
    setUrlSafe(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2 border-b border-line pb-4">
        {[
          { id: 'encode', label: 'Encode Text' },
          { id: 'decode', label: 'Decode Base64' },
          { id: 'file', label: 'File to Base64' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              mode === tab.id
                ? 'bg-brand-600 text-white'
                : 'border border-line bg-surface text-muted hover:bg-white hover:text-ink'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {mode === 'file' ? (
        <div className="space-y-4">
          <FileDropzone
            onFiles={handleFile}
            label="Drop any file here (up to 10 MB) to generate a Base64 Data URL"
            hint="Converted locally using FileReader inside your browser."
          />

          {fileError && <Alert variant="error">{fileError}</Alert>}

          {fileResult && (
            <div className="space-y-3">
              <div className="text-sm text-muted">
                <strong className="text-ink">{fileResult.name}</strong> ({formatBytes(fileResult.size)})
              </div>
              <textarea
                rows={7}
                readOnly
                value={fileResult.dataUrl}
                aria-label="Base64 Data URL output"
                className="field-textarea bg-surface font-mono text-xs break-all"
              />
              <div className="flex flex-wrap items-center gap-2">
                <CopyButton text={fileResult.dataUrl} label="Copy Data URL" variant="primary" />
                <button
                  type="button"
                  onClick={() => downloadText(fileResult.dataUrl, `${fileResult.name}.base64.txt`)}
                  className="btn-secondary"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download .txt
                </button>
                <button type="button" onClick={handleReset} className="btn-secondary">
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {mode === 'encode' && (
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                checked={urlSafe}
                onChange={(e) => setUrlSafe(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
              />
              <span>URL-safe Base64 (replace + / with - _ and trim =)</span>
            </label>
          )}

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div>
              <label htmlFor="b64-input" className="field-label">
                {mode === 'encode' ? 'Plain text (UTF-8)' : 'Base64 string'}
              </label>
              <textarea
                id="b64-input"
                rows={8}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                spellCheck={false}
                placeholder={
                  mode === 'encode'
                    ? 'Enter text to encode to Base64...'
                    : 'Paste Base64 string to decode...'
                }
                className="field-textarea font-mono text-[13px]"
              />
            </div>

            <div>
              <label htmlFor="b64-output" className="field-label">
                {mode === 'encode' ? 'Base64 output' : 'Decoded text'}
              </label>
              <textarea
                id="b64-output"
                rows={8}
                readOnly
                value={computed.output}
                spellCheck={false}
                placeholder="Result appears here automatically..."
                className="field-textarea bg-surface font-mono text-[13px]"
              />
            </div>
          </div>

          {computed.error && <Alert variant="error">{computed.error}</Alert>}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleSwap}
              disabled={!computed.output || Boolean(computed.error)}
              className="btn-secondary"
            >
              <ArrowRightLeft className="h-4 w-4" aria-hidden="true" />
              Swap &amp; {mode === 'encode' ? 'Decode' : 'Encode'}
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={computed.output} label="Copy output" disabled={!computed.output} variant="primary" />
              <button type="button" onClick={handleReset} disabled={!input} className="btn-secondary">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
