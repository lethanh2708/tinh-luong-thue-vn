"use client";

import { useEffect, useMemo, useState } from "react";
import { YearSelect } from "@/components/YearSelect";
import {
  formatPercent,
  formatVnd,
  formatVndInput,
  parseVndInput,
} from "@/lib/format";
import { calcHkdTax, resolveHkdGroup, type HkdMethod } from "@/lib/hkd";
import {
  HKD_INDUSTRY_PRESETS,
  HKD_VAT_CUT_EXCLUSIONS,
  type HkdIndustryId,
  type HkdVatRelief,
} from "@/lib/tax-2026";
import { CITATIONS } from "@/lib/legal";
import { defaultTaxYear, type TaxYear } from "@/lib/year";

export function HkdCalculator() {
  const [year, setYear] = useState<TaxYear>(2026);
  const [revenueRaw, setRevenueRaw] = useState("2.000.000.000");
  const [costsRaw, setCostsRaw] = useState("");
  const [industryId, setIndustryId] = useState<HkdIndustryId>(
    HKD_INDUSTRY_PRESETS[0].id
  );
  const [method, setMethod] = useState<HkdMethod>("ty_le");
  const [vatRelief, setVatRelief] = useState<HkdVatRelief>("duoc_giam");
  const [eligibleRaw, setEligibleRaw] = useState("");

  useEffect(() => {
    setYear(defaultTaxYear());
  }, []);

  const revenue = parseVndInput(revenueRaw);
  const group = resolveHkdGroup(revenue, year);
  const result = useMemo(
    () =>
      calcHkdTax({
        revenue,
        industryId,
        year,
        method,
        costs: parseVndInput(costsRaw),
        vatRelief,
        vatEligibleRevenue: parseVndInput(eligibleRaw),
      }),
    [revenue, industryId, year, method, costsRaw, vatRelief, eligibleRaw]
  );

  const needCosts = result.method === "thu_nhap";

  return (
    <div className="card space-y-6">
      <YearSelect year={year} onChange={setYear} />

      <label className="block space-y-1.5">
        <span className="text-base font-medium text-ink">Doanh thu năm (đồng)</span>
        <input
          type="text"
          inputMode="numeric"
          value={revenueRaw}
          onChange={(e) => setRevenueRaw(formatVndInput(e.target.value))}
          className="field-input"
          placeholder="Ví dụ: 2000000000"
          autoComplete="off"
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-base font-medium text-ink">Nhóm ngành</span>
        <select
          value={industryId}
          onChange={(e) => setIndustryId(e.target.value as HkdIndustryId)}
          className="field-input"
        >
          {HKD_INDUSTRY_PRESETS.map((i) => (
            <option key={i.id} value={i.id}>
              {i.label} (GTGT{" "}
              {i.gtgtExempt ? "không chịu" : formatPercent(i.gtgtRate, 1)} / TNCN{" "}
              {formatPercent(i.tncnRate, 1)})
            </option>
          ))}
        </select>
      </label>

      {group.canChooseMethod ? (
        <fieldset className="space-y-2">
          <legend className="text-base font-medium text-ink">Cách tính thuế TNCN</legend>
          <label className="flex items-start gap-3 text-base">
            <input
              type="radio"
              className="mt-1 h-5 w-5"
              checked={method === "ty_le"}
              onChange={() => setMethod("ty_le")}
            />
            <span>Tỷ lệ % ngành trên phần doanh thu vượt 1 tỷ</span>
          </label>
          <label className="flex items-start gap-3 text-base">
            <input
              type="radio"
              className="mt-1 h-5 w-5"
              checked={method === "thu_nhap"}
              onChange={() => setMethod("thu_nhap")}
            />
            <span>Thu nhập (doanh thu − chi phí) × thuế suất</span>
          </label>
        </fieldset>
      ) : null}

      {year === 2026 && revenue > 1_000_000_000 ? (
        <fieldset className="space-y-2">
          <legend className="text-base font-medium text-ink">
            Giảm 20% tỷ lệ GTGT năm 2026
          </legend>
          <p className="text-sm leading-relaxed text-ink-muted">
            Từ 01/7/2025 đến hết 31/12/2026, hộ kinh doanh được giảm 20% mức tỷ lệ
            GTGT với hàng hóa, dịch vụ thuộc diện giảm. Ví dụ bán hàng 2 tỷ: tỷ lệ
            1% còn 0,8%, GTGT 16 triệu thay vì 20 triệu. {CITATIONS.vatCut2026}.
          </p>
          <label className="flex items-start gap-3 text-base">
            <input
              type="radio"
              className="mt-1 h-5 w-5"
              checked={vatRelief === "duoc_giam"}
              onChange={() => setVatRelief("duoc_giam")}
            />
            <span>Toàn bộ doanh thu thuộc diện được giảm</span>
          </label>
          <label className="flex items-start gap-3 text-base">
            <input
              type="radio"
              className="mt-1 h-5 w-5"
              checked={vatRelief === "khong_giam"}
              onChange={() => setVatRelief("khong_giam")}
            />
            <span>Không thuộc diện giảm, tính tỷ lệ thường</span>
          </label>
          <label className="flex items-start gap-3 text-base">
            <input
              type="radio"
              className="mt-1 h-5 w-5"
              checked={vatRelief === "hon_hop"}
              onChange={() => setVatRelief("hon_hop")}
            />
            <span>Vừa có phần được giảm, vừa có phần không được giảm</span>
          </label>
          {vatRelief === "hon_hop" ? (
            <label className="block space-y-1.5">
              <span className="text-base font-medium text-ink">
                Doanh thu thuộc diện được giảm (đồng)
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={eligibleRaw}
                onChange={(e) => setEligibleRaw(formatVndInput(e.target.value))}
                className="field-input"
                autoComplete="off"
              />
            </label>
          ) : null}
          <p className="text-sm leading-relaxed text-ink-muted">
            Không được giảm: {HKD_VAT_CUT_EXCLUSIONS.join("; ")}. Hàng đang chịu
            thuế suất 5% hoặc không chịu thuế GTGT cũng không được giảm theo cách
            này.
          </p>
        </fieldset>
      ) : null}

      {year === 2027 ? (
        <p className="text-sm leading-relaxed text-ink-muted">
          Năm 2027 tính GTGT theo tỷ lệ thông thường. Chính sách giảm 20% mức tỷ
          lệ đã hết hiệu lực hết ngày 31/12/2026.
        </p>
      ) : null}

      {needCosts ? (
        <label className="block space-y-1.5">
          <span className="text-base font-medium text-ink">
            Chi phí hợp lệ trong năm (đồng)
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={costsRaw}
            onChange={(e) => setCostsRaw(formatVndInput(e.target.value))}
            className="field-input"
            placeholder="Bắt buộc khi tính theo thu nhập"
            autoComplete="off"
          />
        </label>
      ) : null}

      <p className="text-sm leading-relaxed text-ink-muted">
        Số liệu bạn nhập chỉ tính trên trình duyệt, không gửi đi và không lưu lại.
      </p>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-ink/10 bg-cream p-4">
          <p className="text-sm text-ink-muted">Nhóm</p>
          <p className="mt-1 text-base font-semibold text-ink">{result.groupLabel}</p>
        </div>
        <div className="rounded-xl border border-ink/10 bg-cream p-4">
          <p className="text-sm text-ink-muted">GTGT ước tính</p>
          <p className="mt-1 text-xl font-semibold text-ink">{formatVnd(result.gtgt)}</p>
        </div>
        <div className="rounded-xl border border-gold/50 bg-cream p-4">
          <p className="text-sm text-ink-muted">Tổng thuế ước tính</p>
          <p className="mt-1 text-xl font-semibold text-ink">{formatVnd(result.total)}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-ink/10">
        <table className="w-full min-w-[300px] text-left text-base">
          <tbody className="text-ink">
            <tr className="border-b border-ink/5">
              <td className="px-3 py-2">Doanh thu năm</td>
              <td className="px-3 py-2 text-right">{formatVnd(result.revenue)}</td>
            </tr>
            <tr className="border-b border-ink/5">
              <td className="px-3 py-2">Cách tính TNCN</td>
              <td className="px-3 py-2 text-right">{result.methodLabel}</td>
            </tr>
            <tr className="border-b border-ink/5">
              <td className="px-3 py-2">GTGT</td>
              <td className="px-3 py-2 text-right">{formatVnd(result.gtgt)}</td>
            </tr>
            {result.vatRelief === "duoc_giam" || result.vatRelief === "hon_hop" ? (
              <tr className="border-b border-ink/5">
                <td className="px-3 py-2">Doanh thu được giảm GTGT</td>
                <td className="px-3 py-2 text-right">
                  {formatVnd(result.vatEligibleRevenue)}
                </td>
              </tr>
            ) : null}
            <tr className="border-b border-ink/5">
              <td className="px-3 py-2">TNCN trước giảm</td>
              <td className="px-3 py-2 text-right">
                {formatVnd(result.tncnBeforeReduction)}
              </td>
            </tr>
            <tr className="border-b border-ink/5">
              <td className="px-3 py-2">Giảm 30% TNCN</td>
              <td className="px-3 py-2 text-right">
                −{formatVnd(result.tncnReduction)}
              </td>
            </tr>
            <tr className="border-b border-ink/5">
              <td className="px-3 py-2">TNCN phải nộp</td>
              <td className="px-3 py-2 text-right">{formatVnd(result.tncn)}</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-semibold">Tổng</td>
              <td className="px-3 py-2 text-right font-semibold">
                {formatVnd(result.total)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm leading-relaxed text-ink-muted">{result.note}</p>
      <p className="text-sm leading-relaxed text-ink-muted">
        Kết quả chỉ mang tính tham khảo, không thay thế kê khai chính thức.
      </p>
    </div>
  );
}
