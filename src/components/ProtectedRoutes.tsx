import { Navigate, Outlet } from 'react-router';

type ProtectedRoutesProps = {
  isAuth: boolean;
  isChecking: boolean;
};

export function ProtectedRoutes({ isAuth, isChecking }: ProtectedRoutesProps) {

  if (isChecking) {
    return <h2>Идет проверка...</h2>;
  }

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}