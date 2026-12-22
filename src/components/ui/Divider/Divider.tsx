'use client';

import { cn } from '@/utils/cn';
import type { DividerProps } from './Divider.types';
import './Divider.scss';

export function Divider({
  orientation = 'horizontal',
  label,
  align = 'center',
  className,
}: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={cn('nova-divider nova-divider--vertical', className)}
      />
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cn('nova-divider', `nova-divider--${align}`, className)}
    >
      {label && <span className="nova-divider__label">{label}</span>}
    </div>
  );
}
