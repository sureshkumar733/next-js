'use client';

import { cn } from '@/utils/cn';
import type { MenuProps } from './Menu.types';
import './Menu.scss';

export function Menu({ items, onItemClick, className }: MenuProps) {
  return (
    <ul role="menu" className={cn('nova-menu', className)}>
      {items.map((item) => {
        if (item.divider) {
          return <li key={item.id} role="separator" className="nova-menu__divider" />;
        }

        return (
          <li key={item.id} role="none">
            <button
              type="button"
              role="menuitem"
              disabled={item.disabled}
              className={cn('nova-menu__item', {
                'nova-menu__item--active': item.active,
                'nova-menu__item--danger': item.danger,
              })}
              onClick={() => {
                item.onClick?.();
                onItemClick?.(item);
              }}
            >
              <span className="nova-menu__left">
                {item.icon && <span className="nova-menu__icon">{item.icon}</span>}
                <span>{item.label}</span>
              </span>
              {item.trailing && <span className="nova-menu__trailing">{item.trailing}</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
