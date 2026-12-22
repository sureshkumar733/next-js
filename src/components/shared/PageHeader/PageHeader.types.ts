import type { ReactNode } from 'react';
import type { BreadcrumbItem } from '@/types/common';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  className?: string;
}
