import {
  FiCheckSquare,
  FiGrid,
  FiHome,
  FiLayers,
  FiUsers,
} from 'react-icons/fi';
import type { NavSection, RouteMeta } from '@/types/layout';

export const NAV_SECTIONS: NavSection[] = [
  {
    id: 'overview',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        href: '/',
        icon: <FiHome size={18} />,
        badge: 'New',
      },
    ],
  },
  {
    id: 'workspace',
    title: 'Workspace',
    items: [
      {
        id: 'attendance-group',
        label: 'Attendance',
        icon: <FiUsers size={18} />,
        children: [
          {
            id: 'daily-overview',
            label: 'Daily Overview',
            href: '/',
            icon: <FiCheckSquare size={16} />,
          },
        ],
      },
    ],
  },
  {
    id: 'framework',
    title: 'UI Framework',
    items: [
      {
        id: 'ui-group',
        label: 'Bootstrap Base UI',
        icon: <FiLayers size={18} />,
        children: [
          {
            id: 'ui-elements',
            label: 'Basic Elements',
            href: '/ui-elements',
            icon: <FiGrid size={16} />,
          },
        ],
      },
    ],
  },
];

export const ROUTE_META_MAP: Record<string, RouteMeta> = {
  '/': {
    title: 'Dashboard',
    breadcrumbs: [{ label: 'Dashboard' }],
  },
  '/ui-elements': {
    title: 'Bootstrap Base UI',
    breadcrumbs: [{ label: 'UI Framework' }, { label: 'Basic Elements' }],
  },
};

export const QUICK_SEARCH_PAGES = [
  { label: 'Dashboard Overview', href: '/', category: 'Overview' },
  { label: 'Bootstrap Base UI Elements', href: '/ui-elements', category: 'UI Framework' },
];
