import {
  Building2,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  DoorOpen,
  GraduationCap,
  Home,
  LayoutDashboard,
  Link2,
  ListChecks,
  type LucideIcon,
  MessageSquare,
  ScrollText,
  Settings,
  TrendingUp,
  Users,
  Video,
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
  key:
    | "attendance"
    | "workspace"
    | "organization"
    | "myWork"
    | "myStudies"
    | "myAccount"
    | null;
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

const MENTOR_NAV: NavSection[] = [
  {
    key: null,
    items: [
      { key: "home", href: "/mentor", icon: Home, exact: true },
      { key: "virtualOffice", href: "/mentor/virtual-office", icon: Building2 },
      {
        key: "message",
        href: "/mentor/messages",
        icon: MessageSquare,
        badge: 2,
        badgeTone: "brand",
      },
    ],
  },
  {
    key: "myWork",
    items: [
      { key: "mySessions", href: "/mentor/my-sessions", icon: CalendarDays },
      {
        key: "studentAttendance",
        href: "/mentor/student-attendance",
        icon: ListChecks,
        badge: 2,
        badgeTone: "warning",
      },
      { key: "recordings", href: "/mentor/recordings", icon: Video },
    ],
  },
  {
    key: "myAccount",
    items: [
      {
        key: "myAttendance",
        href: "/mentor/my-attendance",
        icon: CheckCircle2,
      },
      { key: "preferences", href: "/mentor/preferences", icon: Settings },
    ],
  },
];

const STUDENT_NAV: NavSection[] = [
  {
    key: null,
    items: [
      { key: "overview", href: "/student", icon: LayoutDashboard, exact: true },
      {
        key: "virtualOffice",
        href: "/student/virtual-office",
        icon: Building2,
      },
      {
        key: "message",
        href: "/student/messages",
        icon: MessageSquare,
        badge: 1,
        badgeTone: "brand",
      },
    ],
  },
  {
    key: "myStudies",
    items: [
      { key: "mySchedules", href: "/student/my-schedules", icon: CalendarDays },
      {
        key: "myAttendance",
        href: "/student/my-attendance",
        icon: CheckCircle2,
      },
      { key: "recordings", href: "/student/recordings", icon: Video },
    ],
  },
  {
    key: "myAccount",
    items: [
      { key: "preferences", href: "/student/preferences", icon: Settings },
    ],
  },
];

export const NAV_BY_ROLE: Record<Role, NavSection[]> = {
  admin: ADMIN_NAV,
  mentor: MENTOR_NAV,
  student: STUDENT_NAV,
};
