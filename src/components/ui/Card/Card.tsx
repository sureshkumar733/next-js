'use client';

import { cn } from '@/utils/cn';
import { Skeleton } from '../Skeleton';
import type { CardProps } from './Card.types';
import './Card.scss';

export function Card({
  title,
  subtitle,
  headerActions,
  footer,
  variant = 'default',
  loading = false,
  noPadding = false,
  className,
  bodyClassName,
  children,
  ...rest
}: CardProps) {
  const hasHeader = Boolean(title || subtitle || headerActions);

  return (
    <div
      className={cn(
        'nova-card',
        {
          'nova-card--outlined': variant === 'outlined',
          'nova-card--elevated': variant === 'elevated',
        },
        className
      )}
      {...rest}
    >
      {hasHeader && (
        <div className="nova-card__header">
          <div className="nova-card__heading">
            {title && <h3 className="nova-card__title">{title}</h3>}
            {subtitle && <p className="nova-card__subtitle">{subtitle}</p>}
          </div>
          {headerActions && <div className="nova-card__actions">{headerActions}</div>}
        </div>
      )}

      <div
        className={cn(
          'nova-card__body',
          { 'nova-card__body--flush': noPadding && !loading },
          bodyClassName
        )}
      >
        {loading ? (
          <div className="nova-card__loading" aria-busy="true">
            <Skeleton height={18} width="45%" />
            <Skeleton height={14} width="90%" />
            <Skeleton height={14} width="72%" />
          </div>
        ) : (
          children
        )}
      </div>

      {footer && <div className="nova-card__footer">{footer}</div>}
    </div>
  );
}
