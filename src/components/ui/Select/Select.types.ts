import type { NovaSize, SelectOption } from '@/types/common';

export interface SelectProps<TValue = string> {
  id?: string;
  label?: string;
  options: SelectOption<TValue>[];
  value?: TValue | TValue[];
  defaultValue?: TValue | TValue[];
  onChange?: (value: TValue | TValue[]) => void;
  placeholder?: string;
  multiple?: boolean;
  searchable?: boolean;
  clearable?: boolean;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  helperText?: string;
  required?: boolean;
  size?: NovaSize;
  fullWidth?: boolean;
  noOptionsText?: string;
  className?: string;
}

export interface AutocompleteProps {
  id?: string;
  label?: string;
  options: SelectOption<string>[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, option?: SelectOption<string>) => void;
  onInputChange?: (query: string) => void;
  placeholder?: string;
  clearable?: boolean;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  helperText?: string;
  required?: boolean;
  size?: NovaSize;
  fullWidth?: boolean;
  noOptionsText?: string;
  className?: string;
}
