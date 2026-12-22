import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { NovaColorVariant, NovaSize } from '@/types/common';

export type ButtonAppearance = 'solid' | 'outlined' | 'text' | 'ghost' | 'soft';
export type ButtonVariantProp = NovaColorVariant | ButtonAppearance;

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  variant?: ButtonVariantProp;
  color?: NovaColorVariant;
  appearance?: ButtonAppearance;
  size?: NovaSize;
  loading?: boolean;
  iconOnly?: boolean;
  fullWidth?: boolean;
  rounded?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}
