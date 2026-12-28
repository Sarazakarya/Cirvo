"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "next-intl";
import SolidAvatar from "../../AdminHome/atoms/SolidAvatar";
import { Message } from "../types/messages";

interface Props {
  messages: Message[];
  myId: string;
}

const MessageList = ({ messages, myId }: Props) => {
  const locale = useLocale();
  const listRef = useRef<HTMLUListElement>(null);

  const sorted = [...messages].sort((a, b) =>
    a.created_at.localeCompare(b.created_at),
  );
  const lastId = sorted.at(-1)?.id;

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [lastId]);

  return (
    <ul ref={listRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
      {sorted.map((m) => {
        const isMine = m.sender.id === myId || m.sender.id === "me";

        return (
          <li
            key={m.id}
            className={`flex gap-3 ${isMine ? "flex-row-reverse" : ""}`}
          >
            <SolidAvatar
              initials={m.sender.name.trim().slice(0, 2).toUpperCase()}
              colorClass="bg-primary"
              className="size-8 text-xs"
            />

            <div
              className={`flex min-w-0 flex-col ${isMine ? "items-end" : "items-start"}`}
            >
              <p className="ds-text-sm ds-text-primary font-semibold">
                {m.sender.name}{" "}
                <span className="ds-text-secondary text-xs font-normal">
                  {new Date(m.created_at).toLocaleTimeString(locale, {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </p>
              <p
                dir="auto"
                className="ds-text-sm ds-text-primary max-w-full wrap-break-word"
              >
                {m.body}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default MessageList;
