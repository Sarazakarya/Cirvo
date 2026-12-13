import {
  Fingerprint,
  Shield,
  ClipboardList,
  Cloud,
  Phone,
  Clock,
  Lock,
  KeyRound,
  MonitorSmartphone,
  FileCheck,
  AlertTriangle,
} from "lucide-react";

export const securityFeatures = [
  {
    key: "isolation",
    icon: Fingerprint,
    iconClass: "bg-purple-50 text-purple-600",
  },
  {
    key: "permissions",
    icon: Shield,
    iconClass: "bg-blue-50 text-blue-600",
  },
  {
    key: "audit",
    icon: ClipboardList,
    iconClass: "bg-purple-50 text-purple-600",
  },
  {
    key: "recordings",
    icon: Cloud,
    iconClass: "bg-emerald-50 text-emerald-600",
  },
  {
    key: "phone",
    icon: Phone,
    iconClass: "bg-orange-50 text-orange-600",
  },
  {
    key: "retention",
    icon: Clock,
    iconClass: "bg-rose-50 text-rose-600",
  },
];

export const securityChecks = [
  {
    key: "encryption",
    icon: Lock,
  },
  {
    key: "passwords",
    icon: KeyRound,
  },
  {
    key: "sessions",
    icon: MonitorSmartphone,
  },
  {
    key: "oneSignIn",
    icon: Shield,
  },
  {
    key: "attemptLimits",
    icon: FileCheck,
  },
  {
    key: "accessLogs",
    icon: AlertTriangle,
  },
];
