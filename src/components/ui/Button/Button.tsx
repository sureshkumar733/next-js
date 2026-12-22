'use client';

import type { NovaColorVariant } from '@/types/common';
import { cn } from '@/utils/cn';
import { Spinner } from '../Spinner';
import type { ButtonAppearance, ButtonProps } from './Button.types';
import './Button.scss';

const COLOR_VARIANTS = new Set<string>([
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
]);

export function Button({
  variant = 'primary',
  color,
  appearance,
  size = 'md',
  loading = false,
  iconOnly = false,
  fullWidth = false,
  rounded = false,
  leftIcon,
  rightIcon,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const isVariantColor = COLOR_VARIANTS.has(variant);
  const resolvedColor: NovaColorVariant = color ?? (isVariantColor ? (variant as NovaColorVariant) : 'primary');
  const resolvedAppearance: ButtonAppearance =
    appearance ?? (!isVariantColor ? (variant as ButtonAppearance) : 'solid');

  const isDisabled = Boolean(disabled || loading);

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        'nova-btn',
        `nova-btn--${resolvedColor}`,
        `nova-btn--${resolvedAppearance}`,
        `nova-btn--${size}`,
        {
          'nova-btn--icon-only': iconOnly,
          'nova-btn--full-width': fullWidth,
          'nova-btn--rounded': rounded,
          'nova-btn--loading': loading,
        },
        className
      )}
      {...rest}
    >
      {loading ? (
        <Spinner size="xs" color="current" />
      ) : (
        leftIcon && <span className="nova-btn__icon">{leftIcon}</span>
      )}
      {!iconOnly && children && <span className="nova-btn__label">{children}</span>}
      {iconOnly && !loading && children}
      {!loading && rightIcon && !iconOnly && (
        <span className="nova-btn__icon">{rightIcon}</span>
      )}
    </button>
  );
}
