import { createContext, useState } from "react";

const AuthContext = createContext({
  auth: { isLoggedIn: false, user: null, accessToken: null },
  setAuth: () => {},
});

const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    isLoggedIn: false,
    user: null,
    accessToken: null,
  });

  return <AuthContext value={{ auth, setAuth }}>{children}</AuthContext>;
};

export { AuthProvider, AuthContext };
