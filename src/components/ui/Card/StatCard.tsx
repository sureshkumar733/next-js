'use client';

import { FiArrowDownRight, FiArrowUpRight, FiMinus } from 'react-icons/fi';
import { cn } from '@/utils/cn';
import { Card } from './Card';
import type { StatCardProps } from './Card.types';
import './Card.scss';

export function StatCard({
  title,
  value,
  subtitle,
  trend,
  icon,
  color = 'primary',
  loading = false,
  className,
}: StatCardProps) {
  return (
    <Card loading={loading} className={className}>
      <div className="nova-stat-card">
        <div className="nova-stat-card__content">
          <span className="nova-stat-card__title">{title}</span>
          <div className="nova-stat-card__value-row">
            <span className="nova-stat-card__value">{value}</span>
            {trend && (
              <span
                className={cn(
                  'nova-stat-card__trend',
                  `nova-stat-card__trend--${trend.direction}`
                )}
              >
                {trend.direction === 'up' && <FiArrowUpRight size={14} />}
                {trend.direction === 'down' && <FiArrowDownRight size={14} />}
                {trend.direction === 'neutral' && <FiMinus size={14} />}
                {trend.value}
              </span>
            )}
          </div>
          {subtitle && <span className="nova-stat-card__subtitle">{subtitle}</span>}
        </div>
        {icon && (
          <div className={cn('nova-stat-card__icon', `nova-stat-card__icon--${color}`)}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}
