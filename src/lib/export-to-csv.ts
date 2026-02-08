export function exportToCSV<T extends Record<string, any>>(
  data: T[],
  filename: string = "export",
  options: {
    headers?: string[]
    columns?: (keyof T)[]
    formatters?: Partial<Record<keyof T, (value: any) => string>>
  } = {}
) {
  if (!data || data.length === 0) {
    console.warn("No data to export")
    return
  }

  const { headers, columns, formatters } = options

  // Determine column order - always fall back to object keys if columns not provided
  const columnKeys = columns || (Object.keys(data[0]) as (keyof T)[])

  // Use provided headers or fall back to keys
  const finalHeaders = headers || columnKeys.map((key) => String(key))

  // Build CSV rows
  const csvRows: string[] = []

  // Header row
  csvRows.push(finalHeaders.map(escapeCsvValue).join(","))

  // Data rows
  for (const row of data) {
    const values = columnKeys.map((key) => {
      const value = row[key]
      const formatter = formatters?.[key]
      const formatted = formatter ? formatter(value) : value
      return escapeCsvValue(formatted)
    })
    csvRows.push(values.join(","))
  }

  // Create CSV content
  const csvContent = csvRows.join("\n")

  // Trigger download
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.setAttribute("href", url)
  link.setAttribute("download", `${filename}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Escapes values for safe CSV format
 */
function escapeCsvValue(value: any): string {
  if (value == null) return ""

  let str = String(value)

  // If contains comma, quote, or newline → wrap in quotes
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    str = `"${str.replace(/"/g, '""')}"`
  }

  return str
}
