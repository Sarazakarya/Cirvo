import { FooterColumnItem } from "@/features/Home/HomePage/types/HomeType";

export type PlanId = "basic" | "plus" | "business";
export type BillingCycle = "monthly" | "yearly";

export const BILLING_CYCLES: BillingCycle[] = ["monthly", "yearly"];

export interface Plan {
  id: PlanId;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
}

export const plans: Plan[] = [
  {
    id: "basic",
    monthlyPrice: 25,
    yearlyPrice: 20,
    features: [
      "responses100",
      "user1",
      "unlimitedSurveys",
      "unlimitedQuestions",
    ],
  },
  {
    id: "plus",
    monthlyPrice: 50,
    yearlyPrice: 40,
    features: ["responses1000", "users3", "everythingBasic", "dropOffRates"],
  },
  {
    id: "business",
    monthlyPrice: 83,
    yearlyPrice: 66,
    features: [
      "responses10000",
      "users5",
      "everythingPlus",
      "conversionTracking",
    ],
  },
];

export const footerColumns: FooterColumnItem[] = [
  {
    key: "product",
    links: [
      { key: "virtualOffice", href: "/virtual-office" },
      { key: "attendance", href: "/attendance" },
      { key: "recordings", href: "/recordings" },
      { key: "pricing", href: "/pricing" },
    ],
  },
  {
    key: "company",
    links: [
      { key: "about", href: "/about" },
      { key: "careers", href: "/careers" },
      { key: "contact", href: "/contact" },
    ],
  },
  {
    key: "trust",
    links: [
      { key: "security", href: "/security" },
      { key: "privacy", href: "/privacy" },
      { key: "terms", href: "/terms" },
    ],
  },
];
