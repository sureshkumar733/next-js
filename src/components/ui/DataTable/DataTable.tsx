'use client';

import { useMemo, useRef, useState } from 'react';
import {
  useTable,
  type ColumnFiltersState,
  type ColumnVisibilityState,
  type PaginationState,
  type RowData,
  type RowSelectionState,
  type SortingState,
} from '@tanstack/react-table';
import {
  FiArrowDown,
  FiArrowUp,
  FiColumns,
  FiDownload,
  FiEdit2,
  FiEye,
  FiFilter,
  FiRefreshCw,
  FiTrash2,
} from 'react-icons/fi';
import { useClickOutside } from '@/hooks';
import { cn } from '@/utils/cn';
import { Alert } from '../Alert';
import { Button } from '../Button';
import { Checkbox } from '../Checkbox';
import { Dropdown } from '../Dropdown';
import { EmptyState } from '../EmptyState';
import { Input } from '../Input';
import { Pagination } from '../Pagination';
import { Skeleton } from '../Skeleton';
import { Tooltip } from '../Tooltip';
import {
  novaTableFeatures,
  type DataTableProps,
  type NovaColumnDef,
} from './DataTable.types';
import './DataTable.scss';

function downloadCsv<TData>(rows: TData[], filename: string) {
  if (rows.length === 0) return;
  const first = rows[0] as Record<string, unknown>;
  const keys = Object.keys(first);
  const header = keys.join(',');
  const lines = rows.map((row) =>
    keys
      .map((key) => {
        const val = (row as Record<string, unknown>)[key];
        const str = val === null || val === undefined ? '' : String(val);
        return `"${str.replace(/"/g, '""')}"`;
      })
      .join(',')
  );
  const csv = [header, ...lines].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export function DataTable<TData extends RowData>({
  data,
  columns,
  getRowId,
  searchable = true,
  searchPlaceholder = 'Search records...',
  enableColumnFilters = false,
  enableRowSelection = false,
  rowSelection: controlledSelection,
  onRowSelectionChange,
  onSelectedRowsChange,
  enableSorting = true,
  sorting: controlledSorting,
  onSortingChange,
  enablePagination = true,
  manualPagination = false,
  pageCount,
  totalRows,
  pagination: controlledPagination,
  onPaginationChange,
  pageSizeOptions = [5, 10, 20, 50],
  enableColumnVisibility = true,
  enableExport = true,
  exportFileName = 'nova-table-export',
  onExportCsv,
  onExportExcel,
  rowActions,
  onRowClick,
  loading = false,
  error = null,
  onRetry,
  emptyTitle = 'No records found',
  emptyDescription = 'Try adjusting your search or filter criteria.',
  stickyHeader = false,
  maxHeight,
  toolbarActions,
  title,
  className,
}: DataTableProps<TData>) {
  const [internalSorting, setInternalSorting] = useState<SortingState>([]);
  const [internalPagination, setInternalPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: pageSizeOptions[1] ?? pageSizeOptions[0] ?? 10,
  });
  const [internalSelection, setInternalSelection] = useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = useState('');
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({});
  const [showColumnFilterRow, setShowColumnFilterRow] = useState(false);
  const [colMenuOpen, setColMenuOpen] = useState(false);

  const colMenuRef = useRef<HTMLDivElement>(null);
  useClickOutside(colMenuRef, () => setColMenuOpen(false), colMenuOpen);

  const sorting = controlledSorting ?? internalSorting;
  const pagination = controlledPagination ?? internalPagination;
  const rowSelection = controlledSelection ?? internalSelection;

  const enhancedColumns = useMemo<NovaColumnDef<TData, unknown>[]>(() => {
    const cols: NovaColumnDef<TData, unknown>[] = [];

    if (enableRowSelection) {
      cols.push({
        id: '__select__',
        enableSorting: false,
        enableColumnFilter: false,
        enableHiding: false,
        header: ({ table }) => (
          <Checkbox
            aria-label="Select all rows"
            checked={table.getIsAllPageRowsSelected()}
            indeterminate={table.getIsSomePageRowsSelected()}
            onChange={table.getToggleAllPageRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <div onClick={(e) => e.stopPropagation()}>
            <Checkbox
              aria-label="Select row"
              checked={row.getIsSelected()}
              disabled={!row.getCanSelect()}
              onChange={row.getToggleSelectedHandler()}
            />
          </div>
        ),
      });
    }

    cols.push(...columns);

    if (rowActions) {
      cols.push({
        id: '__actions__',
        header: 'Actions',
        enableSorting: false,
        enableColumnFilter: false,
        enableHiding: false,
        cell: ({ row }) => (
          <div className="nova-table__actions" onClick={(e) => e.stopPropagation()}>
            {rowActions.onView && (
              <Tooltip content="View details">
                <Button
                  size="sm"
                  variant="ghost"
                  iconOnly
                  aria-label="View row"
                  onClick={() => rowActions.onView?.(row.original)}
                >
                  <FiEye size={15} />
                </Button>
              </Tooltip>
            )}
            {rowActions.onEdit && (
              <Tooltip content="Edit">
                <Button
                  size="sm"
                  variant="ghost"
                  iconOnly
                  aria-label="Edit row"
                  onClick={() => rowActions.onEdit?.(row.original)}
                >
                  <FiEdit2 size={15} />
                </Button>
              </Tooltip>
            )}
            {rowActions.onDelete && (
              <Tooltip content="Delete">
                <Button
                  size="sm"
                  variant="ghost"
                  color="danger"
                  iconOnly
                  aria-label="Delete row"
                  onClick={() => rowActions.onDelete?.(row.original)}
                >
                  <FiTrash2 size={15} />
                </Button>
              </Tooltip>
            )}
            {rowActions.extra?.(row.original)}
          </div>
        ),
      });
    }

    return cols;
  }, [columns, enableRowSelection, rowActions]);

  const table = useTable({
    features: novaTableFeatures,
    data,
    columns: enhancedColumns,
    getRowId,
    state: {
      sorting,
      pagination,
      rowSelection,
      globalFilter,
      columnFilters,
      columnVisibility,
    },
    enableSorting,
    enableRowSelection,
    manualPagination,
    pageCount: manualPagination ? pageCount : undefined,
    onSortingChange: onSortingChange ?? setInternalSorting,
    onPaginationChange: onPaginationChange ?? setInternalPagination,
    onRowSelectionChange: (updater) => {
      const next = typeof updater === 'function' ? updater(rowSelection) : updater;
      if (onRowSelectionChange) {
        onRowSelectionChange(next);
      } else {
        setInternalSelection(next);
      }
      if (onSelectedRowsChange) {
        const selected = data.filter((_, idx) => Boolean(next[String(idx)]));
        onSelectedRowsChange(selected);
      }
    },
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
  });

  const rows = table.getRowModel().rows;
  const currentPage = pagination.pageIndex + 1;
  const computedPageCount = manualPagination
    ? pageCount ?? 1
    : Math.max(1, table.getPageCount());
  const resolvedTotal = totalRows ?? table.getFilteredRowModel().rows.length;
  const selectedCount = Object.values(rowSelection).filter(Boolean).length;

  const handleCsvExport = () => {
    const targetRows = table.getFilteredRowModel().rows.map((r) => r.original);
    if (onExportCsv) {
      onExportCsv(targetRows);
    } else {
      downloadCsv(targetRows, exportFileName);
    }
  };

  const handleExcelExport = () => {
    const targetRows = table.getFilteredRowModel().rows.map((r) => r.original);
    if (onExportExcel) {
      onExportExcel(targetRows);
    } else {
      downloadCsv(targetRows, `${exportFileName}-excel`);
    }
  };

  return (
    <div className={cn('nova-datatable', className)}>
      <div className="nova-datatable__toolbar">
        <div className="nova-datatable__toolbar-left">
          {title && <h3 className="nova-datatable__title">{title}</h3>}
          {searchable && (
            <div className="nova-datatable__search">
              <Input
                type="search"
                size="sm"
                placeholder={searchPlaceholder}
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
                onClear={() => setGlobalFilter('')}
              />
            </div>
          )}
          {selectedCount > 0 && (
            <span className="nova-text-muted">{selectedCount} selected</span>
          )}
        </div>

        <div className="nova-datatable__toolbar-right">
          {toolbarActions}

          {enableColumnFilters && (
            <Button
              size="sm"
              variant={showColumnFilterRow ? 'soft' : 'outlined'}
              color={showColumnFilterRow ? 'primary' : 'secondary'}
              leftIcon={<FiFilter size={14} />}
              onClick={() => setShowColumnFilterRow((prev) => !prev)}
            >
              Filters
            </Button>
          )}

          {enableColumnVisibility && (
            <div ref={colMenuRef} className="nova-datatable__col-vis-wrap">
              <Button
                size="sm"
                variant="outlined"
                color="secondary"
                leftIcon={<FiColumns size={14} />}
                onClick={() => setColMenuOpen((prev) => !prev)}
              >
                Columns
              </Button>
              {colMenuOpen && (
                <div className="nova-datatable__col-vis-menu">
                  <div className="nova-datatable__col-vis-title">Toggle Columns</div>
                  {table
                    .getAllLeafColumns()
                    .filter((col) => col.getCanHide())
                    .map((col) => (
                      <div key={col.id} className="nova-datatable__col-vis-item">
                        <Checkbox
                          size="sm"
                          label={
                            typeof col.columnDef.header === 'string'
                              ? col.columnDef.header
                              : col.id
                          }
                          checked={col.getIsVisible()}
                          onChange={col.getToggleVisibilityHandler()}
                        />
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}

          {enableExport && (
            <Dropdown
              align="right"
              trigger={
                <Button
                  size="sm"
                  variant="outlined"
                  color="secondary"
                  leftIcon={<FiDownload size={14} />}
                >
                  Export
                </Button>
              }
              items={[
                {
                  id: 'export-csv',
                  label: 'Export as CSV',
                  icon: <FiDownload size={14} />,
                  onClick: handleCsvExport,
                },
                {
                  id: 'export-excel',
                  label: 'Export as Excel (.xlsx)',
                  icon: <FiDownload size={14} />,
                  onClick: handleExcelExport,
                },
              ]}
            />
          )}
        </div>
      </div>

      {loading && <div className="nova-datatable__loading-bar" aria-label="Loading table data" />}

      <div
        className="nova-datatable__scroll"
        style={maxHeight ? { maxHeight } : undefined}
      >
        <table className="nova-table">
          <thead
            className={cn('nova-table__head', {
              'nova-table__head--sticky': stickyHeader,
            })}
          >
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  const sorted = header.column.getIsSorted();
                  return (
                    <th key={header.id} className="nova-table__th">
                      {header.isPlaceholder ? null : (
                        <div
                          className={cn('nova-table__th-content', {
                            'nova-table__th-content--sortable': canSort,
                          })}
                          onClick={
                            canSort ? header.column.getToggleSortingHandler() : undefined
                          }
                        >
                          <table.FlexRender header={header} />
                          {canSort && (
                            <span
                              className={cn('nova-table__sort-icon', {
                                'nova-table__sort-icon--active': Boolean(sorted),
                              })}
                            >
                              {sorted === 'asc' ? (
                                <FiArrowUp size={13} />
                              ) : sorted === 'desc' ? (
                                <FiArrowDown size={13} />
                              ) : null}
                            </span>
                          )}
                        </div>
                      )}

                      {showColumnFilterRow && header.column.getCanFilter() && (
                        <div className="nova-table__col-filter">
                          <input
                            type="text"
                            placeholder="Filter..."
                            value={(header.column.getFilterValue() as string) ?? ''}
                            onChange={(e) => header.column.setFilterValue(e.target.value)}
                          />
                        </div>
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>

          <tbody>
            {error ? (
              <tr>
                <td colSpan={enhancedColumns.length} className="nova-table__state-cell">
                  <Alert
                    variant="danger"
                    title="Unable to load table data"
                    className="nova-w-full"
                  >
                    <div className="nova-flex-between">
                      <span>{error}</span>
                      {onRetry && (
                        <Button
                          size="sm"
                          variant="danger"
                          leftIcon={<FiRefreshCw size={14} />}
                          onClick={onRetry}
                        >
                          Retry
                        </Button>
                      )}
                    </div>
                  </Alert>
                </td>
              </tr>
            ) : loading && rows.length === 0 ? (
              Array.from({ length: 5 }, (_, rowIdx) => (
                <tr key={`skeleton-${rowIdx}`} className="nova-table__row">
                  {enhancedColumns.map((_, colIdx) => (
                    <td key={`skeleton-${rowIdx}-${colIdx}`} className="nova-table__td">
                      <Skeleton height={16} />
                    </td>
                  ))}
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={enhancedColumns.length} className="nova-table__state-cell">
                  <EmptyState title={emptyTitle} description={emptyDescription} />
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => onRowClick?.(row.original)}
                  className={cn('nova-table__row', {
                    'nova-table__row--selected': row.getIsSelected(),
                    'nova-table__row--clickable': Boolean(onRowClick),
                  })}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="nova-table__td">
                      <table.FlexRender cell={cell} />
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {enablePagination && (
        <div className="nova-datatable__footer">
          <div className="nova-datatable__page-meta">
            <span>
              Showing {rows.length === 0 ? 0 : pagination.pageIndex * pagination.pageSize + 1}–
              {Math.min((pagination.pageIndex + 1) * pagination.pageSize, resolvedTotal)} of{' '}
              {resolvedTotal}
            </span>
            <label className="nova-flex-center">
              <span>Rows:</span>
              <select
                aria-label="Rows per page"
                className="nova-datatable__page-size"
                value={pagination.pageSize}
                onChange={(e) => {
                  table.setPageSize(Number(e.target.value));
                }}
              >
                {pageSizeOptions.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <Pagination
            size="sm"
            currentPage={currentPage}
            totalPages={computedPageCount}
            onPageChange={(nextPage) => table.setPageIndex(nextPage - 1)}
          />
        </div>
      )}
    </div>
  );
}
