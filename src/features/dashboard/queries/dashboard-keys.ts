export const dashboardKeys = {
  all: (userId: string | null) => ["dashboard", userId],

  stats: (userId: string | null) => [...dashboardKeys.all(userId), "stats"],

  recentInteractions: {
    all: () => ["dashboard", "recent-activities"],
    byUser: (userId: string | null) => [
      "dashboard",
      "recent-activities",
      userId,
    ],
  },

  tableData: {
    all: ["dashboard", "table-data"],
    resource: (resource: string) => ["dashboard", "table-data", resource],
    userAndResource: (params: any) => ["dashboard", "table-data", params],
  },
}
