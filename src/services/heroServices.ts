import axios, { AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios';
import Cookies from 'js-cookie';
import { toast } from 'sonner';

const baseURL = process.env.NEXT_PUBLIC_API_URL;

export const HeroServices = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
  },
});

// Separate instance for refresh — bypasses HeroServices interceptors to avoid infinite loops
const RefreshServices = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

let isRefreshing = false;
let failedQueue: { resolve: (token: string) => void; reject: (err: unknown) => void }[] = [];

const processQueue = (error: unknown, token: string | null) => {
  failedQueue.forEach((p) => {
    if (error) p.reject(error);
    else p.resolve(token!);
  });
  failedQueue = [];
};

const clearSessionAndRedirect = () => {
  Cookies.remove('accessToken');
  Cookies.remove('refreshToken');
  toast.error('Sesi telah berakhir. Silakan login kembali.');
  if (typeof window !== 'undefined') {
    window.location.href = '/login';
  }
};

const isAuthUrl = (url: string) =>
  ['/auth/login', '/auth/logout', '/auth/refresh'].some((path) => url.includes(path));

const doRefresh = async (): Promise<string> => {
  const refreshToken = Cookies.get('refreshToken');
  if (!refreshToken) throw new Error('No refresh token');

  const response = await RefreshServices.post<{
    data: { access_token: string; refresh_token?: string };
  }>('/auth/refresh', {
    refresh_token: refreshToken,
  });

  const { access_token: newAccessToken, refresh_token: newRefreshToken } = response.data.data;
  Cookies.set('accessToken', newAccessToken);
  if (newRefreshToken) {
    Cookies.set('refreshToken', newRefreshToken);
  }
  HeroServices.defaults.headers.common['Authorization'] = `Bearer ${newAccessToken}`;
  return newAccessToken;
};

HeroServices.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const accessToken = Cookies.get('accessToken');
    const refreshToken = Cookies.get('refreshToken');
    const url = config.url ?? '';

    if (!accessToken && refreshToken && !isAuthUrl(url)) {
      if (isRefreshing) {
        // Queue this request until refresh completes
        const token = await new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        });
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        isRefreshing = true;
        try {
          const newToken = await doRefresh();
          processQueue(null, newToken);
          config.headers.Authorization = `Bearer ${newToken}`;
        } catch (err) {
          processQueue(err, null);
          clearSessionAndRedirect();
          return Promise.reject(err);
        } finally {
          isRefreshing = false;
        }
      }
    } else if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }

    if (
      config.data instanceof Blob ||
      config.data instanceof ArrayBuffer ||
      (typeof File !== 'undefined' && config.data instanceof File)
    ) {
      config.headers['Content-Type'] = 'application/octet-stream';
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// ── Response Interceptor ─────────────────────────────────────────────────────
// Handle 401 from expired tokens that slipped through (e.g., token expired mid-flight)
HeroServices.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };
    const requestUrl = originalRequest.url ?? '';

    if (error.response?.status !== 401 || originalRequest._retry || isAuthUrl(requestUrl)) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({
          resolve: (token) => {
            originalRequest.headers = {
              ...originalRequest.headers,
              Authorization: `Bearer ${token}`,
            };
            resolve(HeroServices(originalRequest));
          },
          reject,
        });
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const newToken = await doRefresh();
      processQueue(null, newToken);
      originalRequest.headers = {
        ...originalRequest.headers,
        Authorization: `Bearer ${newToken}`,
      };
      return HeroServices(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      clearSessionAndRedirect();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);
