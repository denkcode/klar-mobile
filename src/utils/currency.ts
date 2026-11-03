const euroFormatter = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
});

/** Backend transaction amounts are integer cents (1245 means €12.45). */
export function formatMoney(cents: number): string {
  return euroFormatter.format(cents / 100);
}

/** Converts a user-entered euro amount such as "12,45" to integer cents. */
export function parseEuroAmount(value: string): number | null {
  const normalized = value.trim().replace(/\s/g, "").replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;
  const amount = Number(normalized);
  if (!Number.isFinite(amount) || amount <= 0) return null;
  return Math.round(amount * 100);
}
