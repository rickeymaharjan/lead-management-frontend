import { LoadingSpinner } from "@/components/spinner"

export function DefaultLoading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-xs bg-white/50 ">
      <LoadingSpinner />
    </div>
  )
}
