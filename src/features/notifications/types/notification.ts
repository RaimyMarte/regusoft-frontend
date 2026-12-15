export type NotificationEvent = 'RECORD_CREATED' | 'STATUS_CHANGED';

export interface RegulatoryNotification {
  id: string;
  recordId: string;
  recordCode: string;
  event: NotificationEvent;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}
