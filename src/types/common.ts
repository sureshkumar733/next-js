export type NovaColorVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'danger'
  | 'warning'
  | 'info';

export type NovaSize = 'sm' | 'md' | 'lg';

export type ThemeMode = 'light' | 'dark';

export interface SelectOption<TValue = string> {
  label: string;
  value: TValue;
  description?: string;
  disabled?: boolean;
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}
