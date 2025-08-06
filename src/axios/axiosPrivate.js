import { useEffect, useRef } from "react";
import axiosInstance from "./axiosInstance";
import useAuth from "../hooks/useAuth.js";
import useAccessTokenRef from "./accessTokenRef.js";

export default function useAxiosPrivate() {
  const { auth, setAuth } = useAuth();
  /*
  const accessTokenRef = useRef(auth.accessToken);
  */

  const accessTokenRef = useAccessTokenRef();

  accessTokenRef.current = auth.accessToken;

  console.log("accessTokenRef from axios private", accessTokenRef.current);

  // Keep ref updated with latest access token
  useEffect(() => {
    accessTokenRef.current = auth.accessToken;
  }, [auth.accessToken]);

  useEffect(() => {
    const requestInterceptor = axiosInstance.interceptors.request.use(
      (config) => {
        const token = accessTokenRef.current;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseInterceptor = axiosInstance.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 403 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const refreshRes = await axiosInstance.post("/auth/refresh");
            const newAccessToken = refreshRes.data?.accessToken;
            const newUser = refreshRes.data?.user;

            if (newAccessToken) {
              // Update ref immediately
              accessTokenRef.current = newAccessToken;

              // Update auth state
              setAuth({
                isLoggedIn: true,
                accessToken: newAccessToken,
                user: newUser,
              });

              // Retry request with updated interceptor
              return axiosInstance(originalRequest);
            }
          } catch (refreshError) {
            console.error("Token refresh failed", refreshError);
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );

    return () => {
      axiosInstance.interceptors.request.eject(requestInterceptor);
      axiosInstance.interceptors.response.eject(responseInterceptor);
    };
  }, [setAuth]); // Only stable setAuth as dependency

  return axiosInstance;
}
