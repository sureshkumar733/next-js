'use client';

import { useId } from 'react';
import { cn } from '@/utils/cn';
import type { SwitchProps } from './Switch.types';
import './Switch.scss';

export function Switch({
  id,
  label,
  helperText,
  color = 'primary',
  size = 'md',
  labelPosition = 'right',
  disabled = false,
  className,
  containerClassName,
  ...rest
}: SwitchProps) {
  const generatedId = useId();
  const switchId = id ?? generatedId;

  return (
    <div className={cn('nova-switch-field', containerClassName)}>
      <label
        htmlFor={switchId}
        className={cn(
          'nova-switch',
          {
            'nova-switch--left': labelPosition === 'left',
            'nova-switch--disabled': disabled,
          },
          className
        )}
      >
        <input
          id={switchId}
          type="checkbox"
          role="switch"
          disabled={disabled}
          className="nova-switch__input"
          {...rest}
        />
        <span
          className={cn(
            'nova-switch__track',
            `nova-switch__track--${size}`,
            `nova-switch__track--${color}`
          )}
          aria-hidden="true"
        >
          <span className="nova-switch__thumb" />
        </span>
        {label && <span className="nova-switch__label">{label}</span>}
      </label>
      {helperText && <span className="nova-switch__helper">{helperText}</span>}
    </div>
  );
}
