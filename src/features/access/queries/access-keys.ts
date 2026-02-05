export const acessKeys = {
  all: ["access"] as const,
  modules: () => [...acessKeys.all, "modules"] as const,
  permissions: () => [...acessKeys.all, "permissions"] as const,
  roles: () => [...acessKeys.all, "roles"] as const,
  role: (id: string) => [...acessKeys.roles(), id] as const,

  users: () => [...acessKeys.all, "users"] as const,
  user: (id: string) => [...acessKeys.users(), id] as const,

  salesUsers: () => [...acessKeys.all, "sales-users"] as const,

  modulesWithPermissions: () =>
    [...acessKeys.all, "modules-with-permissions"] as const,
}
