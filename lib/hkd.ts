import {
  HKD_INDUSTRY_PRESETS,
  HKD_REVENUE_THRESHOLDS,
  HKD_TNCN_REDUCTION_RATE,
  HKD_VAT_CUT_RATE,
  HKD_VAT_CUT_YEAR,
  hkdChooseMethodCeiling,
  type HkdIndustryId,
  type HkdVatRelief,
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
  /** Chỉ có ý nghĩa với năm 2026. Năm 2027 luôn dùng tỷ lệ thông thường. */
  vatRelief?: HkdVatRelief;
  /** Doanh thu thuộc diện được giảm GTGT, dùng khi vatRelief = hon_hop. */
  vatEligibleRevenue?: number;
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
  gtgtRateApplied: number;
  vatRelief: HkdVatRelief | "khong_ap_dung";
  vatEligibleRevenue: number;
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
      gtgtRateApplied: 0,
      vatRelief: "khong_ap_dung",
      vatEligibleRevenue: 0,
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
  const vat = calcHkdVat({
    revenue: r,
    baseRate: industry.gtgtExempt ? 0 : industry.gtgtRate,
    year,
    relief: input.vatRelief,
    eligibleRevenue: input.vatEligibleRevenue,
    exempt: industry.gtgtExempt,
  });
  const gtgt = vat.amount;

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
    "GTGT tính theo tỷ lệ ngành trên toàn bộ doanh thu khi doanh thu trên 1 tỷ.",
    vat.note,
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
    gtgtRateApplied: vat.appliedRate,
    vatRelief: vat.relief,
    vatEligibleRevenue: vat.eligibleRevenue,
    tncnRate,
    incomeTaxRate,
    gtgt,
    tncnBeforeReduction,
    tncnReduction,
    tncn,
    total: gtgt + tncn,
    note: notes.filter(Boolean).join(" "),
  };
}

function calcHkdVat(input: {
  revenue: number;
  baseRate: number;
  year: TaxYear;
  relief?: HkdVatRelief;
  eligibleRevenue?: number;
  exempt: boolean;
}): {
  amount: number;
  appliedRate: number;
  relief: HkdVatRelief | "khong_ap_dung";
  eligibleRevenue: number;
  note: string;
} {
  if (input.exempt || input.baseRate === 0) {
    return {
      amount: 0,
      appliedRate: 0,
      relief: "khong_ap_dung",
      eligibleRevenue: 0,
      note: "Nhóm này không tính GTGT trên máy tính. Điểm đại lý cần đối chiếu thêm văn bản.",
    };
  }

  const cutApplies = input.year === HKD_VAT_CUT_YEAR;
  const relief: HkdVatRelief = cutApplies
    ? (input.relief ?? "khong_giam")
    : "khong_giam";
  const reducedRate = input.baseRate * (1 - HKD_VAT_CUT_RATE);

  if (!cutApplies || relief === "khong_giam") {
    return {
      amount: input.revenue * input.baseRate,
      appliedRate: input.baseRate,
      relief: cutApplies ? "khong_giam" : "khong_ap_dung",
      eligibleRevenue: 0,
      note: cutApplies
        ? `Năm 2026, phần không thuộc diện giảm vẫn tính GTGT theo tỷ lệ thường ${formatRate(input.baseRate)}. Căn cứ: ${CITATIONS.vatCut2026}.`
        : `Năm 2027 dùng tỷ lệ GTGT thông thường. ${CITATIONS.vatCutEnds}.`,
    };
  }

  if (relief === "duoc_giam") {
    return {
      amount: input.revenue * reducedRate,
      appliedRate: reducedRate,
      relief,
      eligibleRevenue: input.revenue,
      note: `Năm 2026, hàng hóa, dịch vụ thuộc diện giảm được giảm 20% mức tỷ lệ %, còn ${formatRate(reducedRate)}. Căn cứ: ${CITATIONS.vatCut2026}.`,
    };
  }

  const eligible = Math.min(
    input.revenue,
    Math.max(0, input.eligibleRevenue ?? 0)
  );
  const rest = input.revenue - eligible;
  return {
    amount: eligible * reducedRate + rest * input.baseRate,
    appliedRate: input.baseRate,
    relief,
    eligibleRevenue: eligible,
    note: `Năm 2026, doanh thu hỗn hợp: phần được giảm tính ${formatRate(reducedRate)}, phần còn lại tính ${formatRate(input.baseRate)}. Căn cứ: ${CITATIONS.vatCut2026}.`,
  };
}

function formatRate(rate: number): string {
  return `${(rate * 100).toLocaleString("vi-VN")}%`;
}
