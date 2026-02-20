export const dashboardKeys = {
  all: (userId: string | null) => ["dashboard", userId],

  stats: {
    all: () => ["dashboard", "stats"],
    byUser: (userId: string | null) => ["dashboard", "stats", userId],
  },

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
    userAndResource: (resource: string, userId: string | null) => [
      "dashboard",
      "table-data",
      resource,
      userId,
    ],
  },

  bucketWiseStats: {
    all: () => ["dashboard", "bucket-wise-stats"],
    byUser: (userId: string | null) => [
      "dashboard",
      "bucket-wise-stats",
      userId,
    ],
  },
}
