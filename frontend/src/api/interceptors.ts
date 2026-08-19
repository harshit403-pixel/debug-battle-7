/**
 * Authentication interceptor intentionally lives outside src/api/generated.
 * The generated openapi-typescript-codegen Axios client uses the global Axios
 * instance, so installing the interceptor here survives client regeneration.
 */
import axios, {
  AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";
import { authStore } from "./auth-store";

const configuredApiUrl =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const API_ROOT = configuredApiUrl
  .replace(/\/api\/?$/, "")
  .replace(/\/$/, "");

const refreshClient = axios.create({
  baseURL: `${API_ROOT}/api`,
  withCredentials: true,
});

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

let refreshPromise: Promise<void> | null = null;

const refreshAccessToken = async (): Promise<void> => {
  const refreshToken = authStore.getRefreshToken();

  const response = await refreshClient.post("/users/refresh-token", {
    refreshToken: refreshToken ?? undefined,
  });

  const data = response.data?.data as
    | { accessToken?: string; refreshToken?: string }
    | undefined;

  if (!data?.accessToken || !data.refreshToken) {
    throw new Error("Refresh response did not contain a token pair");
  }

  authStore.setTokens(data.accessToken, data.refreshToken);
};

const isAuthEndpoint = (url: string): boolean =>
  /\/users\/(login|register|refresh-token|logout)(?:\?|$)/.test(url);

axios.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest =
      error.config as RetryableRequestConfig | undefined;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    const status = error.response?.status;
    const requestUrl = originalRequest.url || "";

    if (
      status !== 401 ||
      originalRequest._retry ||
      isAuthEndpoint(requestUrl) ||
      !authStore.getRefreshToken()
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = refreshAccessToken().finally(() => {
          refreshPromise = null;
        });
      }

      await refreshPromise;

      const newAccessToken = authStore.getAccessToken();
      if (newAccessToken && originalRequest.headers) {
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
      }

      return axios(originalRequest);
    } catch (refreshError) {
      authStore.clear();
      return Promise.reject(refreshError);
    }
  }
);
