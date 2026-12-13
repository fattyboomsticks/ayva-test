export function aud(value: number): string {
  const negative = value < -0.004;
  const abs = Math.abs(value);
  const cents = Math.round(abs * 100) % 100 !== 0;
  const formatted = new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  }).format(abs);
  return negative ? `−${formatted}` : formatted;
}

export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}
