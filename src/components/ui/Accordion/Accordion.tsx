'use client';

import { useId, useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { cn } from '@/utils/cn';
import type { AccordionProps } from './Accordion.types';
import './Accordion.scss';

export function Accordion({
  items,
  multiple = false,
  defaultExpandedIds = [],
  expandedIds,
  onChange,
  variant = 'default',
  className,
}: AccordionProps) {
  const baseId = useId();
  const [internalExpanded, setInternalExpanded] = useState<string[]>(defaultExpandedIds);
  const currentExpanded = expandedIds !== undefined ? expandedIds : internalExpanded;

  const toggleItem = (id: string) => {
    const isExpanded = currentExpanded.includes(id);
    let next: string[];

    if (multiple) {
      next = isExpanded
        ? currentExpanded.filter((item) => item !== id)
        : [...currentExpanded, id];
    } else {
      next = isExpanded ? [] : [id];
    }

    if (expandedIds === undefined) setInternalExpanded(next);
    onChange?.(next);
  };

  return (
    <div className={cn('nova-accordion', `nova-accordion--${variant}`, className)}>
      {items.map((item) => {
        const isOpen = currentExpanded.includes(item.id);
        const panelId = `${baseId}-panel-${item.id}`;
        const triggerId = `${baseId}-trigger-${item.id}`;

        return (
          <div key={item.id} className="nova-accordion__item">
            <button
              id={triggerId}
              type="button"
              disabled={item.disabled}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="nova-accordion__trigger"
              onClick={() => toggleItem(item.id)}
            >
              <span className="nova-accordion__heading">
                {item.icon && <span className="nova-accordion__icon">{item.icon}</span>}
                <span>
                  <span className="nova-accordion__title">{item.title}</span>
                  {item.subtitle && (
                    <span className="nova-accordion__subtitle">{item.subtitle}</span>
                  )}
                </span>
              </span>
              <span
                className={cn('nova-accordion__chevron', {
                  'nova-accordion__chevron--open': isOpen,
                })}
              >
                <FiChevronDown size={17} />
              </span>
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="nova-accordion__panel"
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
