import React, { useState } from 'react';
import { Braces, Minimize2, RotateCcw, Download } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { Alert } from '../components/Alert';
import { processJson } from '../utils/devUtils';
import { downloadText, formatBytes } from '../utils/format';

const SAMPLE_JSON = `{
  "product": "KaamKit",
  "tagline": "Every small task, one simple place.",
  "localProcessing": true,
  "categories": ["Documents", "Images", "Calculators", "Text", "Developer"],
  "version": 1
}`;

export function JsonFormatterTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState('2');
  const [sortKeys, setSortKeys] = useState(false);
  const [status, setStatus] = useState(null); // { valid, error, lineInfo, type, size }

  const run = (minify = false) => {
    const indentValue = indent === 'tab' ? '\t' : Number(indent);
    const res = processJson(input, { indent: indentValue, minify, sortKeys });
    setOutput(res.output);
    setStatus(res);
  };

  const handleReset = () => {
    setInput('');
    setOutput('');
    setStatus(null);
    setSortKeys(false);
  };

  const loadSample = () => {
    setInput(SAMPLE_JSON);
    setStatus(null);
    setOutput('');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="json-indent" className="text-sm font-medium text-ink">
              Indent:
            </label>
            <select
              id="json-indent"
              value={indent}
              onChange={(e) => setIndent(e.target.value)}
              className="field-select w-32 py-1.5"
            >
              <option value="2">2 spaces</option>
              <option value="4">4 spaces</option>
              <option value="tab">Tab</option>
            </select>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={sortKeys}
              onChange={(e) => setSortKeys(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
            />
            <span>Sort keys A–Z</span>
          </label>
        </div>

        <button type="button" onClick={loadSample} className="btn-ghost text-xs">
          Load sample JSON
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="json-input" className="field-label">
            Input JSON
          </label>
          <textarea
            id="json-input"
            rows={12}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (status) setStatus(null);
            }}
            spellCheck={false}
            placeholder='{"hello": "world"}'
            className="field-textarea font-mono text-[13px] leading-relaxed"
          />
        </div>

        <div>
          <label htmlFor="json-output" className="field-label">
            Formatted output
          </label>
          <textarea
            id="json-output"
            rows={12}
            readOnly
            value={output}
            spellCheck={false}
            placeholder="Formatted or minified JSON will appear here..."
            className="field-textarea bg-surface font-mono text-[13px] leading-relaxed"
          />
        </div>
      </div>

      {status && !status.valid && (
        <Alert variant="error" title={status.lineInfo ? `Invalid JSON (${status.lineInfo})` : 'Invalid JSON'}>
          {status.error}
        </Alert>
      )}

      {status && status.valid && (
        <Alert variant="success" title="Valid JSON">
          Parsed as <strong>{status.type}</strong> · Output size: {formatBytes(status.size)}
        </Alert>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => run(false)} className="btn-primary">
            <Braces className="h-4 w-4" aria-hidden="true" />
            Format JSON
          </button>
          <button type="button" onClick={() => run(true)} className="btn-secondary">
            <Minimize2 className="h-4 w-4" aria-hidden="true" />
            Minify
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <CopyButton text={output} label="Copy output" disabled={!output} />
          <button
            type="button"
            onClick={() => downloadText(output, 'kaamkit-formatted.json', 'application/json')}
            disabled={!output}
            className="btn-secondary"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download .json
          </button>
          <button type="button" onClick={handleReset} className="btn-secondary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
