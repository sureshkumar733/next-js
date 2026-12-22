import type { ReactNode } from 'react';
import type { NovaColorVariant, NovaSize } from '@/types/common';

export type AvatarStatus = 'online' | 'offline' | 'away' | 'busy';

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: NovaSize | 'xl';
  shape?: 'circle' | 'rounded' | 'square';
  color?: NovaColorVariant;
  status?: AvatarStatus;
  icon?: ReactNode;
  className?: string;
}

export interface AvatarGroupProps {
  children: ReactNode;
  max?: number;
  className?: string;
}
