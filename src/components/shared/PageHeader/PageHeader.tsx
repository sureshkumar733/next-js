'use client';

import { cn } from '@/utils/cn';
import { Breadcrumb } from '../Breadcrumb';
import type { PageHeaderProps } from './PageHeader.types';
import './PageHeader.scss';

export function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn('nova-page-header', className)}>
      <div className="nova-page-header__info">
        {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumb items={breadcrumbs} />}
        <h1 className="nova-page-header__title">{title}</h1>
        {subtitle && <p className="nova-page-header__subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="nova-page-header__actions">{actions}</div>}
    </header>
  );
}
