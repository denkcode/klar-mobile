export function formatTransactionDate(value: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function formatMonth(value: string): string {
  return new Intl.DateTimeFormat("en-GB", { month: "short" }).format(new Date(`${value}-01T12:00:00`));
}
