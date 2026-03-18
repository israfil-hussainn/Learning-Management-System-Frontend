import axios from "axios";
import toast from "react-hot-toast";

const rawBackendBaseUrl = import.meta.env.VITE_BASE_URL_BACKEND;
const normalizedBackendBaseUrl = rawBackendBaseUrl
  ? String(rawBackendBaseUrl).replace(/\/+$/, "")
  : "http://localhost:5000";

const BASE_URL = `${normalizedBackendBaseUrl}/api/v1`;

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

const isBadTokenValue = (value) =>
  value === null ||
  value === undefined ||
  value === "" ||
  value === "undefined" ||
  value === "null";

const getStoredToken = () => {
  const direct = localStorage.getItem("token");
  if (!isBadTokenValue(direct)) return direct;

  try {
    const raw = localStorage.getItem("data");
    if (isBadTokenValue(raw)) return null;
    const parsed = JSON.parse(raw);
    const nested = parsed?.token;
    return isBadTokenValue(nested) ? null : nested;
  } catch {
    return null;
  }
};

// Attach auth token to every request so protected routes don't return 401
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getStoredToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      // avoid sending "Bearer undefined" from stale headers
      if (config?.headers?.Authorization) delete config.headers.Authorization;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Feature: auto-logout + redirect on session expiry (401)
const AUTH_ROUTES = ["user/login", "user/signup", "user/google", "user/reset", "user/reset/"];
let handlingAuth401 = false;

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const url = String(error?.config?.url || "");
    const isAuthRoute = AUTH_ROUTES.some((p) => url.includes(p));

    const hasSession =
      localStorage.getItem("isLoggedIn") === "true" ||
      !isBadTokenValue(localStorage.getItem("token"));

    if (status === 401 && !isAuthRoute && hasSession && !handlingAuth401) {
      handlingAuth401 = true;

      try {
        localStorage.removeItem("token");
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("role");
        localStorage.removeItem("data");
      } catch {
        // ignore storage failures
      }

      if (typeof window !== "undefined") {
        const currentPath = window.location?.pathname || "";
        if (currentPath !== "/login") {
          toast.error("Session expired. Please log in again.");
          window.location.href = "/login";
        }
      }

      // allow future logins to trigger again
      setTimeout(() => {
        handlingAuth401 = false;
      }, 2000);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
