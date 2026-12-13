
export const count = 14;

export const onlineUser = [
  { person: "omar", room: "studioA", color: "bg-[#7c6cf0]" },
  { person: "laila", room: "studioA", color: "bg-[#a0522d]" },
  { person: "karim", room: "studioA", color: "bg-[#b91c1c]" },
  { person: "nour", room: "lobby", color: "bg-[#047857]" },
  { person: "ahmed", room: "lounge", color: "bg-[#2f7bff]" },
  { person: "farida", room: "studioA", color: "bg-[#7c6cf0]" },
  { person: "hany", room: "mentorDesks", color: "bg-[#0e7490]" },
  { person: "dina", room: "phoneRoom", color: "bg-[#a0522d]" },
] as const;

export const cuurentroom = "lobby";

export const callTails = [
  { initials: "MA", label: "you", colorClass: "from-[#10b981] to-[#047857]" },
  { initials: "TG", label: "guest", colorClass: "from-[#22c55e] to-[#15803d]" },
] as const;


export const LINK_TYPES = ["guest", "member", "passwordless"] as const;
export const LINK_ROOMS = ["lobby", "studioA", "mentorDesks", "lounge"] as const;
export const LINK_PERMISSIONS = ["hostApproval", "microphone", "camera", "screenShare", "chat"] as const;
