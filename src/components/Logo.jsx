import React from 'react';

export function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="7" fill="#2563EB" />
        <rect x="7" y="7" width="8" height="8" rx="2" fill="#FFFFFF" />
        <rect x="17" y="7" width="8" height="8" rx="2" fill="#FFFFFF" fillOpacity="0.62" />
        <rect x="7" y="17" width="8" height="8" rx="2" fill="#FFFFFF" fillOpacity="0.62" />
        <rect x="17" y="17" width="8" height="8" rx="2" fill="#FFFFFF" />
      </svg>
      <span className="text-[17px] font-semibold tracking-tight text-ink">KaamKit</span>
    </span>
  );
}
