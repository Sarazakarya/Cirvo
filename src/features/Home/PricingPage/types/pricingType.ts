export type Plan = {
  key: string;
  name: string;
  blurb: string;
  badge: string | null;
  highlights: string[];
  cta: { label: string; to: string } | null;
  price_per_seat: { month: number; year: number };
  limits: {
    seats: number | null;
    workspaces: number | null;
    rooms: number | null;
    storage_gb: number | null;
    guest_minutes: number | null;
  };
};

export type PlansResponse = {
  data: Plan[];
  meta: { currency: string };
};
