"use client";

import { useEffect, useMemo, useState } from "react";
import { YearSelect } from "@/components/YearSelect";
import {
  formatPercent,
  formatVnd,
  formatVndInput,
  parseVndInput,
} from "@/lib/format";
import {
  calcGrossToNet,
  calcYearlySettlement,
  type GrossToNetResult,
  type YearlySettlementResult,
} from "@/lib/salary";
import {
  BH_EMPLOYEE_TOTAL_RATE,
  BHXH_EMPLOYEE_RATE,
  BHYT_EMPLOYEE_RATE,
  BHTN_EMPLOYEE_RATE,
  DEPENDENT_DEDUCTION,
  DEPENDENT_INCOME_CAP,
  MEDICAL_DEDUCTION_CAP_YEAR,
  PENSION_INSURANCE_CAP_MONTH,
  PERSONAL_DEDUCTION,
  REGION_LABELS,
  TUITION_DEDUCTION_CAP_YEAR,
  type RegionCode,
} from "@/lib/tax-2026";
import { CITATIONS } from "@/lib/legal";
import { defaultTaxYear, type TaxYear } from "@/lib/year";

export function GrossNetCalculator() {
  const [year, setYear] = useState<TaxYear>(2026);
  const [grossRaw, setGrossRaw] = useState("20.000.000");
  const [sameInsurance, setSameInsurance] = useState(true);
  const [insuranceRaw, setInsuranceRaw] = useState("20.000.000");
  const [dependents, setDependents] = useState(0);
  const [region, setRegion] = useState<RegionCode>("I");
  const [showExtras, setShowExtras] = useState(false);
  const [voluntaryRaw, setVoluntaryRaw] = useState("");
  const [pensionRaw, setPensionRaw] = useState("");
  const [showYearly, setShowYearly] = useState(false);
  const [medicalRaw, setMedicalRaw] = useState("");
  const [tuitionRaw, setTuitionRaw] = useState("");
  const [charityRaw, setCharityRaw] = useState("");
  const [result, setResult] = useState<GrossToNetResult | null>(null);
  const [yearly, setYearly] = useState<YearlySettlementResult | null>(null);

  useEffect(() => {
    setYear(defaultTaxYear());
  }, []);

  const input = useMemo(() => {
    const gross = parseVndInput(grossRaw);
    return {
      gross,
      dependents,
      region,
      year,
      insuranceSalary: sameInsurance ? gross : parseVndInput(insuranceRaw),
      voluntaryInsurance: parseVndInput(voluntaryRaw),
      pensionInsurance: parseVndInput(pensionRaw),
    };
  }, [
    grossRaw,
    dependents,
    region,
    year,
    sameInsurance,
    insuranceRaw,
    voluntaryRaw,
    pensionRaw,
  ]);

  function handleCalculate() {
    const monthly = calcGrossToNet(input);
    setResult(monthly);
    if (showYearly) {
      setYearly(
        calcYearlySettlement({
          ...input,
          medicalExpenses: parseVndInput(medicalRaw),
          tuitionExpenses: parseVndInput(tuitionRaw),
          charity: parseVndInput(charityRaw),
        })
      );
    } else {
      setYearly(null);
    }
  }

  return (
    <div className="card space-y-5">
      <YearSelect year={year} onChange={setYear} />

      <label className="block space-y-1.5">
        <span className="text-base font-medium text-ink">Lương gross tháng (đồng)</span>
        <input
          type="text"
          inputMode="numeric"
          value={grossRaw}
          onChange={(e) => setGrossRaw(formatVndInput(e.target.value))}
          className="field-input"
          placeholder="Ví dụ: 20000000"
          autoComplete="off"
        />
      </label>

      <label className="flex items-start gap-3 text-base text-ink">
        <input
          type="checkbox"
          className="mt-1 h-5 w-5"
          checked={sameInsurance}
          onChange={(e) => setSameInsurance(e.target.checked)}
        />
        <span>Lương đóng bảo hiểm bằng lương gross</span>
      </label>

      {!sameInsurance ? (
        <label className="block space-y-1.5">
          <span className="text-base font-medium text-ink">
            Lương đóng bảo hiểm (đồng)
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={insuranceRaw}
            onChange={(e) => setInsuranceRaw(formatVndInput(e.target.value))}
            className="field-input"
            placeholder="Nếu hợp đồng ghi mức khác gross"
            autoComplete="off"
          />
        </label>
      ) : null}

      <label className="block space-y-1.5">
        <span className="text-base font-medium text-ink">Số người phụ thuộc</span>
        <input
          type="number"
          min={0}
          max={20}
          value={dependents}
          onChange={(e) =>
            setDependents(Math.max(0, Number(e.target.value) || 0))
          }
          className="field-input"
        />
        <span className="block text-sm text-ink-muted">
          Mỗi người phụ thuộc được giảm trừ {formatVnd(DEPENDENT_DEDUCTION)}
          /tháng. Người phụ thuộc cần không có thu nhập hoặc thu nhập bình quân
          tháng không quá {formatVnd(DEPENDENT_INCOME_CAP)} (Thông tư 87/2026/TT-BTC khoản 1 Điều 3).
        </span>
      </label>

      <label className="block space-y-1.5">
        <span className="text-base font-medium text-ink">Vùng lương tối thiểu</span>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value as RegionCode)}
          className="field-input"
        >
          {(Object.keys(REGION_LABELS) as RegionCode[]).map((r) => (
            <option key={r} value={r}>
              {REGION_LABELS[r]}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-col gap-2">
      <button
        type="button"
        className="text-left text-base font-medium text-accent underline-offset-4 hover:underline"
        onClick={() => setShowExtras((v) => !v)}
      >
        {showExtras ? "Ẩn khoản trừ thêm" : "Thêm bảo hiểm tự nguyện, hưu trí bổ sung"}
      </button>

      {showExtras ? (
        <div className="space-y-4 rounded-xl bg-cream-dark/50 p-4">
          <label className="block space-y-1.5">
            <span className="text-base font-medium text-ink">
              BHXH tự nguyện + BHYT tự nguyện trong tháng (đồng)
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={voluntaryRaw}
              onChange={(e) => setVoluntaryRaw(formatVndInput(e.target.value))}
              className="field-input"
              autoComplete="off"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-base font-medium text-ink">
              Hưu trí bổ sung, hưu trí tự nguyện, bảo hiểm nhân thọ trong tháng (đồng)
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={pensionRaw}
              onChange={(e) => setPensionRaw(formatVndInput(e.target.value))}
              className="field-input"
              autoComplete="off"
            />
            <span className="block text-sm text-ink-muted">
              Được trừ tối đa {formatVnd(PENSION_INSURANCE_CAP_MONTH)}/tháng, gồm cả phần công ty đóng và phần bạn tự đóng.
            </span>
          </label>
        </div>
      ) : null}

      <button
        type="button"
        className="text-left text-base font-medium text-accent underline-offset-4 hover:underline"
        onClick={() => setShowYearly((v) => !v)}
      >
        {showYearly
          ? "Ẩn ước tính quyết toán năm"
          : "Ước tính khi tự quyết toán năm (y tế, học phí)"}
      </button>
      </div>

      {showYearly ? (
        <div className="space-y-4 rounded-xl bg-cream-dark/50 p-4">
          <p className="text-sm leading-relaxed text-ink-muted">
            Viện phí và học phí không trừ vào thuế tháng. Hai khoản này chỉ được
            trừ khi bạn tự quyết toán năm, có hóa đơn. Trần: y tế{" "}
            {formatVnd(MEDICAL_DEDUCTION_CAP_YEAR)}/năm, học phí{" "}
            {formatVnd(TUITION_DEDUCTION_CAP_YEAR)}/năm. Căn cứ:{" "}
            {CITATIONS.otherDeductions}. Ước tính dưới đây giả định 12 tháng giống
            tháng bạn nhập.
          </p>
          <label className="block space-y-1.5">
            <span className="text-base font-medium text-ink">
              Chi phí y tế tự trả trong năm (đồng)
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={medicalRaw}
              onChange={(e) => setMedicalRaw(formatVndInput(e.target.value))}
              className="field-input"
              autoComplete="off"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-base font-medium text-ink">
              Học phí tự trả trong năm (đồng)
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={tuitionRaw}
              onChange={(e) => setTuitionRaw(formatVndInput(e.target.value))}
              className="field-input"
              autoComplete="off"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-base font-medium text-ink">
              Đóng góp từ thiện, nhân đạo, khuyến học trong năm (đồng)
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={charityRaw}
              onChange={(e) => setCharityRaw(formatVndInput(e.target.value))}
              className="field-input"
              autoComplete="off"
            />
          </label>
        </div>
      ) : null}

      <button type="button" onClick={handleCalculate} className="btn-primary">
        Tính lương net
      </button>

      <p className="text-sm leading-relaxed text-ink-muted">
        Số lương bạn nhập chỉ tính trên trình duyệt, không gửi đi và không lưu lại.
      </p>

      {result ? (
        <div className="space-y-5">
          <div className="rounded-xl border border-gold/50 bg-cream p-4">
            <p className="text-base text-ink-muted">Lương net ước tính tháng</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight text-ink">
              {formatVnd(result.net)}
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-ink/10">
            <table className="w-full min-w-[280px] text-left text-base">
              <thead className="border-b border-ink/10 text-ink-muted">
                <tr>
                  <th className="px-3 py-2 font-medium">Khoản</th>
                  <th className="px-3 py-2 font-medium text-right">Số tiền</th>
                </tr>
              </thead>
              <tbody className="text-ink">
                <Row label="Lương gross" value={formatVnd(result.gross)} />
                <Row
                  label="Lương đóng bảo hiểm"
                  value={formatVnd(result.insuranceSalary)}
                />
                <Row
                  label={`BHXH (${formatPercent(BHXH_EMPLOYEE_RATE)})`}
                  value={`−${formatVnd(result.bhxh)}`}
                />
                <Row
                  label={`BHYT (${formatPercent(BHYT_EMPLOYEE_RATE)})`}
                  value={`−${formatVnd(result.bhyt)}`}
                />
                <Row
                  label={`BHTN (${formatPercent(BHTN_EMPLOYEE_RATE)})`}
                  value={`−${formatVnd(result.bhtn)}`}
                />
                <Row label="Tổng BH người lao động" value={`−${formatVnd(result.bhTotal)}`} strong />
                <Row
                  label="Giảm trừ bản thân"
                  value={`−${formatVnd(result.personalDeduction)}`}
                />
                <Row
                  label={`Giảm trừ người phụ thuộc (${result.dependents})`}
                  value={`−${formatVnd(result.dependentDeduction)}`}
                />
                {result.voluntaryInsurance > 0 ? (
                  <Row
                    label="BHXH/BHYT tự nguyện"
                    value={`−${formatVnd(result.voluntaryInsurance)}`}
                  />
                ) : null}
                {result.pensionInsuranceDeductible > 0 ? (
                  <Row
                    label="Hưu trí bổ sung / nhân thọ được trừ"
                    value={`−${formatVnd(result.pensionInsuranceDeductible)}`}
                  />
                ) : null}
                <Row
                  label="Thu nhập tính thuế"
                  value={formatVnd(result.taxableIncome)}
                />
                <Row
                  label="Thuế TNCN tháng"
                  value={`−${formatVnd(result.personalIncomeTax)}`}
                />
                <Row label="Lương net" value={formatVnd(result.net)} strong />
              </tbody>
            </table>
          </div>

          <div>
            <h3 className="mb-2 text-base font-semibold text-ink">Thuế từng bậc</h3>
            <div className="overflow-x-auto rounded-xl border border-ink/10">
              <table className="w-full min-w-[320px] text-left text-sm sm:text-base">
                <thead className="border-b border-ink/10 text-ink-muted">
                  <tr>
                    <th className="px-3 py-2 font-medium">Bậc</th>
                    <th className="px-3 py-2 font-medium">Thuế suất</th>
                    <th className="px-3 py-2 font-medium text-right">TNTT trong bậc</th>
                    <th className="px-3 py-2 font-medium text-right">Thuế</th>
                  </tr>
                </thead>
                <tbody>
                  {result.brackets.map((b, i) => (
                    <tr key={i} className="border-b border-ink/5 last:border-0">
                      <td className="px-3 py-2">
                        {formatVnd(b.from)} – {b.to === null ? "trở lên" : formatVnd(b.to)}
                      </td>
                      <td className="px-3 py-2">{formatPercent(b.rate, 0)}</td>
                      <td className="px-3 py-2 text-right">
                        {formatVnd(b.taxableInBracket)}
                      </td>
                      <td className="px-3 py-2 text-right">
                        {formatVnd(b.taxInBracket)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {yearly ? (
            <div className="space-y-3 rounded-xl border border-ink/10 bg-cream p-4">
              <h3 className="text-lg font-semibold text-ink">
                Ước tính khi tự quyết toán năm
              </h3>
              <p>Thuế TNCN năm ước tính: {formatVnd(yearly.annualTax)}</p>
              <p>Y tế được trừ: {formatVnd(yearly.medicalDeductible)}</p>
              <p>Học phí được trừ: {formatVnd(yearly.tuitionDeductible)}</p>
              <p>Thu nhập tính thuế năm: {formatVnd(yearly.annualTaxableIncome)}</p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-ink-muted">
                {yearly.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="space-y-2 rounded-lg border border-ink/10 bg-cream-dark/40 px-3 py-3 text-sm leading-relaxed text-ink-muted">
            <p>
              BH người lao động: BHXH {formatPercent(BHXH_EMPLOYEE_RATE)} + BHYT{" "}
              {formatPercent(BHYT_EMPLOYEE_RATE)} + BHTN{" "}
              {formatPercent(BHTN_EMPLOYEE_RATE)} = {formatPercent(BH_EMPLOYEE_TOTAL_RATE)}.
              Giảm trừ bản thân {formatVnd(PERSONAL_DEDUCTION)}/tháng theo quy định hiện hành.
            </p>
            <ul className="list-disc space-y-1 pl-4">
              {result.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <p>
              Kết quả chỉ mang tính <strong className="text-ink">tham khảo</strong>,
              không thay thế cơ quan thuế hay kế toán.
            </p>
          </div>
        </div>
      ) : (
        <p className="text-base text-ink-muted">
          Nhập số liệu rồi bấm <strong className="text-ink">Tính lương net</strong> để
          xem bảo hiểm, giảm trừ, thuế từng bậc và lương net.
        </p>
      )}
    </div>
  );
}

function Row({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <tr className="border-b border-ink/5 last:border-0">
      <td className={`px-3 py-2 ${strong ? "font-semibold" : ""}`}>{label}</td>
      <td className={`px-3 py-2 text-right ${strong ? "font-semibold" : ""}`}>
        {value}
      </td>
    </tr>
  );
}
