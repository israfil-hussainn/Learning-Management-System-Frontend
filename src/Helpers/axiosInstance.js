import axios from "axios";

const BASE_URL = `${import.meta.env.VITE_BASE_URL_BACKEND}/api/v1`;

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// Attach auth token to every request so protected routes don't return 401
axiosInstance.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("token") ||
      (() => {
        try {
          const data = JSON.parse(localStorage.getItem("data") || "{}");
          return data?.token || null;
        } catch {
          return null;
        }
      })();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
