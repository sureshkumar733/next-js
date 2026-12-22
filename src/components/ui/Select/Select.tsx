'use client';

import { useId, useMemo, useRef, useState } from 'react';
import { FiCheck, FiChevronDown, FiSearch, FiX } from 'react-icons/fi';
import { useClickOutside } from '@/hooks';
import { cn } from '@/utils/cn';
import type { SelectProps } from './Select.types';
import './Select.scss';

export function Select<TValue extends string | number = string>({
  id,
  label,
  options,
  value,
  defaultValue,
  onChange,
  placeholder = 'Select an option...',
  multiple = false,
  searchable = false,
  clearable = false,
  disabled = false,
  error = false,
  errorMessage,
  helperText,
  required = false,
  size = 'md',
  fullWidth = true,
  noOptionsText = 'No matching options',
  className,
}: SelectProps<TValue>) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const containerRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [internalValue, setInternalValue] = useState<TValue | TValue[]>(
    defaultValue ?? (multiple ? [] : ('' as TValue))
  );

  useClickOutside(containerRef, () => setIsOpen(false), isOpen);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;
  const hasError = Boolean(error || errorMessage);

  const selectedArray = useMemo<TValue[]>(() => {
    if (multiple) {
      return Array.isArray(currentValue) ? currentValue : [];
    }
    return currentValue !== undefined && currentValue !== '' ? [currentValue as TValue] : [];
  }, [currentValue, multiple]);

  const filteredOptions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) || opt.description?.toLowerCase().includes(q)
    );
  }, [options, searchQuery]);

  const updateValue = (nextValue: TValue | TValue[]) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onChange?.(nextValue);
  };

  const handleSelectOption = (optionValue: TValue) => {
    if (multiple) {
      const exists = selectedArray.includes(optionValue);
      const next = exists
        ? selectedArray.filter((item) => item !== optionValue)
        : [...selectedArray, optionValue];
      updateValue(next);
    } else {
      updateValue(optionValue);
      setIsOpen(false);
      setSearchQuery('');
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateValue(multiple ? [] : ('' as TValue));
    setSearchQuery('');
  };

  const selectedOptions = options.filter((opt) => selectedArray.includes(opt.value));
  const hasSelection = selectedArray.length > 0;

  return (
    <div
      ref={containerRef}
      className={cn('nova-select-field', { 'nova-select-field--auto': !fullWidth }, className)}
    >
      {label && (
        <label htmlFor={selectId} className="nova-select-field__label">
          <span>{label}</span>
          {required && <span className="nova-select-field__required">*</span>}
        </label>
      )}

      <div className="nova-select">
        <div
          id={selectId}
          role="combobox"
          tabIndex={disabled ? -1 : 0}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-disabled={disabled}
          className={cn('nova-select__trigger', `nova-select__trigger--${size}`, {
            'nova-select__trigger--open': isOpen,
            'nova-select__trigger--error': hasError,
            'nova-select__trigger--disabled': disabled,
          })}
          onClick={() => {
            if (!disabled) setIsOpen((prev) => !prev);
          }}
          onKeyDown={(e) => {
            if (disabled) return;
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsOpen((prev) => !prev);
            } else if (e.key === 'Escape') {
              setIsOpen(false);
            }
          }}
        >
          <div className="nova-select__value">
            {!hasSelection && <span className="nova-select__placeholder">{placeholder}</span>}

            {!multiple && hasSelection && (
              <span className="nova-select__single-text">
                {selectedOptions[0]?.label ?? String(selectedArray[0])}
              </span>
            )}

            {multiple &&
              selectedOptions.map((opt) => (
                <span key={String(opt.value)} className="nova-select__tag">
                  <span>{opt.label}</span>
                  {!disabled && (
                    <button
                      type="button"
                      className="nova-select__tag-remove"
                      aria-label={`Remove ${opt.label}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectOption(opt.value);
                      }}
                    >
                      <FiX size={12} />
                    </button>
                  )}
                </span>
              ))}
          </div>

          <div className="nova-select__indicators">
            {clearable && hasSelection && !disabled && (
              <button
                type="button"
                className="nova-select__clear"
                aria-label="Clear selection"
                onClick={handleClear}
              >
                <FiX size={14} />
              </button>
            )}
            <span
              className={cn('nova-select__chevron', {
                'nova-select__chevron--open': isOpen,
              })}
            >
              <FiChevronDown size={16} />
            </span>
          </div>
        </div>

        {isOpen && (
          <div className="nova-select__menu" role="listbox" aria-multiselectable={multiple}>
            {searchable && (
              <div className="nova-select__search-box">
                <FiSearch size={14} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search options..."
                  autoFocus
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}

            <div className="nova-select__options">
              {filteredOptions.length === 0 ? (
                <div className="nova-select__empty">{noOptionsText}</div>
              ) : (
                filteredOptions.map((opt) => {
                  const isSelected = selectedArray.includes(opt.value);
                  return (
                    <button
                      key={String(opt.value)}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      disabled={opt.disabled}
                      className={cn('nova-select__option', {
                        'nova-select__option--selected': isSelected,
                      })}
                      onClick={() => handleSelectOption(opt.value)}
                    >
                      <span className="nova-select__option-text">
                        <span>{opt.label}</span>
                        {opt.description && (
                          <span className="nova-select__option-desc">{opt.description}</span>
                        )}
                      </span>
                      {isSelected && <FiCheck size={15} />}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {(errorMessage || helperText) && (
        <span
          className={cn('nova-select-field__helper', {
            'nova-select-field__helper--error': hasError,
          })}
        >
          {errorMessage ?? helperText}
        </span>
      )}
    </div>
  );
}
