import { cookies } from "next/headers";
import { cache } from "react";
import { fetchUser, parseUser, USER_COOKIE } from "./me";

export const getServerUser = cache(async () => {
  const store = await cookies();

  return (
    parseUser(store.get(USER_COOKIE)?.value) ??
    fetchUser(store.toString(), store.get("orgId")?.value)
  );
});
