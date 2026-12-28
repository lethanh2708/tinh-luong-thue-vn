import type { Metadata } from "next";
import Link from "next/link";
import { DISCLAIMER_VI, HKD_INDUSTRY_PRESETS } from "@/lib/tax-2026";
import { CITATIONS, LEGAL_CHECKED_ON } from "@/lib/legal";
import { formatPercent } from "@/lib/format";

export const metadata: Metadata = {
  title: "Thuế hộ kinh doanh: nhóm doanh thu và ngành",
  description:
    "Giải thích thuế hộ kinh doanh: ngưỡng 1 tỷ, cách tỷ lệ hoặc thu nhập năm 2026–2027, giảm 30% TNCN theo NĐ 398/2026.",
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
        <h2 className="text-2xl font-semibold text-ink">Từ kỳ tính thuế 2027</h2>
        <p>
          {CITATIONS.hkd2027Choice}: hộ, cá nhân kinh doanh doanh thu trên 1 tỷ
          đến 10 tỷ được chọn nộp theo tỷ lệ trên phần doanh thu vượt 1 tỷ, hoặc
          theo thu nhập. Ngưỡng 1 tỷ không chịu thuế không đổi. Nhóm trên 3 tỷ
          đến 10 tỷ nếu chọn cách thu nhập thì thuế suất TNCN là 17%.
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
      </section>

      <aside className="rounded-2xl border border-ink/10 bg-paper p-5 text-base leading-relaxed text-ink-muted">
        <p className="font-medium text-ink">Miễn trừ trách nhiệm</p>
        <p className="mt-2">{DISCLAIMER_VI}</p>
      </aside>
    </article>
  );
}
