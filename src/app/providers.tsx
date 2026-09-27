import React from 'react';
import { AuthProvider } from '@/features/auth/AuthContext';
import { AppRouter } from './router';

export function Providers() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
