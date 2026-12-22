'use client';

import { FiX } from 'react-icons/fi';
import { cn } from '@/utils/cn';
import type { ChipProps } from './Chip.types';
import './Chip.scss';

export function Chip({
  label,
  variant = 'primary',
  appearance = 'soft',
  size = 'md',
  icon,
  removable = false,
  onRemove,
  onClick,
  disabled = false,
  className,
}: ChipProps) {
  return (
    <span
      role={onClick ? 'button' : undefined}
      tabIndex={onClick && !disabled ? 0 : undefined}
      onClick={!disabled ? onClick : undefined}
      onKeyDown={
        onClick && !disabled
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={cn(
        'nova-chip',
        `nova-chip--${variant}`,
        `nova-chip--${appearance}`,
        `nova-chip--${size}`,
        {
          'nova-chip--clickable': Boolean(onClick) && !disabled,
          'nova-chip--disabled': disabled,
        },
        className
      )}
    >
      {icon && <span className="nova-chip__icon">{icon}</span>}
      <span>{label}</span>
      {removable && (
        <button
          type="button"
          className="nova-chip__remove"
          aria-label="Remove chip"
          disabled={disabled}
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
        >
          <FiX size={13} />
        </button>
      )}
    </span>
  );
}
