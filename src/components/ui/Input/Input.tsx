'use client';

import { useId, useState } from 'react';
import { FiEye, FiEyeOff, FiSearch, FiX } from 'react-icons/fi';
import { cn } from '@/utils/cn';
import type { InputProps } from './Input.types';
import './Input.scss';

export function Input({
  id,
  label,
  floatingLabel = false,
  helperText,
  error = false,
  errorMessage,
  size = 'md',
  type = 'text',
  leftIcon,
  rightIcon,
  prefix,
  suffix,
  clearable = false,
  onClear,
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
  className,
  containerClassName,
  ...rest
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;

  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;
  const hasValue = String(currentValue ?? '').length > 0;
  const hasError = Boolean(error || errorMessage);

  const isPassword = type === 'password';
  const isSearch = type === 'search';
  const effectiveType = isPassword ? (showPassword ? 'text' : 'password') : type;
  const effectiveLeftIcon = leftIcon ?? (isSearch ? <FiSearch aria-hidden="true" /> : undefined);
  const showClearButton = (clearable || isSearch) && hasValue && !disabled && !readOnly;

  const isFloatingActive = isFocused || hasValue;

  return (
    <div
      className={cn('nova-field', { 'nova-field--auto': !fullWidth }, containerClassName)}
    >
      {label && !floatingLabel && (
        <label htmlFor={inputId} className="nova-field__label">
          <span>{label}</span>
          {required && <span className="nova-field__required">*</span>}
        </label>
      )}

      <div
        className={cn(
          'nova-input-wrap',
          `nova-input-wrap--${size}`,
          {
            'nova-input-wrap--error': hasError,
            'nova-input-wrap--disabled': disabled,
            'nova-input-wrap--readonly': readOnly,
          }
        )}
      >
        {prefix && (
          <span className="nova-input-wrap__affix nova-input-wrap__affix--prefix">{prefix}</span>
        )}

        <div className="nova-input-wrap__control-box">
          {effectiveLeftIcon && (
            <span className="nova-input-wrap__icon nova-input-wrap__icon--left">
              {effectiveLeftIcon}
            </span>
          )}

          {label && floatingLabel && (
            <label
              htmlFor={inputId}
              className={cn('nova-floating-label', {
                'nova-floating-label--active': isFloatingActive,
                'nova-floating-label--with-icon': Boolean(effectiveLeftIcon),
              })}
            >
              {label}
              {required && <span className="nova-field__required"> *</span>}
            </label>
          )}

          <input
            id={inputId}
            type={effectiveType}
            value={isControlled ? value : internalValue}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            placeholder={floatingLabel ? placeholder ?? ' ' : placeholder}
            aria-invalid={hasError || undefined}
            aria-describedby={helperText || errorMessage ? helperId : undefined}
            className={cn(
              'nova-input',
              { 'nova-input--floating': floatingLabel },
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

          {showClearButton && (
            <button
              type="button"
              className="nova-input-wrap__action-btn"
              aria-label="Clear input"
              onClick={() => {
                if (!isControlled) {
                  setInternalValue('');
                }
                onClear?.();
              }}
            >
              <FiX size={15} />
            </button>
          )}

          {isPassword && (
            <button
              type="button"
              className="nova-input-wrap__action-btn"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              disabled={disabled}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
          )}

          {rightIcon && !isPassword && (
            <span className="nova-input-wrap__icon nova-input-wrap__icon--right">
              {rightIcon}
            </span>
          )}
        </div>

        {suffix && (
          <span className="nova-input-wrap__affix nova-input-wrap__affix--suffix">{suffix}</span>
        )}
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
