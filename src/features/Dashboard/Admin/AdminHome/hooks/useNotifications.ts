"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import {
  getNotifications,
  markAllNotificationsRead,
} from "../api/notifications";
import type { NotificationsResponse } from "../types/Notification";

export const useNotifications = (orgId?: string) => {
  return useApiQuery<NotificationsResponse>({
    queryKey: ["notifications", orgId],
    queryFn: () => getNotifications(orgId!),
    options: {
      enabled: !!orgId,
      refetchInterval: 30000,
    },
  });
};

export const useMarkAllNotificationsRead = (orgId?: string) => {
  const queryClient = useQueryClient();

  return useApiMutation<void, unknown>({
    mutationFn: () => markAllNotificationsRead(orgId!),
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["notifications", orgId],
        });
      },
    },
  });
};
