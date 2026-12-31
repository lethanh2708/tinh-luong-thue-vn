import { describe, expect, it } from "vitest";
import { calcGrossToNet, calcProgressiveTax, calcYearlySettlement } from "./salary";
import { calcHkdTax } from "./hkd";
import {
  BHXH_BHYT_CAP,
  MIN_WAGE_BY_YEAR,
  bhtnCap,
} from "./tax-2026";
import { defaultTaxYear } from "./year";

describe("biểu thuế 5 bậc", () => {
  it("khớp công thức tính tắt theo tháng", () => {
    expect(calcProgressiveTax(10_000_000).tax).toBe(500_000);
    expect(calcProgressiveTax(20_000_000).tax).toBe(1_500_000);
    expect(calcProgressiveTax(40_000_000).tax).toBe(4_500_000);
    expect(calcProgressiveTax(80_000_000).tax).toBe(14_500_000);
    expect(calcProgressiveTax(120_000_000).tax).toBe(27_500_000);
  });
});

describe("Gross → Net", () => {
  it("độc thân, gross 20 triệu, BH bằng gross, năm 2026", () => {
    const r = calcGrossToNet({
      gross: 20_000_000,
      dependents: 0,
      region: "I",
      year: 2026,
    });
    expect(r.bhTotal).toBe(2_100_000);
    expect(r.taxableIncome).toBe(2_400_000);
    expect(r.personalIncomeTax).toBe(120_000);
    expect(r.net).toBe(17_780_000);
  });

  it("áp trần BHXH/BHYT 50,6 triệu khi lương đóng BH cao hơn", () => {
    const r = calcGrossToNet({
      gross: 60_000_000,
      dependents: 0,
      region: "I",
      year: 2026,
      insuranceSalary: 60_000_000,
    });
    expect(r.bhxhBhytCap).toBe(BHXH_BHYT_CAP);
    expect(BHXH_BHYT_CAP).toBe(50_600_000);
    expect(r.bhxh).toBe(4_048_000);
    expect(r.bhyt).toBe(759_000);
    expect(r.bhtn).toBe(600_000);
    expect(r.bhTotal).toBe(5_407_000);
    expect(r.taxableIncome).toBe(39_093_000);
    // 30tr < 39.093tr ≤ 60tr → 20% × T − 3.500.000
    expect(r.personalIncomeTax).toBe(4_318_600);
    expect(r.net).toBe(50_274_400);
  });

  it("dùng lương đóng bảo hiểm riêng, không lấy bằng gross", () => {
    const r = calcGrossToNet({
      gross: 20_000_000,
      dependents: 0,
      region: "I",
      year: 2026,
      insuranceSalary: 10_000_000,
    });
    expect(r.bhTotal).toBe(1_050_000);
    expect(r.taxableIncome).toBe(3_450_000);
    expect(r.personalIncomeTax).toBe(172_500);
    expect(r.net).toBe(18_777_500);
  });

  it("năm 2027 dùng lương tối thiểu vùng mới và trần BHTN tương ứng", () => {
    expect(MIN_WAGE_BY_YEAR[2027].I.month).toBe(5_700_000);
    expect(MIN_WAGE_BY_YEAR[2027].II.month).toBe(5_080_000);
    expect(MIN_WAGE_BY_YEAR[2027].III.month).toBe(4_450_000);
    expect(MIN_WAGE_BY_YEAR[2027].IV.month).toBe(4_040_000);
    expect(bhtnCap(2027, "I")).toBe(114_000_000);
    expect(bhtnCap(2026, "I")).toBe(106_200_000);

    const r = calcGrossToNet({
      gross: 120_000_000,
      dependents: 0,
      region: "I",
      year: 2027,
      insuranceSalary: 120_000_000,
    });
    expect(r.bhtnCap).toBe(114_000_000);
    expect(r.bhtn).toBe(1_140_000);
    expect(r.bhxh).toBe(4_048_000);
  });

  it("không trừ y tế và học phí vào thuế tháng", () => {
    const monthly = calcGrossToNet({
      gross: 30_000_000,
      dependents: 1,
      region: "II",
      year: 2026,
    });
    const yearly = calcYearlySettlement({
      gross: 30_000_000,
      dependents: 1,
      region: "II",
      year: 2026,
      medicalExpenses: 30_000_000,
      tuitionExpenses: 30_000_000,
    });
    expect(monthly.personalIncomeTax).toBeGreaterThan(0);
    expect(yearly.medicalDeductible).toBe(23_000_000);
    expect(yearly.tuitionDeductible).toBe(24_000_000);
    expect(yearly.annualTax).toBeLessThan(monthly.personalIncomeTax * 12);
  });

  it("trần bảo hiểm hưu trí / nhân thọ 3 triệu/tháng", () => {
    const r = calcGrossToNet({
      gross: 30_000_000,
      dependents: 0,
      region: "I",
      year: 2026,
      pensionInsurance: 5_000_000,
    });
    expect(r.pensionInsuranceDeductible).toBe(3_000_000);
  });
});

describe("thuế hộ kinh doanh", () => {
  it("doanh thu 1 tỷ: miễn GTGT và TNCN", () => {
    const r = calcHkdTax({
      revenue: 1_000_000_000,
      industryId: "phan_phoi_cung_cap_hang_hoa",
      year: 2026,
    });
    expect(r.group).toBe("exempt");
    expect(r.total).toBe(0);
  });

  it("2026 nhóm trên 1–3 tỷ: TNCN tỷ lệ trên phần vượt 1 tỷ, rồi giảm 30%", () => {
    const r = calcHkdTax({
      revenue: 2_000_000_000,
      industryId: "phan_phoi_cung_cap_hang_hoa",
      year: 2026,
      method: "ty_le",
    });
    expect(r.gtgt).toBe(20_000_000);
    expect(r.tncnBeforeReduction).toBe(5_000_000);
    expect(r.tncnReduction).toBe(1_500_000);
    expect(r.tncn).toBe(3_500_000);
    expect(r.total).toBe(23_500_000);
  });

  it("2026 trên 3 tỷ: bắt buộc tính TNCN theo thu nhập 17%", () => {
    const r = calcHkdTax({
      revenue: 4_000_000_000,
      industryId: "dich_vu_xay_dung_khong_vat_tu",
      year: 2026,
      method: "ty_le",
      costs: 2_000_000_000,
    });
    expect(r.method).toBe("thu_nhap");
    expect(r.canChooseMethod).toBe(false);
    expect(r.gtgt).toBe(200_000_000);
    expect(r.tncnBeforeReduction).toBe(340_000_000);
    expect(r.tncn).toBe(238_000_000);
  });

  it("2027 doanh thu 5 tỷ vẫn được chọn cách tỷ lệ", () => {
    const r = calcHkdTax({
      revenue: 5_000_000_000,
      industryId: "phan_phoi_cung_cap_hang_hoa",
      year: 2027,
      method: "ty_le",
    });
    expect(r.canChooseMethod).toBe(true);
    expect(r.method).toBe("ty_le");
    expect(r.gtgt).toBe(50_000_000);
    expect(r.tncnBeforeReduction).toBe(20_000_000);
    expect(r.tncn).toBe(14_000_000);
  });

  it("trên 50 tỷ: thuế suất 20%, không giảm 30%", () => {
    const r = calcHkdTax({
      revenue: 60_000_000_000,
      industryId: "hoat_dong_khac",
      year: 2026,
      costs: 40_000_000_000,
    });
    expect(r.incomeTaxRate).toBe(0.2);
    expect(r.tncnReduction).toBe(0);
    expect(r.tncn).toBe(4_000_000_000);
    expect(r.gtgt).toBe(1_200_000_000);
  });

  it("2026 bán hàng 2 tỷ thuộc diện giảm: GTGT còn 16 triệu", () => {
    const r = calcHkdTax({
      revenue: 2_000_000_000,
      industryId: "phan_phoi_cung_cap_hang_hoa",
      year: 2026,
      method: "ty_le",
      vatRelief: "duoc_giam",
    });
    expect(r.gtgt).toBe(16_000_000);
    expect(r.gtgtRateApplied).toBe(0.008);
    expect(r.tncn).toBe(3_500_000);
    expect(r.total).toBe(19_500_000);
  });

  it("2026 bán hàng 2 tỷ không thuộc diện giảm: GTGT vẫn 20 triệu", () => {
    const r = calcHkdTax({
      revenue: 2_000_000_000,
      industryId: "phan_phoi_cung_cap_hang_hoa",
      year: 2026,
      method: "ty_le",
      vatRelief: "khong_giam",
    });
    expect(r.gtgt).toBe(20_000_000);
    expect(r.total).toBe(23_500_000);
  });

  it("2026 doanh thu hỗn hợp: nửa được giảm, nửa không", () => {
    const r = calcHkdTax({
      revenue: 2_000_000_000,
      industryId: "phan_phoi_cung_cap_hang_hoa",
      year: 2026,
      method: "ty_le",
      vatRelief: "hon_hop",
      vatEligibleRevenue: 1_000_000_000,
    });
    expect(r.gtgt).toBe(18_000_000);
    expect(r.vatEligibleRevenue).toBe(1_000_000_000);
  });

  it("2027 không giảm tỷ lệ GTGT dù chọn thuộc diện giảm", () => {
    const r = calcHkdTax({
      revenue: 2_000_000_000,
      industryId: "phan_phoi_cung_cap_hang_hoa",
      year: 2027,
      method: "ty_le",
      vatRelief: "duoc_giam",
    });
    expect(r.gtgt).toBe(20_000_000);
    expect(r.vatRelief).toBe("khong_ap_dung");
  });

  it("doanh thu 1 tỷ vẫn GTGT bằng 0 dù chọn giảm", () => {
    const r = calcHkdTax({
      revenue: 1_000_000_000,
      industryId: "phan_phoi_cung_cap_hang_hoa",
      year: 2026,
      vatRelief: "duoc_giam",
    });
    expect(r.gtgt).toBe(0);
    expect(r.total).toBe(0);
  });

  it("đại lý không chịu GTGT, TNCN 5% trên phần vượt 1 tỷ", () => {
    const r = calcHkdTax({
      revenue: 2_000_000_000,
      industryId: "dai_ly",
      year: 2026,
      method: "ty_le",
    });
    expect(r.gtgt).toBe(0);
    expect(r.tncnBeforeReduction).toBe(50_000_000);
    expect(r.tncn).toBe(35_000_000);
  });
});

describe("năm mặc định theo giờ Việt Nam", () => {
  it("ngày 28/12/2026 giờ VN vẫn là năm 2026", () => {
    expect(defaultTaxYear(new Date("2026-12-28T02:00:00Z"))).toBe(2026);
  });

  it("từ 01/01/2027 giờ VN chuyển sang 2027", () => {
    expect(defaultTaxYear(new Date("2026-12-31T17:00:00Z"))).toBe(2027);
  });
});
