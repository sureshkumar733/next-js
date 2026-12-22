'use client';

import { cn } from '@/utils/cn';
import type { BadgeProps } from './Badge.types';
import './Badge.scss';

export function Badge({
  children,
  variant = 'primary',
  appearance = 'soft',
  size = 'md',
  dot = false,
  pill = false,
  className,
}: BadgeProps) {
  const isDotOnly = dot && !children;

  return (
    <span
      className={cn(
        'nova-badge',
        `nova-badge--${variant}`,
        `nova-badge--${isDotOnly ? 'solid' : appearance}`,
        `nova-badge--${size}`,
        {
          'nova-badge--pill': pill,
          'nova-badge--dot-only': isDotOnly,
        },
        className
      )}
    >
      {dot && children && <span className="nova-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
