import type { ReactNode } from 'react';

export interface AccordionItem {
  id: string;
  title: ReactNode;
  subtitle?: ReactNode;
  icon?: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  multiple?: boolean;
  defaultExpandedIds?: string[];
  expandedIds?: string[];
  onChange?: (ids: string[]) => void;
  variant?: 'default' | 'separated';
  className?: string;
}
