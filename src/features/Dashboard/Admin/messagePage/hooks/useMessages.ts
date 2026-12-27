"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { useAlert } from "@/shared/hooks/useAlert";
import { getConversations, getMessages, sendMessage } from "../api/messages";
import type { Message } from "../types/messages";

export const useConversations = (orgId: string) =>
  useApiQuery({
    queryKey: ["conversations", orgId],
    queryFn: () => getConversations(orgId),
    options: {
      enabled: !!orgId,
      refetchInterval: 10000,
    },
  });

export const useMessages = (orgId: string, id?: string) =>
  useApiQuery({
    queryKey: ["messages", orgId, id],
    queryFn: () => getMessages(orgId, id!),
    options: {
      enabled: !!orgId && !!id,
      refetchInterval: 3000,
    },
  });

export const useSendMessage = (orgId: string, id?: string) => {
  const queryClient = useQueryClient();
  const { showAlert } = useAlert();

  return useMutation({
    mutationFn: (body: string) => sendMessage(orgId, id!, body),

    onMutate: async (body) => {
      const queryKey = ["messages", orgId, id];

      await queryClient.cancelQueries({ queryKey });

      const previous = queryClient.getQueryData<{ data: Message[] }>(queryKey);

      const temp = {
        id: `temp-${Date.now()}`,
        body,
        sender: { id: "me", name: "Me", role: "" },
        created_at: new Date().toISOString(),
      } as unknown as Message;

      queryClient.setQueryData<{ data: Message[] }>(queryKey, (old) => ({
        ...old,
        data: [...(old?.data ?? []), temp],
      }));

      return { previous, queryKey };
    },

    onError: (_error, _body, context) => {
      if (context) {
        queryClient.setQueryData(context.queryKey, context.previous);
      }

      showAlert("error", "Message could not be sent");
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["messages", orgId, id],
      });

      queryClient.invalidateQueries({
        queryKey: ["conversations", orgId],
      });
    },
  });
};
