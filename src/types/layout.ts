import type { ReactNode } from 'react';

export type ThemeMode = 'light' | 'dark';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href?: string;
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
