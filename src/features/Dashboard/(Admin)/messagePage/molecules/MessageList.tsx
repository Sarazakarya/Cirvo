"use client";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { ChatMessage } from "../types/messages";
import { Sender_color } from "../data/messages";
import MessageItem from "./MessageItem";


const MessageList = ({ messages }: { messages: ChatMessage[] }) => {
  const t = useTranslations("dashboard.messages");
  const tp = useTranslations("dashboard.people");
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages]);

  if (messages.length === 0) {
    return (
      <p className="ds-text-sm ds-text-secondary flex flex-1 items-center justify-center p-4 text-center">
        {t("empty")}
      </p>
    );
  }

  return (
    <ul ref={listRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
      {messages.map((message) => {
        const text = message.textKey ? t(`demo.${message.textKey}`) : (message.text ?? "");

        if (message.sender === "me") {
          return (
            <MessageItem
              key={message.id}
              own
              name=""
              initials=""
              colorClass={Sender_color.me}
              time={message.time}
              text={text}
            />
          );
        }

        return (
          <MessageItem
            key={message.id}
            own={false}
            name={tp(`${message.sender}.name`)}
            initials={tp(`${message.sender}.initials`)}
            colorClass={Sender_color[message.sender]}
            time={message.time}
            text={text}
          />
        );
      })}
    </ul>
  );
};

export default MessageList;
