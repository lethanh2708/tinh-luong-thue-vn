export type TaxYear = 2026 | 2027;

/** Năm dương lịch theo giờ Việt Nam. */
export function vietnamCalendarYear(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
  }).formatToParts(now);
  const year = Number(parts.find((p) => p.type === "year")?.value);
  return Number.isFinite(year) ? year : now.getUTCFullYear();
}

/**
 * Năm quy định đang áp dụng với người xem.
 * Trước 2026 dùng khung 2026; từ 2027 trở đi dùng khung 2027 (mức mới nhất đã có trên site).
 */
export function defaultTaxYear(now: Date = new Date()): TaxYear {
  return vietnamCalendarYear(now) >= 2027 ? 2027 : 2026;
}

export function isTaxYear(value: number): value is TaxYear {
  return value === 2026 || value === 2027;
}
