export const leadKeys = {
  all: ["leads"] as const,
  lists: () => [...leadKeys.all, "list"] as const,
  details: () => [...leadKeys.all, "detail"] as const,
  detail: (id: string) => [...leadKeys.details(), id] as const,

  interactions: () => [...leadKeys.all, "interactions"] as const,
  interaction: (id: string) => [...leadKeys.interactions(), id] as const,

  mediums: () => [...leadKeys.all, "mediums"] as const,
  status: () => [...leadKeys.all, "status"] as const,
  closingStatus: () => [...leadKeys.all, "closingStatus"] as const,
  interactionStatus: () => [...leadKeys.all, "interactionStatus"] as const,

  priority: () => [...leadKeys.all, "priority"] as const,
  source: () => [...leadKeys.all, "source"] as const,
}
