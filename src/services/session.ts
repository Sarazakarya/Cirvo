import { cookies } from "next/headers";
import { cache } from "react";

const BACKEND_URL = process.env.BACKEND_URL?.trim().replace(/\/$/, "");
const APP_URL = process.env.APP_URL?.trim() || "http://localhost:5173";

async function fetchWithRetry(url: string, options: RequestInit) {
  for (let attempt = 1; attempt < 3; attempt++) {
    try {
      return await fetch(url, options);
    } catch {
      console.warn(`Connection failed, attempt ${attempt}`);
    }
  }

  return fetch(url, options);
}

export const getServerUser = cache(async () => {
  if (!BACKEND_URL) {
    throw new Error("BACKEND_URL is not defined");
  }

  const cookieStore = await cookies();

  const res = await fetchWithRetry(`${BACKEND_URL}/api/v1/me`, {
    headers: {
      Accept: "application/json",
      Cookie: cookieStore.toString(),
      Referer: `${APP_URL}/`,
      Origin: APP_URL,
    },
    cache: "no-store",
  });

  if (res.status === 401) return null;
  if (!res.ok) throw new Error(`GET /me failed: ${res.status}`);

  const { data } = await res.json();

  const memberships = (data.memberships ?? []).filter(
    (m: { status: string }) => m.status === "active",
  );

  const selectedId = cookieStore.get("orgId")?.value;

  const membership =
    memberships.find(
      (m: { organization: { id: string } }) => m.organization.id === selectedId,
    ) ?? memberships[0];

  const name = data.name as string;

  return {
    id: data.id as string,
    isPlatformAdmin: Boolean(data.is_platform_admin),
    organizationId: membership?.organization?.id as string | undefined,
    organizations: memberships.map(
      (m: { role: string; organization: { id: string; name: string } }) => ({
        id: m.organization.id,
        name: m.organization.name,
        role: m.role,
      }),
    ) as { id: string; name: string; role: string }[],
    name,
    role: membership?.role as string | undefined,
    initials: name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase())
      .join(""),
    workspace: (membership?.organization?.name ?? "") as string,
    timezone: (membership?.organization?.timezone ?? "Africa/Cairo") as string,
  };
});
