import React, { useState } from 'react';
import { RotateCcw, Download, ArrowUp } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { convertCase } from '../utils/textUtils';
import { downloadText } from '../utils/format';

const CASE_BUTTONS = [
  { id: 'upper', label: 'UPPERCASE' },
  { id: 'lower', label: 'lowercase' },
  { id: 'title', label: 'Title Case' },
  { id: 'sentence', label: 'Sentence case' },
  { id: 'camel', label: 'camelCase' },
  { id: 'pascal', label: 'PascalCase' },
  { id: 'snake', label: 'snake_case' },
  { id: 'kebab', label: 'kebab-case' },
  { id: 'constant', label: 'CONSTANT_CASE' },
  { id: 'alternating', label: 'aLtErNaTiNg' },
];

export function CaseConverterTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [activeCase, setActiveCase] = useState('');

  const handleConvert = (caseId) => {
    setActiveCase(caseId);
    setOutput(convertCase(input, caseId));
  };

  const handleInputChange = (val) => {
    setInput(val);
    if (activeCase) {
      setOutput(convertCase(val, activeCase));
    }
  };

  const handleReset = () => {
    setInput('');
    setOutput('');
    setActiveCase('');
  };

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="case-input" className="field-label">
          Input text
        </label>
        <textarea
          id="case-input"
          rows={5}
          value={input}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder="Enter or paste text to transform..."
          className="field-textarea"
        />
      </div>

      <div>
        <span className="field-label">Choose a case format</span>
        <div className="flex flex-wrap gap-2">
          {CASE_BUTTONS.map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => handleConvert(btn.id)}
              disabled={!input}
              className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                activeCase === btn.id
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-line bg-surface text-ink hover:border-slate-300 hover:bg-white'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="case-output" className="field-label">
          Converted output
        </label>
        <textarea
          id="case-output"
          rows={5}
          readOnly
          value={output}
          placeholder="Your converted text will appear here..."
          className="field-textarea bg-surface"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setInput(output)}
          disabled={!output}
          className="btn-secondary"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          Use output as input
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <CopyButton text={output} label="Copy output" disabled={!output} variant="primary" />
          <button
            type="button"
            onClick={() => downloadText(output, 'kaamkit-converted.txt')}
            disabled={!output}
            className="btn-secondary"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download .txt
          </button>
          <button type="button" onClick={handleReset} disabled={!input && !output} className="btn-secondary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
