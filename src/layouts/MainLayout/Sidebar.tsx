'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { Badge, Tooltip } from '@/components/ui';
import { cn } from '@/utils/cn';
import type { NavItem } from './MainLayout.types';
import { NAV_SECTIONS } from './navigation';

export interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  isMobile: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  collapsed,
  mobileOpen,
  isMobile,
  onToggleCollapse,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['ui-group']);

  const isMini = collapsed && !isMobile;

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const renderLinkItem = (item: NavItem, isSub = false) => {
    const isActive = item.to ? pathname === item.to : false;
    const linkContent = (
      <Link
        href={item.to ?? '/'}
        onClick={() => {
          if (isMobile) onCloseMobile();
        }}
        className={cn('nova-sidebar__item-link', {
          'nova-sidebar__item-link--active': isActive,
          'nova-sidebar__item-link--sub': isSub,
          'nova-sidebar__item-link--mini': isMini && !isSub,
        })}
      >
        <span className="nova-sidebar__item-left">
          {item.icon && <span className="nova-sidebar__item-icon">{item.icon}</span>}
          {!isMini && <span className="nova-sidebar__item-label">{item.label}</span>}
        </span>
        {!isMini && item.badge && (
          <Badge variant={isActive ? 'secondary' : 'primary'} size="sm" pill>
            {item.badge}
          </Badge>
        )}
      </Link>
    );

    if (isMini && !isSub) {
      return (
        <Tooltip content={item.label} placement="right">
          {linkContent}
        </Tooltip>
      );
    }

    return linkContent;
  };

  return (
    <>
      {isMobile && mobileOpen && (
        <div
          className="nova-sidebar-backdrop"
          role="presentation"
          onClick={onCloseMobile}
        />
      )}

      <aside
        aria-label="Primary Sidebar"
        className={cn('nova-sidebar', {
          'nova-sidebar--collapsed': isMini,
          'nova-sidebar--mobile-open': isMobile && mobileOpen,
        })}
      >
        <div className="nova-sidebar__brand">
          <Link href="/" className="nova-sidebar__logo-link" onClick={onCloseMobile}>
            <span className="nova-sidebar__logo-mark" aria-hidden="true">
              N
            </span>
            {!isMini && <span className="nova-sidebar__logo-text">NovaAdmin</span>}
          </Link>

          {isMobile ? (
            <button
              type="button"
              className="nova-sidebar__collapse-btn"
              aria-label="Close sidebar"
              onClick={onCloseMobile}
            >
              <FiX size={15} />
            </button>
          ) : (
            <button
              type="button"
              className="nova-sidebar__collapse-btn"
              aria-label={isMini ? 'Expand sidebar' : 'Collapse sidebar'}
              onClick={onToggleCollapse}
            >
              {isMini ? <FiChevronRight size={15} /> : <FiChevronLeft size={15} />}
            </button>
          )}
        </div>

        <nav className="nova-sidebar__scroll">
          {NAV_SECTIONS.map((section) => (
            <div key={section.id} className="nova-sidebar__section">
              {section.title && !isMini && (
                <div className="nova-sidebar__section-title">{section.title}</div>
              )}

              <ul className="nova-sidebar__menu">
                {section.items.map((item) => {
                  if (item.children && item.children.length > 0) {
                    const isOpen = expandedGroups.includes(item.id);
                    const hasActiveChild = item.children.some((c) => c.to === pathname);

                    const groupButton = (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        className={cn('nova-sidebar__group-btn', {
                          'nova-sidebar__item-link--active': isMini && hasActiveChild,
                          'nova-sidebar__item-link--mini': isMini,
                        })}
                        onClick={() => {
                          if (isMini) {
                            onToggleCollapse();
                            if (!isOpen) toggleGroup(item.id);
                          } else {
                            toggleGroup(item.id);
                          }
                        }}
                      >
                        <span className="nova-sidebar__item-left">
                          {item.icon && (
                            <span className="nova-sidebar__item-icon">{item.icon}</span>
                          )}
                          {!isMini && (
                            <span className="nova-sidebar__item-label">{item.label}</span>
                          )}
                        </span>
                        {!isMini && (
                          <span
                            className={cn('nova-sidebar__chevron', {
                              'nova-sidebar__chevron--open': isOpen,
                            })}
                          >
                            <FiChevronRight size={15} />
                          </span>
                        )}
                      </button>
                    );

                    return (
                      <li key={item.id}>
                        {isMini ? (
                          <Tooltip content={item.label} placement="right">
                            {groupButton}
                          </Tooltip>
                        ) : (
                          groupButton
                        )}

                        {!isMini && isOpen && (
                          <ul className="nova-sidebar__submenu">
                            {item.children.map((child) => (
                              <li key={child.id}>{renderLinkItem(child, true)}</li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  }

                  return <li key={item.id}>{renderLinkItem(item)}</li>;
                })}
              </ul>
            </div>
          ))}
        </nav>

        {!isMini && (
          <div className="nova-sidebar__footer-card">
            <strong>Nova UI v1.0</strong>
            <div>Modular SaaS Foundation</div>
          </div>
        )}
      </aside>
    </>
  );
}
