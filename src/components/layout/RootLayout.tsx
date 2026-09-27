import React from 'react';
import { Outlet } from 'react-router-dom';

export function RootLayout() {
  return (
    <div className="min-h-screen bg-surface-muted text-neutral-900 font-sans">
      <Outlet />
    </div>
  );
}
