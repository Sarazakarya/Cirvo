"use client";
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const MessageInput = ({ onSend }: { onSend: (text: string) => void }) => {
  const t = useTranslations("dashboard.messages");
  const [text, setText] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;

    onSend(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-border p-3">
      <Input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={t("writeMessage")}
        aria-label={t("writeMessage")}
        className="h-10"
      />

      <Button type="submit" variant={"gradient"}  size="lg" disabled={!text.trim()}>
        {t("send")}
      </Button>
    </form>
  );
};

export default MessageInput;
