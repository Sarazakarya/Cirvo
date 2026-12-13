export const partners = [
  "Baraknem Academy",
  "Q-Hit Labs",
  "Masar Bootcamp",
  "Zebray Tech",
  "Lumen School",
];

export const steps = ["schedule", "join", "measure", "report"] as const;
export const Lateness = ["statuses", "reconnects", "audit"] as const;
export const RECORDING_POINT_KEYS = ["folders", "links", "retry"] as const;
export const ROLE_KEYS = [
  "superAdmin",
  "orgAdmin",
  "mentor",
  "student",
  "guest",
] as const;

export const plans = [
  {
    key: "starter",
    price: 8,
    featured: false,
    href: "/sign-up",
  },
  {
    key: "academy",
    price: 12,
    featured: true,
    href: "/sign-up",
  },
  {
    key: "institution",
    price: 20,
    featured: false,
    href: "/sign-up",
  },
] as const;

export const faq = ["schedule", "connected", "signIn", "recordings"] as const;

export type TestimonialKey = "mona" | "omar" | "laila";
export type LearnMoreKey = "features" | "security" | "helpCenter";
export type FooterColumnKey = "product" | "company" | "trust";

import {
  FooterColumnItem,
  LearnMoreItem,
  TestimonialItem,
} from "../types/HomeType";

export const testimonials: TestimonialItem[] = [
  {
    key: "mona",
    initials: "MA",
    avatarBg: "bg-[#6254e7]",
    accentSide: "left",
  },
  {
    key: "omar",
    initials: "OH",
    avatarBg: "bg-[#1d4ed8]",
    featured: true,
  },
  {
    key: "laila",
    initials: "LM",
    avatarBg: "bg-[#9a3412]",
    accentSide: "right",
  },
];

export const learnMoreItems: LearnMoreItem[] = [
  {
    key: "features",
    href: "/features",
    iconBg: "ds-bg-brand-soft",
    iconColor: "ds-text-brand",
  },
  {
    key: "security",
    href: "/security",
    iconBg: "ds-bg-purple-soft",
    iconColor: "text-[#6254e7]",
  },
  {
    key: "helpCenter",
    href: "/help-center",
    iconBg: "ds-bg-green-soft",
    iconColor: "ds-text-success",
  },
];

