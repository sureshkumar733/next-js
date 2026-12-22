'use client';

import { useRef, useState } from 'react';
import { useClickOutside } from '@/hooks';
import { cn } from '@/utils/cn';
import { Menu } from '../Menu';
import type { DropdownProps } from './Dropdown.types';
import './Dropdown.scss';

export function Dropdown({
  trigger,
  items,
  header,
  align = 'left',
  closeOnSelect = true,
  className,
}: DropdownProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useClickOutside(containerRef, () => setIsOpen(false), isOpen);

  return (
    <div ref={containerRef} className={cn('nova-dropdown', className)}>
      <div
        className="nova-dropdown__trigger"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {trigger}
      </div>

      {isOpen && (
        <div
          className={cn(
            'nova-dropdown__panel',
            `nova-dropdown__panel--${align}`,
            'nova-dropdown__menu-wrap'
          )}
        >
          {header && <div className="nova-dropdown__header">{header}</div>}
          <Menu
            items={items}
            onItemClick={() => {
              if (closeOnSelect) setIsOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
