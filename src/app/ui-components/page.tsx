'use client';

import { useState } from 'react';
import {
  FiBell,
  FiCheck,
  FiCopy,
  FiDownload,
  FiEdit,
  FiHelpCircle,
  FiInfo,
  FiLayers,
  FiPlus,
  FiSettings,
  FiShield,
  FiStar,
  FiTrash2,
  FiUser,
} from 'react-icons/fi';
import { PageHeader } from '@/components/shared';
import {
  Accordion,
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  Chip,
  ConfirmDialog,
  Divider,
  Drawer,
  Dropdown,
  EmptyState,
  Menu,
  Modal,
  Pagination,
  Popover,
  Progress,
  Skeleton,
  Spinner,
  StatCard,
  Switch,
  Tabs,
  Tooltip,
  useToast,
} from '@/components/ui';
import { useDisclosure } from '@/hooks';

export default function UIComponentsPage() {
  const { showToast } = useToast();
  const [btnLoading, setBtnLoading] = useState(false);
  const [cardLoading, setCardLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  const [page, setPage] = useState(3);
  const [chips, setChips] = useState(['React 19', 'TypeScript', 'SCSS Tokens', 'TanStack']);

  const modal = useDisclosure();
  const confirmDialog = useDisclosure();
  const drawerRight = useDisclosure();
  const drawerLeft = useDisclosure();

  const triggerLoading = () => {
    setBtnLoading(true);
    window.setTimeout(() => setBtnLoading(false), 1200);
  };

  return (
    <div className="nova-stack">
      <PageHeader
        title="UI Components Showcase"
        subtitle="Interactive gallery of every reusable Nova UI component, state, and design token."
        breadcrumbs={[{ label: 'UI Framework' }, { label: 'UI Components' }]}
        actions={
          <Button
            variant="primary"
            leftIcon={<FiBell size={15} />}
            onClick={() =>
              showToast({
                title: 'Toast Notification',
                description: 'Toast notifications support auto-dismiss and 6 variants.',
                variant: 'primary',
              })
            }
          >
            Trigger Toast
          </Button>
        }
      />

      {/* Buttons */}
      <Card
        title="Buttons"
        subtitle="Solid, soft, outlined, text, ghost, icon-only, loading, disabled, sizes, and full-width"
      >
        <div className="nova-stack">
          <div className="nova-cluster">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="success">Success</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="warning">Warning</Button>
            <Button variant="info">Info</Button>
          </div>

          <div className="nova-cluster">
            <Button appearance="soft" color="primary">
              Soft Primary
            </Button>
            <Button variant="outlined" color="primary">
              Outlined
            </Button>
            <Button variant="outlined" color="danger">
              Outlined Danger
            </Button>
            <Button variant="text" color="primary">
              Text Button
            </Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="primary" rounded>
              Pill Rounded
            </Button>
          </div>

          <div className="nova-cluster">
            <Button size="sm" variant="primary">
              Small
            </Button>
            <Button size="md" variant="primary">
              Medium
            </Button>
            <Button size="lg" variant="primary">
              Large
            </Button>
            <Button variant="primary" leftIcon={<FiPlus />}>
              Left Icon
            </Button>
            <Button variant="outlined" color="primary" rightIcon={<FiDownload />}>
              Right Icon
            </Button>
            <Button
              variant="primary"
              iconOnly
              aria-label="Favorite"
              onClick={() => showToast({ title: 'Starred!', variant: 'success' })}
            >
              <FiStar />
            </Button>
            <Button variant="primary" loading={btnLoading} onClick={triggerLoading}>
              {btnLoading ? 'Saving...' : 'Click to Load'}
            </Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </div>

          <Button variant="soft" color="primary" fullWidth>
            Full Width Action Button
          </Button>
        </div>
      </Card>

      {/* Cards & Stat Cards */}
      <section className="nova-grid">
        <div className="nova-col-4">
          <Card
            title="Default Card"
            subtitle="With header, actions & footer"
            headerActions={
              <Badge variant="success" pill>
                Active
              </Badge>
            }
            footer={
              <div className="nova-flex-between">
                <span className="nova-text-muted">Updated 2m ago</span>
                <Button size="sm" variant="text">
                  Details
                </Button>
              </div>
            }
          >
            Standard surface card with subtle border and elevation tokens.
          </Card>
        </div>

        <div className="nova-col-4">
          <Card variant="outlined" title="Outlined Card" subtitle="Crisp border, zero shadow">
            Ideal for dense dashboards, nested sections, and secondary panels.
          </Card>
        </div>

        <div className="nova-col-4">
          <Card
            variant="elevated"
            title="Elevated Card"
            subtitle="Toggle loading skeleton state"
            loading={cardLoading}
            headerActions={
              <Switch
                size="sm"
                checked={cardLoading}
                onChange={(e) => setCardLoading(e.target.checked)}
                label="Load"
              />
            }
          >
            Toggle the switch in the header to preview the built-in loading skeleton state.
          </Card>
        </div>
      </section>

      <section className="nova-grid">
        <div className="nova-col-6">
          <StatCard
            title="Conversion Rate"
            value="4.82%"
            trend={{ value: '+0.9%', direction: 'up' }}
            subtitle="Last 30 days"
            icon={<FiLayers />}
            color="primary"
          />
        </div>
        <div className="nova-col-6">
          <StatCard
            title="Security Incidents"
            value="0"
            trend={{ value: 'Healthy', direction: 'neutral' }}
            subtitle="All checks passing"
            icon={<FiShield />}
            color="success"
          />
        </div>
      </section>

      {/* Badges, Chips & Avatars */}
      <section className="nova-grid">
        <div className="nova-col-6">
          <Card title="Badges & Chips" subtitle="Soft, solid, outlined, dot indicators & removable chips">
            <div className="nova-stack">
              <div className="nova-cluster">
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success" dot pill>
                  Online
                </Badge>
                <Badge variant="warning" appearance="solid">
                  Pending
                </Badge>
                <Badge variant="danger" appearance="outlined" pill>
                  Critical
                </Badge>
                <Badge variant="info" size="lg">
                  Large Info
                </Badge>
              </div>

              <Divider label="Removable Chips" />

              <div className="nova-cluster">
                {chips.map((item) => (
                  <Chip
                    key={item}
                    label={item}
                    variant="primary"
                    removable
                    onRemove={() => setChips((prev) => prev.filter((c) => c !== item))}
                  />
                ))}
                {chips.length < 4 && (
                  <Button
                    size="sm"
                    variant="text"
                    onClick={() =>
                      setChips(['React 19', 'TypeScript', 'SCSS Tokens', 'TanStack'])
                    }
                  >
                    Reset chips
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </div>

        <div className="nova-col-6">
          <Card title="Avatars & Avatar Group" subtitle="Initials, status dots, shapes & sizes">
            <div className="nova-stack">
              <div className="nova-cluster">
                <Avatar name="Alex Morgan" size="sm" status="online" color="primary" />
                <Avatar name="Elena Rostova" size="md" status="away" color="success" />
                <Avatar name="Marcus Vance" size="lg" status="busy" shape="rounded" color="warning" />
                <Avatar name="Sophia Chen" size="xl" status="offline" shape="square" color="info" />
              </div>

              <Divider label="Team Group (max 3)" align="left" />

              <AvatarGroup max={3}>
                <Avatar name="Alex Morgan" color="primary" />
                <Avatar name="Elena Rostova" color="success" />
                <Avatar name="Marcus Vance" color="warning" />
                <Avatar name="Sophia Chen" color="info" />
                <Avatar name="Liam O'Connor" color="danger" />
              </AvatarGroup>
            </div>
          </Card>
        </div>
      </section>

      {/* Tabs & Accordion */}
      <section className="nova-grid">
        <div className="nova-col-6">
          <Card title="Tabs" subtitle="Underline, pills, and contained tab styles">
            <div className="nova-stack">
              <Tabs
                variant="underline"
                items={[
                  {
                    id: 'overview',
                    label: 'Overview',
                    icon: <FiInfo size={14} />,
                    content: (
                      <p className="nova-text-body">
                        Underline tabs cleanly separate top-level views with accessible ARIA roles.
                      </p>
                    ),
                  },
                  {
                    id: 'settings',
                    label: 'Settings',
                    icon: <FiSettings size={14} />,
                    badge: (
                      <Badge size="sm" variant="primary" pill>
                        3
                      </Badge>
                    ),
                    content: (
                      <p className="nova-text-body">
                        Configure theme preferences, sidebar mode, and workspace tokens.
                      </p>
                    ),
                  },
                  {
                    id: 'disabled',
                    label: 'Disabled',
                    disabled: true,
                    content: null,
                  },
                ]}
              />

              <Tabs
                variant="contained"
                items={[
                  { id: 'day', label: 'Daily', content: 'Daily metrics panel.' },
                  { id: 'week', label: 'Weekly', content: 'Weekly metrics panel.' },
                  { id: 'month', label: 'Monthly', content: 'Monthly metrics panel.' },
                ]}
              />
            </div>
          </Card>
        </div>

        <div className="nova-col-6">
          <Card title="Accordion" subtitle="Expandable sections (single or multiple mode)">
            <Accordion
              variant="separated"
              defaultExpandedIds={['a1']}
              items={[
                {
                  id: 'a1',
                  title: 'Design Token Architecture',
                  subtitle: 'CSS Variables + SCSS Maps',
                  icon: <FiLayers />,
                  content:
                    'All colors, radii, spacing, shadows, and z-index layers originate from src/styles/abstracts and theme files.',
                },
                {
                  id: 'a2',
                  title: 'Zero Class Collisions',
                  subtitle: 'Strict nova- BEM convention',
                  icon: <FiCheck />,
                  content:
                    'Every component uses dedicated nova-* selectors without global tag styling or proprietary template class names.',
                },
                {
                  id: 'a3',
                  title: 'Strict TypeScript Ready',
                  icon: <FiHelpCircle />,
                  content:
                    'All props, callbacks, and TanStack Table definitions are strongly typed with zero any types.',
                },
              ]}
            />
          </Card>
        </div>
      </section>

      {/* Alerts, Toast, Progress, Spinner, Skeleton, EmptyState */}
      <section className="nova-grid">
        <div className="nova-col-6">
          <Card title="Alerts & Toast Triggers" subtitle="Dismissible inline alerts and toast notifications">
            <div className="nova-stack">
              {showAlert && (
                <Alert
                  variant="info"
                  title="Dismissible Information"
                  dismissible
                  onDismiss={() => setShowAlert(false)}
                >
                  Click the close button to dismiss this alert, or trigger toasts below.
                </Alert>
              )}
              <Alert variant="success" appearance="soft" title="Deployment Ready">
                Theme contrast and SCSS tokens compiled with zero warnings.
              </Alert>
              <Alert variant="warning" appearance="outlined" title="Review Required">
                Check responsive breakpoints before shipping new modules.
              </Alert>

              <div className="nova-cluster">
                <Button
                  size="sm"
                  variant="success"
                  onClick={() =>
                    showToast({ title: 'Saved successfully', variant: 'success' })
                  }
                >
                  Success Toast
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() =>
                    showToast({
                      title: 'Action failed',
                      description: 'Demo error toast message.',
                      variant: 'danger',
                    })
                  }
                >
                  Error Toast
                </Button>
                <Button
                  size="sm"
                  variant="warning"
                  onClick={() =>
                    showToast({ title: 'Session expiring soon', variant: 'warning' })
                  }
                >
                  Warning Toast
                </Button>
              </div>
            </div>
          </Card>
        </div>

        <div className="nova-col-6">
          <Card title="Progress, Spinners & Skeletons" subtitle="Feedback & loading primitives">
            <div className="nova-stack">
              <Progress label="Storage Usage" value={68} showValue color="primary" />
              <Progress
                label="Upload Progress"
                value={85}
                showValue
                color="success"
                striped
                animated
                size="lg"
              />
              <Divider />
              <div className="nova-cluster">
                <Spinner size="xs" color="primary" />
                <Spinner size="sm" color="success" />
                <Spinner size="md" color="warning" />
                <Spinner size="lg" color="danger" />
              </div>
              <Divider />
              <div className="nova-cluster">
                <Skeleton variant="circle" width={40} />
                <div style={{ flex: 1 }}>
                  <Skeleton width="60%" />
                  <div style={{ height: 8 }} />
                  <Skeleton width="90%" />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Overlays, Menus, Popovers, Tooltips, Pagination & EmptyState */}
      <section className="nova-grid">
        <div className="nova-col-6">
          <Card title="Modals, Drawers, Popovers & Dropdowns" subtitle="Accessible overlay controls">
            <div className="nova-stack">
              <div className="nova-cluster">
                <Button variant="primary" onClick={modal.open}>
                  Open Modal
                </Button>
                <Button variant="danger" appearance="soft" onClick={confirmDialog.open}>
                  Confirm Dialog
                </Button>
                <Button variant="outlined" color="primary" onClick={drawerRight.open}>
                  Right Drawer
                </Button>
                <Button variant="outlined" color="secondary" onClick={drawerLeft.open}>
                  Left Drawer
                </Button>
              </div>

              <div className="nova-cluster">
                <Tooltip content="Top tooltip message" placement="top">
                  <Button variant="soft" color="info">
                    Hover Tooltip
                  </Button>
                </Tooltip>

                <Popover
                  title="Quick Summary"
                  trigger={<Button variant="outlined">Open Popover</Button>}
                  content={
                    <div>
                      Popovers close automatically on outside click and support top/bottom
                      placements.
                    </div>
                  }
                />

                <Dropdown
                  trigger={<Button variant="secondary">Dropdown Menu</Button>}
                  items={[
                    { id: 'edit', label: 'Edit Item', icon: <FiEdit size={14} /> },
                    { id: 'dup', label: 'Duplicate', icon: <FiCopy size={14} />, trailing: 'Ctrl+D' },
                    { id: 'div', divider: true },
                    { id: 'del', label: 'Delete', icon: <FiTrash2 size={14} />, danger: true },
                  ]}
                />
              </div>

              <Divider label="Standalone Menu & Pagination" align="left" />

              <div className="nova-cluster" style={{ alignItems: 'flex-start' }}>
                <Menu
                  items={[
                    { id: 'm1', label: 'Account Overview', icon: <FiUser size={15} />, active: true },
                    { id: 'm2', label: 'Preferences', icon: <FiSettings size={15} /> },
                    { id: 'm3', divider: true },
                    { id: 'm4', label: 'Disabled Action', disabled: true },
                  ]}
                />
                <Pagination currentPage={page} totalPages={12} onPageChange={setPage} />
              </div>
            </div>
          </Card>
        </div>

        <div className="nova-col-6">
          <Card title="Empty State" subtitle="Used when lists, tables, or search queries have no data">
            <EmptyState
              title="No webhooks configured"
              description="Create your first webhook endpoint to receive real-time event payloads."
              action={
                <Button
                  variant="primary"
                  leftIcon={<FiPlus />}
                  onClick={() =>
                    showToast({ title: 'Create action clicked', variant: 'info' })
                  }
                >
                  Create Webhook
                </Button>
              }
            />
          </Card>
        </div>
      </section>

      {/* Modals & Drawers */}
      <Modal
        open={modal.isOpen}
        onClose={modal.close}
        title="Create Workspace Role"
        subtitle="Modal supports sm, md, lg, xl sizes, Escape key & backdrop dismissal."
        footer={
          <>
            <Button variant="ghost" onClick={modal.close}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                modal.close();
                showToast({ title: 'Modal action confirmed', variant: 'success' });
              }}
            >
              Save Changes
            </Button>
          </>
        }
      >
        <p className="nova-text-body">
          This modal renders via a React Portal into <code>document.body</code> with body scroll
          locking and theme-aware backdrop blur.
        </p>
      </Modal>

      <ConfirmDialog
        open={confirmDialog.isOpen}
        onClose={confirmDialog.close}
        onConfirm={() => {
          confirmDialog.close();
          showToast({ title: 'Item deleted (demo)', variant: 'danger' });
        }}
        title="Delete this record?"
        description="This action cannot be undone. All associated demo metadata will be removed."
        confirmLabel="Yes, Delete"
        variant="danger"
      />

      <Drawer
        open={drawerRight.isOpen}
        onClose={drawerRight.close}
        placement="right"
        title="Inspector Drawer"
        subtitle="Right slide-over panel"
        footer={
          <Button variant="primary" onClick={drawerRight.close}>
            Done
          </Button>
        }
      >
        <p className="nova-text-body">
          Use drawers for detail inspectors, filter panels, and secondary creation workflows.
        </p>
      </Drawer>

      <Drawer
        open={drawerLeft.isOpen}
        onClose={drawerLeft.close}
        placement="left"
        size="sm"
        title="Left Navigation Drawer"
      >
        <p className="nova-text-body">Drawers support left, right, top, and bottom placements.</p>
      </Drawer>
    </div>
  );
}
