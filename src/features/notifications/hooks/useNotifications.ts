import { useCallback, useEffect, useMemo, useState } from 'react';
import { notificationService } from '../services/notificationService';
import { RegulatoryNotification } from '../types/notification';

export function useNotifications() {
  const [notifications, setNotifications] = useState<RegulatoryNotification[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(false);
  const [markingId, setMarkingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchNotifications = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await notificationService.listNotifications();
      setNotifications(data);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Error al cargar las notificaciones regulatorias.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchNotifications();
  }, [fetchNotifications]);

  const markAsRead = useCallback(async (id: string) => {
    setMarkingId(id);
    setError(null);

    try {
      const updated = await notificationService.markAsRead(id);
      setNotifications((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'No se pudo marcar la notificación como leída.';
      setError(message);
    } finally {
      setMarkingId(null);
    }
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.isRead).length,
    [notifications]
  );

  return {
    notifications,
    unreadCount,
    isLoading,
    markingId,
    error,
    markAsRead,
    refresh: fetchNotifications,
  };
}
