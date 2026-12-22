import type { InputHTMLAttributes, ReactNode } from 'react';
import type { NovaColorVariant, NovaSize } from '@/types/common';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: ReactNode;
  helperText?: string;
  color?: NovaColorVariant;
  size?: NovaSize;
  labelPosition?: 'left' | 'right';
  containerClassName?: string;
}
