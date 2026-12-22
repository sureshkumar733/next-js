'use client';

import type { ReactNode } from 'react';
import {
  FiAlertCircle,
  FiAlertTriangle,
  FiCheckCircle,
  FiInfo,
  FiX,
} from 'react-icons/fi';
import type { NovaColorVariant } from '@/types/common';
import { cn } from '@/utils/cn';
import type { AlertProps } from './Alert.types';
import './Alert.scss';

const DEFAULT_ICONS: Record<NovaColorVariant, ReactNode> = {
  primary: <FiInfo />,
  secondary: <FiInfo />,
  success: <FiCheckCircle />,
  danger: <FiAlertCircle />,
  warning: <FiAlertTriangle />,
  info: <FiInfo />,
};

export function Alert({
  title,
  children,
  variant = 'info',
  appearance = 'soft',
  icon,
  hideIcon = false,
  dismissible = false,
  onDismiss,
  className,
}: AlertProps) {
  return (
    <div
      role="alert"
      className={cn(
        'nova-alert',
        `nova-alert--${variant}`,
        `nova-alert--${appearance}`,
        className
      )}
    >
      {!hideIcon && (
        <span className="nova-alert__icon" aria-hidden="true">
          {icon ?? DEFAULT_ICONS[variant]}
        </span>
      )}
      <div className="nova-alert__content">
        {title && <div className="nova-alert__title">{title}</div>}
        {children && <div className="nova-alert__body">{children}</div>}
      </div>
      {dismissible && (
        <button
          type="button"
          className="nova-alert__close"
          aria-label="Dismiss alert"
          onClick={onDismiss}
        >
          <FiX size={16} />
        </button>
      )}
    </div>
  );
}
