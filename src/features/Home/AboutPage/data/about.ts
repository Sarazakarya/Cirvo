import { Lock, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";

export const stat = ["orgs", "people", "hours", "uptime"] as const;

export interface Belief {
  key: "honest" | "privacy" | "simplicity";
  icon: LucideIcon;
  bars: { key: "connected" | "idle" | "media"; value: number }[]; // value = % of the bar
}

export const BELIEFS: Belief[] = [
  {
    key: "honest",
    icon: ShieldCheck,
    bars: [
      { key: "connected", value: 70 },
      { key: "idle", value: 20 },
      { key: "media", value: 50 },
    ],
  },
  { key: "privacy", icon: Lock, bars: [] },
  { key: "simplicity", icon: Sparkles, bars: [] },
];

export const status = {
  available: "bg-green-500",
  focusing: "bg-amber-500",
  inCall: "bg-red-500",
} as const;

export const team = [
  { key: "yasmin", status: "available", location: "studioA" },
  { key: "mohamed", status: "focusing", location: "focusRoom" },
  { key: "heba", status: "available", location: "lounge" },
  { key: "khaled", status: "inCall", location: "lobby" },
] as const;
