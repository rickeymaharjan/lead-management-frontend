import { NavItem } from "@/types/nav-types"
import { PermissionKeys } from "./permissions"
import {
  LayoutDashboard,
  PieChart,
  Settings2,
  FileText,
  File,
  Phone,
} from "lucide-react"

export const navMain: NavItem[] = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
    permission: PermissionKeys.DASHBOARD.VIEW,
  },
  {
    title: "Call Logs",
    url: "/meetings",
    icon: Phone,
    permission: PermissionKeys.DASHBOARD.VIEW,
  },
  {
    title: "Lead Management",
    url: "#",
    icon: PieChart,
    items: [
      {
        title: "Leads",
        url: "/leads",
        permission: PermissionKeys.LEAD.VIEW,
      },
      {
        title: "Clients",
        url: "/clients",
        permission: PermissionKeys.CLIENT.VIEW,
      },
      {
        title: "Contact Persons",
        url: "/contacts",
        permission: PermissionKeys.CONTACT.VIEW,
      },
    ],
  },

  {
    title: "Maintenance",
    url: "#",
    icon: Settings2,
    items: [
      {
        title: "Access Control",
        url: "/access",
        permission: PermissionKeys.ACCESS.VIEW,
      },
      {
        title: "Companies",
        url: "/companies",
        permission: PermissionKeys.COMPANY.VIEW,
      },
    ],
  },
  {
    title: "Reports",
    url: "#",
    icon: FileText,
    items: [
      {
        title: "Lead Report",
        url: "/reports/leads",
        permission: PermissionKeys.REPORT.VIEW_LEAD,
      },
    ],
  },
]
