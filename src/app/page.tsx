"use client"

import { useAuthStore } from "@/store/auth-store"
import { withProtection } from "@/lib/hoc/with-protection"
import { PermissionKeys } from "@/config/permissions"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import { NavUser } from "@/components/sidebar/nav-user"

function Home() {
  const { user, logout } = useAuthStore()

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-6">
      <div className="mx-auto max-w-[98%] py-1">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">
              Welcome back, {user?.name || "User"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge
              variant="outline"
              className="px-3 py-1.5 text-xs font-medium"
            >
              {user?.company || "Company"}
            </Badge>
          </div>
        </div>

        {/* Compact Stats Grid */}
        <div className="mb-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4 bg-white border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Total Leads
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1">1,234</p>
                <p className="mt-1 text-xs text-green-600 font-medium">
                  ↑ 12% from last month
                </p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <div className="h-5 w-5 rounded-md bg-blue-500"></div>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Active Clients
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1">89</p>
                <p className="mt-1 text-xs text-green-600 font-medium">
                  ↑ 5% from last month
                </p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-green-50 flex items-center justify-center">
                <div className="h-5 w-5 rounded-md bg-green-500"></div>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Conversion Rate
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1">67%</p>
                <p className="mt-1 text-xs text-red-600 font-medium">
                  ↓ 2% from last month
                </p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-purple-50 flex items-center justify-center">
                <div className="h-5 w-5 rounded-md bg-purple-500"></div>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Revenue
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1">$45.2K</p>
                <p className="mt-1 text-xs text-green-600 font-medium">
                  ↑ 18% from last month
                </p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-yellow-50 flex items-center justify-center">
                <div className="h-5 w-5 rounded-md bg-yellow-500"></div>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Leads Table */}
          <Card className="lg:col-span-2 p-5 bg-white border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Recent Leads
              </h3>
              <Button variant="outline" size="sm" className="h-8 text-xs">
                View All
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Company
                    </th>
                    <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-right py-3 px-2 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    {
                      company: "Acme Corp",
                      contact: "John Smith",
                      status: "new",
                      value: "$12.5K",
                    },
                    {
                      company: "Tech Solutions",
                      contact: "Sarah Lee",
                      status: "qualified",
                      value: "$18.2K",
                    },
                    {
                      company: "Global Inc",
                      contact: "Mike Johnson",
                      status: "proposal",
                      value: "$25.0K",
                    },
                    {
                      company: "StartupXYZ",
                      contact: "Emma Davis",
                      status: "negotiation",
                      value: "$8.7K",
                    },
                    {
                      company: "Enterprise Co",
                      contact: "Alex Chen",
                      status: "new",
                      value: "$32.4K",
                    },
                    {
                      company: "Digital Agency",
                      contact: "Lisa Park",
                      status: "qualified",
                      value: "$15.6K",
                    },
                  ].map((lead, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-3 px-2">
                        <p className="text-sm font-medium text-gray-900">
                          {lead.company}
                        </p>
                      </td>
                      <td className="py-3 px-2">
                        <p className="text-sm text-gray-600">{lead.contact}</p>
                      </td>
                      <td className="py-3 px-2">
                        <Badge
                          variant="secondary"
                          className={`text-xs font-medium ${
                            lead.status === "new"
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : lead.status === "qualified"
                              ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                              : lead.status === "proposal"
                              ? "bg-purple-50 text-purple-700 border-purple-200"
                              : "bg-orange-50 text-orange-700 border-orange-200"
                          }`}
                        >
                          {lead.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-2 text-right">
                        <p className="text-sm font-semibold text-gray-900">
                          {lead.value}
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Activity Timeline */}
          <Card className="p-5 bg-white border-gray-200">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Recent Activity
            </h3>
            <div className="space-y-4">
              {[
                {
                  action: "New lead created",
                  client: "Acme Corp",
                  time: "2 min ago",
                  status: "new",
                },
                {
                  action: "Meeting scheduled",
                  client: "Tech Solutions",
                  time: "1h ago",
                  status: "scheduled",
                },
                {
                  action: "Contract signed",
                  client: "Global Inc",
                  time: "3h ago",
                  status: "closed",
                },
                {
                  action: "Follow-up sent",
                  client: "StartupXYZ",
                  time: "5h ago",
                  status: "pending",
                },
                {
                  action: "Proposal delivered",
                  client: "Enterprise Co",
                  time: "8h ago",
                  status: "proposal",
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={`h-8 w-8 rounded-full flex items-center justify-center ring-4 ring-white ${
                        item.status === "new"
                          ? "bg-blue-500"
                          : item.status === "scheduled"
                          ? "bg-yellow-500"
                          : item.status === "closed"
                          ? "bg-green-500"
                          : item.status === "proposal"
                          ? "bg-purple-500"
                          : "bg-gray-400"
                      }`}
                    >
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    {index < 4 && (
                      <div className="h-full w-0.5 bg-gray-200 mt-1"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="text-sm font-medium text-gray-900">
                      {item.action}
                    </p>
                    <p className="text-xs text-gray-600 mt-0.5">
                      {item.client}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Bottom Section - Pipeline & Performers */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Pipeline Overview */}
          <Card className="p-5 bg-white border-gray-200">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Sales Pipeline
            </h3>
            <div className="space-y-3">
              {[
                {
                  stage: "Prospects",
                  count: 45,
                  color: "bg-blue-500",
                  percentage: 39,
                },
                {
                  stage: "Qualified",
                  count: 32,
                  color: "bg-yellow-500",
                  percentage: 28,
                },
                {
                  stage: "Proposal",
                  count: 18,
                  color: "bg-purple-500",
                  percentage: 16,
                },
                {
                  stage: "Negotiation",
                  count: 12,
                  color: "bg-orange-500",
                  percentage: 10,
                },
                {
                  stage: "Closed Won",
                  count: 8,
                  color: "bg-green-500",
                  percentage: 7,
                },
              ].map((item, index) => (
                <div key={index} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">
                      {item.stage}
                    </span>
                    <span className="text-sm font-semibold text-gray-900">
                      {item.count}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-500`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Top Performers */}
          <Card className="p-5 bg-white border-gray-200">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Top Performers
            </h3>
            <div className="space-y-3">
              {[
                {
                  name: "Sarah Johnson",
                  deals: 12,
                  revenue: "$48.2K",
                  rank: 1,
                },
                { name: "Mike Chen", deals: 9, revenue: "$35.7K", rank: 2 },
                { name: "Emily Davis", deals: 8, revenue: "$29.4K", rank: 3 },
                { name: "Alex Kumar", deals: 6, revenue: "$22.1K", rank: 4 },
              ].map((person, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-9 w-9 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                        index === 0
                          ? "bg-gradient-to-br from-yellow-400 to-yellow-600"
                          : index === 1
                          ? "bg-gradient-to-br from-gray-300 to-gray-500"
                          : index === 2
                          ? "bg-gradient-to-br from-orange-400 to-orange-600"
                          : "bg-gradient-to-br from-blue-500 to-purple-600"
                      }`}
                    >
                      #{person.rank}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {person.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {person.deals} deals closed
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-gray-900">
                    {person.revenue}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Home

// export default withProtection(Home, {
//   permissions: PermissionKeys.DASHBOARD.VIEW,
// })
