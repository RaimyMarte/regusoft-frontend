import {
  extractApiError,
  httpClient,
  unwrapApiResponse,
} from '../../../core/api/httpClient';
import { ApiResponse } from '../../../core/api/types';
import { RegulatoryNotification } from '../types/notification';

export const notificationService = {
  async listNotifications(): Promise<RegulatoryNotification[]> {
    try {
      const { data } = await httpClient.get<
        ApiResponse<{ notifications: RegulatoryNotification[] }>
      >('/notifications');
      return unwrapApiResponse(data).notifications;
    } catch (error) {
      throw extractApiError(error);
    }
  },

  async markAsRead(id: string): Promise<RegulatoryNotification> {
    try {
      const { data } = await httpClient.patch<
        ApiResponse<{ notification: RegulatoryNotification }>
      >(`/notifications/${encodeURIComponent(id)}/read`);
      return unwrapApiResponse(data).notification;
    } catch (error) {
      throw extractApiError(error);
    }
  },
};
