export const PermissionKeys = {
  COMPANY: {
    CREATE: "company:create",
    VIEW: "company:view",
    UPDATE: "company:update",
    DELETE: "company:delete",
  },
  CLIENT: {
    CREATE: "client:create",
    VIEW: "client:view",
    UPDATE: "client:update",
    DELETE: "client:delete",
  },
  CONTACT: {
    CREATE: "contact:create",
    VIEW: "contact:view",
    UPDATE: "contact:update",
    DELETE: "contact:delete",
  },
  DASHBOARD: {
    VIEW: "dashboard:view",
  },
  LEAD: {
    CREATE: "lead:create",
    VIEW: "lead:view",
    UPDATE: "lead:update",
    DELETE: "lead:delete",
  },
  MEETING: {
    CREATE: "meeting:create",
    VIEW: "meeting:view",
    UPDATE: "meeting:update",
  },
  ACCESS: {
    CREATE: "access:create",
    VIEW: "access:view",
    UPDATE: "access:update",
    DELETE: "access:delete",
  },
  REPORT: {
    VIEW_LEAD: "report:view-lead",
  },
} as const

export type Permission = {
  [Group in keyof typeof PermissionKeys]: (typeof PermissionKeys)[Group][keyof (typeof PermissionKeys)[Group]]
}[keyof typeof PermissionKeys]
