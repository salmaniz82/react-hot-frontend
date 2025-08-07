import useAuth from "./useAuth";

const usePermissions = () => {
  const { auth } = useAuth();

  function loggedIN() {
    return (auth.isLoggedIn && auth.user && auth.accessToken) ?? false;
  }

  function hasRole(allowedRoles) {
    if (!loggedIN()) return false;
    if (allowedRoles == []) return true;
    const userRoles = auth.user.role ?? [];
    return userRoles.some((role) => allowedRoles.includes(role));
  }

  function isRole(role) {
    if (!loggedIN()) return false;
    const userRoles = auth.user.role ?? [];
    if (userRoles.length == 0) return false;
    return userRoles.includes(role);
  }

  function isOwner(creatorId) {
    if (!loggedIN()) return false;

    return auth.user.id === creatorId ? true : false;
  }

  return { hasRole, isRole, isOwner, loggedIN };
};

export { usePermissions };
