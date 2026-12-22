'use client';

import { FiInbox } from 'react-icons/fi';
import { cn } from '@/utils/cn';
import type { EmptyStateProps } from './EmptyState.types';
import './EmptyState.scss';

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn('nova-empty-state', className)}>
      <div className="nova-empty-state__icon" aria-hidden="true">
        {icon ?? <FiInbox />}
      </div>
      <h4 className="nova-empty-state__title">{title}</h4>
      {description && <p className="nova-empty-state__description">{description}</p>}
      {action && <div className="nova-empty-state__action">{action}</div>}
    </div>
  );
}
