import type { NovaColorVariant, NovaSize } from '@/types/common';

export interface ProgressProps {
  value: number;
  max?: number;
  color?: NovaColorVariant;
  size?: NovaSize;
  label?: string;
  showValue?: boolean;
  striped?: boolean;
  animated?: boolean;
  className?: string;
}
