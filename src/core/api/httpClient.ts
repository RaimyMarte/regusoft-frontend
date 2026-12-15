import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { RefreshResponse } from '../../features/auth/types/auth';
import { tokenStorage } from '../auth/tokenStorage';
import { ApiResponse } from './types';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

type UnauthorizedHandler = () => void;
let unauthorizedHandler: UnauthorizedHandler | null = null;

export function setUnauthorizedHandler(handler: UnauthorizedHandler | null) {
  unauthorizedHandler = handler;
}

export const httpClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

httpClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = tokenStorage.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = tokenStorage.getRefreshToken();
  if (!refreshToken) return null;

  try {
    const { data } = await axios.post<ApiResponse<RefreshResponse>>(
      `${API_BASE_URL}/auth/refresh`,
      { refreshToken },
      { headers: { 'Content-Type': 'application/json' }, timeout: 10000 }
    );

    if (!data.success || !data.data) {
      return null;
    }

    tokenStorage.setSession({
      accessToken: data.data.accessToken,
      refreshToken: data.data.refreshToken,
      sessionId: data.data.sessionId,
    });

    return data.data.accessToken;
  } catch {
    return null;
  }
}

httpClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiResponse<null>>) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;
    const status = error.response?.status;
    const errorCode = error.response?.data?.error?.code;
    const requestUrl = originalRequest?.url || '';

    const isAuthEndpoint =
      requestUrl.includes('/auth/login') ||
      requestUrl.includes('/auth/register') ||
      requestUrl.includes('/auth/refresh');

    if (
      status === 401 &&
      !isAuthEndpoint &&
      originalRequest &&
      !originalRequest._retry &&
      errorCode === 'INVALID_TOKEN'
    ) {
      originalRequest._retry = true;

      if (!refreshPromise) {
        refreshPromise = refreshAccessToken().finally(() => {
          refreshPromise = null;
        });
      }

      const newAccessToken = await refreshPromise;
      if (newAccessToken) {
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return httpClient(originalRequest);
      }
    }

    if (
      status === 401 &&
      !isAuthEndpoint &&
      (errorCode === 'SESSION_REVOKED' ||
        errorCode === 'SESSION_INACTIVE' ||
        errorCode === 'UNAUTHORIZED' ||
        errorCode === 'INVALID_TOKEN')
    ) {
      tokenStorage.clear();
      unauthorizedHandler?.();
    }

    return Promise.reject(error);
  }
);

export function extractApiError(error: unknown): Error {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiResponse<null>>;
    const apiMessage = axiosError.response?.data?.error?.message;

    if (apiMessage) {
      return new Error(apiMessage);
    }

    if (axiosError.code === 'ECONNABORTED') {
      return new Error('La solicitud tardó demasiado tiempo. Intenta nuevamente.');
    }

    if (!axiosError.response) {
      return new Error(
        'No se pudo conectar con el servidor. Verifica que el backend esté activo.'
      );
    }

    return new Error(
      `Error del servidor (${axiosError.response.status}). Intenta nuevamente.`
    );
  }

  if (error instanceof Error) {
    return error;
  }

  return new Error('Ocurrió un error inesperado.');
}

export function unwrapApiResponse<T>(payload: ApiResponse<T>): T {
  if (!payload.success || payload.data === null) {
    throw new Error(
      payload.error?.message || 'La respuesta del servidor no fue válida.'
    );
  }

  return payload.data;
}
