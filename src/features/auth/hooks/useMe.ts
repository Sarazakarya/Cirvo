"use client";

import { useEffect, useState } from "react";
import { getMe } from "../api/getMe";

export type CurrentUser = {
  id: string;
  name: string;
  role?: string;
};

export function useMe() {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchUser() {
      try {
        const { data } = await getMe();

        if (isMounted) {
          setUser({
            id: String(data.id ?? ""),
            name: data.name,
            role: data.memberships?.[0]?.role,
          });
        }
      } catch (err) {
        console.error("GET ME ERROR:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    void fetchUser();

    return () => {
      isMounted = false;
    };
  }, []);

  return { user, loading };
}
