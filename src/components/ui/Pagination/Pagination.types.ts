import type { NovaSize } from '@/types/common';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  showFirstLast?: boolean;
  size?: NovaSize;
  className?: string;
}
