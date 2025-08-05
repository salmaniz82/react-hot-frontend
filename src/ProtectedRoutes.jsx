import { Navigate, Outlet } from "react-router";
import useAuth from "./hooks/useAuth.js";

const ProtectedRoutes = ({ allowedRoles = null, simpleAuth = null }) => {
  const { auth } = useAuth();

  if (!auth?.isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (simpleAuth) return <Outlet />;

  const userRoles = auth.user.role ?? [];
  const roleHasAccess = userRoles.some((role) => allowedRoles.includes(role));

  if (!roleHasAccess) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;
