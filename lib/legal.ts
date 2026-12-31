/**
 * NGUỒN SỐ LIỆU VÀ CĂN CỨ PHÁP LÝ DUY NHẤT CỦA SITE.
 *
 * Khi cần sửa mức thuế, bảo hiểm, lương tối thiểu hoặc tên văn bản:
 * chỉ sửa file này. Máy tính, trang hướng dẫn và bảng lương tối thiểu đều đọc từ đây.
 *
 * Kiểm lần đầu: 28/12/2026. Rà soát lại: 31/12/2026 (giờ Việt Nam).
 * Không thêm mức chưa có trong văn bản hoặc nguồn đối chiếu.
 */

import type { TaxYear } from "./year";

export type { TaxYear };

/** Ngày đối chiếu số liệu trên site */
export const LEGAL_CHECKED_ON = "31/12/2026";

export const CITATIONS = {
  familyDeduction:
    "Luật Thuế TNCN 109/2025/QH15 Điều 10; Nghị quyết 110/2025/UBTVQH15",
  pitBrackets: "Luật Thuế TNCN 109/2025/QH15 khoản 2 Điều 9",
  dependentIncome:
    "Thông tư 87/2026/TT-BTC, khoản 1 Điều 3. Thông tư có hiệu lực thi hành từ ngày 01/7/2026. Các nội dung liên quan đến thu nhập từ tiền lương, tiền công của cá nhân cư trú áp dụng từ kỳ tính thuế năm 2026. Mức thu nhập bình quân tháng không vượt quá 03 triệu đồng.",
  dependentRegister: "Nghị định 253/2026/NĐ-CP điểm a khoản 2 Điều 48",
  otherDeductions: "Nghị định 253/2026/NĐ-CP Điều 46 và Điều 49",
  medicalTuitionSettlement: "Nghị định 253/2026/NĐ-CP khoản 3 Điều 51",
  bhxhRates: "Luật BHXH 41/2024/QH15 điểm a khoản 1 Điều 33, khoản 1 Điều 34",
  bhytRates: "Nghị định 188/2025/NĐ-CP điểm a khoản 1 Điều 6",
  bhtnRates: "Nghị định 374/2025/NĐ-CP khoản 1, 2 Điều 4",
  bhxhBhytCeiling:
    "Luật BHXH 41/2024/QH15 điểm đ khoản 1 Điều 31; mức tham chiếu = lương cơ sở theo NĐ 158/2025/NĐ-CP khoản 2 Điều 5",
  baseSalary: "Nghị định 161/2026/NĐ-CP khoản 2 Điều 3, từ 01/7/2026",
  bhtnCeiling: "Luật Việc làm 74/2025/QH15 khoản 2 Điều 34",
  minWage2026: "Nghị định 293/2025/NĐ-CP, hiệu lực 01/01/2026",
  minWage2027: "Nghị định 399/2026/NĐ-CP, hiệu lực 01/01/2027",
  hkdBase: "Nghị định 68/2026/NĐ-CP, sửa bởi Nghị định 141/2026/NĐ-CP",
  hkdPit: "Luật Thuế TNCN 109/2025/QH15 Điều 7",
  hkd2027Choice: "Luật 33/2026/QH16 điểm a khoản 2 Điều 3, áp dụng từ kỳ tính thuế 2027",
  hkdReduction: "Nghị định 398/2026/NĐ-CP, giảm 30% thuế TNCN năm 2026 và 2027",
  vatDirectRates:
    "Luật Thuế GTGT 48/2024/QH15 điểm b khoản 2 Điều 12; nhóm hàng hóa, dịch vụ tại Thông tư 69/2025/TT-BTC Phụ lục I",
  hkdTncnRates:
    "Luật Thuế TNCN 109/2025/QH15 khoản 3 Điều 7; danh mục tại Phụ lục Nghị định 253/2026/NĐ-CP",
  vatCut2026:
    "Nghị quyết 204/2025/QH15 Điều 1 và Điều 2; Nghị định 174/2025/NĐ-CP điểm b khoản 2 Điều 1 và Điều 2",
  vatCutEnds:
    "Nghị quyết 204/2025/QH15 hết hiệu lực hết ngày 31/12/2026; từ 01/01/2027 áp dụng lại tỷ lệ thông thường",
  mealPitExempt2027:
    "Luật 33/2026/QH16 khoản 1 Điều 3, bổ sung khoản 5a Điều 5 Luật Thuế TNCN 109/2025/QH15, hiệu lực 01/01/2027",
  pitSettlementDeadline:
    "Nghị định 252/2026/NĐ-CP khoản 5 Điều 10; hạn trùng ngày nghỉ thì tính ngày làm việc liền kề sau ngày nghỉ theo khoản 7 Điều 3",
  hkdRevenueNotice:
    "Nghị định 68/2026/NĐ-CP điểm a khoản 1 Điều 8, ngưỡng sửa thành 01 tỷ đồng bởi Nghị định 141/2026/NĐ-CP",
  labourNotice:
    "Bộ luật Lao động 45/2019/QH14 khoản 1 và khoản 2 Điều 35",
  labourProbation:
    "Bộ luật Lao động 45/2019/QH14 Điều 24, Điều 25, Điều 26 và Điều 27",
  labourLeave: "Bộ luật Lao động 45/2019/QH14 Điều 113 và Điều 114",
  labourOvertime: "Bộ luật Lao động 45/2019/QH14 Điều 98",
  labourLatePay: "Bộ luật Lao động 45/2019/QH14 khoản 4 Điều 97",
  labourBonus: "Bộ luật Lao động 45/2019/QH14 Điều 104",
  labourWrongfulEnd: "Bộ luật Lao động 45/2019/QH14 khoản 1 Điều 41",
  labourEndPay: "Bộ luật Lao động 45/2019/QH14 khoản 1 Điều 48",
  labourSeverance: "Bộ luật Lao động 45/2019/QH14 Điều 46 và Điều 47",
  unemploymentBenefit:
    "Luật Việc làm 74/2025/QH15 Điều 38 và Điều 39, hiệu lực 01/01/2026",
  bhxhLumpSum: "Luật Bảo hiểm xã hội 41/2024/QH15 Điều 70",
  bhytContinuous:
    "Nghị định 188/2025/NĐ-CP điểm a khoản 1 Điều 18 và khoản 2 Điều 18; Luật Bảo hiểm y tế điểm d khoản 1 Điều 22",
  accidentReport2027:
    "Luật 57/2026/QH16 bổ sung điểm g khoản 1 Điều 6 và khoản 1a Điều 12 Luật An toàn, vệ sinh lao động, hiệu lực 01/03/2027",
  holiday2027:
    "Luật 52/2026/QH16 khoản 8 Điều 1, sửa Điều 112 Bộ luật Lao động, hiệu lực 01/03/2027",
  idCardRenew: "Luật Căn cước 26/2023/QH15 Điều 21",
  idCardRenewPlace:
    "Luật Căn cước Điều 27: làm thủ tục tại cơ quan quản lý căn cước của Công an tỉnh, thành phố và Công an xã, phường, đặc khu. Thủ tục hiện hành theo hướng dẫn trên Cổng Thông tin Chính phủ ngày 03/9/2026, Quyết định 5230/QĐ-BCA-C06 ngày 18/8/2026. Nộp trực tuyến thì dùng Phiếu đề nghị giải quyết thủ tục về căn cước, Mẫu DC02, Thông tư 118/2026/TT-BCA",
  dependentForm:
    "Tờ khai đăng ký người phụ thuộc: Mẫu số 20-ĐKT (tự đăng ký) hoặc 20-ĐKT-TH (qua nơi trả thu nhập), Thông tư 90/2026/TT-BTC, từ 01/7/2026",
  pitSettlementForm:
    "Tờ khai quyết toán thuế TNCN của cá nhân tự quyết toán: Mẫu số 02/QTT-TNCN, Phụ lục I Thông tư 89/2026/TT-BTC, từ 01/7/2026",
  bhxhLumpSumFile:
    "Hồ sơ hưởng bảo hiểm xã hội một lần gồm sổ bảo hiểm xã hội và văn bản đề nghị của người lao động. Thủ tục theo Quyết định 863/QĐ-BNV ngày 07/8/2025, đăng trên xaydungchinhsach.chinhphu.vn",
  bhxhBookElectronic:
    "Sổ bảo hiểm xã hội bản điện tử và bản giấy có giá trị pháp lý như nhau: Luật Bảo hiểm xã hội 41/2024/QH15 khoản 2 Điều 25",
  bankIdExpiry:
    "Thông tư 17/2024/TT-NHNN khoản 3 Điều 19, áp dụng từ 01/01/2025",
  cicLookup:
    "Thông tư 15/2023/TT-NHNN khoản 1 Điều 13 và khoản 1 Điều 18",
  depositCivil: "Bộ luật Dân sự 91/2015/QH13 Điều 328",
  housingLease: "Luật Nhà ở 27/2023/QH15 Điều 163 và Điều 172",
  personalDataLaw:
    "Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15, hiệu lực 01/01/2026; Nghị định 356/2025/NĐ-CP",
  websiteLicense:
    "Nghị định 147/2024/NĐ-CP khoản 22 Điều 3, khoản 17 Điều 3, khoản 2 và khoản 3 Điều 24",
} as const;

/** Mốc người đi làm dùng lại trên hướng dẫn và lịch. Chỉ gồm số đã đối chiếu. */
export const WORKER_FIGURES = {
  dependentRegisterBy: "trước ngày 31/12 của năm tính thuế",
  pitOrgDeadline: "ngày cuối cùng của tháng thứ 3 sau năm tính thuế",
  pitPersonDeadline: "ngày cuối cùng của tháng thứ 4 sau năm tính thuế",
  hkdNoticeDeadline: "chậm nhất ngày 31/01 năm sau",
  unemploymentRate: 0.6,
  unemploymentCapMultiple: 5,
  unemploymentFileMonths: 3,
  noticeIndefiniteDays: 45,
  noticeFixedDays: 30,
  noticeShortWorkingDays: 3,
  probationPayMin: 0.85,
  annualLeaveDays: 12,
  overtimeWeekday: 1.5,
  overtimeWeeklyRest: 2,
  overtimeHoliday: 3,
  latePayInterestFromDays: 15,
  endContractPayWorkingDays: 14,
  endContractPayMaxDays: 30,
  bhytGapDays: 90,
  cicNegativeYears: 5,
  probationCollegeDays: 60,
  probationMidDays: 30,
  probationOtherWorkingDays: 6,
  leaveHeavyDays: 14,
  leaveVeryHeavyDays: 16,
  leaveBonusEveryYears: 5,
  leaveBonusDays: 1,
  overtimeNightExtra: 0.3,
  overtimeNightOtExtra: 0.2,
  wrongfulEndMinMonths: 2,
  lumpSumPensionMinYears: 15,
  lumpSumDisabilityPercent: 81,
  lumpSumWaitMonths: 12,
  lumpSumMaxYearsIfWait: 20,
  unemploymentStartWorkingDay: 11,
  unemploymentAvgMonths: 6,
  bhytContinuousYears: 5,
  bhytCopayBaseMonths: 6,
  probationManagerDays: 180,
  probationSkipUnderMonths: 1,
  leaveCombineMaxYears: 3,
  latePayForceMajeureDays: 30,
  idRenewGraceYears: 2,
  bankIdNoticeDays: 30,
  cicFreeLookupsPerYear: 1,
  housingNoticeDays: 30,
  idRenewAges: [14, 25, 40, 60],
} as const;

export const VERIFICATION_NOTES = {
  familyDeduction2027:
    "Giảm trừ gia cảnh 15,5 triệu / 6,2 triệu theo Nghị quyết 110/2025/UBTVQH15 và Luật Thuế TNCN 109/2025 Điều 10. Luật 33/2026/QH16 không sửa Điều 10, nên hai mức này tiếp tục dùng cho kỳ 2027.",
  pitBrackets2027:
    "Biểu thuế 5 bậc tại Luật Thuế TNCN 109/2025 Điều 9. Luật 33/2026/QH16 không sửa Điều 9, nên biểu này tiếp tục dùng cho kỳ 2027.",
  baseSalary2027:
    "Tính đến 31/12/2026 chưa có văn bản đổi lương cơ sở cho năm 2027. Site vẫn dùng 2.530.000 đ/tháng theo NĐ 161/2026. Nếu lương cơ sở đổi thì trần BHXH/BHYT đổi theo.",
  hkdIndustryRates:
    "Nghị định 68/2026/NĐ-CP không có phụ lục tỷ lệ ngành. Tỷ lệ GTGT lấy từ Luật Thuế GTGT 48/2024 Điều 12 và Thông tư 69/2025 Phụ lục I. Thuế suất TNCN lấy từ Luật 109/2025 Điều 7 và Phụ lục Nghị định 253/2026.",
  agencyVat:
    "Đại lý bảo hiểm, đại lý xổ số, đại lý bán hàng đa cấp: thuế suất TNCN 5% đã đối chiếu. Việc không tính GTGT trên hoa hồng đại lý bán đúng giá chưa mở được câu chữ chính thức trong lượt rà soát 31/12/2026, nên máy tính vẫn để GTGT bằng 0 và ghi rõ đây là điểm cần đối chiếu.",
  digitalContentVat:
    "Nội dung thông tin số: thuế suất TNCN 5% đã đối chiếu. Tỷ lệ GTGT 5% đang xếp cùng nhóm dịch vụ; Thông tư 69/2025 nêu rõ quảng cáo trên sản phẩm, dịch vụ nội dung số ở mức 5%.",
} as const;

/** Giảm trừ bản thân (VND/tháng) */
export const PERSONAL_DEDUCTION = 15_500_000;
export const PERSONAL_DEDUCTION_YEAR = 186_000_000;

/** Giảm trừ người phụ thuộc (VND/tháng/người) */
export const DEPENDENT_DEDUCTION = 6_200_000;
export const DEPENDENT_DEDUCTION_YEAR = 74_400_000;

/** Ngưỡng thu nhập bình quân tháng của người phụ thuộc */
export const DEPENDENT_INCOME_CAP = 3_000_000;

export const BHXH_EMPLOYEE_RATE = 0.08;
export const BHYT_EMPLOYEE_RATE = 0.015;
export const BHTN_EMPLOYEE_RATE = 0.01;
export const BH_EMPLOYEE_TOTAL_RATE =
  BHXH_EMPLOYEE_RATE + BHYT_EMPLOYEE_RATE + BHTN_EMPLOYEE_RATE;

export const BH_CEILING_MULTIPLIER = 20;

/** Lương cơ sở / mức tham chiếu (VND/tháng) */
export const BASE_SALARY_VND = 2_530_000;
export const BHXH_BHYT_CAP = BH_CEILING_MULTIPLIER * BASE_SALARY_VND;

export const PENSION_INSURANCE_CAP_MONTH = 3_000_000;
export const MEDICAL_DEDUCTION_CAP_YEAR = 23_000_000;
export const TUITION_DEDUCTION_CAP_YEAR = 24_000_000;

export type RegionCode = "I" | "II" | "III" | "IV";

export const REGION_LABELS: Record<RegionCode, string> = {
  I: "Vùng I",
  II: "Vùng II",
  III: "Vùng III",
  IV: "Vùng IV",
};

export const MIN_WAGE_BY_YEAR: Record<
  TaxYear,
  Record<RegionCode, { month: number; hour: number; decree: string }>
> = {
  2026: {
    I: { month: 5_310_000, hour: 25_500, decree: "NĐ 293/2025/NĐ-CP" },
    II: { month: 4_730_000, hour: 22_700, decree: "NĐ 293/2025/NĐ-CP" },
    III: { month: 4_140_000, hour: 20_000, decree: "NĐ 293/2025/NĐ-CP" },
    IV: { month: 3_700_000, hour: 17_800, decree: "NĐ 293/2025/NĐ-CP" },
  },
  2027: {
    I: { month: 5_700_000, hour: 27_400, decree: "NĐ 399/2026/NĐ-CP" },
    II: { month: 5_080_000, hour: 24_400, decree: "NĐ 399/2026/NĐ-CP" },
    III: { month: 4_450_000, hour: 21_400, decree: "NĐ 399/2026/NĐ-CP" },
    IV: { month: 4_040_000, hour: 19_400, decree: "NĐ 399/2026/NĐ-CP" },
  },
};

export const MIN_WAGE_EFFECTIVE = {
  2026: { from: "01/01/2026", to: "31/12/2026", citation: CITATIONS.minWage2026 },
  2027: { from: "01/01/2027", to: null, citation: CITATIONS.minWage2027 },
} as const;

export const MIN_WAGE_BY_REGION = {
  I: MIN_WAGE_BY_YEAR[2026].I.month,
  II: MIN_WAGE_BY_YEAR[2026].II.month,
  III: MIN_WAGE_BY_YEAR[2026].III.month,
  IV: MIN_WAGE_BY_YEAR[2026].IV.month,
} as const;

export const MIN_HOURLY_BY_REGION = {
  I: MIN_WAGE_BY_YEAR[2026].I.hour,
  II: MIN_WAGE_BY_YEAR[2026].II.hour,
  III: MIN_WAGE_BY_YEAR[2026].III.hour,
  IV: MIN_WAGE_BY_YEAR[2026].IV.hour,
} as const;

export function minWageMonth(year: TaxYear, region: RegionCode): number {
  return MIN_WAGE_BY_YEAR[year][region].month;
}

export function bhtnCap(year: TaxYear, region: RegionCode): number {
  return BH_CEILING_MULTIPLIER * minWageMonth(year, region);
}

export const TNCN_BRACKETS_MONTH: ReadonlyArray<{
  upTo: number | null;
  rate: number;
}> = [
  { upTo: 10_000_000, rate: 0.05 },
  { upTo: 30_000_000, rate: 0.1 },
  { upTo: 60_000_000, rate: 0.2 },
  { upTo: 100_000_000, rate: 0.3 },
  { upTo: null, rate: 0.35 },
];

export const TNCN_BRACKETS_YEAR: ReadonlyArray<{
  upTo: number | null;
  rate: number;
}> = [
  { upTo: 120_000_000, rate: 0.05 },
  { upTo: 360_000_000, rate: 0.1 },
  { upTo: 720_000_000, rate: 0.2 },
  { upTo: 1_200_000_000, rate: 0.3 },
  { upTo: null, rate: 0.35 },
];

export const TNCN_BRACKETS = TNCN_BRACKETS_MONTH;

export const HKD_REVENUE_THRESHOLDS = {
  exemptUpTo: 1_000_000_000,
  chooseMethodUpTo2026: 3_000_000_000,
  chooseMethodUpTo2027: 10_000_000_000,
  incomeRate15UpTo: 3_000_000_000,
  incomeRate17UpTo: 50_000_000_000,
  reductionUpTo: 10_000_000_000,
} as const;

export const HKD_INCOME_TAX_RATES = {
  upTo3Ty: 0.15,
  upTo50Ty: 0.17,
  above50Ty: 0.2,
} as const;

export const HKD_TNCN_REDUCTION_RATE = 0.3;

/** Giảm 20% mức tỷ lệ GTGT của hộ, cá nhân kinh doanh. Chỉ áp dụng năm 2026. */
export const HKD_VAT_CUT_RATE = 0.2;
export const HKD_VAT_CUT_YEAR = 2026;
export const HKD_VAT_CUT_FROM = "01/7/2025";
export const HKD_VAT_CUT_TO = "31/12/2026";

export const HKD_VAT_CUT_EXCLUSIONS = [
  "Viễn thông",
  "Hoạt động tài chính, ngân hàng, chứng khoán, bảo hiểm",
  "Kinh doanh bất động sản",
  "Sản phẩm kim loại",
  "Sản phẩm khai khoáng, trừ than",
  "Hàng hóa, dịch vụ chịu thuế tiêu thụ đặc biệt, trừ xăng",
] as const;

export type HkdVatRelief = "duoc_giam" | "khong_giam" | "hon_hop";

export const HKD_INDUSTRY_PRESETS = [
  {
    id: "phan_phoi_cung_cap_hang_hoa",
    label: "Phân phối, cung cấp hàng hóa",
    gtgtRate: 0.01,
    tncnRate: 0.005,
    gtgtExempt: false,
  },
  {
    id: "dich_vu_xay_dung_khong_vat_tu",
    label: "Dịch vụ, xây dựng không bao thầu nguyên vật liệu",
    gtgtRate: 0.05,
    tncnRate: 0.02,
    gtgtExempt: false,
  },
  {
    id: "san_xuat_van_tai_dich_vu_kem_hang_hoa",
    label:
      "Sản xuất, vận tải, dịch vụ có gắn với hàng hóa, xây dựng có bao thầu nguyên vật liệu",
    gtgtRate: 0.03,
    tncnRate: 0.015,
    gtgtExempt: false,
  },
  {
    id: "hoat_dong_khac",
    label: "Hoạt động kinh doanh khác",
    gtgtRate: 0.02,
    tncnRate: 0.01,
    gtgtExempt: false,
  },
  {
    id: "cho_thue_tai_san_noi_dung_so",
    label: "Cho thuê tài sản; sản phẩm, dịch vụ nội dung thông tin số",
    gtgtRate: 0.05,
    tncnRate: 0.05,
    gtgtExempt: false,
  },
  {
    id: "dai_ly",
    label: "Đại lý bảo hiểm, đại lý xổ số, đại lý bán hàng đa cấp",
    gtgtRate: 0,
    tncnRate: 0.05,
    gtgtExempt: true,
  },
] as const;

export type HkdIndustryId = (typeof HKD_INDUSTRY_PRESETS)[number]["id"];

export const DISCLAIMER_VI =
  "Nội dung trên trang này là thông tin chung để tham khảo, không phải tư vấn thuế, bảo hiểm, pháp lý hay tài chính cho từng người, và không cam kết một kết quả cụ thể. Số liệu theo các văn bản được ghi chú trên từng trang; hãy đối chiếu văn bản gốc hoặc hỏi cơ quan có thẩm quyền trước khi quyết định.";

export const GUIDE_DISCLAIMER_VI =
  "Đây là thông tin chung, không phải tư vấn pháp lý, thuế hay bảo hiểm cho trường hợp riêng của bạn. Quy định có thể đổi; hãy đối chiếu văn bản gốc hoặc hỏi cơ quan thuế, bảo hiểm xã hội, thanh tra lao động hoặc luật sư trước khi làm hồ sơ.";

export function hkdChooseMethodCeiling(year: TaxYear): number {
  return year === 2027
    ? HKD_REVENUE_THRESHOLDS.chooseMethodUpTo2027
    : HKD_REVENUE_THRESHOLDS.chooseMethodUpTo2026;
}

export function hkdCitationLine(year: TaxYear): string {
  return [
    CITATIONS.hkdBase,
    CITATIONS.hkdPit,
    year === 2027 ? CITATIONS.hkd2027Choice : null,
    CITATIONS.hkdReduction,
    year === 2026 ? CITATIONS.vatCut2026 : CITATIONS.vatCutEnds,
  ]
    .filter(Boolean)
    .join("; ");
}
