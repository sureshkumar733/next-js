'use client';

import Link from 'next/link';
import { FiChevronRight, FiHome } from 'react-icons/fi';
import { cn } from '@/utils/cn';
import type { BreadcrumbProps } from './Breadcrumb.types';
import './Breadcrumb.scss';

export function Breadcrumb({ items, showHomeIcon = true, className }: BreadcrumbProps) {
  return (
    <nav className={cn('nova-breadcrumb', className)} aria-label="Breadcrumb">
      <ol className="nova-breadcrumb__list">
        {showHomeIcon && (
          <li className="nova-breadcrumb__item">
            <Link href="/" className="nova-breadcrumb__link" aria-label="Home">
              <FiHome size={14} />
            </Link>
            {items.length > 0 && (
              <span className="nova-breadcrumb__separator" aria-hidden="true">
                <FiChevronRight size={13} />
              </span>
            )}
          </li>
        )}

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="nova-breadcrumb__item">
              {item.to && !isLast ? (
                <Link href={item.to} className="nova-breadcrumb__link">
                  {item.label}
                </Link>
              ) : (
                <span
                  className="nova-breadcrumb__current"
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              )}

              {!isLast && (
                <span className="nova-breadcrumb__separator" aria-hidden="true">
                  <FiChevronRight size={13} />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
