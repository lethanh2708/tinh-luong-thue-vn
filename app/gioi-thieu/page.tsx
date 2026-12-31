import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FollowButtons } from "@/components/FollowButtons";
import { CHANNEL } from "@/lib/channel";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description:
    `Giới thiệu ${CHANNEL.name} và các công cụ miễn phí trên trang này.`,
  ...canonical("/gioi-thieu"),
};

const tools = [
  {
    href: "/tinh-luong",
    title: "Tính lương Gross sang Net",
    desc: "Ước tính lương net, bảo hiểm và thuế TNCN năm 2026 và 2027.",
  },
  {
    href: "/thue-ho-kinh-doanh",
    title: "Thuế hộ kinh doanh",
    desc: "Ước tính GTGT và TNCN theo doanh thu, ngành và năm.",
  },
  {
    href: "/luong-toi-thieu",
    title: "Lương tối thiểu vùng",
    desc: "Tra mức tháng và giờ vùng I–IV năm 2026 và 2027.",
  },
  {
    href: "/video",
    title: "Thư viện video",
    desc: "Video công khai của kênh, nhóm theo chủ đề.",
  },
  {
    href: "/goc-nguoi-di-lam",
    title: "Góc người đi làm",
    desc: "Hướng dẫn từng bước, có căn cứ và ngày cập nhật.",
  },
];

export default function GioiThieuPage() {
  return (
    <div className="space-y-8">
      <header className="flex items-start gap-4">
        <Image
          src="/logo.png"
          alt={`Logo ${CHANNEL.name}`}
          width={72}
          height={72}
          className="h-[72px] w-[72px] rounded-full bg-ink"
        />
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-ink">
            Giới thiệu {CHANNEL.name}
          </h1>
          <p className="text-lg leading-relaxed text-ink-muted">{CHANNEL.tagline}</p>
        </div>
      </header>

      <section className="space-y-3 text-lg leading-relaxed text-ink-muted">
        <p>
          Tài Chính Thực Tế kể những chuyện tiền bạc thật trong đời sống người
          Việt, những điều nhiều người gặp hằng ngày nhưng ít ai giải thích cho
          rõ. Tiền của mình đi đâu, ai đang thu, mình được gì và mất gì.
        </p>
        <p>
          Mỗi video bóc một chuyện tiền bạc quen thuộc bằng con số thật và quy
          định hiện hành, nói bằng lời dễ hiểu. Trang này là nơi đi kèm: công cụ
          tính lương, thuế và thư viện video.
        </p>
        <p>
          Nội dung là thông tin chung để tham khảo, không phải tư vấn thuế, pháp
          lý hay tài chính cho từng người, không nhận làm hồ sơ, và không hứa
          một kết quả cụ thể. Mọi quyết định về tiền bạc là của mỗi người.
        </p>
        <p>
          Giọng đọc và hình minh họa trên kênh được tạo bằng công cụ AI. Nội dung
          do kênh nghiên cứu, có dẫn nguồn văn bản pháp luật; chỉ mang tính thông
          tin.
        </p>
      </section>

      <FollowButtons />

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold text-ink">Công cụ trên trang</h2>
        <ul className="grid gap-3">
          {tools.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                className="block rounded-2xl border border-ink/10 bg-paper p-5 shadow-card hover:border-gold"
              >
                <span className="text-lg font-medium text-ink">{t.title}</span>
                <p className="mt-1 text-base text-ink-muted">{t.desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
