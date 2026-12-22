import type { InputHTMLAttributes, ReactNode } from 'react';
import type { NovaColorVariant, NovaSize } from '@/types/common';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: ReactNode;
  helperText?: string;
  error?: boolean;
  indeterminate?: boolean;
  color?: NovaColorVariant;
  size?: NovaSize;
  containerClassName?: string;
}
