export type PersonKey = "omar" | "sara" | "laila";

export type SenderKey = PersonKey | "me";

export interface Channel {
  id: string;
}

export interface DirectChat {
  id: string; // "dm-laila"
  person: PersonKey;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  sender: SenderKey;
  time: string;
  text?: string;
  textKey?: string;
}

export type Sender = { id: string; name: string; role: string };

export type Message = {
  id: string;
  body: string;
  sender: Sender;
  created_at: string;
};

export type Conversation = {
  id: string;
  kind: "general" | "mentors" | "team" | "room" | "direct";
  name: string | null;
  other: Sender | null;
  last_message: Message | null;
  unread_count: number;
  last_message_at: string | null;
};
