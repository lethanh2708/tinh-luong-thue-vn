import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { MinWageTable } from "@/components/MinWageTable";
import { CITATIONS, LEGAL_CHECKED_ON } from "@/lib/legal";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Lương tối thiểu vùng",
  description:
    "Bảng lương tối thiểu vùng I–IV năm 2026 (NĐ 293/2025) và năm 2027 (NĐ 399/2026), mức tháng và giờ.",
  ...canonical("/luong-toi-thieu"),
};

export default function LuongToiThieuPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          Lương tối thiểu vùng
        </h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Mức 2026: {CITATIONS.minWage2026}, áp dụng đến hết 31/12/2026. Từ
          01/01/2027: {CITATIONS.minWage2027}. Trần đóng BHTN bằng 20 lần lương
          tối thiểu tháng theo vùng ({CITATIONS.bhtnCeiling}). Số liệu đối chiếu
          ngày {LEGAL_CHECKED_ON}.
        </p>
      </header>

      <AdSlot label="Vị trí AdSense — lương tối thiểu" />

      <MinWageTable year={2026} />
      <MinWageTable year={2027} />
    </div>
  );
}
