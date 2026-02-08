import { useDashboardStats } from "@/features/dashboard/queries/dashboard-queries"
import { Users, TrendingUp, Coins, ClockAlert } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

interface StatsCardsProps {
  userId: string | null
}

const StatsCards = ({ userId }: StatsCardsProps) => {
  const { data: statsData, isLoading } = useDashboardStats(userId)

  if (isLoading) {
    return (
      <div className="grid grid-cols-4 gap-2.5">
        {[...Array(4)].map((_, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-border/80 bg-card p-3"
          >
            <Skeleton className="h-4 w-24 mb-2" />
            <Skeleton className="h-6 w-32" />
          </div>
        ))}
      </div>
    )
  }

  const statCards = [
    {
      label: "Active Leads",
      value: Number(statsData?.activeLeads.value) || 0,
      // details:
      //   statsData?.activeLeads.details.map((detail: string) => ({
      //     text: detail,
      //     variant: "success",
      //   })) || [],
      icon: <Users size={18} />,
      color: "info",
    },
    {
      label: "Pipeline Revenue",
      value: statsData?.pipelineRevenue.value
        ? `NPR ${Number(statsData.pipelineRevenue.value).toLocaleString()}`
        : "NPR 0",
      // details:
      //   statsData?.pipelineRevenue.details.map((detail: string) => {
      //     const numValue = Number(detail)
      //     return {
      //       text:
      //         numValue > 0
      //           ? `+NPR ${numValue.toLocaleString()}`
      //           : `NPR ${numValue.toLocaleString()}`,
      //       variant: numValue > 0 ? "success" : "danger",
      //     }
      //   }) || [],
      icon: <Coins size={18} />,
      color: "info",
    },
    {
      label: "Conversion Rate",
      value:
        `${
          statsData?.conversionRate.value ? statsData.conversionRate.value : 0
        } %` || 0,
      // details:
      //   statsData?.conversionRate.details.map((detail: string) => ({
      //     text: statsData?.conversionRate.value ? detail : "0%",
      //     variant: "success",
      //   })) || [],
      icon: <TrendingUp size={18} />,
      color: "success",
    },
    {
      label: "Follow-Ups Due",
      value: Number(statsData?.followUpsDue.value) || 0,
      details:
        statsData?.followUpsDue.details.map(
          (detail: string, index: number) => ({
            text: detail,
            variant: index === 0 ? "info" : index === 1 ? "warning" : "danger",
          })
        ) || [],
      icon: <ClockAlert size={18} />,
      color: "warning",
    },
  ]

  const getIconColor = (color: string) => {
    const colors = {
      success: "text-green-600",
      danger: "text-red-600",
      warning: "text-amber-600",
      info: "text-blue-600",
      default: "text-muted-foreground",
    }
    return colors[color as keyof typeof colors] || colors.default
  }

  const getDetailVariant = (variant: string) => {
    const variants = {
      success: "text-green-600",
      danger: "text-red-600",
      warning: "text-amber-600",
      info: "text-blue-600",
      default: "text-muted-foreground",
    }
    return variants[variant as keyof typeof variants] || variants.default
  }

  return (
    <div className="grid  grid-cols-2 lg:grid-cols-4 gap-2.5">
      {statCards.map((card, idx) => (
        <div
          key={idx}
          className="group relative overflow-hidden shadow-xs rounded-lg border border-border/80 bg-card p-3 transition-all duration-200 hover:border-border hover:shadow-sm"
        >
          <p className="text-xs text-muted-foreground font-medium mb-0.5">
            {card.label}
          </p>

          <div className="flex items-baseline gap-1">
            <p className="text-lg font-semibold text-foreground">
              {card.value}
            </p>
            {card.details && card.details.length > 0 && (
              <>
                <span className="text-xs text-muted-foreground">·</span>
                <div className="flex flex-wrap items-center gap-1 text-xs">
                  {card.details.map((detail, detailIdx) => (
                    <span key={detailIdx} className="flex items-center gap-1">
                      {detailIdx > 0 && (
                        <span className="text-muted-foreground/50">·</span>
                      )}
                      <span
                        className={`font-medium ${getDetailVariant(
                          detail.variant
                        )}`}
                      >
                        {detail.text}
                      </span>
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>

          <div
            className={`absolute bottom-3.5 right-3.5 ${getIconColor(
              card.color
            )} opacity-80 group-hover:opacity-100 transition-opacity`}
          >
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatsCards
