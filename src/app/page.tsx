'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  FiActivity,
  FiArrowRight,
  FiDollarSign,
  FiLayers,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi';
import { PageHeader } from '@/components/shared';
import {
  Avatar,
  Badge,
  Button,
  Card,
  DataTable,
  Progress,
  StatCard,
  useToast,
  type NovaColumnDef,
} from '@/components/ui';
import { RevenueOverviewChart } from '@/features/dashboard/components/RevenueOverviewChart';
import {
  RECENT_ACTIVITIES,
  type ActivityRecord,
} from '@/features/dashboard/data/dashboardMock';
import '@/features/dashboard/components/DashboardWidgets.scss';

export default function DashboardPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const columns = useMemo<NovaColumnDef<ActivityRecord>[]>(
    () => [
      {
        accessorKey: 'user',
        header: 'User',
        cell: ({ row }) => (
          <div className="nova-cluster">
            <Avatar name={row.original.user} size="sm" color="primary" />
            <div>
              <div style={{ fontWeight: 600 }}>{row.original.user}</div>
              <div className="nova-text-muted">{row.original.email}</div>
            </div>
          </div>
        ),
      },
      {
        accessorKey: 'action',
        header: 'Activity',
      },
      {
        accessorKey: 'module',
        header: 'Module',
        cell: ({ getValue }) => (
          <Badge variant="secondary" size="sm">
            {String(getValue())}
          </Badge>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => {
          const status = getValue() as ActivityRecord['status'];
          const variant =
            status === 'Completed'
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
        accessorKey: 'amount',
        header: 'Value',
      },
      {
        accessorKey: 'timestamp',
        header: 'Time',
      },
    ],
    []
  );

  return (
    <div className="nova-stack">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of layout architecture, design tokens, and reusable component telemetry."
        breadcrumbs={[{ label: 'Dashboard' }]}
        actions={
          <Button
            variant="primary"
            rightIcon={<FiArrowRight size={15} />}
            onClick={() => router.push('/ui-components')}
          >
            Explore Components
          </Button>
        }
      />

      <section className="nova-welcome-banner">
        <div>
          <div className="nova-welcome-banner__eyebrow">
            <Badge variant="primary" pill>
              NovaAdmin UI Framework
            </Badge>
            <Badge variant="success" appearance="outlined" pill>
              Strict TypeScript
            </Badge>
          </div>
          <h2 className="nova-welcome-banner__title">Welcome back, Alex Morgan</h2>
          <p className="nova-welcome-banner__desc">
            This modular SaaS foundation ships with light &amp; dark SCSS theme tokens,
            accessible form primitives, TanStack Router navigation, and a feature-complete
            TanStack Table wrapper.
          </p>
        </div>

        <div className="nova-welcome-banner__actions">
          <Button
            variant="outlined"
            color="primary"
            onClick={() => router.push('/forms')}
          >
            Form Elements
          </Button>
          <Button
            variant="primary"
            onClick={() => router.push('/data-table')}
          >
            DataTable Demo
          </Button>
        </div>
      </section>

      <section className="nova-grid">
        <div className="nova-col-3">
          <StatCard
            title="Monthly Revenue"
            value="$91,420"
            trend={{ value: '+18.4%', direction: 'up' }}
            subtitle="Compared to last month"
            icon={<FiDollarSign />}
            color="primary"
          />
        </div>
        <div className="nova-col-3">
          <StatCard
            title="Active Workspaces"
            value="1,284"
            trend={{ value: '+6.2%', direction: 'up' }}
            subtitle="Across 42 enterprise orgs"
            icon={<FiUsers />}
            color="success"
          />
        </div>
        <div className="nova-col-3">
          <StatCard
            title="UI Components"
            value="28+"
            trend={{ value: '100% Typed', direction: 'neutral' }}
            subtitle="Independent nova- prefix"
            icon={<FiLayers />}
            color="info"
          />
        </div>
        <div className="nova-col-3">
          <StatCard
            title="System Latency"
            value="42 ms"
            trend={{ value: '-12%', direction: 'down' }}
            subtitle="Client render budget"
            icon={<FiActivity />}
            color="warning"
          />
        </div>
      </section>

      <section className="nova-grid">
        <div className="nova-col-8">
          <Card
            title="Revenue vs Target"
            subtitle="Interactive chart placeholder using design system tokens"
            headerActions={
              <Badge variant="primary" pill>
                <FiTrendingUp size={12} /> +24% YoY
              </Badge>
            }
          >
            <RevenueOverviewChart />
          </Card>
        </div>

        <div className="nova-col-4">
          <Card
            title="Framework Coverage"
            subtitle="Module readiness & accessibility audit"
            footer={
              <Button
                variant="soft"
                color="primary"
                fullWidth
                onClick={() =>
                  showToast({
                    title: 'Audit Passed',
                    description: 'All 28 reusable UI primitives follow nova- design tokens.',
                    variant: 'success',
                  })
                }
              >
                Run UI Check
              </Button>
            }
          >
            <div className="nova-stack">
              <Progress label="Core UI Primitives" value={100} showValue color="primary" />
              <Progress label="Form & Date Pickers" value={100} showValue color="success" />
              <Progress label="TanStack DataTable" value={100} showValue color="info" />
              <Progress label="Light & Dark Theme Parity" value={100} showValue color="warning" />
            </div>
          </Card>
        </div>
      </section>

      <DataTable
        title="Recent Workspace Activity"
        data={RECENT_ACTIVITIES}
        columns={columns}
        pageSizeOptions={[5, 10]}
        enableColumnFilters={false}
        onRowClick={(row) =>
          showToast({
            title: row.action,
            description: `Triggered by ${row.user} (${row.module})`,
            variant: 'info',
          })
        }
      />
    </div>
  );
}
