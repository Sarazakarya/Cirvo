export type MemberRole = "mentor" | "student";
export type MemberStatus = "active" | "pending" | "inactive";
export type MemberAvailability = "online" | "offline" | "busy" | "inMeeting";

export interface Member {
  id: string;
  name: string;
  phone: string;
  team: string;
  role: MemberRole;
  availability: MemberAvailability;
  status: MemberStatus;
  initials: string;
  color: string;
}

export interface InviteMembersValues {
  phones: string[];
  team: string;
  role: MemberRole;
}
