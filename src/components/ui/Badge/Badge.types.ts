import type { ReactNode } from 'react';
import type { NovaColorVariant, NovaSize } from '@/types/common';

export type BadgeAppearance = 'soft' | 'solid' | 'outlined';

export interface BadgeProps {
  children?: ReactNode;
  variant?: NovaColorVariant;
  appearance?: BadgeAppearance;
  size?: NovaSize;
  dot?: boolean;
  pill?: boolean;
  className?: string;
}
