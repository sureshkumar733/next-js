import type { ReactNode } from 'react';

export interface MenuItem {
  id: string;
  label?: ReactNode;
  icon?: ReactNode;
  trailing?: ReactNode;
  disabled?: boolean;
  danger?: boolean;
  active?: boolean;
  divider?: boolean;
  onClick?: () => void;
}

export interface MenuProps {
  items: MenuItem[];
  onItemClick?: (item: MenuItem) => void;
  className?: string;
}
