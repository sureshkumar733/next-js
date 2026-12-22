'use client';

import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '@/providers/ThemeProvider';
import { Button, Tooltip } from '@/components/ui';
import { cn } from '@/utils/cn';
import type { ThemeToggleProps } from './ThemeToggle.types';
import './ThemeToggle.scss';

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Tooltip content={isDark ? 'Switch to light mode' : 'Switch to dark mode'} placement="bottom">
      <Button
        variant="ghost"
        iconOnly
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className={cn('nova-theme-toggle', className)}
        onClick={toggleTheme}
      >
        {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
      </Button>
    </Tooltip>
  );
}
