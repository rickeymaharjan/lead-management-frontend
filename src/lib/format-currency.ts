export const formatCurrency = (value: string, variant?: "compact"): string => {
  return new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency: "NPR",
    minimumFractionDigits: 0,
    ...(variant === "compact" && {
      notation: "compact",
      compactDisplay: "short",
    }),
  }).format(Number(value))
}
