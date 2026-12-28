import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { GrossNetCalculator } from "@/components/GrossNetCalculator";

export const metadata: Metadata = {
  title: "Tính lương Gross sang Net",
  description:
    "Công cụ tính lương Gross sang Net: BHXH, BHYT, BHTN, giảm trừ gia cảnh và thuế TNCN 5 bậc cho năm 2026 và 2027.",
};

export default function TinhLuongPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          Tính lương Gross sang Net
        </h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Nhập lương gross, lương đóng bảo hiểm, người phụ thuộc và vùng. Máy
          tính áp trần BHXH/BHYT và trần BHTN theo năm. Chưa rõ công thức? Đọc{" "}
          <Link
            href="/huong-dan/cach-tinh-luong-net-2026"
            className="text-accent underline-offset-4 hover:underline"
          >
            hướng dẫn cách tính lương net
          </Link>
          .
        </p>
      </header>

      <AdSlot label="Vị trí AdSense — tính lương" />

      <GrossNetCalculator />
    </div>
  );
}
