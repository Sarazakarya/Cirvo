export type DashboardResponse = {
  data: {
    from: string;
    to: string;
    totals: unknown;
    teams: { id: string; name: string }[];
    days: { date: string }[];
  };
};

export type PresenceResponse = {
  data: {
    membership: { id: string; name: string; role: string };
    since: string;
    presence: string;
    place: {
      workspace_id: string;
      room: { id: string; name: string } | null;
      status: string;
      in_conversation: boolean;
    } | null;
  }[];
};

export type CorrectionRequestsResponse = {
  data: unknown[];
};
