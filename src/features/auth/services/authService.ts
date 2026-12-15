import {
  extractApiError,
  httpClient,
  unwrapApiResponse,
} from '../../../core/api/httpClient';
import { ApiResponse } from '../../../core/api/types';
import {
  AuthSession,
  AuthUser,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
} from '../types/auth';

export const authService = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
    try {
      const { data } = await httpClient.post<ApiResponse<LoginResponse>>(
        '/auth/login',
        payload
      );
      return unwrapApiResponse(data);
    } catch (error) {
      throw extractApiError(error);
    }
  },

  async register(payload: RegisterPayload): Promise<AuthUser> {
    try {
      const { data } = await httpClient.post<ApiResponse<{ user: AuthUser }>>(
        '/auth/register',
        payload
      );
      return unwrapApiResponse(data).user;
    } catch (error) {
      throw extractApiError(error);
    }
  },

  async logout(): Promise<void> {
    try {
      await httpClient.post<ApiResponse<{ message: string }>>('/auth/logout');
    } catch (error) {
      throw extractApiError(error);
    }
  },

  async listSessions(): Promise<AuthSession[]> {
    try {
      const { data } = await httpClient.get<
        ApiResponse<{ sessions: AuthSession[] }>
      >('/auth/sessions');
      return unwrapApiResponse(data).sessions;
    } catch (error) {
      throw extractApiError(error);
    }
  },
};
