'use client';

import { Children, useState } from 'react';
import { cn } from '@/utils/cn';
import type { AvatarGroupProps, AvatarProps } from './Avatar.types';
import './Avatar.scss';

function getInitials(name?: string): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export function Avatar({
  src,
  alt,
  name,
  size = 'md',
  shape = 'circle',
  color = 'primary',
  status,
  icon,
  className,
}: AvatarProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(src && !imgError);

  return (
    <span
      className={cn(
        'nova-avatar',
        `nova-avatar--${size}`,
        `nova-avatar--${shape}`,
        `nova-avatar--${color}`,
        className
      )}
      aria-label={alt ?? name}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt ?? name ?? 'Avatar'}
          className="nova-avatar__img"
          onError={() => setImgError(true)}
        />
      ) : icon ? (
        icon
      ) : (
        <span>{getInitials(name)}</span>
      )}

      {status && (
        <span
          className={cn('nova-avatar__status', `nova-avatar__status--${status}`)}
          title={status}
        />
      )}
    </span>
  );
}

export function AvatarGroup({ children, max, className }: AvatarGroupProps) {
  const items = Children.toArray(children);
  const visibleItems = max ? items.slice(0, max) : items;
  const remaining = max && items.length > max ? items.length - max : 0;

  return (
    <div className={cn('nova-avatar-group', className)}>
      {visibleItems}
      {remaining > 0 && <Avatar name={`+${remaining}`} color="secondary" />}
    </div>
  );
}
