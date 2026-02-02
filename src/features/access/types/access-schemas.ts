import z from "zod"

export const createModuleSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(100, "Name must not exceed 100 characters"),
  description: z
    .string()
    .max(255, "Description must not exceed 255 characters"),
  code: z
    .string()
    .min(2, "Code must be at least 2 characters")
    .max(20, "Code must not exceed 20 characters")
    .regex(/^[a-z]+$/, "Code must contain only lowercase letters"),
})

export const createPermissionSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(100, "Name must not exceed 100 characters"),
  description: z
    .string()
    .nonempty("Description is required")
    .max(255, "Description must not exceed 255 characters"),
  key: z.string(),
  moduleId: z.string().nonempty("Module is required"),
  code: z
    .string()
    .nonempty("Action is required")
    .regex(
      /^[a-zA-Z\s-]+$/,
      "Action must not contain symbols or numbers except hyphens and spaces"
    ),
})

export const createRoleSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().nonempty("Description is required"),
  permissions: z
    .array(z.string().min(1))
    .min(1, "At least one permission must be selected"),
})

export const createUserSchema = z.object({
  name: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must not exceed 50 characters"),
  email: z.email("Invalid email address"),
  password: z.string().optional(),
  contactNumber: z
    .string({ message: "Contact number is required" })
    .regex(/^\d{10}$/, "Contact number must be 10 digits"),
  companyId: z.string().nonempty("Company is required"),
  roles: z
    .array(z.string().min(1))
    .min(1, "At least one role must be selected"),
  isActive: z.boolean(),
})

export type CreatePermissionInput = z.infer<typeof createPermissionSchema>
export type CreateUserInput = z.infer<typeof createUserSchema>
export type CreateModuleInput = z.infer<typeof createModuleSchema>
export type CreateRoleInput = z.infer<typeof createRoleSchema>
