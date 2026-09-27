import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { LoginPage } from '@/features/auth/LoginPage';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { NotFoundPage } from '@/components/common/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <DashboardLayout><Outlet /></DashboardLayout>,
            children: [
              {
                path: 'dashboard',
                element: <DashboardPage />,
              },
              // Placeholder for future routes
              { path: 'lessons', element: <div>Lessons Page</div> },
              { path: 'lessons/create', element: <div>Create Lesson Page</div> },
              { path: 'students', element: <div>Students Page</div> },
              { path: 'progress', element: <div>Progress Page</div> },
              { path: 'offline', element: <div>Offline Library Page</div> },
              { path: 'settings', element: <div>Settings Page</div> },
            ],
          },
          // Child learning screens (no dashboard layout)
          { path: 'activities/:id', element: <div>Child Activity Page</div> },
          { path: 'assessment/:id', element: <div>Assessment Page</div> },
        ],
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}

