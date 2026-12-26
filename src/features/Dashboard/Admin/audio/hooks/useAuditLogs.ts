"use client";

import { useState } from "react";
import { keepPreviousData } from "@tanstack/react-query";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getAuditLogs } from "../api/auditLogs";

const useAuditLogs = (orgId: string) => {
  const [page, setPage] = useState(1);

  const query = useApiQuery({
    queryKey: ["audit-logs", orgId, page],
    queryFn: () => getAuditLogs(orgId, page),
    options: {
      enabled: !!orgId,
      placeholderData: keepPreviousData,
    },
  });

  return {
    logs: query.data?.data ?? [],
    meta: query.data?.meta,
    page,
    setPage,
    isPending: query.isPending,
    isError: query.isError,
    isPlaceholderData: query.isPlaceholderData,
    refetch: query.refetch,
  };
};

export default useAuditLogs;
