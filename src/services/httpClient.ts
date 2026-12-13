import axios, { AxiosError } from 'axios';
import { ApiResponse } from '../types/regulatoryRecord';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

export const httpClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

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
