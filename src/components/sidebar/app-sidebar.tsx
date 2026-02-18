"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import {
  GalleryVerticalEnd,
  LayoutDashboard,
  PieChart,
  Settings2,
} from "lucide-react"

import { NavMain } from "@/components/sidebar/nav-main"
import { NavProjects } from "@/components/sidebar/nav-projects"
import { NavUser } from "@/components/sidebar/nav-user"
import { TeamSwitcher } from "@/components/sidebar/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { useAuthStore } from "@/store/auth-store"
import { buildNav } from "@/lib/navigation/build-nav"
import { navMain } from "@/config/navigation"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user, logout, isAuthenticated, permissions } = useAuthStore()
  const pathname = usePathname()

  const sidebarItems = React.useMemo(
    () => buildNav(navMain, permissions ?? [], pathname),
    [permissions, pathname]
  )

  const data = {
    user: {
      name: user?.name || "",
      email: user?.email || "",
      company: user?.company || "",
      roles: user?.roles || [],
      avatar: "",
    },
    company: [
      {
        name: "Lead Flow",
        logo: GalleryVerticalEnd,
        plan: "Lead Management",
      },
    ],
    navMain: sidebarItems,
  }

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.company} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
