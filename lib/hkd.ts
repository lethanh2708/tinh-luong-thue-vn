import {
  HKD_INDUSTRY_PRESETS,
  HKD_REVENUE_THRESHOLDS,
  HKD_TNCN_REDUCTION_RATE,
  hkdChooseMethodCeiling,
  type HkdIndustryId,
  type TaxYear,
} from "./tax-2026";
import { CITATIONS, HKD_INCOME_TAX_RATES, hkdCitationLine } from "./legal";

export type HkdMethod = "ty_le" | "thu_nhap";

export type HkdGroup =
  | "exempt"
  | "choose"
  | "income_required"
  | "income_high";

export type HkdInput = {
  revenue: number;
  industryId: HkdIndustryId;
  year: TaxYear;
  method?: HkdMethod;
  costs?: number;
};

export type HkdResult = {
  year: TaxYear;
  revenue: number;
  costs: number;
  industryId: HkdIndustryId;
  industryLabel: string;
  group: HkdGroup;
  groupLabel: string;
  method: HkdMethod | "exempt";
  methodLabel: string;
  canChooseMethod: boolean;
  gtgtRate: number;
  tncnRate: number;
  incomeTaxRate: number;
  gtgt: number;
  tncnBeforeReduction: number;
  tncnReduction: number;
  tncn: number;
  total: number;
  note: string;
};

function clampMoney(value: number | null | undefined): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  return Math.max(0, value);
}

export function incomeTaxRateForRevenue(revenue: number): number {
  if (revenue <= HKD_REVENUE_THRESHOLDS.incomeRate15UpTo) {
    return HKD_INCOME_TAX_RATES.upTo3Ty;
  }
  if (revenue <= HKD_REVENUE_THRESHOLDS.incomeRate17UpTo) {
    return HKD_INCOME_TAX_RATES.upTo50Ty;
  }
  return HKD_INCOME_TAX_RATES.above50Ty;
}

export function resolveHkdGroup(
  revenue: number,
  year: TaxYear
): {
  group: HkdGroup;
  groupLabel: string;
  canChooseMethod: boolean;
} {
  const r = Math.max(0, revenue);
  const chooseUpTo = hkdChooseMethodCeiling(year);

  if (r <= HKD_REVENUE_THRESHOLDS.exemptUpTo) {
    return {
      group: "exempt",
      groupLabel: "Từ 1 tỷ trở xuống — không chịu GTGT, không phải nộp TNCN",
      canChooseMethod: false,
    };
  }
  if (r <= chooseUpTo) {
    return {
      group: "choose",
      groupLabel:
        year === 2027
          ? "Trên 1 tỷ đến 10 tỷ — được chọn cách tính TNCN"
          : "Trên 1 tỷ đến 3 tỷ — được chọn cách tính TNCN",
      canChooseMethod: true,
    };
  }
  if (r <= HKD_REVENUE_THRESHOLDS.incomeRate17UpTo) {
    return {
      group: "income_required",
      groupLabel:
        year === 2027
          ? "Trên 10 tỷ đến 50 tỷ — TNCN theo thu nhập, thuế suất 17%"
          : "Trên 3 tỷ đến 50 tỷ — TNCN theo thu nhập, thuế suất 17%",
      canChooseMethod: false,
    };
  }
  return {
    group: "income_high",
    groupLabel: "Trên 50 tỷ — TNCN theo thu nhập, thuế suất 20%",
    canChooseMethod: false,
  };
}

export function calcHkdTax(input: HkdInput): HkdResult {
  const year = input.year;
  const r = clampMoney(input.revenue);
  const costs = clampMoney(input.costs);
  const industry =
    HKD_INDUSTRY_PRESETS.find((i) => i.id === input.industryId) ??
    HKD_INDUSTRY_PRESETS[0];
  const { group, groupLabel, canChooseMethod } = resolveHkdGroup(r, year);

  if (group === "exempt") {
    return {
      year,
      revenue: r,
      costs,
      industryId: industry.id,
      industryLabel: industry.label,
      group,
      groupLabel,
      method: "exempt",
      methodLabel: "Không phải nộp",
      canChooseMethod,
      gtgtRate: 0,
      tncnRate: 0,
      incomeTaxRate: 0,
      gtgt: 0,
      tncnBeforeReduction: 0,
      tncnReduction: 0,
      tncn: 0,
      total: 0,
      note: "Doanh thu từ 1 tỷ trở xuống: không chịu GTGT và không phải nộp TNCN. Vẫn phải thông báo doanh thu thực tế chậm nhất 31/01 năm sau (mẫu 01/TKN-CNKD).",
    };
  }

  const requested = input.method ?? (canChooseMethod ? "ty_le" : "thu_nhap");
  const method: HkdMethod = canChooseMethod ? requested : "thu_nhap";
  const incomeTaxRate = incomeTaxRateForRevenue(r);
  const gtgt = industry.gtgtExempt ? 0 : r * industry.gtgtRate;

  let tncnBeforeReduction = 0;
  let tncnRate = 0;
  let methodLabel = "";

  if (method === "ty_le") {
    const taxableRevenue = Math.max(0, r - HKD_REVENUE_THRESHOLDS.exemptUpTo);
    tncnRate = industry.tncnRate;
    tncnBeforeReduction = taxableRevenue * tncnRate;
    methodLabel = "Tỷ lệ % trên phần doanh thu vượt 1 tỷ";
  } else {
    tncnRate = incomeTaxRate;
    tncnBeforeReduction = Math.max(0, r - costs) * incomeTaxRate;
    methodLabel = `Thu nhập (doanh thu − chi phí) × ${Math.round(incomeTaxRate * 100)}%`;
  }

  const eligibleForReduction = r <= HKD_REVENUE_THRESHOLDS.reductionUpTo;
  const tncnReduction = eligibleForReduction
    ? tncnBeforeReduction * HKD_TNCN_REDUCTION_RATE
    : 0;
  const tncn = tncnBeforeReduction - tncnReduction;

  const notes = [
    "GTGT tính theo tỷ lệ ngành trên toàn bộ doanh thu khi doanh thu trên 1 tỷ. Đại lý bảo hiểm, xổ số, bán hàng đa cấp không chịu GTGT.",
    method === "ty_le"
      ? "TNCN theo tỷ lệ = tỷ lệ ngành × (doanh thu − 1 tỷ)."
      : "TNCN theo thu nhập = (doanh thu − chi phí) × thuế suất 15% / 17% / 20% tùy mức doanh thu.",
  ];
  if (eligibleForReduction) {
    notes.push(
      `Doanh thu không quá 10 tỷ: được giảm 30% số thuế TNCN phải nộp năm 2026 và 2027 (${CITATIONS.hkdReduction}). GTGT không được giảm theo nghị định này.`
    );
  } else {
    notes.push("Doanh thu trên 10 tỷ: không áp dụng giảm 30% thuế TNCN.");
  }
  notes.push(`Căn cứ: ${hkdCitationLine(year)}.`);

  return {
    year,
    revenue: r,
    costs,
    industryId: industry.id,
    industryLabel: industry.label,
    group,
    groupLabel,
    method,
    methodLabel,
    canChooseMethod,
    gtgtRate: industry.gtgtExempt ? 0 : industry.gtgtRate,
    tncnRate,
    incomeTaxRate,
    gtgt,
    tncnBeforeReduction,
    tncnReduction,
    tncn,
    total: gtgt + tncn,
    note: notes.join(" "),
  };
}
