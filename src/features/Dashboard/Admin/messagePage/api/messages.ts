import apiClient from "@/services/ApiClient";
import { Conversation, Message } from "../types/messages";

export const getConversations = (orgId: string) =>
  apiClient.get<{ data: Conversation[] }>(`/orgs/${orgId}/conversations`);

export const getMessages = (orgId: string, id: string) =>
  apiClient.get<{ data: Message[] }>(
    `/orgs/${orgId}/conversations/${id}/messages`,
  );

export const sendMessage = (orgId: string, id: string, body: string) =>
  apiClient.post<{ data: Message }>(
    `/orgs/${orgId}/conversations/${id}/messages`,
    { body },
  );
