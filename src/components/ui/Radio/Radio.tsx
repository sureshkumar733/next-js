'use client';

import { useId, useState } from 'react';
import { cn } from '@/utils/cn';
import type { RadioGroupProps, RadioProps } from './Radio.types';
import './Radio.scss';

export function Radio({
  id,
  label,
  helperText,
  color = 'primary',
  size = 'md',
  disabled = false,
  className,
  containerClassName,
  ...rest
}: RadioProps) {
  const generatedId = useId();
  const radioId = id ?? generatedId;

  return (
    <div className={cn('nova-radio-field', containerClassName)}>
      <label
        htmlFor={radioId}
        className={cn('nova-radio', { 'nova-radio--disabled': disabled }, className)}
      >
        <input
          id={radioId}
          type="radio"
          disabled={disabled}
          className="nova-radio__input"
          {...rest}
        />
        <span
          className={cn(
            'nova-radio__circle',
            `nova-radio__circle--${size}`,
            `nova-radio__circle--${color}`
          )}
          aria-hidden="true"
        >
          <span className="nova-radio__dot" />
        </span>
        {label && <span className="nova-radio__label">{label}</span>}
      </label>
      {helperText && <span className="nova-radio__helper">{helperText}</span>}
    </div>
  );
}

export function RadioGroup({
  name,
  label,
  options,
  value,
  defaultValue,
  onChange,
  direction = 'vertical',
  color = 'primary',
  size = 'md',
  disabled = false,
  helperText,
  error = false,
  className,
}: RadioGroupProps) {
  const generatedName = useId();
  const groupName = name ?? generatedName;
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');
  const currentValue = value !== undefined ? value : internalValue;

  return (
    <div className={cn('nova-radio-group', className)} role="radiogroup" aria-label={label}>
      {label && <span className="nova-radio-group__label">{label}</span>}
      <div
        className={cn('nova-radio-group__items', {
          'nova-radio-group__items--horizontal': direction === 'horizontal',
        })}
      >
        {options.map((opt) => (
          <Radio
            key={opt.value}
            name={groupName}
            value={opt.value}
            label={opt.label}
            helperText={opt.description}
            color={color}
            size={size}
            disabled={disabled || opt.disabled}
            checked={currentValue === opt.value}
            onChange={() => {
              if (value === undefined) setInternalValue(opt.value);
              onChange?.(opt.value);
            }}
          />
        ))}
      </div>
      {helperText && (
        <span
          className={cn('nova-radio-group__helper', {
            'nova-radio-group__helper--error': error,
          })}
        >
          {helperText}
        </span>
      )}
    </div>
  );
}
