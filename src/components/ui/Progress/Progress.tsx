'use client';

import { cn } from '@/utils/cn';
import type { ProgressProps } from './Progress.types';
import './Progress.scss';

export function Progress({
  value,
  max = 100,
  color = 'primary',
  size = 'md',
  label,
  showValue = false,
  striped = false,
  animated = false,
  className,
}: ProgressProps) {
  const clamped = Math.min(Math.max(0, value), max);
  const percentage = max > 0 ? Math.round((clamped / max) * 100) : 0;

  return (
    <div className={cn('nova-progress', className)}>
      {(label || showValue) && (
        <div className="nova-progress__header">
          <span>{label}</span>
          {showValue && <span className="nova-progress__value">{percentage}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
        className={cn('nova-progress__track', `nova-progress__track--${size}`)}
      >
        <div
          className={cn('nova-progress__bar', `nova-progress__bar--${color}`, {
            'nova-progress__bar--striped': striped,
            'nova-progress__bar--animated': animated,
          })}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
