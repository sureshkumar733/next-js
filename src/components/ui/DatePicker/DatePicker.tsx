'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { FiCalendar, FiChevronLeft, FiChevronRight, FiClock, FiX } from 'react-icons/fi';
import { useClickOutside } from '@/hooks';
import { cn } from '@/utils/cn';
import { Button } from '../Button';
import type { DatePickerProps, DateRangeValue } from './DatePicker.types';
import './DatePicker.scss';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatDate(d: Date): string {
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });
}

function formatTime(hours: number, minutes: number): string {
  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function DatePicker({
  id,
  label,
  mode = 'date',
  value,
  defaultValue = null,
  onChange,
  placeholder,
  helperText,
  error = false,
  errorMessage,
  disabled = false,
  clearable = true,
  required = false,
  size = 'md',
  minDate,
  maxDate,
  className,
}: DatePickerProps) {
  const generatedId = useId();
  const pickerId = id ?? generatedId;
  const containerRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<Date | DateRangeValue | string | null>(
    defaultValue
  );
  const currentValue = value !== undefined ? value : internalValue;

  const [today, setToday] = useState(() => new Date(2026, 0, 1));
  useEffect(() => {
    setToday(new Date());
  }, []);
  const initialDate =
    currentValue instanceof Date
      ? currentValue
      : currentValue && typeof currentValue === 'object' && 'start' in currentValue && currentValue.start
        ? currentValue.start
        : today;

  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const [hours, setHours] = useState(
    currentValue instanceof Date ? currentValue.getHours() : 9
  );
  const [minutes, setMinutes] = useState(
    currentValue instanceof Date ? currentValue.getMinutes() : 0
  );

  useClickOutside(containerRef, () => setIsOpen(false), isOpen);

  const hasError = Boolean(error || errorMessage);

  const updateValue = (next: Date | DateRangeValue | string | null) => {
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  };

  const calendarDays = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

    const cells: { date: Date; outside: boolean }[] = [];

    for (let i = firstDay - 1; i >= 0; i--) {
      cells.push({
        date: new Date(viewYear, viewMonth - 1, prevMonthDays - i),
        outside: true,
      });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({
        date: new Date(viewYear, viewMonth, d),
        outside: false,
      });
    }

    while (cells.length < 42) {
      const nextDay = cells.length - (firstDay + daysInMonth) + 1;
      cells.push({
        date: new Date(viewYear, viewMonth + 1, nextDay),
        outside: true,
      });
    }

    return cells;
  }, [viewYear, viewMonth]);

  const handleSelectDay = (day: Date) => {
    if (mode === 'date') {
      updateValue(day);
      setIsOpen(false);
    } else if (mode === 'datetime') {
      const next = new Date(day);
      next.setHours(hours, minutes, 0, 0);
      updateValue(next);
    } else if (mode === 'range') {
      const range =
        currentValue && typeof currentValue === 'object' && 'start' in currentValue
          ? currentValue
          : { start: null, end: null };

      if (!range.start || (range.start && range.end)) {
        updateValue({ start: day, end: null });
      } else if (day < range.start) {
        updateValue({ start: day, end: range.start });
      } else {
        updateValue({ start: range.start, end: day });
        setIsOpen(false);
      }
    }
  };

  const handleTimeChange = (nextHours: number, nextMinutes: number) => {
    setHours(nextHours);
    setMinutes(nextMinutes);

    if (mode === 'time') {
      updateValue(formatTime(nextHours, nextMinutes));
    } else if (mode === 'datetime') {
      const base = currentValue instanceof Date ? new Date(currentValue) : new Date();
      base.setHours(nextHours, nextMinutes, 0, 0);
      updateValue(base);
    }
  };

  const isDayDisabled = (d: Date) => {
    if (minDate && d < new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate())) {
      return true;
    }
    if (maxDate && d > new Date(maxDate.getFullYear(), maxDate.getMonth(), maxDate.getDate())) {
      return true;
    }
    return false;
  };

  const displayValue = useMemo(() => {
    if (!currentValue) return '';
    if (mode === 'time' && typeof currentValue === 'string') return currentValue;
    if (currentValue instanceof Date) {
      return mode === 'datetime'
        ? `${formatDate(currentValue)} ${formatTime(
            currentValue.getHours(),
            currentValue.getMinutes()
          )}`
        : formatDate(currentValue);
    }
    if (typeof currentValue === 'object' && 'start' in currentValue) {
      if (currentValue.start && currentValue.end) {
        return `${formatDate(currentValue.start)} → ${formatDate(currentValue.end)}`;
      }
      if (currentValue.start) {
        return `${formatDate(currentValue.start)} → ...`;
      }
    }
    return '';
  }, [currentValue, mode]);

  const defaultPlaceholder =
    placeholder ??
    (mode === 'range'
      ? 'Select date range...'
      : mode === 'time'
        ? 'Select time...'
        : mode === 'datetime'
          ? 'Select date & time...'
          : 'Select date...');

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div ref={containerRef} className={cn('nova-datepicker', className)}>
      {label && (
        <label htmlFor={pickerId} className="nova-datepicker__label">
          <span>{label}</span>
          {required && <span className="nova-datepicker__required">*</span>}
        </label>
      )}

      <div className="nova-datepicker__control">
        <button
          id={pickerId}
          type="button"
          disabled={disabled}
          aria-expanded={isOpen}
          className={cn('nova-datepicker__trigger', `nova-datepicker__trigger--${size}`, {
            'nova-datepicker__trigger--open': isOpen,
            'nova-datepicker__trigger--error': hasError,
          })}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="nova-datepicker__display">
            {mode === 'time' ? <FiClock size={15} /> : <FiCalendar size={15} />}
            {displayValue ? (
              <span>{displayValue}</span>
            ) : (
              <span className="nova-datepicker__placeholder">{defaultPlaceholder}</span>
            )}
          </span>

          <span className="nova-datepicker__icons">
            {clearable && displayValue && !disabled && (
              <span
                role="button"
                tabIndex={0}
                aria-label="Clear date"
                className="nova-datepicker__clear"
                onClick={(e) => {
                  e.stopPropagation();
                  updateValue(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.stopPropagation();
                    updateValue(null);
                  }
                }}
              >
                <FiX size={14} />
              </span>
            )}
          </span>
        </button>

        {isOpen && (
          <div className="nova-datepicker__popover" role="dialog" aria-label="Date picker">
            {mode !== 'time' && (
              <>
                <div className="nova-datepicker__cal-header">
                  <button
                    type="button"
                    className="nova-datepicker__nav-btn"
                    aria-label="Previous month"
                    onClick={goPrevMonth}
                  >
                    <FiChevronLeft size={16} />
                  </button>
                  <span className="nova-datepicker__month-label">
                    {MONTHS[viewMonth]} {viewYear}
                  </span>
                  <button
                    type="button"
                    className="nova-datepicker__nav-btn"
                    aria-label="Next month"
                    onClick={goNextMonth}
                  >
                    <FiChevronRight size={16} />
                  </button>
                </div>

                <div className="nova-datepicker__weekdays">
                  {WEEKDAYS.map((day) => (
                    <span key={day}>{day}</span>
                  ))}
                </div>

                <div className="nova-datepicker__days">
                  {calendarDays.map(({ date, outside }) => {
                    const range =
                      mode === 'range' &&
                      currentValue &&
                      typeof currentValue === 'object' &&
                      'start' in currentValue
                        ? currentValue
                        : null;

                    const isSelected =
                      currentValue instanceof Date
                        ? isSameDay(date, currentValue)
                        : Boolean(
                            range &&
                              (isSameDay(date, range.start) || isSameDay(date, range.end))
                          );

                    const inRange = Boolean(
                      range?.start &&
                        range?.end &&
                        date > range.start &&
                        date < range.end
                    );

                    return (
                      <button
                        key={date.toISOString()}
                        type="button"
                        disabled={isDayDisabled(date)}
                        className={cn('nova-datepicker__day', {
                          'nova-datepicker__day--outside': outside,
                          'nova-datepicker__day--today': isSameDay(date, today),
                          'nova-datepicker__day--selected': isSelected,
                          'nova-datepicker__day--in-range': inRange,
                        })}
                        onClick={() => handleSelectDay(date)}
                      >
                        {date.getDate()}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {(mode === 'time' || mode === 'datetime') && (
              <div
                className={cn('nova-datepicker__time-section', {
                  'nova-datepicker__time-section--standalone': mode === 'time',
                })}
              >
                <select
                  aria-label="Hour"
                  className="nova-datepicker__time-select"
                  value={hours}
                  onChange={(e) => handleTimeChange(Number(e.target.value), minutes)}
                >
                  {Array.from({ length: 24 }, (_, h) => (
                    <option key={h} value={h}>
                      {String(h).padStart(2, '0')} hr
                    </option>
                  ))}
                </select>
                <span>:</span>
                <select
                  aria-label="Minute"
                  className="nova-datepicker__time-select"
                  value={minutes}
                  onChange={(e) => handleTimeChange(hours, Number(e.target.value))}
                >
                  {Array.from({ length: 12 }, (_, idx) => idx * 5).map((m) => (
                    <option key={m} value={m}>
                      {String(m).padStart(2, '0')} min
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="nova-datepicker__footer">
              <Button
                size="sm"
                variant="text"
                onClick={() => {
                  const now = new Date();
                  setViewYear(now.getFullYear());
                  setViewMonth(now.getMonth());
                  if (mode === 'date') {
                    updateValue(now);
                    setIsOpen(false);
                  } else if (mode === 'time') {
                    handleTimeChange(now.getHours(), Math.floor(now.getMinutes() / 5) * 5);
                  } else if (mode === 'datetime') {
                    updateValue(now);
                  }
                }}
              >
                {mode === 'time' ? 'Now' : 'Today'}
              </Button>
              <Button size="sm" variant="primary" onClick={() => setIsOpen(false)}>
                Done
              </Button>
            </div>
          </div>
        )}
      </div>

      {(errorMessage || helperText) && (
        <span
          className={cn('nova-datepicker__helper', {
            'nova-datepicker__helper--error': hasError,
          })}
        >
          {errorMessage ?? helperText}
        </span>
      )}
    </div>
  );
}

export function DateRangePicker(props: Omit<DatePickerProps, 'mode'>) {
  return <DatePicker {...props} mode="range" />;
}

export function TimePicker(props: Omit<DatePickerProps, 'mode'>) {
  return <DatePicker {...props} mode="time" />;
}

export function DateTimePicker(props: Omit<DatePickerProps, 'mode'>) {
  return <DatePicker {...props} mode="datetime" />;
}
