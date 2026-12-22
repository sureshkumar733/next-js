import type { BreadcrumbItem } from '@/types/common';

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  showHomeIcon?: boolean;
  className?: string;
}
