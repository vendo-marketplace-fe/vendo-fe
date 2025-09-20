// src/routes/index.tsx
import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

import { paths } from 'src/paths';

import RootLayout from 'src/layouts/root-layout';

import { authRoutes } from './auth';
import { dashboardRoutes } from './dashboard';

const NotFoundPage = lazy(() => import('src/pages/errors/not-found.tsx'));

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      // Main app routes
      ...dashboardRoutes,

      // Auth routes
      ...authRoutes,

      // Redirect root to dashboard
      {
        index: true,
        element: (
          <Navigate
            to={paths.dashboard}
            replace
          />
        ),
      },

      // 404 Not Found Page
      {
        path: '*',
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <NotFoundPage />
          </Suspense>
        ),
      },
    ],
  },
]);
