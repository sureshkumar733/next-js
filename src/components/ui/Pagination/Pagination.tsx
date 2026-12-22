'use client';

import { useMemo } from 'react';
import {
  FiChevronLeft,
  FiChevronRight,
  FiChevronsLeft,
  FiChevronsRight,
} from 'react-icons/fi';
import { cn } from '@/utils/cn';
import type { PaginationProps } from './Pagination.types';
import './Pagination.scss';

type PageToken = number | 'dots-left' | 'dots-right';

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  showFirstLast = true,
  size = 'md',
  className,
}: PaginationProps) {
  const pages = useMemo<PageToken[]>(() => {
    if (totalPages <= 1) return [1];

    const totalNumbers = siblingCount * 2 + 5;
    if (totalPages <= totalNumbers) {
      return Array.from({ length: totalPages }, (_, idx) => idx + 1);
    }

    const leftSibling = Math.max(currentPage - siblingCount, 1);
    const rightSibling = Math.min(currentPage + siblingCount, totalPages);

    const showLeftDots = leftSibling > 2;
    const showRightDots = rightSibling < totalPages - 1;

    if (!showLeftDots && showRightDots) {
      const leftCount = 3 + 2 * siblingCount;
      const leftRange = Array.from({ length: leftCount }, (_, idx) => idx + 1);
      return [...leftRange, 'dots-right', totalPages];
    }

    if (showLeftDots && !showRightDots) {
      const rightCount = 3 + 2 * siblingCount;
      const start = totalPages - rightCount + 1;
      const rightRange = Array.from({ length: rightCount }, (_, idx) => start + idx);
      return [1, 'dots-left', ...rightRange];
    }

    const middleRange = Array.from(
      { length: rightSibling - leftSibling + 1 },
      (_, idx) => leftSibling + idx
    );
    return [1, 'dots-left', ...middleRange, 'dots-right', totalPages];
  }, [currentPage, totalPages, siblingCount]);

  if (totalPages <= 0) return null;

  return (
    <nav className={cn('nova-pagination', className)} aria-label="Pagination">
      {showFirstLast && (
        <button
          type="button"
          className={cn('nova-pagination__btn', `nova-pagination__btn--${size}`)}
          disabled={currentPage <= 1}
          aria-label="First page"
          onClick={() => onPageChange(1)}
        >
          <FiChevronsLeft size={15} />
        </button>
      )}

      <button
        type="button"
        className={cn('nova-pagination__btn', `nova-pagination__btn--${size}`)}
        disabled={currentPage <= 1}
        aria-label="Previous page"
        onClick={() => onPageChange(currentPage - 1)}
      >
        <FiChevronLeft size={15} />
      </button>

      {pages.map((token) =>
        typeof token === 'string' ? (
          <span key={token} className="nova-pagination__ellipsis" aria-hidden="true">
            ...
          </span>
        ) : (
          <button
            key={token}
            type="button"
            aria-current={token === currentPage ? 'page' : undefined}
            className={cn('nova-pagination__btn', `nova-pagination__btn--${size}`, {
              'nova-pagination__btn--active': token === currentPage,
            })}
            onClick={() => onPageChange(token)}
          >
            {token}
          </button>
        )
      )}

      <button
        type="button"
        className={cn('nova-pagination__btn', `nova-pagination__btn--${size}`)}
        disabled={currentPage >= totalPages}
        aria-label="Next page"
        onClick={() => onPageChange(currentPage + 1)}
      >
        <FiChevronRight size={15} />
      </button>

      {showFirstLast && (
        <button
          type="button"
          className={cn('nova-pagination__btn', `nova-pagination__btn--${size}`)}
          disabled={currentPage >= totalPages}
          aria-label="Last page"
          onClick={() => onPageChange(totalPages)}
        >
          <FiChevronsRight size={15} />
        </button>
      )}
    </nav>
  );
}
