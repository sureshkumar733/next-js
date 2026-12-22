'use client';

import { useId, useMemo, useRef, useState } from 'react';
import { FiCheck, FiChevronDown, FiX } from 'react-icons/fi';
import { useClickOutside } from '@/hooks';
import type { SelectOption } from '@/types/common';
import { cn } from '@/utils/cn';
import type { AutocompleteProps } from './Select.types';
import './Select.scss';

export function Autocomplete({
  id,
  label,
  options,
  value,
  defaultValue = '',
  onChange,
  onInputChange,
  placeholder = 'Type to search...',
  clearable = true,
  disabled = false,
  error = false,
  errorMessage,
  helperText,
  required = false,
  size = 'md',
  fullWidth = true,
  noOptionsText = 'No matches found',
  className,
}: AutocompleteProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const containerRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;
  const selectedOption = options.find((opt) => opt.value === currentValue);
  const [query, setQuery] = useState(selectedOption?.label ?? '');
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  useClickOutside(containerRef, () => setIsOpen(false), isOpen);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) || opt.description?.toLowerCase().includes(q)
    );
  }, [options, query]);

  const hasError = Boolean(error || errorMessage);

  const selectOption = (opt: SelectOption<string>) => {
    if (value === undefined) setInternalValue(opt.value);
    setQuery(opt.label);
    setIsOpen(false);
    onChange?.(opt.value, opt);
  };

  const handleClear = () => {
    if (value === undefined) setInternalValue('');
    setQuery('');
    onChange?.('', undefined);
    onInputChange?.('');
  };

  return (
    <div
      ref={containerRef}
      className={cn('nova-select-field', { 'nova-select-field--auto': !fullWidth }, className)}
    >
      {label && (
        <label htmlFor={inputId} className="nova-select-field__label">
          <span>{label}</span>
          {required && <span className="nova-select-field__required">*</span>}
        </label>
      )}

      <div className="nova-select">
        <div
          className={cn('nova-select__trigger', `nova-select__trigger--${size}`, {
            'nova-select__trigger--open': isOpen,
            'nova-select__trigger--error': hasError,
            'nova-select__trigger--disabled': disabled,
          })}
          onClick={() => {
            if (!disabled) setIsOpen(true);
          }}
        >
          <input
            id={inputId}
            type="text"
            role="combobox"
            aria-expanded={isOpen}
            aria-autocomplete="list"
            disabled={disabled}
            value={query}
            placeholder={placeholder}
            className="nova-select__input"
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              const next = e.target.value;
              setQuery(next);
              setIsOpen(true);
              setHighlightedIndex(0);
              onInputChange?.(next);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setIsOpen(true);
                setHighlightedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setHighlightedIndex((prev) => Math.max(prev - 1, 0));
              } else if (e.key === 'Enter' && isOpen && filtered[highlightedIndex]) {
                e.preventDefault();
                if (!filtered[highlightedIndex].disabled) {
                  selectOption(filtered[highlightedIndex]);
                }
              } else if (e.key === 'Escape') {
                setIsOpen(false);
              }
            }}
          />

          <div className="nova-select__indicators">
            {clearable && query && !disabled && (
              <button
                type="button"
                className="nova-select__clear"
                aria-label="Clear autocomplete"
                onClick={(e) => {
                  e.stopPropagation();
                  handleClear();
                }}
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
          <div className="nova-select__menu" role="listbox">
            <div className="nova-select__options">
              {filtered.length === 0 ? (
                <div className="nova-select__empty">{noOptionsText}</div>
              ) : (
                filtered.map((opt, idx) => {
                  const isSelected = opt.value === currentValue;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      disabled={opt.disabled}
                      className={cn('nova-select__option', {
                        'nova-select__option--selected': isSelected,
                        'nova-select__option--highlighted': idx === highlightedIndex,
                      })}
                      onClick={() => selectOption(opt)}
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
