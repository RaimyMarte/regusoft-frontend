import { useCallback, useEffect, useState } from 'react';
import { setUnauthorizedHandler } from '../../../core/api/httpClient';
import { tokenStorage } from '../../../core/auth/tokenStorage';
import { authService } from '../services/authService';
import {
  AuthSession,
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from '../types/auth';

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(() => tokenStorage.getUser());
  const [sessions, setSessions] = useState<AuthSession[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingSessions, setIsLoadingSessions] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const clearLocalSession = useCallback(() => {
    tokenStorage.clear();
    setUser(null);
    setSessions([]);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(clearLocalSession);
    return () => setUnauthorizedHandler(null);
  }, [clearLocalSession]);

  const login = useCallback(async (payload: LoginPayload) => {
    setIsSubmitting(true);
    setAuthError(null);

    try {
      const result = await authService.login(payload);
      tokenStorage.setSession({
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        sessionId: result.sessionId,
        user: result.user,
      });
      setUser(result.user);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No se pudo iniciar sesión.';
      setAuthError(message);
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const register = useCallback(
    async (payload: RegisterPayload) => {
      setIsSubmitting(true);
      setAuthError(null);

      try {
        await authService.register(payload);
        await login({ email: payload.email, password: payload.password });
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : 'No se pudo registrar el usuario.';
        setAuthError(message);
        throw error;
      } finally {
        setIsSubmitting(false);
      }
    },
    [login]
  );

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch {
      // Clear local session even if the server session already expired
    } finally {
      clearLocalSession();
    }
  }, [clearLocalSession]);

  const loadSessions = useCallback(async () => {
    setIsLoadingSessions(true);
    try {
      const data = await authService.listSessions();
      setSessions(data);
    } finally {
      setIsLoadingSessions(false);
    }
  }, []);

  const canWrite =
    user?.role === 'ADMIN' || user?.role === 'COMPLIANCE_OFFICER';

  return {
    user,
    isAuthenticated: Boolean(user && tokenStorage.getAccessToken()),
    canWrite,
    currentSessionId: tokenStorage.getSessionId(),
    sessions,
    isSubmitting,
    isLoadingSessions,
    authError,
    setAuthError,
    login,
    register,
    logout,
    loadSessions,
  };
}
