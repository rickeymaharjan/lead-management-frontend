import { NavItem } from "@/types/nav-types"
import { hasPermission } from "../permission/has-permission"

export function buildNav(
  items: NavItem[],
  userPermissions: string[],
  pathname: string
): NavItem[] {
  return items
    .map((item) => {
      const filteredChildren = item.items
        ? buildNav(item.items, userPermissions, pathname)
        : []

      const isParent = !!item.items?.length
      const canSeeItem = item.permission
        ? hasPermission(userPermissions, item.permission)
        : false

      const isItemActive = item.url !== "#" && pathname === item.url
      const isChildActive = filteredChildren.some((child) => child.isActive)

      if (
        (!isParent && canSeeItem) ||
        (isParent && filteredChildren.length > 0)
      ) {
        return {
          ...item,
          items: filteredChildren.length > 0 ? filteredChildren : undefined,
          isActive: isItemActive || isChildActive,
        }
      }

      return null
    })
    .filter(Boolean) as NavItem[]
}
