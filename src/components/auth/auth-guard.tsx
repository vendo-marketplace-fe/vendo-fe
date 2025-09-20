// src/components/auth/auth-guard.tsx
import { Navigate, useLocation } from 'react-router-dom';

import { paths } from 'src/paths';

// --- Placeholder for your auth logic ---
// TODO: Replace this with your actual authentication hook or state management logic.
const useAuth = () => {
  const isAuthenticated = !!localStorage.getItem('accessToken');
  return { isAuthenticated };
};
// ----------------------------------------

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to={paths.auth.login}
        state={{ from: location }}
        replace
      />
    );
  }

  return <>{children}</>;
}
