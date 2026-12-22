'use client';

import { useRef, useState } from 'react';
import { useClickOutside } from '@/hooks';
import { cn } from '@/utils/cn';
import type { PopoverProps } from './Popover.types';
import './Popover.scss';

export function Popover({
  trigger,
  title,
  content,
  placement = 'bottom-start',
  open,
  onOpenChange,
  className,
}: PopoverProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = open !== undefined ? open : internalOpen;

  const setOpen = (next: boolean) => {
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  useClickOutside(containerRef, () => setOpen(false), isOpen);

  return (
    <div ref={containerRef} className={cn('nova-popover', className)}>
      <div
        className="nova-popover__trigger"
        onClick={() => setOpen(!isOpen)}
      >
        {trigger}
      </div>

      {isOpen && (
        <div
          role="dialog"
          className={cn('nova-popover__panel', `nova-popover__panel--${placement}`)}
        >
          {title && <div className="nova-popover__header">{title}</div>}
          <div className="nova-popover__body">{content}</div>
        </div>
      )}
    </div>
  );
}
