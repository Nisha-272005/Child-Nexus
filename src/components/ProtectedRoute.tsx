
import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth, Role } from "@/utils/auth";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles: Role[];
}

const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
  const { user, isAuthenticated } = useAuth();

  // If not authenticated, redirect to login
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // If authenticated but not in allowed roles, redirect to dashboard based on role
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={`/${user.role}/dashboard`} replace />;
  }

  // If authenticated and has appropriate role, render the children
  return <>{children}</>;
};

export default ProtectedRoute;
