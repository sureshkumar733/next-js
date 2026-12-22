'use client';

import { cn } from '@/utils/cn';
import type { SkeletonProps } from './Skeleton.types';
import './Skeleton.scss';

export function Skeleton({
  variant = 'text',
  width = '100%',
  height,
  className,
}: SkeletonProps) {
  const resolvedHeight = height ?? (variant === 'circle' ? width : variant === 'rect' ? 80 : 14);

  return (
    <span
      aria-hidden="true"
      className={cn('nova-skeleton', `nova-skeleton--${variant}`, className)}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof resolvedHeight === 'number' ? `${resolvedHeight}px` : resolvedHeight,
      }}
    />
  );
}
