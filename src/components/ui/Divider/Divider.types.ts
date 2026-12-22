import type { ReactNode } from 'react';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  label?: ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
}
