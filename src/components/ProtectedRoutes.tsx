import { Navigate, Outlet } from 'react-router';
import type { Role } from '../types';


type ProtectedRoutesProps = {
  isAuth: boolean;
  isChecking: boolean;
  allowedRole: Role;
  userRole?: Role;
};

export function ProtectedRoutes({ isAuth, isChecking, allowedRole, userRole }: ProtectedRoutesProps) {
  if (isChecking) {
    return <h2>Идет проверка...</h2>;
  }

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  if (userRole !== allowedRole) {
    return <Navigate to="/student" replace />; 
  }

  return <Outlet />;
}