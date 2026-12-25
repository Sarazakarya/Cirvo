"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { getConversations, getMessages, sendMessage } from "../api/messages";
import { Message } from "../types/messages";

export const useConversations = (orgId: string) =>
  useQuery({
    queryKey: ["conversations", orgId],
    queryFn: () => getConversations(orgId),
    refetchInterval: 10000,
  });

export const useMessages = (orgId: string, id?: string) =>
  useQuery({
    queryKey: ["messages", orgId, id],
    queryFn: () => getMessages(orgId, id!),
    enabled: !!id,
    refetchInterval: 5000,
  });

export const useSendMessage = (orgId: string, id?: string) => {
  const queryClient = useQueryClient();

  return useApiMutation<string, { data: Message }>({
    mutationFn: (body) => sendMessage(orgId, id!, body),
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["messages", orgId, id] });
        queryClient.invalidateQueries({ queryKey: ["conversations", orgId] });
      },
    },
  });
};
