'use client';

import { useId, useState } from 'react';
import { cn } from '@/utils/cn';
import type { TooltipProps } from './Tooltip.types';
import './Tooltip.scss';

export function Tooltip({
  content,
  placement = 'top',
  disabled = false,
  children,
  className,
}: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const tooltipId = useId();

  if (disabled || !content) {
    return <>{children}</>;
  }

  return (
    <span
      className={cn('nova-tooltip', className)}
      aria-describedby={visible ? tooltipId : undefined}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      <span
        id={tooltipId}
        role="tooltip"
        className={cn(
          'nova-tooltip__bubble',
          `nova-tooltip__bubble--${placement}`,
          { 'nova-tooltip__bubble--visible': visible }
        )}
      >
        {content}
      </span>
    </span>
  );
}
