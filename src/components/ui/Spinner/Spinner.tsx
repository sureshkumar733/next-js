'use client';

import { cn } from '@/utils/cn';
import type { SpinnerProps } from './Spinner.types';
import './Spinner.scss';

export function Spinner({
  size = 'md',
  color = 'primary',
  label = 'Loading',
  className,
}: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn('nova-spinner', `nova-spinner--${size}`, `nova-spinner--${color}`, className)}
    />
  );
}
