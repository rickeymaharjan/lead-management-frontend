import React from "react"

const page = () => {
  return (
    <div className="h-screen p-6 flex flex-col gap-6">
      {/* Top section (fixed height) */}
      <div className="h-30 bg-gray-50 border">Cards</div>

      {/* Bottom section (fills remaining space) */}
      <div className="flex-1 min-h-0 bg-gray-50 border p-4">
        {/* Scroll container */}
        <div className="h-full overflow-auto border bg-gray-100">
          {Array.from({ length: 20 }).map((_, i) => (
            <p key={i} className="mb-8">
              Hello
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}

export default page
