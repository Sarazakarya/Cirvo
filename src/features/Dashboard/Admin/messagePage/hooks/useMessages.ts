"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { getConversations, getMessages, sendMessage } from "../api/messages";
import { Message } from "../types/messages";

export const useConversations = (orgId: string) =>
  useApiQuery({
    queryKey: ["conversations", orgId],
    queryFn: () => getConversations(orgId),
    options: {
      enabled: !!orgId,
      refetchInterval: 30000,
    },
  });

export const useMessages = (orgId: string, id?: string) =>
  useApiQuery({
    queryKey: ["messages", orgId, id],
    queryFn: () => getMessages(orgId, id!),
    options: {
      enabled: !!orgId && !!id,
      refetchInterval: 5000,
    },
  });

export const useSendMessage = (orgId: string, id?: string) => {
  const queryClient = useQueryClient();

  return useApiMutation<string, { data: Message }>({
    mutationFn: (body) => sendMessage(orgId, id!, body),
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["messages", orgId, id],
        });

        queryClient.invalidateQueries({
          queryKey: ["conversations", orgId],
        });
      },
    },
  });
};
