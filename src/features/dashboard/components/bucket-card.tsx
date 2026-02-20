import { LoadingSpinner } from "@/components/spinner"
import { useDashboardBucketWiseStats } from "../queries/dashboard-queries"

const BUCKET_COLORS = [
  { bar: "#6366f1", bg: "#eef2ff", text: "#4338ca" },
  { bar: "#0ea5e9", bg: "#e0f2fe", text: "#0369a1" },
  { bar: "#10b981", bg: "#d1fae5", text: "#065f46" },
]

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase()
}

function Avatar({ name }: { name: string }) {
  const colors = [
    ["#6366f1", "#eef2ff"],
    ["#ec4899", "#fdf2f8"],
    ["#f59e0b", "#fffbeb"],
    ["#10b981", "#d1fae5"],
    ["#0ea5e9", "#e0f2fe"],
  ]
  const idx = name.charCodeAt(0) % colors.length
  const [fg, bg] = colors[idx]

  if (name == "All Users") {
    return (
      <div className="w-9 h-9 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 text-sm shrink-0">
        ⌀
      </div>
    )
  }

  return (
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-[13px] font-mono shrink-0"
      style={{
        background: bg,
        color: fg,
        border: `1.5px solid ${fg}22`,
      }}
    >
      {getInitials(name)}
    </div>
  )
}

function BucketBar({
  bucket,
  color,
}: {
  bucket: any
  color: { bar: string; text: string; bg: string }
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-center">
        <span className="text-[10.5px] font-semibold text-slate-500 font-mono tracking-[0.03em]">
          {bucket.label}
        </span>

        <div className="flex items-center gap-1.5">
          <span
            className="text-[10px] font-semibold font-mono px-1.5 py-px rounded"
            style={{
              color: color.text,
              background: color.bg,
            }}
          >
            {bucket.count}
          </span>

          <span className="text-[10px] text-slate-400 font-mono min-w-9 text-right">
            {bucket.percent.toFixed(0)}%
          </span>
        </div>
      </div>

      <div className="h-1.25 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-[width] duration-600 ease-[cubic-bezier(0.34,1.56,0.64,1)]
            "
          style={{
            width: `${bucket.percent}%`,
            background: color.bar,
          }}
        />
      </div>
    </div>
  )
}

interface CardProps {
  userId: string | null
}

export default function MeetingCard({ userId }: CardProps) {
  const { data, isLoading } = useDashboardBucketWiseStats(userId)

  if (isLoading) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-center gap-3 shadow-sm transition-all duration-200 py-10">
        <LoadingSpinner />
      </div>
    )
  }

  const total = data?.buckets.reduce((s: any, b: any) => s + b.count, 0)

  return (
    <div className="bg-white  rounded-md p-4 flex flex-col gap-3 shadow-sm transition-all duration-200">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Avatar name={data?.createdBy ?? ""} />

        <div>
          <div className="text-sm font-semibold text-slate-900 truncate">
            {data?.createdBy}
          </div>
          <div className="text-xs text-slate-500 mt-0.5">{data?.month}</div>
        </div>

        <div className="ml-auto text-right">
          <div className="text-lg font-bold text-slate-900">{total}</div>
          <div className="text-[1] text-[10px]  uppercase tracking-wide">
            {data?.createdBy === "All Users"
              ? "Avg meeting / User"
              : "meetings"}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-slate-100" />

      {/* Buckets */}
      <div className="flex flex-col gap-3 pb-2">
        {data?.buckets.map((bucket: any, i: any) => (
          <BucketBar key={i} bucket={bucket} color={BUCKET_COLORS[i]} />
        ))}
      </div>
    </div>
  )
}
