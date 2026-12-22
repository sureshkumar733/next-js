'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FiX } from 'react-icons/fi';
import { cn } from '@/utils/cn';
import type { DrawerProps } from './Drawer.types';
import './Drawer.scss';

export function Drawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  placement = 'right',
  size = 'md',
  closeOnOverlayClick = true,
  className,
}: DrawerProps) {
  useEffect(() => {
    if (!open) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <>
      <div
        className="nova-drawer-backdrop"
        onClick={() => {
          if (closeOnOverlayClick) onClose();
        }}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : 'Drawer'}
        className={cn(
          'nova-drawer',
          `nova-drawer--${placement}`,
          `nova-drawer--${size}`,
          className
        )}
      >
        <div className="nova-drawer__header">
          <div>
            {title && <h3 className="nova-drawer__title">{title}</h3>}
            {subtitle && <p className="nova-drawer__subtitle">{subtitle}</p>}
          </div>
          <button
            type="button"
            className="nova-drawer__close"
            aria-label="Close drawer"
            onClick={onClose}
          >
            <FiX size={18} />
          </button>
        </div>
        <div className="nova-drawer__body">{children}</div>
        {footer && <div className="nova-drawer__footer">{footer}</div>}
      </aside>
    </>,
    document.body
  );
}
