'use client';

import { useMemo, useState } from 'react';
import type { PaginationState } from '@tanstack/react-table';
import { FiPlus, FiRefreshCw } from 'react-icons/fi';
import { PageHeader } from '@/components/shared';
import {
  Avatar,
  Badge,
  Button,
  Card,
  ConfirmDialog,
  DataTable,
  Modal,
  Progress,
  Switch,
  useToast,
  type NovaColumnDef,
} from '@/components/ui';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'Active' | 'Pending' | 'Suspended';
  completion: number;
  joinedAt: string;
}

const INITIAL_MEMBERS: TeamMember[] = [
  {
    id: 'USR-001',
    name: 'Elena Rostova',
    email: 'elena.rostova@novacorp.io',
    role: 'Lead Architect',
    department: 'Engineering',
    status: 'Active',
    completion: 92,
    joinedAt: '2024-02-14',
  },
  {
    id: 'USR-002',
    name: 'Marcus Vance',
    email: 'marcus.vance@novacorp.io',
    role: 'Staff Designer',
    department: 'Design System',
    status: 'Active',
    completion: 88,
    joinedAt: '2024-05-03',
  },
  {
    id: 'USR-003',
    name: 'Sophia Chen',
    email: 'sophia.chen@novacorp.io',
    role: 'Product Manager',
    department: 'Product',
    status: 'Pending',
    completion: 64,
    joinedAt: '2025-01-19',
  },
  {
    id: 'USR-004',
    name: 'Liam O’Connor',
    email: 'liam.oconnor@novacorp.io',
    role: 'Security Engineer',
    department: 'Platform',
    status: 'Active',
    completion: 97,
    joinedAt: '2023-11-08',
  },
  {
    id: 'USR-005',
    name: 'Aria Patel',
    email: 'aria.patel@novacorp.io',
    role: 'Frontend Lead',
    department: 'Engineering',
    status: 'Active',
    completion: 81,
    joinedAt: '2024-08-27',
  },
  {
    id: 'USR-006',
    name: 'Noah Kim',
    email: 'noah.kim@novacorp.io',
    role: 'QA Automation',
    department: 'Quality',
    status: 'Suspended',
    completion: 42,
    joinedAt: '2024-03-11',
  },
  {
    id: 'USR-007',
    name: 'Clara Johansson',
    email: 'clara.j@novacorp.io',
    role: 'UX Researcher',
    department: 'Design System',
    status: 'Active',
    completion: 76,
    joinedAt: '2025-02-02',
  },
  {
    id: 'USR-008',
    name: 'Mateo Silva',
    email: 'mateo.silva@novacorp.io',
    role: 'DevOps Engineer',
    department: 'Platform',
    status: 'Pending',
    completion: 55,
    joinedAt: '2025-04-16',
  },
  {
    id: 'USR-009',
    name: 'Hannah Brooks',
    email: 'hannah.b@novacorp.io',
    role: 'Data Analyst',
    department: 'Analytics',
    status: 'Active',
    completion: 90,
    joinedAt: '2024-06-21',
  },
  {
    id: 'USR-010',
    name: 'Devon Brooks',
    email: 'devon.b@novacorp.io',
    role: 'Solutions Architect',
    department: 'Customer Success',
    status: 'Active',
    completion: 84,
    joinedAt: '2024-09-10',
  },
  {
    id: 'USR-011',
    name: 'Priya Nair',
    email: 'priya.nair@novacorp.io',
    role: 'Release Manager',
    department: 'Operations',
    status: 'Active',
    completion: 95,
    joinedAt: '2023-12-01',
  },
  {
    id: 'USR-012',
    name: 'Lucas Meyer',
    email: 'lucas.meyer@novacorp.io',
    role: 'Technical Writer',
    department: 'Documentation',
    status: 'Pending',
    completion: 70,
    joinedAt: '2025-03-04',
  },
];

export default function DataTableDemoPage() {
  const { showToast } = useToast();
  const [members, setMembers] = useState<TeamMember[]>(INITIAL_MEMBERS);
  const [loading, setLoading] = useState(false);
  const [simulateError, setSimulateError] = useState(false);
  const [simulateEmpty, setSimulateEmpty] = useState(false);
  const [stickyHeader, setStickyHeader] = useState(true);
  const [serverMode, setServerMode] = useState(false);
  const [serverPagination, setServerPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  });

  const [viewingMember, setViewingMember] = useState<TeamMember | null>(null);
  const [deletingMember, setDeletingMember] = useState<TeamMember | null>(null);

  const columns = useMemo<NovaColumnDef<TeamMember>[]>(
    () => [
      {
        accessorKey: 'id',
        header: () => <span>ID</span>,
        cell: ({ getValue }) => (
          <span className="nova-text-mono">{String(getValue())}</span>
        ),
      },
      {
        accessorKey: 'name',
        header: 'Member',
        cell: ({ row }) => (
          <div className="nova-cluster">
            <Avatar name={row.original.name} size="sm" color="primary" />
            <div>
              <div style={{ fontWeight: 600 }}>{row.original.name}</div>
              <div className="nova-text-muted">{row.original.email}</div>
            </div>
          </div>
        ),
      },
      {
        accessorKey: 'role',
        header: 'Role',
      },
      {
        accessorKey: 'department',
        header: 'Department',
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => {
          const status = getValue() as TeamMember['status'];
          const variant =
            status === 'Active'
              ? 'success'
              : status === 'Pending'
                ? 'warning'
                : 'danger';
          return (
            <Badge variant={variant} dot pill>
              {status}
            </Badge>
          );
        },
      },
      {
        accessorKey: 'completion',
        header: 'Onboarding',
        cell: ({ getValue }) => {
          const val = Number(getValue());
          return (
            <div style={{ minWidth: 120 }}>
              <Progress
                value={val}
                size="sm"
                showValue
                color={val >= 80 ? 'success' : val >= 60 ? 'primary' : 'warning'}
              />
            </div>
          );
        },
      },
      {
        accessorKey: 'joinedAt',
        header: 'Joined Date',
      },
    ],
    []
  );

  const displayedData = useMemo(() => {
    if (simulateEmpty) return [];
    if (serverMode) {
      const start = serverPagination.pageIndex * serverPagination.pageSize;
      return members.slice(start, start + serverPagination.pageSize);
    }
    return members;
  }, [members, serverMode, serverPagination, simulateEmpty]);

  return (
    <div className="nova-stack">
      <PageHeader
        title="Data Table Demo"
        subtitle="Powered by TanStack Table with sorting, filtering, selection, column visibility, export & server-side mode."
        breadcrumbs={[{ label: 'UI Framework' }, { label: 'Data Table' }]}
        actions={
          <Button
            variant="primary"
            leftIcon={<FiPlus size={15} />}
            onClick={() => {
              setMembers(INITIAL_MEMBERS);
              setSimulateEmpty(false);
              setSimulateError(false);
              showToast({ title: 'Demo dataset restored', variant: 'info' });
            }}
          >
            Reset Dataset
          </Button>
        }
      />

      <Card title="Interactive Table Controls" subtitle="Toggle DataTable states & modes live">
        <div className="nova-cluster">
          <Switch
            label="Loading State"
            checked={loading}
            onChange={(e) => setLoading(e.target.checked)}
          />
          <Switch
            label="Empty State"
            checked={simulateEmpty}
            onChange={(e) => setSimulateEmpty(e.target.checked)}
          />
          <Switch
            label="Error State"
            checked={simulateError}
            onChange={(e) => setSimulateError(e.target.checked)}
          />
          <Switch
            label="Sticky Header"
            checked={stickyHeader}
            onChange={(e) => setStickyHeader(e.target.checked)}
          />
          <Switch
            label="Server-Side Pagination Props"
            checked={serverMode}
            onChange={(e) => setServerMode(e.target.checked)}
          />
        </div>
      </Card>

      <DataTable
        title="Team Directory"
        data={displayedData}
        columns={columns}
        getRowId={(row) => row.id}
        enableRowSelection
        enableColumnFilters
        enableColumnVisibility
        enableExport
        stickyHeader={stickyHeader}
        maxHeight={stickyHeader ? 460 : undefined}
        loading={loading}
        error={simulateError ? 'Simulated network error while fetching directory records.' : null}
        onRetry={() => setSimulateError(false)}
        manualPagination={serverMode}
        pagination={serverMode ? serverPagination : undefined}
        onPaginationChange={serverMode ? setServerPagination : undefined}
        totalRows={serverMode ? members.length : undefined}
        pageCount={
          serverMode ? Math.ceil(members.length / serverPagination.pageSize) : undefined
        }
        onExportExcel={(rows) =>
          showToast({
            title: 'Excel Export Triggered',
            description: `Prepared ${rows.length} rows for .xlsx export placeholder.`,
            variant: 'success',
          })
        }
        onRowClick={(row) =>
          showToast({
            title: `Selected ${row.name}`,
            description: `${row.role} • ${row.department}`,
            variant: 'info',
          })
        }
        rowActions={{
          onView: (row) => setViewingMember(row),
          onEdit: (row) =>
            showToast({
              title: `Edit ${row.name}`,
              description: 'Open an edit form drawer or modal in your module.',
              variant: 'primary',
            }),
          onDelete: (row) => setDeletingMember(row),
        }}
        toolbarActions={
          <Button
            size="sm"
            variant="ghost"
            iconOnly
            aria-label="Refresh table"
            onClick={() => {
              setLoading(true);
              window.setTimeout(() => setLoading(false), 600);
            }}
          >
            <FiRefreshCw size={14} />
          </Button>
        }
      />

      <Modal
        open={Boolean(viewingMember)}
        onClose={() => setViewingMember(null)}
        title={viewingMember?.name}
        subtitle={viewingMember?.email}
        footer={
          <Button variant="primary" onClick={() => setViewingMember(null)}>
            Close
          </Button>
        }
      >
        {viewingMember && (
          <div className="nova-stack">
            <div className="nova-flex-between">
              <span className="nova-text-muted">Member ID</span>
              <strong className="nova-text-mono">{viewingMember.id}</strong>
            </div>
            <div className="nova-flex-between">
              <span className="nova-text-muted">Role</span>
              <strong>{viewingMember.role}</strong>
            </div>
            <div className="nova-flex-between">
              <span className="nova-text-muted">Department</span>
              <strong>{viewingMember.department}</strong>
            </div>
            <div className="nova-flex-between">
              <span className="nova-text-muted">Joined</span>
              <strong>{viewingMember.joinedAt}</strong>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deletingMember)}
        onClose={() => setDeletingMember(null)}
        onConfirm={() => {
          if (!deletingMember) return;
          setMembers((prev) => prev.filter((m) => m.id !== deletingMember.id));
          showToast({
            title: 'Member removed',
            description: `${deletingMember.name} removed from demo dataset.`,
            variant: 'danger',
          });
          setDeletingMember(null);
        }}
        title={`Remove ${deletingMember?.name ?? 'member'}?`}
        description="This removes the row from the local demo state."
        confirmLabel="Remove"
        variant="danger"
      />
    </div>
  );
}
