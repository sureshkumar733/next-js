'use client';

import { useEffect, useState } from 'react';

export function Footer() {
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="nova-footer">
      <div>
        &copy; {currentYear}{' '}
        <span className="nova-footer__brand">NovaAdmin UI Framework</span>. All rights
        reserved.
      </div>
      <div className="nova-footer__meta">
        <span>Next.js + Bootstrap 5 + Nova Design System</span>
        <span>Version 1.0.0</span>
      </div>
    </footer>
  );
}
