export function formatCurrency(value) {
  if (typeof value !== "number" || Number.isNaN(value)) return "Rp 0";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatMileage(value) {
  if (typeof value !== "number" || Number.isNaN(value)) return "0 km";
  return `${new Intl.NumberFormat("id-ID").format(value)} km`;
}
