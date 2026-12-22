'use client';

import { useEffect, useRef } from 'react';
import { FiSearch } from 'react-icons/fi';
import { cn } from '@/utils/cn';
import type { SearchBarProps } from './SearchBar.types';
import './SearchBar.scss';

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search pages or components...',
  shortcut = 'Ctrl+K',
  className,
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={cn('nova-searchbar', className)}>
      <FiSearch size={16} aria-hidden="true" />
      <input
        ref={inputRef}
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="nova-searchbar__input"
      />
      {shortcut && <kbd className="nova-searchbar__kbd">{shortcut}</kbd>}
    </div>
  );
}
