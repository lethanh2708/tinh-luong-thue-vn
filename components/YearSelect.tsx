"use client";

import { MIN_WAGE_EFFECTIVE } from "@/lib/legal";
import type { TaxYear } from "@/lib/year";

export function YearSelect({
  year,
  onChange,
}: {
  year: TaxYear;
  onChange: (year: TaxYear) => void;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-base font-medium text-ink">Năm áp dụng quy định</legend>
      <div className="grid grid-cols-2 gap-2">
        {([2026, 2027] as TaxYear[]).map((y) => (
          <button
            key={y}
            type="button"
            onClick={() => onChange(y)}
            className={`min-h-12 rounded-xl border px-3 py-3 text-lg font-semibold ${
              year === y
                ? "border-ink bg-gold text-ink"
                : "border-ink/15 bg-paper text-ink"
            }`}
          >
            Năm {y}
          </button>
        ))}
      </div>
      <p className="text-sm leading-relaxed text-ink-muted">
        Mặc định theo ngày hiện tại ở Việt Nam. Năm 2026 còn áp dụng đến hết{" "}
        {MIN_WAGE_EFFECTIVE[2026].to}; từ {MIN_WAGE_EFFECTIVE[2027].from} dùng mức
        lương tối thiểu và trần BHTN mới.
      </p>
    </fieldset>
  );
}
