export const dashboardKeys = {
  all: (userId: string | null) => ["dashboard", userId],

  stats: (userId: string | null) => [...dashboardKeys.all(userId), "stats"],
  recentInteractions: (userId: string | null) => [
    ...dashboardKeys.all(userId),
    "recent-activities",
  ],

  tableData: {
    all: ["dashboard", "table-data"],
    resource: (resource: string) => ["dashboard", "table-data", resource],
    userAndResource: (userId: string | null, resource: string) => [
      "dashboard",
      "table-data",
      resource,
      userId,
    ],
  },
}
