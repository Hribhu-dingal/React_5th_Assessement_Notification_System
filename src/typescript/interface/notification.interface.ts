import type { NotificationType } from "../type/notification.type";

export interface Notification {
  id: string;
  message: string;
  type: NotificationType;
}

export interface NotificationState {
  notifications: Notification[];
}