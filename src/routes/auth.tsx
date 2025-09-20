import { Suspense, lazy } from 'react';
import type { RouteObject } from 'react-router-dom';
import AuthLayout from 'src/layouts/auth-layout';
import { paths } from 'src/paths';

// Use React.lazy for code-splitting pages
const LoginPage = lazy(() => import('src/pages/auth/login.tsx'));

export const authRoutes: RouteObject[] = [
  {
    element: (
      <AuthLayout />
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <LoginPage />
          </Suspense>
        ),
      },
    ],
    path: paths.auth.login,
  },
  // TODO: Add signup, password reset routes here
];