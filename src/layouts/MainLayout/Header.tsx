'use client';

import { useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  FiBell,
  FiLogOut,
  FiMaximize2,
  FiMenu,
  FiMinimize2,
  FiSettings,
  FiUser,
} from 'react-icons/fi';
import { Breadcrumb, SearchBar, ThemeToggle } from '@/components/shared';
import { Avatar, Badge, Button, Dropdown, Popover, Tooltip, useToast } from '@/components/ui';
import { useClickOutside } from '@/hooks';
import { QUICK_SEARCH_PAGES, ROUTE_META_MAP } from './navigation';

export interface HeaderProps {
  onToggleSidebar: () => void;
}

const DEMO_NOTIFICATIONS = [
  { id: '1', title: 'Design system tokens synchronized', time: '2m ago' },
  { id: '2', title: 'DataTable export plugin verified', time: '18m ago' },
  { id: '3', title: 'New theme contrast check passed', time: '1h ago' },
];

export function Header({ onToggleSidebar }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useClickOutside(searchRef, () => setSearchOpen(false), searchOpen);

  const meta = ROUTE_META_MAP[pathname] ?? {
    title: 'Page',
    breadcrumbs: [{ label: 'Page' }],
  };

  const filteredPages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return QUICK_SEARCH_PAGES.filter(
      (page) =>
        page.label.toLowerCase().includes(q) || page.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      showToast({
        title: 'Fullscreen unavailable',
        description: 'Your browser blocked fullscreen mode.',
        variant: 'warning',
      });
    }
  };

  return (
    <header className="nova-header">
      <div className="nova-header__bar">
        <div className="nova-header__left">
          <Button
            variant="ghost"
            iconOnly
            aria-label="Toggle navigation sidebar"
            onClick={onToggleSidebar}
          >
            <FiMenu size={19} />
          </Button>

          <div className="nova-header__breadcrumbs">
            <Breadcrumb items={meta.breadcrumbs} />
          </div>

          <div
            ref={searchRef}
            className="nova-header__search-wrap"
            onFocus={() => setSearchOpen(true)}
          >
            <SearchBar
              value={searchQuery}
              onChange={(val) => {
                setSearchQuery(val);
                setSearchOpen(true);
              }}
            />

            {searchOpen && filteredPages.length > 0 && (
              <div className="nova-header__search-results" role="listbox">
                {filteredPages.map((page) => (
                  <button
                    key={page.label}
                    type="button"
                    className="nova-header__search-item"
                    onClick={() => {
                      router.push(page.to);
                      setSearchQuery('');
                      setSearchOpen(false);
                    }}
                  >
                    <span>{page.label}</span>
                    <Badge size="sm" variant="primary">
                      {page.category}
                    </Badge>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="nova-header__actions">
          <ThemeToggle />

          <Tooltip
            content={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            placement="bottom"
          >
            <Button
              variant="ghost"
              iconOnly
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              onClick={toggleFullscreen}
            >
              {isFullscreen ? <FiMinimize2 size={18} /> : <FiMaximize2 size={18} />}
            </Button>
          </Tooltip>

          <Popover
            placement="bottom-end"
            title="Notifications"
            trigger={
              <Button
                variant="ghost"
                iconOnly
                aria-label="Notifications"
                className="nova-header__notif-btn"
              >
                <FiBell size={18} />
                <span className="nova-header__notif-dot" aria-hidden="true" />
              </Button>
            }
            content={
              <div className="nova-header__notif-list">
                {DEMO_NOTIFICATIONS.map((item) => (
                  <div key={item.id} className="nova-header__notif-item">
                    <span className="nova-header__notif-title">{item.title}</span>
                    <span className="nova-header__notif-time">{item.time}</span>
                  </div>
                ))}
              </div>
            }
          />

          <Dropdown
            align="right"
            header={
              <div>
                <div className="nova-header__profile-name">Alex Morgan</div>
                <div className="nova-header__profile-role">UI Architect</div>
              </div>
            }
            trigger={
              <button
                type="button"
                className="nova-header__profile-btn"
                aria-label="User profile menu"
              >
                <Avatar name="Alex Morgan" size="sm" status="online" color="primary" />
                <span className="nova-header__profile-meta">
                  <span className="nova-header__profile-name">Alex Morgan</span>
                  <span className="nova-header__profile-role">Admin</span>
                </span>
              </button>
            }
            items={[
              {
                id: 'profile',
                label: 'Profile',
                icon: <FiUser size={15} />,
                onClick: () =>
                  showToast({
                    title: 'Profile (UI Demo)',
                    description: 'Profile view placeholder triggered.',
                    variant: 'info',
                  }),
              },
              {
                id: 'settings',
                label: 'Settings',
                icon: <FiSettings size={15} />,
                onClick: () =>
                  showToast({
                    title: 'Settings (UI Demo)',
                    description: 'Workspace preferences placeholder triggered.',
                    variant: 'primary',
                  }),
              },
              { id: 'div-1', divider: true },
              {
                id: 'logout',
                label: 'Logout',
                icon: <FiLogOut size={15} />,
                danger: true,
                onClick: () =>
                  showToast({
                    title: 'Logged out (UI Demo)',
                    description: 'Authentication is intentionally out of scope.',
                    variant: 'warning',
                  }),
              },
            ]}
          />
        </div>
      </div>
    </header>
  );
}
