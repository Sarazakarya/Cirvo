"use client";

import { useState } from "react";
import { keepPreviousData } from "@tanstack/react-query";
import useDebouncedValue from "@/shared/hooks/useDebouncedValue";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { searchMembers, searchRecordings } from "../api/search";
import type { SearchResult } from "../types/SearchType";

export default function useSearch(orgId?: string, role?: string) {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);

  const term = text.trim();
  const search = useDebouncedValue(term, 250);

  const query = useApiQuery<SearchResult[]>({
    queryKey: ["search", orgId, role, search],
    queryFn: async () => {
      const [members, recordings] = await Promise.all([
        role === "admin" ? searchMembers(orgId!, search) : null,
        searchRecordings(orgId!, search),
      ]);

      return [
        ...(members?.data ?? []).slice(0, 5).map((member) => ({
          id: member.id,
          label: member.user.name,
          type: "member" as const,
          href: `/${role}/members`,
        })),
        ...recordings.data.slice(0, 5).map((recording) => ({
          id: recording.id,
          label: recording.room_name,
          type: "recording" as const,
          href: `/${role}/recordings`,
        })),
      ];
    },
    options: {
      enabled: !!orgId && search.length >= 2,
      placeholderData: keepPreviousData,
    },
  });

  return {
    text,
    setText,
    open,
    setOpen,
    showList: open && term.length >= 2,
    results: query.data ?? [],
    isSearching: query.isFetching || search !== term,
    isError: query.isError,
  };
}
