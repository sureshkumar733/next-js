import type { ReactNode } from 'react';
import type { BreadcrumbItem } from '@/types/common';

export interface NavItem {
  id: string;
  label: string;
  to?: string;
  icon?: ReactNode;
  badge?: string;
  children?: NavItem[];
}

export interface NavSection {
  id: string;
  title?: string;
  items: NavItem[];
}

export interface RouteMeta {
  title: string;
  breadcrumbs: BreadcrumbItem[];
}
