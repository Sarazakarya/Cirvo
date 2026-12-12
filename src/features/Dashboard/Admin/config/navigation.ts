import {
  CreditCard,
  DoorOpen,
  GraduationCap,
  LayoutDashboard,
  ListChecks,
  Link2,
  type LucideIcon,
  MessageSquare,
  CalendarDays,
  ScrollText,
  Settings,
  TrendingUp,
  Users,
  Video,
  Building2,
} from "lucide-react";
import { Role } from "../data/session";

export interface NavItemConfig {
  key: string;
  href: string;
  icon: LucideIcon;
  exact?: boolean;
  badge?: number;
  badgeTone?: "brand" | "warning";
}

export interface NavSection {
  key: "attendance" | "workspace" | "organization" | null;
  items: NavItemConfig[];
}

const ADMIN_NAV: NavSection[] = [
  {
    key: null,
    items: [
      { key: "overview", href: "/admin", icon: LayoutDashboard, exact: true },
      { key: "virtualOffice", href: "/admin/virtual-office", icon: Building2 },
      {
        key: "messages",
        href: "/admin/messages",
        icon: MessageSquare,
        badge: 3,
        badgeTone: "brand",
      },
    ],
  },
  {
    key: "attendance",
    items: [
      {
        key: "todayAttendance",
        href: "/admin/today-attendance",
        icon: ListChecks,
        badge: 4,
        badgeTone: "warning",
      },
      { key: "schedules", href: "/admin/schedules", icon: CalendarDays },
      { key: "reports", href: "/admin/reports", icon: TrendingUp },
    ],
  },
  {
    key: "workspace",
    items: [
      { key: "members", href: "/admin/members", icon: Users },
      { key: "students", href: "/admin/students", icon: GraduationCap },
      { key: "rooms", href: "/admin/rooms", icon: DoorOpen },
      { key: "recordings", href: "/admin/recordings", icon: Video },
      { key: "accessLinks", href: "/admin/access-links", icon: Link2 },
    ],
  },
  {
    key: "organization",
    items: [
      { key: "auditLog", href: "/admin/audit-log", icon: ScrollText },
      { key: "billing", href: "/admin/billing", icon: CreditCard },
      { key: "preferences", href: "/admin/preferences", icon: Settings },
    ],
  },
];

export const NAV_BY_ROLE: Record<Role, NavSection[]> = {
  admin: ADMIN_NAV,
  mentor: [],
  student: [],
};
