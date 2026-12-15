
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
