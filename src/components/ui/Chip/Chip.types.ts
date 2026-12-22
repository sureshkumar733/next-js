import type { ReactNode } from 'react';
import type { NovaColorVariant, NovaSize } from '@/types/common';

export interface ChipProps {
  label: ReactNode;
  variant?: NovaColorVariant;
  appearance?: 'soft' | 'outlined' | 'solid';
  size?: NovaSize;
  icon?: ReactNode;
  removable?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}
