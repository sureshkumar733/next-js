import type { ReactNode } from 'react';
import type { NovaColorVariant } from '@/types/common';

export type ToastPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

export interface ToastOptions {
  title?: ReactNode;
  description?: ReactNode;
  variant?: NovaColorVariant;
  duration?: number;
}

export interface ToastItem extends ToastOptions {
  id: string;
}

export interface ToastContextValue {
  showToast: (options: ToastOptions) => string;
  dismissToast: (id: string) => void;
}
