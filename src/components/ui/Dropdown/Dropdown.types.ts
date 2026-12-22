import type { ReactNode } from 'react';
import type { MenuItem } from '../Menu';

export type DropdownAlign = 'left' | 'right';

export interface DropdownProps {
  trigger: ReactNode;
  items: MenuItem[];
  header?: ReactNode;
  align?: DropdownAlign;
  closeOnSelect?: boolean;
  className?: string;
}
