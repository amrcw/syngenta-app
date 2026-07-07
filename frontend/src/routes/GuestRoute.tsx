import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../features/auth/context/AuthContext";

export function GuestRoute() {
  const { isAuthenticated } = useAuthContext();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}