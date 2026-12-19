import React, { useState, useMemo } from 'react';
import { ArrowRightLeft, RotateCcw } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { Alert } from '../components/Alert';
import { encodeUrlValue, decodeUrlValue, parseQueryParams } from '../utils/devUtils';

export function UrlEncoderTool() {
  const [mode, setMode] = useState('encode');
  const [encType, setEncType] = useState('component'); // component | uri
  const [plusAsSpace, setPlusAsSpace] = useState(true);
  const [input, setInput] = useState('');

  const computed = useMemo(() => {
    if (!input) return { output: '', error: '' };
    try {
      const output =
        mode === 'encode'
          ? encodeUrlValue(input, encType)
          : decodeUrlValue(input, { mode: encType, plusAsSpace });
      return { output, error: '' };
    } catch {
      return { output: '', error: 'Malformed URI sequence. Please check the encoded string.' };
    }
  }, [mode, encType, plusAsSpace, input]);

  const queryParams = useMemo(() => {
    const source = mode === 'decode' && !computed.error && computed.output ? computed.output : input;
    return parseQueryParams(source);
  }, [mode, input, computed.error, computed.output]);

  const handleSwap = () => {
    if (computed.error || !computed.output) return;
    setInput(computed.output);
    setMode((prev) => (prev === 'encode' ? 'decode' : 'encode'));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode('encode')}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              mode === 'encode'
                ? 'bg-brand-600 text-white'
                : 'border border-line bg-surface text-muted hover:bg-white hover:text-ink'
            }`}
          >
            Encode URL
          </button>
          <button
            type="button"
            onClick={() => setMode('decode')}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              mode === 'decode'
                ? 'bg-brand-600 text-white'
                : 'border border-line bg-surface text-muted hover:bg-white hover:text-ink'
            }`}
          >
            Decode URL
          </button>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <label htmlFor="url-mode" className="text-muted">
            Method:
          </label>
          <select
            id="url-mode"
            value={encType}
            onChange={(e) => setEncType(e.target.value)}
            className="field-select w-48 py-1.5"
          >
            <option value="component">encodeURIComponent</option>
            <option value="uri">encodeURI (full URL)</option>
          </select>
        </div>
      </div>

      {mode === 'decode' && (
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            checked={plusAsSpace}
            onChange={(e) => setPlusAsSpace(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
          />
          <span>Treat &ldquo;+&rdquo; as space (query string decoding)</span>
        </label>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="url-input" className="field-label">
            Input
          </label>
          <textarea
            id="url-input"
            rows={7}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            placeholder={
              mode === 'encode'
                ? 'https://example.com/search?q=hello world&lang=en'
                : 'https%3A%2F%2Fexample.com%2Fsearch%3Fq%3Dhello+world'
            }
            className="field-textarea font-mono text-[13px]"
          />
        </div>

        <div>
          <label htmlFor="url-output" className="field-label">
            Output
          </label>
          <textarea
            id="url-output"
            rows={7}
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
          <button type="button" onClick={() => setInput('')} disabled={!input} className="btn-secondary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {queryParams.length > 0 && (
        <div className="overflow-hidden rounded-lg border border-line bg-white">
          <div className="border-b border-line bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted">
            Parsed Query Parameters ({queryParams.length})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line text-xs font-medium text-muted">
                <tr>
                  <th className="px-4 py-2">Key</th>
                  <th className="px-4 py-2">Decoded Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line font-mono text-xs">
                {queryParams.map((p, idx) => (
                  <tr key={`${p.key}-${idx}`}>
                    <td className="px-4 py-2 font-medium text-ink">{p.key}</td>
                    <td className="px-4 py-2 text-muted break-all">{p.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
