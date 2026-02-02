"use client"

import { AppSidebar } from "@/components/sidebar/app-sidebar"
import { NavUser } from "../sidebar/nav-user"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { usePathname } from "next/navigation"
import { useAuthStore } from "@/store/auth-store"

const BaseLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode
}>) => {
  const NO_MAIN_LAYOUT_PATHS = ["/login", "/resetpassword", "/forgotpassword"]

  const pathname = usePathname()

  const shouldUseMainLayout = !NO_MAIN_LAYOUT_PATHS.some((path) =>
    pathname.startsWith(path)
  )

  const { user } = useAuthStore()
  const userData = {
    name: user?.name || "",
    company: user?.company || "",
    roles: user?.roles || [],
    email: user?.email || "",
    avatar: "",
  }

  return (
    <>
      {shouldUseMainLayout ? (
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset className="flex flex-col h-screen overflow-hidden">
            <header className="flex h-12 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 border-b md:hidden">
              <div className="flex items-center gap-2 px-4 justify-between w-full">
                <SidebarTrigger className="-ml-1" />
                <div>
                  <NavUser user={userData} showDetails={false} />
                </div>
              </div>
            </header>
            <div className="flex-1 overflow-y-auto">
              <div className="h-full bg-background">{children}</div>
            </div>
          </SidebarInset>
        </SidebarProvider>
      ) : (
        <>{children}</>
      )}
    </>
  )
}

export default BaseLayout
