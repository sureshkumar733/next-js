import type { InputHTMLAttributes, ReactNode } from 'react';
import type { NovaColorVariant, NovaSize, SelectOption } from '@/types/common';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: ReactNode;
  helperText?: string;
  color?: NovaColorVariant;
  size?: NovaSize;
  containerClassName?: string;
}

export interface RadioGroupProps {
  name?: string;
  label?: string;
  options: SelectOption<string>[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  direction?: 'horizontal' | 'vertical';
  color?: NovaColorVariant;
  size?: NovaSize;
  disabled?: boolean;
  helperText?: string;
  error?: boolean;
  className?: string;
}
