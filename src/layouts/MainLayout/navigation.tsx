import {
  FiCheckSquare,
  FiGrid,
  FiHome,
  FiLayers,
  FiLayout,
  FiSliders,
  FiTable,
} from 'react-icons/fi';
import type { NavSection, RouteMeta } from './MainLayout.types';

export const NAV_SECTIONS: NavSection[] = [
  {
    id: 'overview',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        to: '/',
        icon: <FiHome size={18} />,
        badge: 'New',
      },
    ],
  },
  {
    id: 'framework',
    title: 'UI Framework',
    items: [
      {
        id: 'ui-group',
        label: 'Components',
        icon: <FiLayers size={18} />,
        children: [
          {
            id: 'ui-showcase',
            label: 'All UI Components',
            to: '/ui-components',
            icon: <FiGrid size={16} />,
          },
          {
            id: 'forms-demo',
            label: 'Form Elements',
            to: '/forms',
            icon: <FiCheckSquare size={16} />,
          },
          {
            id: 'datatable-demo',
            label: 'Data Table',
            to: '/data-table',
            icon: <FiTable size={16} />,
          },
        ],
      },
      {
        id: 'patterns-group',
        label: 'Design System',
        icon: <FiSliders size={18} />,
        children: [
          {
            id: 'tokens-overview',
            label: 'Theme & Tokens',
            to: '/ui-components',
            icon: <FiLayout size={16} />,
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
  '/ui-components': {
    title: 'UI Components',
    breadcrumbs: [{ label: 'UI Framework' }, { label: 'UI Components' }],
  },
  '/data-table': {
    title: 'Data Table Demo',
    breadcrumbs: [{ label: 'UI Framework' }, { label: 'Data Table' }],
  },
  '/forms': {
    title: 'Form Elements Demo',
    breadcrumbs: [{ label: 'UI Framework' }, { label: 'Form Elements' }],
  },
};

export const QUICK_SEARCH_PAGES = [
  { label: 'Dashboard Overview', to: '/', category: 'Overview' },
  { label: 'UI Components Showcase', to: '/ui-components', category: 'Components' },
  { label: 'Data Table Demo', to: '/data-table', category: 'Components' },
  { label: 'Form Elements & Date Pickers', to: '/forms', category: 'Forms' },
];
