export const USER_COOKIE = "cirvo-user";

export type ServerUser = {
  id: string;
  membershipId?: string;
  isPlatformAdmin: boolean;
  organizationId?: string;
  organizations: { id: string; name: string; role: string }[];
  name: string;
  role?: string;
  initials: string;
  workspace: string;
  timezone: string;
};

type Membership = {
  id: string;
  role: string;
  status: string;
  organization: { id: string; name: string; timezone?: string };
};

export async function fetchUser(
  cookie: string,
  orgId?: string,
): Promise<ServerUser | null> {
  const backend = process.env.BACKEND_URL?.trim().replace(/\/$/, "");
  const appUrl = process.env.APP_URL?.trim() || "http://localhost:5173";
  if (!backend) throw new Error("BACKEND_URL is not defined");

  const res = await fetch(`${backend}/api/v1/me`, {
    headers: {
      Accept: "application/json",
      Cookie: cookie,
      Origin: appUrl,
      Referer: `${appUrl}/`,
    },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });

  if (res.status === 401) return null;
  if (!res.ok) throw new Error(`GET /me failed: ${res.status}`);

  const { data } = await res.json();
  const active: Membership[] = (data.memberships ?? []).filter(
    (m: Membership) => m.status === "active",
  );
  const current = active.find((m) => m.organization.id === orgId) ?? active[0];
  const name = data.name as string;

  return {
    id: data.id,
    membershipId: current?.id,
    isPlatformAdmin: Boolean(data.is_platform_admin),
    organizationId: current?.organization.id,
    organizations: active.map((m) => ({
      id: m.organization.id,
      name: m.organization.name,
      role: m.role,
    })),
    name,
    role: current?.role,
    initials: name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase())
      .join(""),
    workspace: current?.organization.name ?? "",
    timezone: current?.organization.timezone ?? "Africa/Cairo",
  };
}

export function parseUser(value?: string): ServerUser | undefined {
  try {
    return value ? (JSON.parse(value) as ServerUser) : undefined;
  } catch {
    return undefined;
  }
}
