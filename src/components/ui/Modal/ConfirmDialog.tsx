'use client';

import { FiAlertTriangle, FiCheckCircle, FiHelpCircle } from 'react-icons/fi';
import { cn } from '@/utils/cn';
import { Button } from '../Button';
import { Modal } from './Modal';
import type { ConfirmDialogProps } from './Modal.types';
import './Modal.scss';

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  loading = false,
}: ConfirmDialogProps) {
  const icon =
    variant === 'success' ? (
      <FiCheckCircle />
    ) : variant === 'primary' ? (
      <FiHelpCircle />
    ) : (
      <FiAlertTriangle />
    );

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      showCloseButton={false}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button variant={variant} loading={loading} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="nova-confirm">
        <div className={cn('nova-confirm__icon', `nova-confirm__icon--${variant}`)}>
          {icon}
        </div>
        <h4 className="nova-confirm__title">{title}</h4>
        {description && <p className="nova-confirm__desc">{description}</p>}
      </div>
    </Modal>
  );
}
