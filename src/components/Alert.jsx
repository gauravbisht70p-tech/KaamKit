import React from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

const STYLES = {
  error: {
    wrap: 'border-red-300 bg-red-50 text-red-900',
    icon: AlertCircle,
    iconColor: 'text-red-600',
  },
  success: {
    wrap: 'border-emerald-300 bg-emerald-50 text-emerald-900',
    icon: CheckCircle2,
    iconColor: 'text-emerald-700',
  },
  info: {
    wrap: 'border-brand-300 bg-brand-50 text-brand-900',
    icon: Info,
    iconColor: 'text-brand-600',
  },
};

export function Alert({ variant = 'info', title, children, className = '' }) {
  const style = STYLES[variant] || STYLES.info;
  const Icon = style.icon;
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm leading-relaxed ${style.wrap} ${className}`}
    >
      <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${style.iconColor}`} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        {title && <p className="font-semibold">{title}</p>}
        <div className={title ? 'mt-0.5 text-sm' : ''}>{children}</div>
      </div>
    </div>
  );
}
