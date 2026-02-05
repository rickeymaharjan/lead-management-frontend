"use client"
import { useAuthStore } from "@/store/auth-store"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TablesSection } from "./test2/TablesSection"
import { RecentActivities } from "./test2/RecentActivities"
import { useState } from "react"
import { PermissionKeys } from "@/config/permissions"
import { withProtection } from "@/lib/hoc/with-protection"
import { useSalesUsers } from "@/features/access/queries/access-queries"
import StatsCards from "./test2/StatsCards"

function Home() {
  const { user, isManager } = useAuthStore()
  const { data: users } = useSalesUsers()

  const [selectedUserId, setSelectedUserId] = useState<string | null>(() => {
    if (!isManager) {
      return user?.id ?? null
    }
    return null
  })

  const handleUserChange = (value: string) => {
    if (!isManager) {
      return
    }
    setSelectedUserId(value === "all" ? null : value)
  }

  return (
    <div className="p-6  flex flex-col h-screen ">
      <div className="flex flex-col space-y-6 flex-1 min-h-0">
        <div>
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Dashboard
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">
                Welcome back, {user?.name || "User"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {isManager && (
                <Select
                  value={selectedUserId ?? ""}
                  onValueChange={handleUserChange}
                >
                  <SelectTrigger className="w-45">
                    <SelectValue placeholder="All Users" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="all">All Users</SelectItem>

                    {users?.map((user) => (
                      <SelectItem key={user.id} value={user.id}>
                        {user.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          </div>

          {/* Stat Cards */}
          <StatsCards userId={selectedUserId} />
        </div>

        <div className="flex-1 rounded-md flex gap-6">
          <TablesSection userId={selectedUserId} />

          <div className="w-px bg-border" />

          <div className="w-[30%] min-h-0">
            <div className="space-y-6 flex flex-col h-full min-h-0">
              <h2 className="font-semibold">Recent Interactions</h2>

              <div className="flex-1 min-h-0">
                <RecentActivities maxItems={10} userId={selectedUserId} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default withProtection(Home, {
  permissions: [PermissionKeys.DASHBOARD.VIEW],
})
