"use client";

import { useState } from "react";
import { conversation, init_message } from "../data/messages";
import type { ChatMessage } from "../types/messages";

export const useChat = () => {
  const [activeId, setActiveId] = useState(conversation);
  const [messages, setMessages] = useState<ChatMessage[]>(init_message);

  const activeMessages = messages.filter(
    (message) => message.conversationId === activeId,
  );

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      conversationId: activeId,
      sender: "me",
      time: new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      text: text.trim(),
    };

    setMessages([...messages, newMessage]);
  };

  return {
    activeId,
    setActiveId,
    activeMessages,
    sendMessage,
  };
};