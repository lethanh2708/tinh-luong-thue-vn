import type { Metadata } from "next";
import Link from "next/link";
import { CHANNEL } from "@/lib/channel";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Hướng dẫn",
  description: `Hướng dẫn tính lương net, thuế TNCN và thuế hộ kinh doanh trên trang ${CHANNEL.name}.`,
  ...canonical("/huong-dan"),
};

const guides = [
  {
    href: "/huong-dan/cach-tinh-luong-net-2026",
    title: "Cách tính lương net từ lương gross",
    desc: "Bảo hiểm, trần đóng, giảm trừ gia cảnh và biểu thuế 5 bậc.",
  },
  {
    href: "/huong-dan/thue-ho-kinh-doanh-2026",
    title: "Thuế hộ kinh doanh",
    desc: "Ngưỡng 1 tỷ, cách tính theo tỷ lệ hoặc thu nhập, giảm 30% TNCN.",
  },
  {
    href: "/goc-nguoi-di-lam",
    title: "Góc người đi làm",
    desc: "Hướng dẫn từng bước về thuế, bảo hiểm, lương, nghỉ việc và giấy tờ.",
  },
  {
    href: "/lich-viec-can-lam",
    title: "Lịch việc cần làm cả năm",
    desc: "Các hạn theo tháng, có căn cứ và đường dẫn tới bài liên quan.",
  },
];

export default function HuongDanIndexPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Hướng dẫn</h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Các bài giải thích cách dùng công cụ và các mức đang áp dụng.
        </p>
      </header>
      <ul className="grid gap-3">
        {guides.map((g) => (
          <li key={g.href}>
            <Link
              href={g.href}
              className="block rounded-2xl border border-ink/10 bg-paper p-5 shadow-card hover:border-gold"
            >
              <span className="text-lg font-semibold text-ink">{g.title}</span>
              <p className="mt-1 text-base text-ink-muted">{g.desc}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
