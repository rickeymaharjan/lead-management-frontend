export interface AuthResponse {
  user: {
    id: string
    email: string
    name: string
    company: string
    roles: string[]
    isVerified: boolean
  }
  permissions: string[]
}
