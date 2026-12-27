export interface Notification {
  id: string;
  type: string;
  data: {
    title?: string;
    body?: string;
    message?: string;
  } | null;
  read_at: string | null;
  created_at: string;
}

export interface NotificationsResponse {
  data: Notification[];
  meta: {
    unread: number;
  };
}
