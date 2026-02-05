type DateFormat =
  | "long" // January 1, 2024
  | "short" // Jan 1, 2024
  | "numeric" // 2024/01/01
  | "monthYear" // Jan 2024
  | "iso" // 2024-01-01

export const formatDate = (
  dateString: string,
  format: DateFormat = "short"
) => {
  if (!dateString) return "N/A"
  const date = new Date(dateString)
  if (isNaN(date.getTime())) return "N/A"

  switch (format) {
    case "long":
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })

    case "short":
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })

    case "monthYear":
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      })

    case "numeric":
      return date.toLocaleDateString("en-CA") // YYYY-MM-DD

    case "iso":
      return date.toISOString().split("T")[0]
  }
}
