import type { Metadata } from "next";
import Link from "next/link";
import {
  BH_EMPLOYEE_TOTAL_RATE,
  BHXH_BHYT_CAP,
  BHXH_EMPLOYEE_RATE,
  BHYT_EMPLOYEE_RATE,
  BHTN_EMPLOYEE_RATE,
  DEPENDENT_DEDUCTION,
  DISCLAIMER_VI,
  BASE_SALARY_VND,
  MEDICAL_DEDUCTION_CAP_YEAR,
  PENSION_INSURANCE_CAP_MONTH,
  PERSONAL_DEDUCTION,
  TNCN_BRACKETS,
  TUITION_DEDUCTION_CAP_YEAR,
} from "@/lib/tax-2026";
import {
  CITATIONS,
  LEGAL_CHECKED_ON,
  VERIFICATION_NOTES,
} from "@/lib/legal";

import { formatVnd } from "@/lib/format";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Cách tính lương net từ gross",
  description:
    "Hướng dẫn tính lương net: bảo hiểm có trần, giảm trừ gia cảnh, thuế TNCN 5 bậc. Y tế và học phí chỉ trừ khi tự quyết toán năm.",
  ...canonical("/huong-dan/cach-tinh-luong-net-2026"),
};

function pct(rate: number) {
  return `${(rate * 100).toLocaleString("vi-VN")}%`;
}

export default function CachTinhLuongNetGuidePage() {
  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-wide text-label-red">
          Hướng dẫn
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          Cách tính lương net từ lương gross
        </h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Lương net là số tiền thực nhận sau khi trừ bảo hiểm bắt buộc và thuế
          thu nhập cá nhân. Bài này tóm tắt các bước trên máy tính của trang, rồi
          dẫn tới{" "}
          <Link
            href="/tinh-luong"
            className="text-accent underline-offset-4 hover:underline"
          >
            công cụ tính lương Gross sang Net
          </Link>
          .
        </p>
      </header>

      <section className="space-y-3 text-lg leading-relaxed text-ink-muted">
        <h2 className="text-2xl font-semibold text-ink">Bước 1: Trừ bảo hiểm người lao động</h2>
        <p>
          Người lao động đóng tổng{" "}
          <strong className="text-ink">{pct(BH_EMPLOYEE_TOTAL_RATE)}</strong> trên
          lương đóng bảo hiểm, gồm BHXH {pct(BHXH_EMPLOYEE_RATE)}, BHYT{" "}
          {pct(BHYT_EMPLOYEE_RATE)} và BHTN {pct(BHTN_EMPLOYEE_RATE)}.
        </p>
        <p>
          Lương đóng bảo hiểm có thể khác lương gross. Máy tính cho nhập riêng;
          nếu bạn không nhập, máy lấy bằng gross.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Trần BHXH/BHYT = 20 × lương cơ sở {formatVnd(BASE_SALARY_VND)} ={" "}
            {formatVnd(BHXH_BHYT_CAP)}/tháng. Căn cứ: {CITATIONS.baseSalary}.
          </li>
          <li>
            Trần BHTN = 20 × lương tối thiểu vùng. Năm 2026: {CITATIONS.minWage2026}.
            Từ 01/01/2027: {CITATIONS.minWage2027}.
          </li>
        </ul>
      </section>

      <section className="space-y-3 text-lg leading-relaxed text-ink-muted">
        <h2 className="text-2xl font-semibold text-ink">Bước 2: Áp giảm trừ gia cảnh</h2>
        <p>
          Giảm trừ bản thân{" "}
          <strong className="text-ink">{formatVnd(PERSONAL_DEDUCTION)}</strong>
          /tháng; mỗi người phụ thuộc thêm{" "}
          <strong className="text-ink">{formatVnd(DEPENDENT_DEDUCTION)}</strong>
          /tháng. {VERIFICATION_NOTES.familyDeduction2027} Căn cứ:{" "}
          {CITATIONS.familyDeduction}. {VERIFICATION_NOTES.pitBrackets2027}
        </p>
        <p>
          Thu nhập tính thuế tháng = lương gross − bảo hiểm bắt buộc − các khoản
          bảo hiểm được trừ khác − giảm trừ gia cảnh. Nếu kết quả ≤ 0 thì thuế
          tháng bằng 0.
        </p>
      </section>

      <section className="space-y-3 text-lg leading-relaxed text-ink-muted">
        <h2 className="text-2xl font-semibold text-ink">Bước 3: Tính thuế TNCN 5 bậc</h2>
        <ul className="list-disc space-y-1 pl-5">
          {TNCN_BRACKETS.map((b, i) => {
            const prev = i === 0 ? 0 : TNCN_BRACKETS[i - 1].upTo!;
            const range =
              b.upTo === null
                ? `trên ${formatVnd(prev)}`
                : `${formatVnd(prev)} – ${formatVnd(b.upTo)}`;
            return (
              <li key={i}>
                {range}: thuế {pct(b.rate)}
              </li>
            );
          })}
        </ul>
        <p>Lương net ước tính = gross − bảo hiểm người lao động − thuế TNCN.</p>
      </section>

      <section className="space-y-3 text-lg leading-relaxed text-ink-muted">
        <h2 className="text-2xl font-semibold text-ink">
          Y tế, học phí và quyết toán năm
        </h2>
        <p>
          Chi phí y tế tự trả tối đa {formatVnd(MEDICAL_DEDUCTION_CAP_YEAR)}/năm
          và học phí tự trả tối đa {formatVnd(TUITION_DEDUCTION_CAP_YEAR)}/năm
          được trừ vào thu nhập chịu thuế khi tự quyết toán. Căn cứ:{" "}
          {CITATIONS.otherDeductions}; {CITATIONS.medicalTuitionSettlement}. Máy
          tính tháng không trừ hai khoản này vào thuế tháng. Bạn có thể mở phần
          ước tính quyết toán năm trên công cụ.
        </p>
        <p>
          Bảo hiểm hưu trí bổ sung, hưu trí tự nguyện và nhân thọ được trừ tối đa{" "}
          {formatVnd(PENSION_INSURANCE_CAP_MONTH)}/tháng.
        </p>
        <p className="text-base">Số liệu đối chiếu ngày {LEGAL_CHECKED_ON}.</p>
      </section>

      <aside className="rounded-2xl border border-ink/10 bg-paper p-5 text-base leading-relaxed text-ink-muted">
        <p className="font-medium text-ink">Miễn trừ trách nhiệm</p>
        <p className="mt-2">{DISCLAIMER_VI}</p>
      </aside>
    </article>
  );
}
