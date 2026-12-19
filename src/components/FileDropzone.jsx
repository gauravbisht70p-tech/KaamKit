import React, { useRef, useState } from 'react';
import { Upload } from 'lucide-react';

export function FileDropzone({
  accept,
  multiple = false,
  onFiles,
  label = 'Choose a file or drag and drop it here',
  hint = 'Processed locally in your browser. Nothing is uploaded.',
  disabled = false,
  id,
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (fileList) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList);
    onFiles(multiple ? files : [files[0]]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!disabled) setDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !disabled && inputRef.current?.click()}
      onKeyDown={(e) => {
        if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      className={`group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-card ${
        dragging
          ? 'border-brand-600 bg-brand-50'
          : 'border-line bg-surface hover:border-brand-600 hover:bg-brand-50/50'
      } ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
    >
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = '';
        }}
      />
      <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-xl border border-brand-200 bg-brand-50 text-brand-600 transition-colors duration-150 group-hover:border-brand-300 group-hover:bg-brand-100">
        <Upload className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
      </div>
      <p className="text-[15px] font-semibold text-ink">
        {label}
      </p>
      <p className="mt-1 text-xs font-semibold text-brand-600">
        Browse from device{multiple ? ' (multiple allowed)' : ''}
      </p>
      {hint && <p className="mt-2 max-w-md text-xs leading-relaxed text-body">{hint}</p>}
    </div>
  );
}
