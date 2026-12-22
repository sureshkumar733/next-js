import type { NovaColorVariant, NovaSize } from '@/types/common';

export interface SpinnerProps {
  size?: NovaSize | 'xs';
  color?: NovaColorVariant | 'current';
  label?: string;
  className?: string;
}
