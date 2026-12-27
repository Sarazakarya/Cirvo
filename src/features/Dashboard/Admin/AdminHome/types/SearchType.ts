export type SearchResult = {
  id: string;
  label: string;
  type: "member" | "recording";
  href: string;
};

export type SearchMember = {
  id: string;
  user: {
    name: string;
  };
};

export type SearchRecording = {
  id: string;
  room_name: string;
};
