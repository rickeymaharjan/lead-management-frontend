import {
  CreateUserInput,
  CreateModuleInput,
  CreatePermissionInput,
  CreateRoleInput,
} from "./access-schemas"

export type ModuleResponse = {
  id: string
  name: string
  description: string
  code: string
  created?: string
  updated?: string
}

export type PermissionResponse = {
  id: string
  name: string
  description: string
  key: string
  moduleId: string
  created: string
  updated: string
}

export type ModuleWithPermissionsResponse = {
  id: string
  module: string
  moduleDescription: string
  moduleCode: string
  permissions: PermissionResponse[]
}

export type RoleResponse = {
  id: string
  name: string
  description: string
  userCount: number
  permissionCount: number
}

export type RoleWithDetailsResponse = {
  id: string
  name: string
  description: string
  users: {
    id: string
    name: string
    email: string
    contactNumber: string
    isActive: boolean
  }[]
  permissions: string[]
}

export type UserResponse = {
  id: string
  name: string
  email: string
  companyId: string
  companyName: string
  contactNumber: string
  roles: string[]
  isActive: boolean
  created?: string
  updated?: string
}

export type UpdateUserInput = CreateUserInput & {
  id: string
}

export type UpdateModuleInput = CreateModuleInput & {
  id: string
}

export type UpdatePermissionInput = Omit<CreatePermissionInput, "code"> & {
  id: string
}

export type UpdateRoleInput = CreateRoleInput & {
  id: string
}
