import type { ReactNode } from 'react';
import type { NovaColorVariant } from '@/types/common';

export interface AlertProps {
  title?: ReactNode;
  children?: ReactNode;
  variant?: NovaColorVariant;
  appearance?: 'soft' | 'outlined' | 'solid';
  icon?: ReactNode;
  hideIcon?: boolean;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}
