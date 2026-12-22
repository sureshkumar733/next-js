'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import {
  FiAlertCircle,
  FiAlertTriangle,
  FiCheckCircle,
  FiInfo,
  FiX,
} from 'react-icons/fi';
import type { NovaColorVariant } from '@/types/common';
import { cn } from '@/utils/cn';
import type { ToastItem, ToastOptions, ToastPosition } from './Toast.types';
import { ToastContext } from './toastContext';
import './Toast.scss';

const TOAST_ICONS: Record<NovaColorVariant, ReactNode> = {
  primary: <FiInfo />,
  secondary: <FiInfo />,
  success: <FiCheckCircle />,
  danger: <FiAlertCircle />,
  warning: <FiAlertTriangle />,
  info: <FiInfo />,
};

export interface ToastProviderProps {
  children: ReactNode;
  position?: ToastPosition;
}

export function ToastProvider({ children, position = 'top-right' }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({ duration = 4000, variant = 'info', ...rest }: ToastOptions) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, variant, duration, ...rest }]);

      if (duration > 0) {
        window.setTimeout(() => {
          dismissToast(id);
        }, duration);
      }

      return id;
    },
    [dismissToast]
  );

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      {mounted &&
        createPortal(
          <div
            className={cn('nova-toast-container', `nova-toast-container--${position}`)}
            aria-live="polite"
          >
            {toasts.map((toast) => {
              const variant = toast.variant ?? 'info';
              return (
                <div
                  key={toast.id}
                  role="status"
                  className={cn('nova-toast', `nova-toast--${variant}`)}
                >
                  <span className="nova-toast__icon" aria-hidden="true">
                    {TOAST_ICONS[variant]}
                  </span>
                  <div className="nova-toast__content">
                    {toast.title && <div className="nova-toast__title">{toast.title}</div>}
                    {toast.description && (
                      <div className="nova-toast__desc">{toast.description}</div>
                    )}
                  </div>
                  <button
                    type="button"
                    className="nova-toast__close"
                    aria-label="Dismiss notification"
                    onClick={() => dismissToast(toast.id)}
                  >
                    <FiX size={15} />
                  </button>
                </div>
              );
            })}
          </div>,
          document.body
        )}
    </ToastContext.Provider>
  );
}
