'use client';

import { useEffect, useId, useRef } from 'react';
import { FiCheck, FiMinus } from 'react-icons/fi';
import { cn } from '@/utils/cn';
import type { CheckboxProps } from './Checkbox.types';
import './Checkbox.scss';

export function Checkbox({
  id,
  label,
  helperText,
  error = false,
  indeterminate = false,
  color = 'primary',
  size = 'md',
  checked,
  defaultChecked,
  disabled = false,
  className,
  containerClassName,
  onChange,
  ...rest
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <div className={cn('nova-checkbox-field', containerClassName)}>
      <label
        htmlFor={checkboxId}
        className={cn(
          'nova-checkbox',
          {
            'nova-checkbox--disabled': disabled,
            'nova-checkbox--error': error,
          },
          className
        )}
      >
        <input
          ref={inputRef}
          id={checkboxId}
          type="checkbox"
          checked={checked}
          defaultChecked={defaultChecked}
          disabled={disabled}
          data-indeterminate={indeterminate ? 'true' : undefined}
          className="nova-checkbox__input"
          onChange={onChange}
          {...rest}
        />
        <span
          className={cn(
            'nova-checkbox__box',
            `nova-checkbox__box--${size}`,
            `nova-checkbox__box--${color}`
          )}
          aria-hidden="true"
        >
          <span className="nova-checkbox__icon">
            {indeterminate ? <FiMinus /> : <FiCheck />}
          </span>
        </span>
        {label && <span className="nova-checkbox__label">{label}</span>}
      </label>
      {helperText && (
        <span
          className={cn('nova-checkbox__helper', {
            'nova-checkbox__helper--error': error,
          })}
        >
          {helperText}
        </span>
      )}
    </div>
  );
}
