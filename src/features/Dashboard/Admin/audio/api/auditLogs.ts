import apiClient from "@/services/ApiClient";
import { AuditLog } from "../types/AuditLogType";

export const getAuditLogs = (orgId: string, page: number) =>
  apiClient.get<{
    data: AuditLog[];
    meta: { current_page: number; last_page: number; total: number };
  }>(`/orgs/${orgId}/audit-logs`, { page });
