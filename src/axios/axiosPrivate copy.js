import { useEffect } from "react";
import axiosInstance from "./axiosInstance";
import useAuth from "../context/useAuth";

export default function useAxiosPrivate() {
  const { auth, setAuth } = useAuth();

  useEffect(() => {
    console.log("run config interceptors");

    const requestInterceptor = axiosInstance.interceptors.request.use(
      (config) => {
        if (auth?.accessToken) {
          console.log("got token in axios config", auth.accessToken);
          config.headers.Authorization = `Bearer ${auth?.accessToken}`;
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
              axiosInstance.interceptors.request.eject(requestInterceptor);

              console.log("got new token", newAccessToken);

              originalRequest.headers[
                "Authorization"
              ] = `Bearer ${newAccessToken}`;
            }

            setAuth((prevAuth) => ({
              isLoggedIn: true,
              accessToken: newAccessToken,
              user: newUser,
            }));

            return axiosInstance(originalRequest);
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
  }, [setAuth]);

  return axiosInstance;
}
