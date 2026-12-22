import type { ReactNode } from 'react';
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFns,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFns,
  tableFeatures,
  type ColumnDef,
  type OnChangeFn,
  type PaginationState,
  type RowData,
  type RowSelectionState,
  type SortingState,
} from '@tanstack/react-table';

export const novaTableFeatures = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowSortingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  columnVisibilityFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns,
  sortFns,
});

export type NovaTableFeatures = typeof novaTableFeatures;
export type NovaColumnDef<TData extends RowData, TValue = unknown> = ColumnDef<
  NovaTableFeatures,
  TData,
  TValue
>;

export interface DataTableRowActions<TData> {
  onView?: (row: TData) => void;
  onEdit?: (row: TData) => void;
  onDelete?: (row: TData) => void;
  extra?: (row: TData) => ReactNode;
}

export interface DataTableProps<TData extends RowData> {
  data: TData[];
  columns: NovaColumnDef<TData, unknown>[];
  getRowId?: (row: TData, index: number) => string;

  // Search & Filtering
  searchable?: boolean;
  searchPlaceholder?: string;
  enableColumnFilters?: boolean;

  // Selection
  enableRowSelection?: boolean;
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: OnChangeFn<RowSelectionState>;
  onSelectedRowsChange?: (rows: TData[]) => void;

  // Sorting
  enableSorting?: boolean;
  sorting?: SortingState;
  onSortingChange?: OnChangeFn<SortingState>;

  // Pagination (client-side or server-side)
  enablePagination?: boolean;
  manualPagination?: boolean;
  pageCount?: number;
  totalRows?: number;
  pagination?: PaginationState;
  onPaginationChange?: OnChangeFn<PaginationState>;
  pageSizeOptions?: number[];

  // Column visibility & Export
  enableColumnVisibility?: boolean;
  enableExport?: boolean;
  exportFileName?: string;
  onExportCsv?: (rows: TData[]) => void;
  onExportExcel?: (rows: TData[]) => void;

  // Row Actions & Click
  rowActions?: DataTableRowActions<TData>;
  onRowClick?: (row: TData) => void;

  // States
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;

  // Layout
  stickyHeader?: boolean;
  maxHeight?: number | string;
  toolbarActions?: ReactNode;
  title?: string;
  className?: string;
}
