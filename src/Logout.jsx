import { useEffect, useState } from "react";

import { useNavigate } from "react-router";
import useAxiosPrivate from "./axios/axiosPrivate";
import useAuth from "./hooks/useAuth";
import useAccessTokenRef from "./axios/accessTokenRef";

export default function Logout() {
  const { auth, setAuth } = useAuth();
  const navigate = useNavigate();
  const [isLoggedOut, setLoggedOut] = useState(false); // ✅ Moved here
  const axiosInstance = useAxiosPrivate();

  const accessTokenRef = useAccessTokenRef();

  useEffect(() => {
    const attemptLogout = async () => {
      try {
        await axiosInstance.delete("/auth/logout");

        // Clear auth state
        setAuth({
          isLoggedIn: false,
          user: null,
          accessToken: null,
        });

        localStorage.clear("isLoggeIn");

        accessTokenRef.current = null;

        setLoggedOut(true);
        navigate("/login");
      } catch (error) {
        console.log("Logout error:", error.message);
      }
    };

    attemptLogout(); // Run on mount
  }, [setAuth, navigate]);

  return <div>{!auth.isLoggedIn && <p>Logging Out...</p>}</div>;
}
