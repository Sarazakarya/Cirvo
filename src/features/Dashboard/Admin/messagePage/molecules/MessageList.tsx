"use client";

import { useLocale } from "next-intl";
import SolidAvatar from "../../AdminHome/atoms/SolidAvatar";
import { Message } from "../types/messages";

const MessageList = ({ messages }: { messages: Message[] }) => {
  const locale = useLocale();

  const sorted = [...messages].sort((a, b) =>
    a.created_at.localeCompare(b.created_at),
  );

  return (
    <ul className="flex-1 space-y-4 overflow-y-auto p-4">
      {sorted.map((m) => (
        <li key={m.id} className="flex gap-3">
          <SolidAvatar
            initials={m.sender.name.trim().slice(0, 2).toUpperCase()}
            colorClass="bg-primary"
            className="size-8 text-xs"
          />

          <div className="min-w-0">
            <p className="ds-text-sm ds-text-primary font-semibold">
              {m.sender.name}{" "}
              <span className="ds-text-secondary text-xs font-normal">
                {new Date(m.created_at).toLocaleTimeString(locale, {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </p>
            <p dir="auto" className="ds-text-sm ds-text-primary break-words">
              {m.body}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default MessageList;
