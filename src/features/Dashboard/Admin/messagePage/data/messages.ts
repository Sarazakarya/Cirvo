import { Channel,DirectChat,SenderKey ,ChatMessage} from "../types/messages";


export const channel: Channel[] = [{ id: "general" }, { id: "frontend" }, { id: "mentors" }];

export const directChat: DirectChat[] = [
  { id: "dm-laila", person: "laila" },
  { id: "dm-sara", person: "sara" },
];

export const  conversation= "general";

export const Sender_color: Record<SenderKey, string> = {
  omar: "bg-[#7c6cf0]",
  sara: "bg-[#2f7bff]",
  laila: "bg-[#e08a2c]",
  me: "bg-[#6254e7]",
};

export const init_message: ChatMessage[] = [
  { id: "m1", conversationId: "general", sender: "omar", time: "18:01", textKey: "omarStandup" },
  { id: "m2", conversationId: "general", sender: "sara", time: "18:05", textKey: "saraWalking" },
  { id: "m3", conversationId: "general", sender: "laila", time: "18:10", textKey: "lailaOfficeHours" },
  { id: "m4", conversationId: "general", sender: "me", time: "18:12", textKey: "meAfterSession" },

  { id: "m5", conversationId: "frontend", sender: "omar", time: "17:40", textKey: "omarNotes" },
  { id: "m6", conversationId: "mentors", sender: "sara", time: "17:55", textKey: "saraMentors" },
  { id: "m7", conversationId: "dm-laila", sender: "laila", time: "17:30", textKey: "lailaReview" },
  { id: "m8", conversationId: "dm-sara", sender: "sara", time: "17:20", textKey: "saraThanks" },
];
