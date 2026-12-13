import { faq, FooterColumnKey, LearnMoreKey, plans, TestimonialKey } from "../data/home";

export type PlanKey = (typeof plans)[number]["key"];

export type FAQKey = (typeof faq)[number];

export interface TestimonialItem {
  key: TestimonialKey;
  initials: string;
  avatarBg: string;
  featured?: boolean;
  accentSide?: "left" | "right";
}

export interface LearnMoreItem {
  key: LearnMoreKey;
  href: string;
  iconBg: string;
  iconColor: string;
}

export interface FooterLinkItem {
  key: string;
  href: string;
}

export interface FooterColumnItem {
  key: FooterColumnKey;
  links: FooterLinkItem[];
}
