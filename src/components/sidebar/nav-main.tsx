"use client"

import { ChevronRight, type LucideIcon } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { usePathname } from "next/navigation"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar"
import Link from "next/link"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: LucideIcon
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  const { state } = useSidebar()
  const { isMobile } = useSidebar()
  const isCollapsed = state === "collapsed"
  const pathname = usePathname()

  const [popoverData, setPopoverData] = useState<{
    items: { title: string; url: string }[]
    position: { top: number; left: number }
    parentTitle: string
  } | null>(null)

  const popoverRef = useRef<HTMLDivElement>(null)
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Close popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node)
      ) {
        if (hoverTimeoutRef.current) {
          clearTimeout(hoverTimeoutRef.current)
          hoverTimeoutRef.current = null
        }
        setPopoverData(null)
      }
    }

    if (popoverData) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }
    }
  }, [popoverData])

  const handlePopoverShow = (
    item: { title: string; items?: { title: string; url: string }[] },
    buttonElement: HTMLElement
  ) => {
    if (!isCollapsed || !item.items) return

    // Clear any existing timeout
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
      hoverTimeoutRef.current = null
    }

    const rect = buttonElement.getBoundingClientRect()

    setPopoverData({
      items: item.items,
      position: {
        top: rect.top,
        left: rect.right + 12,
      },
      parentTitle: item.title,
    })
  }

  const handlePopoverHide = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
    }

    hoverTimeoutRef.current = setTimeout(() => {
      setPopoverData(null)
    }, 150)
  }

  const handlePopoverKeep = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
      hoverTimeoutRef.current = null
    }
  }

  return (
    <>
      <SidebarGroup>
        <SidebarGroupLabel>Menu</SidebarGroupLabel>
        <SidebarMenu>
          {items.map((item) => {
            const hasSubItems = item.items && item.items.length > 0

            // Leaf item (no sub-items): render as direct link
            if (!hasSubItems) {
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.title}
                    isActive={item.isActive}
                  >
                    <Link href={item.url}>
                      {item.icon && <item.icon />}
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            }

            // Parent item with sub-items
            if (isCollapsed && !isMobile) {
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={item.isActive}
                    onMouseEnter={(e) => {
                      handlePopoverShow(item, e.currentTarget)
                    }}
                    onMouseLeave={() => {
                      handlePopoverHide()
                    }}
                  >
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            }

            // Expanded sidebar: render as collapsible
            return (
              <Collapsible
                key={item.title}
                asChild
                defaultOpen={item.isActive}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={item.isActive}
                    >
                      {item.icon && <item.icon />}
                      <span>{item.title}</span>
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="py-1">
                    <SidebarMenuSub className="pr-0">
                      {item.items?.map((subItem) => {
                        const isSubItemActive = pathname === subItem.url
                        return (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={isSubItemActive}
                            >
                              <Link href={subItem.url}>
                                <span>{subItem.title}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        )
                      })}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            )
          })}
        </SidebarMenu>
      </SidebarGroup>

      {/* Popover for collapsed sidebar */}
      {popoverData && (
        <div
          ref={popoverRef}
          className="fixed z-50 bg-background border border-border rounded-lg shadow-lg min-w-48 py-2 animate-in fade-in-0 slide-in-from-left-2 duration-200"
          style={{
            top: popoverData.position.top,
            left: popoverData.position.left,
          }}
          onMouseEnter={() => {
            handlePopoverKeep()
          }}
          onMouseLeave={() => {
            handlePopoverHide()
          }}
        >
          <div className="px-4 pb-2 pt-1 text-sm font-medium text-foreground border-b border-border mb-1">
            {popoverData.parentTitle}
          </div>
          {popoverData.items.map((subItem) => {
            const isSubItemActive = pathname === subItem.url
            return (
              <Link
                key={subItem.title}
                href={subItem.url}
                className={`block px-3 py-2 text-xs rounded-md mx-1 mb-1 last:mb-0 transition-colors duration-150 hover:bg-accent hover:text-accent-foreground ${
                  isSubItemActive ? "bg-accent text-accent-foreground" : ""
                }`}
                onClick={() => {
                  setPopoverData(null)
                }}
              >
                {subItem.title}
              </Link>
            )
          })}
        </div>
      )}
    </>
  )
}
