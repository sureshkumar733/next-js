'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FiX } from 'react-icons/fi';
import { cn } from '@/utils/cn';
import type { ModalProps } from './Modal.types';
import './Modal.scss';

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  size = 'md',
  closeOnOverlayClick = true,
  closeOnEscape = true,
  showCloseButton = true,
  className,
}: ModalProps) {
  useEffect(() => {
    if (!open || !closeOnEscape) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, closeOnEscape, onClose]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div
      className="nova-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (closeOnOverlayClick && e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : undefined}
        className={cn('nova-modal', `nova-modal--${size}`, className)}
      >
        {(title || showCloseButton) && (
          <div className="nova-modal__header">
            <div>
              {title && <h3 className="nova-modal__title">{title}</h3>}
              {subtitle && <p className="nova-modal__subtitle">{subtitle}</p>}
            </div>
            {showCloseButton && (
              <button
                type="button"
                className="nova-modal__close"
                aria-label="Close modal"
                onClick={onClose}
              >
                <FiX size={18} />
              </button>
            )}
          </div>
        )}

        <div className="nova-modal__body">{children}</div>

        {footer && <div className="nova-modal__footer">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}
