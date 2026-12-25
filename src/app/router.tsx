import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { LoginPage } from '@/features/auth/LoginPage';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { NotFoundPage } from '@/components/common/NotFoundPage';
import { CreateLessonPage } from '@/features/lessons/CreateLessonPage';
import { GenerateLessonPage } from '@/features/lessons/GenerateLessonPage';
import { StudentsPage } from '@/features/students/StudentsPage';
import { LessonsPage } from '@/features/lessons/LessonsPage';
import { LessonDetailPage } from '@/features/lessons/LessonDetailPage';
import { ProgressPage } from '@/features/progress/ProgressPage';
import { OfflinePage } from '@/features/offline/OfflinePage';
import { SettingsPage } from '@/features/settings/SettingsPage';
import { LandingPage } from '@/features/landing/LandingPage';
import { IS_MOCK_MODE } from '@/services/api';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <LandingPage />,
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
              { path: 'lessons', element: <LessonsPage /> },
              { path: 'lessons/create', element: <CreateLessonPage /> },
              { path: 'lessons/generate', element: <GenerateLessonPage /> },
              { path: 'lessons/:id', element: <LessonDetailPage /> },
              ...(IS_MOCK_MODE ? [
                { path: 'students', element: <StudentsPage /> },
                { path: 'progress', element: <ProgressPage /> },
              ] : []),
              { path: 'offline', element: <OfflinePage /> },
              { path: 'settings', element: <SettingsPage /> },
            ],
          },
        ],
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}

