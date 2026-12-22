import type { NovaSize } from '@/types/common';

export type DatePickerMode = 'date' | 'range' | 'time' | 'datetime';

export interface DateRangeValue {
  start: Date | null;
  end: Date | null;
}

export interface DatePickerProps {
  id?: string;
  label?: string;
  mode?: DatePickerMode;
  value?: Date | DateRangeValue | string | null;
  defaultValue?: Date | DateRangeValue | string | null;
  onChange?: (value: Date | DateRangeValue | string | null) => void;
  placeholder?: string;
  helperText?: string;
  error?: boolean;
  errorMessage?: string;
  disabled?: boolean;
  clearable?: boolean;
  required?: boolean;
  size?: NovaSize;
  minDate?: Date;
  maxDate?: Date;
  className?: string;
}
