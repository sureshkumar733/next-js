'use client';

import { useId, useState } from 'react';
import { cn } from '@/utils/cn';
import type { TextareaProps } from './Input.types';
import './Input.scss';

export function Textarea({
  id,
  label,
  floatingLabel = false,
  helperText,
  error = false,
  errorMessage,
  resize = 'vertical',
  fullWidth = true,
  disabled = false,
  readOnly = false,
  required,
  value,
  defaultValue,
  onChange,
  onFocus,
  onBlur,
  placeholder,
  rows = 4,
  className,
  containerClassName,
  ...rest
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const helperId = `${textareaId}-helper`;

  const [isFocused, setIsFocused] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;
  const hasValue = String(currentValue ?? '').length > 0;
  const hasError = Boolean(error || errorMessage);
  const isFloatingActive = isFocused || hasValue;

  return (
    <div className={cn('nova-field', { 'nova-field--auto': !fullWidth }, containerClassName)}>
      {label && !floatingLabel && (
        <label htmlFor={textareaId} className="nova-field__label">
          <span>{label}</span>
          {required && <span className="nova-field__required">*</span>}
        </label>
      )}

      <div
        className={cn('nova-input-wrap', {
          'nova-input-wrap--error': hasError,
          'nova-input-wrap--disabled': disabled,
          'nova-input-wrap--readonly': readOnly,
        })}
      >
        <div className="nova-input-wrap__control-box">
          {label && floatingLabel && (
            <label
              htmlFor={textareaId}
              className={cn('nova-floating-label nova-floating-label--textarea', {
                'nova-floating-label--active': isFloatingActive,
              })}
            >
              {label}
              {required && <span className="nova-field__required"> *</span>}
            </label>
          )}

          <textarea
            id={textareaId}
            rows={rows}
            value={isControlled ? value : internalValue}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            placeholder={floatingLabel ? placeholder ?? ' ' : placeholder}
            aria-invalid={hasError || undefined}
            aria-describedby={helperText || errorMessage ? helperId : undefined}
            className={cn(
              'nova-textarea',
              `nova-textarea--resize-${resize}`,
              { 'nova-textarea--floating': floatingLabel },
              className
            )}
            onFocus={(e) => {
              setIsFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              onBlur?.(e);
            }}
            onChange={(e) => {
              if (!isControlled) {
                setInternalValue(e.target.value);
              }
              onChange?.(e);
            }}
            {...rest}
          />
        </div>
      </div>

      {(errorMessage || helperText) && (
        <span
          id={helperId}
          className={cn('nova-field__helper', {
            'nova-field__helper--error': hasError,
          })}
        >
          {errorMessage ?? helperText}
        </span>
      )}
    </div>
  );
}
