'use client';

import { useId, useState } from 'react';
import { cn } from '@/utils/cn';
import type { TabsProps } from './Tabs.types';
import './Tabs.scss';

export function Tabs({
  items,
  activeId,
  defaultActiveId,
  onChange,
  variant = 'underline',
  className,
}: TabsProps) {
  const baseId = useId();
  const [internalId, setInternalId] = useState(defaultActiveId ?? items[0]?.id ?? '');
  const currentId = activeId !== undefined ? activeId : internalId;
  const activeItem = items.find((item) => item.id === currentId) ?? items[0];

  const handleSelect = (id: string) => {
    if (activeId === undefined) setInternalId(id);
    onChange?.(id);
  };

  return (
    <div className={cn('nova-tabs', className)}>
      <div
        role="tablist"
        className={cn('nova-tabs__list', `nova-tabs__list--${variant}`)}
      >
        {items.map((item) => {
          const isActive = item.id === activeItem?.id;
          return (
            <button
              key={item.id}
              id={`${baseId}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${item.id}`}
              disabled={item.disabled}
              className={cn('nova-tabs__tab', `nova-tabs__tab--${variant}`, {
                'nova-tabs__tab--active': isActive,
              })}
              onClick={() => handleSelect(item.id)}
            >
              {item.icon && <span className="nova-flex-center">{item.icon}</span>}
              <span>{item.label}</span>
              {item.badge}
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div
          id={`${baseId}-panel-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          className="nova-tabs__panel"
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
}
