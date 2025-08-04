import { Navigate, Outlet } from "react-router";
import useAuth from "./context/useAuth";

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
