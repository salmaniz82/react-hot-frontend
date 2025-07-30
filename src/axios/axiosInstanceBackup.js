import { useContext } from "react";
import axios from "axios";
import AuthContext from "../context/AuthContext";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5001/api", // your backend API
  withCredentials: true, // 🔐 send cookies with each request
  headers: {
    "Content-Type": "application/json",
  },
});

// Add this below the instance definition in axiosInstance.js
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If access token has expired and this is the first retry
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Attempt to get new access token
        const refreshRes = await axiosInstance.post("/auth/refresh");
        const newAccessToken = refreshRes.data?.accessToken;
        const newUser = refreshRes.data?.user;

        const { auth, setAuth } = useAuth();

        console.log("auth in axios config", auth);

        setAuth({
          isLoggedIn: true,
          accessToken: newAccessToken,
          user: newUser,
        });

        // Attach new token to original request headers
        if (newAccessToken) {
          originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
        }

        // Retry original request with new token
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        // If refresh token also expired — redirect to login or logout
        console.error("Refresh token failed", refreshError);
        // Optionally clear auth context here
        return Promise.reject(refreshError);
      }
    }

    // Otherwise, reject the error
    return Promise.reject(error);
  }
);

export default axiosInstance;
