import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import type { NovaSize } from '@/types/common';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  label?: string;
  floatingLabel?: boolean;
  helperText?: string;
  error?: boolean;
  errorMessage?: string;
  size?: NovaSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  clearable?: boolean;
  onClear?: () => void;
  fullWidth?: boolean;
  containerClassName?: string;
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  floatingLabel?: boolean;
  helperText?: string;
  error?: boolean;
  errorMessage?: string;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  fullWidth?: boolean;
  containerClassName?: string;
}
