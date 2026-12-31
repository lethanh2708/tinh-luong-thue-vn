import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { HkdCalculator } from "@/components/HkdCalculator";
import { CITATIONS, LEGAL_CHECKED_ON } from "@/lib/legal";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Thuế hộ kinh doanh",
  description:
    "Ước tính GTGT và TNCN hộ kinh doanh theo doanh thu năm: ngưỡng 1 tỷ, cách tỷ lệ hoặc thu nhập, giảm 30% TNCN năm 2026–2027.",
  ...canonical("/thue-ho-kinh-doanh"),
};

export default function ThueHkdPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          Thuế hộ kinh doanh
        </h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Doanh thu từ 1 tỷ trở xuống thì không chịu GTGT và không phải nộp TNCN.
          Trên mức đó, GTGT tính theo tỷ lệ ngành trên toàn bộ doanh thu; TNCN
          tính theo tỷ lệ trên phần vượt 1 tỷ hoặc theo thu nhập, tùy nhóm doanh
          thu và năm. Văn bản gốc: {CITATIONS.hkdBase}. Số bạn nhập chỉ tính trên
          máy của bạn. Số liệu đối chiếu ngày {LEGAL_CHECKED_ON}.{" "}
          <Link
            href="/huong-dan/thue-ho-kinh-doanh-2026"
            className="text-accent underline-offset-4 hover:underline"
          >
            Xem hướng dẫn
          </Link>
          .
        </p>
      </header>

      <AdSlot label="Vị trí AdSense — thuế HKD" />

      <HkdCalculator />
    </div>
  );
}
