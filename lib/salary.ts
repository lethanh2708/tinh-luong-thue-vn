import {
  BHXH_BHYT_CAP,
  BHXH_EMPLOYEE_RATE,
  BHTN_EMPLOYEE_RATE,
  BHYT_EMPLOYEE_RATE,
  DEPENDENT_DEDUCTION,
  DEPENDENT_DEDUCTION_YEAR,
  MEDICAL_DEDUCTION_CAP_YEAR,
  PENSION_INSURANCE_CAP_MONTH,
  PERSONAL_DEDUCTION,
  PERSONAL_DEDUCTION_YEAR,
  TNCN_BRACKETS_MONTH,
  TNCN_BRACKETS_YEAR,
  TUITION_DEDUCTION_CAP_YEAR,
  bhtnCap,
  type RegionCode,
  type TaxYear,
} from "./tax-2026";
import {
  BASE_SALARY_VND,
  CITATIONS,
  VERIFICATION_NOTES,
} from "./legal";

export type BracketRow = {
  from: number;
  to: number | null;
  rate: number;
  taxableInBracket: number;
  taxInBracket: number;
};

export type GrossToNetInput = {
  gross: number;
  dependents: number;
  region: RegionCode;
  year: TaxYear;
  /** Lương làm căn cứ đóng BH. Bỏ trống thì lấy bằng gross. */
  insuranceSalary?: number | null;
  /** BHXH tự nguyện + BHYT tự nguyện đã đóng trong tháng */
  voluntaryInsurance?: number;
  /** Hưu trí bổ sung + hưu trí tự nguyện + nhân thọ trong tháng (cả NLĐ và NSDLĐ) */
  pensionInsurance?: number;
};

export type YearlySettlementInput = GrossToNetInput & {
  medicalExpenses?: number;
  tuitionExpenses?: number;
  charity?: number;
};

export type GrossToNetResult = {
  year: TaxYear;
  gross: number;
  insuranceSalary: number;
  dependents: number;
  region: RegionCode;
  bhxh: number;
  bhyt: number;
  bhtn: number;
  bhTotal: number;
  voluntaryInsurance: number;
  pensionInsuranceRaw: number;
  pensionInsuranceDeductible: number;
  incomeAfterBh: number;
  personalDeduction: number;
  dependentDeduction: number;
  totalDeduction: number;
  taxableIncome: number;
  personalIncomeTax: number;
  net: number;
  brackets: BracketRow[];
  bhtnCap: number;
  bhxhBhytCap: number;
  notes: string[];
};

export type YearlySettlementResult = {
  monthly: GrossToNetResult;
  months: 12;
  annualGross: number;
  annualBh: number;
  annualVoluntaryInsurance: number;
  annualPensionDeductible: number;
  annualPersonalDeduction: number;
  annualDependentDeduction: number;
  medicalRaw: number;
  medicalDeductible: number;
  tuitionRaw: number;
  tuitionDeductible: number;
  charity: number;
  annualTaxableIncome: number;
  annualTax: number;
  annualNet: number;
  brackets: BracketRow[];
  notes: string[];
};

function clampMoney(value: number | null | undefined): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  return Math.max(0, value);
}

export function calcProgressiveTax(
  taxableIncome: number,
  brackets: ReadonlyArray<{ upTo: number | null; rate: number }> = TNCN_BRACKETS_MONTH
): {
  tax: number;
  brackets: BracketRow[];
} {
  let remaining = Math.max(0, taxableIncome);
  let lower = 0;
  let tax = 0;
  const rows: BracketRow[] = [];

  for (const b of brackets) {
    const upper = b.upTo;
    const width = upper === null ? remaining : Math.max(0, upper - lower);
    const inBracket = Math.min(remaining, width);
    const taxInBracket = inBracket * b.rate;
    rows.push({
      from: lower,
      to: upper,
      rate: b.rate,
      taxableInBracket: inBracket,
      taxInBracket,
    });
    tax += taxInBracket;
    remaining -= inBracket;
    lower = upper ?? lower;
  }

  return { tax, brackets: rows };
}

/**
 * Gross → Net theo tháng.
 * Y tế và học phí không trừ vào thuế tháng: hai khoản này chỉ được trừ khi tự quyết toán năm.
 */
export function calcGrossToNet(input: GrossToNetInput): GrossToNetResult {
  const year = input.year;
  const g = clampMoney(input.gross);
  const deps = Math.max(0, Math.floor(input.dependents || 0));
  const insuranceSalary =
    input.insuranceSalary === null || input.insuranceSalary === undefined
      ? g
      : clampMoney(input.insuranceSalary);
  const voluntaryInsurance = clampMoney(input.voluntaryInsurance);
  const pensionInsuranceRaw = clampMoney(input.pensionInsurance);
  const pensionInsuranceDeductible = Math.min(
    pensionInsuranceRaw,
    PENSION_INSURANCE_CAP_MONTH
  );

  const capBhtn = bhtnCap(year, input.region);
  const bhxhBhytBase = Math.min(insuranceSalary, BHXH_BHYT_CAP);
  const bhtnBase = Math.min(insuranceSalary, capBhtn);

  const bhxh = bhxhBhytBase * BHXH_EMPLOYEE_RATE;
  const bhyt = bhxhBhytBase * BHYT_EMPLOYEE_RATE;
  const bhtn = bhtnBase * BHTN_EMPLOYEE_RATE;
  const bhTotal = bhxh + bhyt + bhtn;

  const incomeAfterBh = g - bhTotal;
  const personalDeduction = PERSONAL_DEDUCTION;
  const dependentDeduction = deps * DEPENDENT_DEDUCTION;
  const totalDeduction =
    personalDeduction +
    dependentDeduction +
    voluntaryInsurance +
    pensionInsuranceDeductible;
  const taxableIncome = Math.max(0, incomeAfterBh - totalDeduction);

  const { tax, brackets } = calcProgressiveTax(taxableIncome, TNCN_BRACKETS_MONTH);
  const net = g - bhTotal - tax;

  const notes: string[] = [
    `Năm áp dụng: ${year}. Trần BHXH/BHYT (20 × lương cơ sở ${BASE_SALARY_VND.toLocaleString("vi-VN")}): ${BHXH_BHYT_CAP.toLocaleString("vi-VN")} đ. Căn cứ: ${CITATIONS.baseSalary}.`,
    `Trần BHTN (20 × lương tối thiểu vùng ${input.region}, năm ${year}): ${capBhtn.toLocaleString("vi-VN")} đ. Căn cứ: ${CITATIONS.bhtnCeiling}.`,
    `Y tế và học phí không trừ vào thuế tháng. Hai khoản này chỉ được trừ khi tự quyết toán năm. Căn cứ: ${CITATIONS.medicalTuitionSettlement}.`,
  ];
  if (pensionInsuranceRaw > PENSION_INSURANCE_CAP_MONTH) {
    notes.push(
      `Bảo hiểm hưu trí bổ sung / nhân thọ chỉ được trừ tối đa ${PENSION_INSURANCE_CAP_MONTH.toLocaleString("vi-VN")} đ/tháng.`
    );
  }
  if (year === 2027) {
    notes.push(VERIFICATION_NOTES.baseSalary2027);
  }

  return {
    year,
    gross: g,
    insuranceSalary,
    dependents: deps,
    region: input.region,
    bhxh,
    bhyt,
    bhtn,
    bhTotal,
    voluntaryInsurance,
    pensionInsuranceRaw,
    pensionInsuranceDeductible,
    incomeAfterBh,
    personalDeduction,
    dependentDeduction,
    totalDeduction,
    taxableIncome,
    personalIncomeTax: tax,
    net,
    brackets,
    bhtnCap: capBhtn,
    bhxhBhytCap: BHXH_BHYT_CAP,
    notes,
  };
}

/**
 * Ước tính khi tự quyết toán năm: giả định 12 tháng giống tháng đã nhập.
 * Trần y tế và học phí lấy từ lib/legal.ts.
 */
export function calcYearlySettlement(
  input: YearlySettlementInput
): YearlySettlementResult {
  const monthly = calcGrossToNet(input);
  const months = 12 as const;
  const medicalRaw = clampMoney(input.medicalExpenses);
  const tuitionRaw = clampMoney(input.tuitionExpenses);
  const charity = clampMoney(input.charity);
  const medicalDeductible = Math.min(medicalRaw, MEDICAL_DEDUCTION_CAP_YEAR);
  const tuitionDeductible = Math.min(tuitionRaw, TUITION_DEDUCTION_CAP_YEAR);

  const annualGross = monthly.gross * months;
  const annualBh = monthly.bhTotal * months;
  const annualVoluntaryInsurance = monthly.voluntaryInsurance * months;
  const annualPensionDeductible = monthly.pensionInsuranceDeductible * months;
  const annualPersonalDeduction = PERSONAL_DEDUCTION_YEAR;
  const annualDependentDeduction = monthly.dependents * DEPENDENT_DEDUCTION_YEAR;

  const annualTaxableIncome = Math.max(
    0,
    annualGross -
      annualBh -
      annualVoluntaryInsurance -
      annualPensionDeductible -
      annualPersonalDeduction -
      annualDependentDeduction -
      medicalDeductible -
      tuitionDeductible -
      charity
  );

  const { tax, brackets } = calcProgressiveTax(
    annualTaxableIncome,
    TNCN_BRACKETS_YEAR
  );

  const notes = [
    "Ước tính năm giả định 12 tháng giống tháng bạn vừa nhập.",
    `Y tế và học phí chỉ được trừ khi tự quyết toán, có hóa đơn và bảng kê. Căn cứ: ${CITATIONS.otherDeductions}; ${CITATIONS.medicalTuitionSettlement}.`,
    `Y tế tối đa ${MEDICAL_DEDUCTION_CAP_YEAR.toLocaleString("vi-VN")} đ/năm; học phí tối đa ${TUITION_DEDUCTION_CAP_YEAR.toLocaleString("vi-VN")} đ/năm.`,
  ];
  if (medicalRaw > MEDICAL_DEDUCTION_CAP_YEAR) {
    notes.push(
      `Phần viện phí vượt trần ${MEDICAL_DEDUCTION_CAP_YEAR.toLocaleString("vi-VN")} đ/năm không được trừ.`
    );
  }
  if (tuitionRaw > TUITION_DEDUCTION_CAP_YEAR) {
    notes.push(
      `Phần học phí vượt trần ${TUITION_DEDUCTION_CAP_YEAR.toLocaleString("vi-VN")} đ/năm không được trừ.`
    );
  }

  return {
    monthly,
    months,
    annualGross,
    annualBh,
    annualVoluntaryInsurance,
    annualPensionDeductible,
    annualPersonalDeduction,
    annualDependentDeduction,
    medicalRaw,
    medicalDeductible,
    tuitionRaw,
    tuitionDeductible,
    charity,
    annualTaxableIncome,
    annualTax: tax,
    annualNet: annualGross - annualBh - tax,
    brackets,
    notes,
  };
}

/** Tương thích lời gọi cũ: calcGrossToNet(gross, dependents, region) dùng năm 2026. */
export function calcGrossToNetLegacy(
  gross: number,
  dependents: number,
  region: RegionCode
): GrossToNetResult {
  return calcGrossToNet({ gross, dependents, region, year: 2026 });
}
