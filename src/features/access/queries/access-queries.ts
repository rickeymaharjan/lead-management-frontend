import { acessKeys } from "./access-keys"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  CreateModuleInput,
  CreatePermissionInput,
  CreateRoleInput,
  CreateUserInput,
} from "../types/access-schemas"
import {
  ModuleResponse,
  PermissionResponse,
  ModuleWithPermissionsResponse,
  RoleResponse,
  UserResponse,
  UpdateModuleInput,
  UpdatePermissionInput,
  UpdateRoleInput,
  UpdateUserInput,
  RoleWithDetailsResponse,
} from "../types/access-types"
import { api } from "@/lib/api-client"

export const useModules = () => {
  return useQuery({
    queryKey: acessKeys.modules(),
    queryFn: async () => {
      const response = await api.get<ModuleResponse[]>("/access/modules")
      return response.data
    },
  })
}

export const useModulesWithPermissions = () => {
  return useQuery({
    queryKey: acessKeys.modulesWithPermissions(),
    queryFn: async () => {
      const response = await api.get<ModuleWithPermissionsResponse[]>(
        "/access/modules/permissions"
      )
      return response.data
    },
  })
}

export const useAddModule = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: CreateModuleInput) =>
      api.post<ModuleResponse>("/access/modules", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: acessKeys.all })
    },
  })
}

export const useUpdateModule = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...data }: UpdateModuleInput) =>
      api.patch<ModuleResponse>(`/access/modules/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: acessKeys.all })
    },
  })
}

export const useDeleteModule = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => api.delete<null>(`/access/modules/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: acessKeys.all })
    },
  })
}

export const useAddPermission = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: Omit<CreatePermissionInput, "code">) =>
      api.post<PermissionResponse>("/access/permissions", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: acessKeys.all })
    },
  })
}

export const useUpdatePermission = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...data }: UpdatePermissionInput) =>
      api.patch<PermissionResponse>(`/access/permissions/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: acessKeys.all })
    },
  })
}

export const useDeletePermission = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) =>
      api.delete<null>(`/access/permissions/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: acessKeys.all })
    },
  })
}

export const useAddRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateRoleInput) =>
      api.post("/access/roles", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: acessKeys.all })
    },
  })
}

export const useUpdateRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, ...data }: UpdateRoleInput) =>
      api.patch(`/access/roles/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: acessKeys.all })
    },
  })
}

export const useRoles = () => {
  return useQuery({
    queryKey: acessKeys.roles(),
    queryFn: async () => {
      const response = await api.get<RoleResponse[]>("/access/roles")
      return response.data
    },
  })
}

export const useRoleById = (id: string) => {
  return useQuery({
    queryKey: acessKeys.role(id),
    queryFn: async () => {
      const response = await api.get<RoleWithDetailsResponse>(
        `/access/roles/${id}`
      )
      return response.data ?? null
    },
    enabled: !!id,
  })
}

export const useDeleteRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => api.delete<null>(`/access/roles/${id}`),

    onSuccess: (_, id) => {
      // remove the deleted role query
      queryClient.removeQueries({
        queryKey: acessKeys.role(id),
      })

      // refetch roles list
      queryClient.invalidateQueries({
        queryKey: acessKeys.roles(),
      })
    },
  })
}

export const useUsers = () => {
  return useQuery({
    queryKey: acessKeys.users(),
    queryFn: async () => {
      const response = await api.get<UserResponse[]>("/users")
      return response.data
    },
  })
}

export const useSalesUsers = () => {
  return useQuery({
    queryKey: acessKeys.salesUsers(),
    queryFn: async () => {
      const response = await api.get<UserResponse[]>("/users/sales")
      return response.data
    },
  })
}

export const useUserById = (id: string) => {
  return useQuery({
    queryKey: acessKeys.user(id),
    queryFn: async () => {
      const response = await api.get<UserResponse>(`/users/${id}`)
      return response.data ?? null
    },
    enabled: !!id,
  })
}

export const useAddUser = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: CreateUserInput) =>
      api.post<UserResponse>("/users", data),
    onSuccess: ({ data }) => {
      queryClient.invalidateQueries({ queryKey: acessKeys.users() })
      data.roles?.forEach((roleId: string) => {
        queryClient.invalidateQueries({ queryKey: acessKeys.role(roleId) })
      })
    },
  })
}

export const useUpdateUser = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...data }: UpdateUserInput) =>
      api.patch<UserResponse>(`/users/${id}`, data),
    onSuccess: ({ data }) => {
      queryClient.invalidateQueries({ queryKey: acessKeys.users() })
      data.roles?.forEach((roleId: string) => {
        queryClient.invalidateQueries({ queryKey: acessKeys.role(roleId) })
      })
    },
  })
}

export const useDeleteUser = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => api.delete<null>(`/users/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: acessKeys.users() })
    },
  })
}
