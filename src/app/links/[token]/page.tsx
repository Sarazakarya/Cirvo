"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import apiClient from "@/services/ApiClient";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useApiQuery } from "@/shared/hooks/useApiQuery";

type LinkInfo = {
  data: {
    type: string;
    organization: { name: string };
    room: { id: string; name: string } | null;
  };
};

export default function LinkPage() {
  const { token } = useParams<{ token: string }>();
  const router = useRouter();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const { data, isPending, isError } = useApiQuery({
    queryKey: ["link", token],
    queryFn: () => apiClient.get<LinkInfo>(`/links/${token}`),
  });
  const link = data?.data;

  const accept = useApiMutation<void, unknown>({
    mutationFn: () =>
      apiClient.post(
        `/links/${token}/accept`,
        link?.type === "guest" ? { display_name: name } : {},
      ),
    options: {
      onSuccess: async () => {
        if (link?.type === "guest") {
          setMessage("You are in. Waiting for the host.");
          return;
        }

        // A member: open the room in their own dashboard
        const me = await apiClient.get<{
          data: { memberships: { role: string }[] };
        }>("/me");
        const role = me.data.memberships[0]?.role;
        const room = link?.room ? `?room=${link.room.id}` : "";
        router.replace(`/${role}/virtual-office${room}`);
      },
      onError: (error) => {
        setMessage(
          isAxiosError(error) && error.response?.status === 401
            ? "Please sign in first, then open the link again."
            : (isAxiosError(error) && error.response?.data?.message) ||
                "Something went wrong",
        );
      },
    },
  });

  if (isPending) return <p className="p-10 text-center">Loading...</p>;
  if (isError || !link) {
    return <p className="p-10 text-center">This link is not valid.</p>;
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-3 p-6 text-center">
      <h1 className="text-xl font-bold">{link.organization.name}</h1>
      {link.room && <p>{link.room.name}</p>}

      {link.type === "guest" && (
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="rounded-lg border border-border bg-transparent px-3 py-2"
        />
      )}

      <button
        type="button"
        onClick={() => accept.mutate()}
        disabled={accept.isPending || (link.type === "guest" && !name.trim())}
        className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        Join
      </button>

      {message && <p role="status">{message}</p>}
    </main>
  );
}
