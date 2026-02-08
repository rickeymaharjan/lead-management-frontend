import { Skeleton } from "@/components/ui/skeleton"

export function ResourceTableSkeleton() {
  return (
    <div className="w-full">
      <div className="rounded-md border border-border/80">
        {/* Table header skeleton */}
        <div className="border-b bg-muted/50">
          <div className="flex items-center gap-4 p-4">
            <Skeleton className="h-4 w-25" />
            <Skeleton className="h-4 w-37.5" />
            <Skeleton className="h-4 w-30" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 flex-1" />
          </div>
        </div>

        {/* Table rows skeleton */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="border-b last:border-b-0">
            <div className="flex items-center gap-4 p-4">
              <Skeleton className="h-4 w-25" />
              <Skeleton className="h-4 w-37.5" />
              <Skeleton className="h-4 w-30" />
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 flex-1" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
