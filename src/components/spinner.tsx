export function LoadingSpinner({ size = 32, borderWidth = 3, className = "" }) {
  const dimension = `${size}px`

  return (
    <div
      className={`relative ${className}`}
      style={{ width: dimension, height: dimension }}
    >
      {/* Spinning circle */}
      <div
        className="w-full h-full border-slate-200 border-t-black rounded-full animate-spin"
        style={{ borderWidth }}
      />

      {/* Optional glow / ping */}
      <div
        className="absolute inset-0 border-gray-400/30 rounded-full animate-ping"
        style={{ borderWidth: borderWidth + 1 }}
      />
    </div>
  )
}
