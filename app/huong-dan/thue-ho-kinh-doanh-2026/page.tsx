import type { Metadata } from "next";
import Link from "next/link";
import { DISCLAIMER_VI, HKD_INDUSTRY_PRESETS } from "@/lib/tax-2026";
import {
  CITATIONS,
  HKD_VAT_CUT_EXCLUSIONS,
  LEGAL_CHECKED_ON,
  VERIFICATION_NOTES,
} from "@/lib/legal";
import { formatPercent } from "@/lib/format";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Thuế hộ kinh doanh: nhóm doanh thu và ngành",
  description:
    "Giải thích thuế hộ kinh doanh: ngưỡng 1 tỷ, cách tỷ lệ hoặc thu nhập năm 2026–2027, giảm 30% TNCN theo NĐ 398/2026.",
  ...canonical("/huong-dan/thue-ho-kinh-doanh-2026"),
};

export default function ThueHkdGuidePage() {
  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-wide text-label-red">
          Hướng dẫn
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          Thuế hộ kinh doanh: nhóm doanh thu và ngành
        </h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Văn bản gốc: {CITATIONS.hkdBase}. Ngưỡng 1 tỷ áp dụng từ 01/01/2026.
          Máy tính nằm ở{" "}
          <Link
            href="/thue-ho-kinh-doanh"
            className="text-accent underline-offset-4 hover:underline"
          >
            trang thuế hộ kinh doanh
          </Link>
          .
        </p>
      </header>

      <section className="space-y-3 text-lg leading-relaxed text-ink-muted">
        <h2 className="text-2xl font-semibold text-ink">Kỳ tính thuế 2026</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Từ 1 tỷ trở xuống: không chịu GTGT, không phải nộp TNCN. Vẫn phải
            thông báo doanh thu thực tế chậm nhất 31/01 năm sau.
          </li>
          <li>
            Trên 1 tỷ đến 3 tỷ: GTGT = tỷ lệ ngành × toàn bộ doanh thu. TNCN
            được chọn: tỷ lệ ngành × (doanh thu − 1 tỷ), hoặc (doanh thu − chi
            phí) × 15%.
          </li>
          <li>
            Trên 3 tỷ đến 50 tỷ: GTGT theo tỷ lệ trên toàn bộ doanh thu; TNCN =
            (doanh thu − chi phí) × 17%.
          </li>
          <li>
            Trên 50 tỷ: TNCN = (doanh thu − chi phí) × 20%.
          </li>
        </ul>
      </section>

      <section className="space-y-3 text-lg leading-relaxed text-ink-muted">
        <h2 className="text-2xl font-semibold text-ink">
          Giảm 20% tỷ lệ GTGT đến hết năm 2026
        </h2>
        <p>
          Hộ, cá nhân kinh doanh tính thuế GTGT theo tỷ lệ % trên doanh thu được
          giảm 20% mức tỷ lệ đó khi bán hàng hóa, dịch vụ thuộc diện giảm. Áp
          dụng từ 01/7/2025 đến hết 31/12/2026. Căn cứ: {CITATIONS.vatCut2026}.
        </p>
        <p>
          Ví dụ: phân phối hàng hóa, doanh thu 2 tỷ, thuộc diện giảm thì tỷ lệ
          1% còn 0,8%, GTGT = 16 triệu. Nếu không thuộc diện giảm thì vẫn 20
          triệu. Doanh thu hỗn hợp thì tách phần được giảm và phần không được
          giảm. Doanh thu từ 1 tỷ trở xuống vẫn không chịu GTGT.
        </p>
        <p>Không được giảm đối với:</p>
        <ul className="list-disc space-y-1 pl-5">
          {HKD_VAT_CUT_EXCLUSIONS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Hàng hóa, dịch vụ đang chịu thuế suất 5% hoặc không chịu thuế GTGT
          cũng không được giảm theo chính sách này. Từ 01/01/2027 dùng lại tỷ lệ
          thông thường. {CITATIONS.vatCutEnds}.
        </p>
      </section>

      <section className="space-y-3 text-lg leading-relaxed text-ink-muted">
        <h2 className="text-2xl font-semibold text-ink">Từ kỳ tính thuế 2027</h2>
        <p>
          {CITATIONS.hkd2027Choice}: hộ, cá nhân kinh doanh doanh thu trên 1 tỷ
          đến 10 tỷ được chọn nộp theo tỷ lệ trên phần doanh thu vượt 1 tỷ, hoặc
          theo thu nhập. Ngưỡng 1 tỷ không chịu thuế không đổi. Nhóm trên 3 tỷ
          đến 10 tỷ nếu chọn cách thu nhập thì thuế suất TNCN là 17%.
        </p>
        <p>
          Từ 01/01/2027, cá nhân cư trú được miễn thuế TNCN đối với thu nhập từ
          kinh doanh cung cấp suất ăn cho cơ sở giáo dục, cơ sở khám bệnh, chữa
          bệnh theo pháp luật về giáo dục, giáo dục nghề nghiệp, giáo dục đại học
          và khám bệnh, chữa bệnh. Căn cứ: {CITATIONS.mealPitExempt2027}. Máy
          tính trên trang này chưa tách riêng phần doanh thu suất ăn được miễn.
        </p>
      </section>

      <section className="space-y-3 text-lg leading-relaxed text-ink-muted">
        <h2 className="text-2xl font-semibold text-ink">Giảm 30% thuế TNCN</h2>
        <p>
          Hộ, cá nhân kinh doanh doanh thu năm không quá 10 tỷ được giảm 30% số
          thuế TNCN phải nộp của năm 2026 và 2027, không phân biệt cách tính
          ({CITATIONS.hkdReduction}). Nếu doanh thu thực tế vượt 10 tỷ thì phải
          nộp lại phần đã giảm. Số liệu đối chiếu ngày {LEGAL_CHECKED_ON}.
        </p>
      </section>

      <section className="space-y-3 text-lg leading-relaxed text-ink-muted">
        <h2 className="text-2xl font-semibold text-ink">Tỷ lệ theo nhóm ngành</h2>
        <ul className="list-disc space-y-2 pl-5">
          {HKD_INDUSTRY_PRESETS.map((p) => (
            <li key={p.id}>
              <strong className="text-ink">{p.label}</strong>: GTGT{" "}
              {p.gtgtExempt ? "không chịu thuế" : formatPercent(p.gtgtRate, 1)},
              TNCN {formatPercent(p.tncnRate, 1)}.
            </li>
          ))}
        </ul>
        <p>
          GTGT tính trên toàn bộ doanh thu khi doanh thu trên 1 tỷ. TNCN theo tỷ
          lệ chỉ tính trên phần doanh thu vượt 1 tỷ.
        </p>
        <p>{VERIFICATION_NOTES.hkdIndustryRates}</p>
        <p>{VERIFICATION_NOTES.agencyVat}</p>
        <p>{VERIFICATION_NOTES.digitalContentVat}</p>
      </section>

      <aside className="rounded-2xl border border-ink/10 bg-paper p-5 text-base leading-relaxed text-ink-muted">
        <p className="font-medium text-ink">Miễn trừ trách nhiệm</p>
        <p className="mt-2">{DISCLAIMER_VI}</p>
      </aside>
    </article>
  );
}
