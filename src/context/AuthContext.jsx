import { createContext, useState, useEffect } from "react";
import useAxiosPrivate from "../axios/axiosPrivate"; // Adjust path if needed

const AuthContext = createContext({
  auth: { isLoggedIn: false, user: null, accessToken: null },
  setAuth: () => {},
  loading: true,
});

const AuthProvider = ({ children }) => {
  const axiosInstance = useAxiosPrivate();

  const [auth, setAuth] = useState({
    isLoggedIn: false,
    user: null,
    accessToken: null,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const res = await axiosInstance.post("/auth/refresh");
        const { accessToken, user } = res.data;

        setAuth({
          isLoggedIn: true,
          user,
          accessToken,
        });
      } catch (err) {
        // Could be 401/403 — no valid refresh token, just stay logged out
        console.log("Session restore failed:", err.message);
        localStorage.removeItem("isLoggedIn");
      } finally {
        setLoading(false);
      }
    };

    if (
      localStorage.getItem("isLoggedIn") != null &&
      (auth.isLoggedIn === false ||
        auth.user === null ||
        auth.accessToken === null)
    ) {
      restoreSession();
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ auth, setAuth, loading }}>
      {loading ? <p>Loading session...</p> : children}
    </AuthContext.Provider>
  );
};

export { AuthProvider, AuthContext };

/*


import { createContext, useState } from "react";
export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // setting properties and methods inside provider
  // wrapping provider component and passing values to expose for consumption in the context

  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// usaage

import { useContext } from "react";
import { ThemeContext } from "/pathtocontext/ThemeContext.jsx";

function Child() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <>
      <p>Current theme: {theme}</p>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>
    </>
  );
}

export default Child;
*/
