export const reportLeadKeys = {
  list: ["report-lead-list"] as const,
  listWithParams: (params: any) => ["report-lead-list", params] as const,
} as const
