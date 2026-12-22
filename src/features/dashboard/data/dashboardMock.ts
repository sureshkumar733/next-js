export interface ActivityRecord {
  id: string;
  user: string;
  email: string;
  action: string;
  module: string;
  status: 'Completed' | 'Pending' | 'Failed';
  timestamp: string;
  amount: string;
}

export const REVENUE_CHART_DATA = [
  { month: 'Jan', revenue: 42, target: 38 },
  { month: 'Feb', revenue: 54, target: 45 },
  { month: 'Mar', revenue: 48, target: 50 },
  { month: 'Apr', revenue: 67, target: 55 },
  { month: 'May', revenue: 73, target: 62 },
  { month: 'Jun', revenue: 64, target: 65 },
  { month: 'Jul', revenue: 84, target: 70 },
  { month: 'Aug', revenue: 91, target: 78 },
];

export const RECENT_ACTIVITIES: ActivityRecord[] = [
  {
    id: 'ACT-1041',
    user: 'Elena Rostova',
    email: 'elena.r@novacorp.io',
    action: 'Upgraded Enterprise Plan',
    module: 'Billing',
    status: 'Completed',
    timestamp: '2 mins ago',
    amount: '$2,400.00',
  },
  {
    id: 'ACT-1040',
    user: 'Marcus Vance',
    email: 'm.vance@novacorp.io',
    action: 'Updated Design System Tokens',
    module: 'UI Kit',
    status: 'Completed',
    timestamp: '18 mins ago',
    amount: '—',
  },
  {
    id: 'ACT-1039',
    user: 'Sophia Chen',
    email: 'sophia.c@novacorp.io',
    action: 'Requested Audit Export',
    module: 'Reports',
    status: 'Pending',
    timestamp: '43 mins ago',
    amount: '$680.00',
  },
  {
    id: 'ACT-1038',
    user: 'Liam O’Connor',
    email: 'liam.o@novacorp.io',
    action: 'Webhook Sync Timeout',
    module: 'Integrations',
    status: 'Failed',
    timestamp: '1 hour ago',
    amount: '—',
  },
  {
    id: 'ACT-1037',
    user: 'Aria Patel',
    email: 'aria.p@novacorp.io',
    action: 'Provisioned 15 Team Seats',
    module: 'Workspace',
    status: 'Completed',
    timestamp: '3 hours ago',
    amount: '$1,125.00',
  },
  {
    id: 'ACT-1036',
    user: 'Noah Kim',
    email: 'noah.k@novacorp.io',
    action: 'Renewed Annual License',
    module: 'Billing',
    status: 'Completed',
    timestamp: '5 hours ago',
    amount: '$4,800.00',
  },
];
