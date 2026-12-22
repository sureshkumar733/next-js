'use client';

import { useState, type ReactNode } from 'react';
import { useMediaQuery } from '@/hooks';
import { cn } from '@/utils/cn';
import { Footer } from './Footer';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import './MainLayout.scss';

export function MainLayout({ children }: { children: ReactNode }) {
  const isMobile = useMediaQuery('(max-width: 1023.98px)');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggleSidebar = () => {
    if (isMobile) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  return (
    <div className="nova-layout">
      <Sidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        isMobile={isMobile}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div
        className={cn('nova-layout__main', {
          'nova-layout__main--collapsed': sidebarCollapsed && !isMobile,
        })}
      >
        <Header onToggleSidebar={handleToggleSidebar} />

        <main className="nova-page-content">{children}</main>

        <Footer />
      </div>
    </div>
  );
}
