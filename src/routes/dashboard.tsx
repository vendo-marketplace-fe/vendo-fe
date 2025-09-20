// src/routes/dashboard.tsx
import { lazy, Suspense } from 'react';
import type { RouteObject } from 'react-router-dom';

import { AuthGuard } from 'src/components/auth/auth-guard';
import DashboardLayout from 'src/layouts/dashboard-layout';

const DashboardOverviewPage = lazy(() => import('src/pages/dashboard/overview.tsx'));

export const dashboardRoutes: RouteObject[] = [
  {
    path: 'dashboard', // Note: no leading slash, as it's a child route
    element: (
      <AuthGuard>
        <DashboardLayout />
      </AuthGuard>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <DashboardOverviewPage />
          </Suspense>
        ),
      },
      // TODO: Add nested dashboard routes here (e.g., settings, profile)
      // {
      //   path: 'settings',
      //   element: <SettingsPage />,
      //   handle: { crumb: () => 'Settings' }
      // }
    ],
    // The "handle" property is the modern way to add metadata like breadcrumbs
    handle: {
      crumb: () => 'Dashboard',
    },
  },
];
