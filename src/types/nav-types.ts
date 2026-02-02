import { LucideIcon } from "lucide-react"

export type NavItem = {
  title: string
  url: string
  icon?: LucideIcon
  permission?: string
  isActive?: boolean
  items?: NavItem[]
}
