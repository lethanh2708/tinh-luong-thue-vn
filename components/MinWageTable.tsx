import { formatVnd } from "@/lib/format";
import {
  MIN_WAGE_BY_YEAR,
  REGION_LABELS,
  type RegionCode,
  type TaxYear,
} from "@/lib/tax-2026";

export function MinWageTable({ year }: { year: TaxYear }) {
  const regions = Object.keys(REGION_LABELS) as RegionCode[];
  const decree = MIN_WAGE_BY_YEAR[year].I.decree;

  return (
    <div className="space-y-3">
      <p className="text-base text-ink-muted">
        Năm {year} — {decree}
        {year === 2026
          ? " (áp dụng đến hết 31/12/2026)"
          : " (áp dụng từ 01/01/2027)"}
      </p>
      <div className="overflow-x-auto rounded-xl border border-ink/10 bg-paper">
        <table className="w-full min-w-[360px] text-left text-base">
          <thead className="border-b border-ink/10 text-ink-muted">
            <tr>
              <th className="px-3 py-2.5 font-medium">Vùng</th>
              <th className="px-3 py-2.5 font-medium text-right">Tháng</th>
              <th className="px-3 py-2.5 font-medium text-right">Giờ</th>
            </tr>
          </thead>
          <tbody>
            {regions.map((r) => (
              <tr key={r} className="border-b border-ink/5 last:border-0">
                <td className="px-3 py-2.5 font-medium text-ink">
                  {REGION_LABELS[r]}
                </td>
                <td className="px-3 py-2.5 text-right text-ink">
                  {formatVnd(MIN_WAGE_BY_YEAR[year][r].month)}
                </td>
                <td className="px-3 py-2.5 text-right text-ink">
                  {formatVnd(MIN_WAGE_BY_YEAR[year][r].hour)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
