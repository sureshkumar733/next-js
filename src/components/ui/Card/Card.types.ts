import type { HTMLAttributes, ReactNode } from 'react';
import type { NovaColorVariant } from '@/types/common';

export type CardVariant = 'default' | 'outlined' | 'elevated';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode;
  subtitle?: ReactNode;
  headerActions?: ReactNode;
  footer?: ReactNode;
  variant?: CardVariant;
  loading?: boolean;
  noPadding?: boolean;
  bodyClassName?: string;
}

export interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: {
    value: string;
    direction: 'up' | 'down' | 'neutral';
  };
  icon?: ReactNode;
  color?: NovaColorVariant;
  loading?: boolean;
  className?: string;
}
