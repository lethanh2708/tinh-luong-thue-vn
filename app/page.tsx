import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { FollowButtons } from "@/components/FollowButtons";
import { GrossNetCalculator } from "@/components/GrossNetCalculator";
import { VideoCard } from "@/components/VideoCard";
import { CHANNEL } from "@/lib/channel";
import { featuredVideos, latestVideos } from "@/lib/videos";

export const metadata: Metadata = {
  title: {
    absolute: `${CHANNEL.name} — tính lương Gross sang Net và thuế TNCN`,
  },
  description: `Tính lương Gross sang Net, thuế TNCN 5 bậc, bảo hiểm và giảm trừ gia cảnh. Công cụ miễn phí của ${CHANNEL.name}.`,
};

const otherTools = [
  { href: "/thue-ho-kinh-doanh", title: "Thuế hộ kinh doanh" },
  { href: "/luong-toi-thieu", title: "Lương tối thiểu vùng" },
  { href: "/tinh-luong", title: "Trang tính lương riêng" },
  { href: "/video", title: "Thư viện video" },
];

export default function HomePage() {
  const featured = featuredVideos(3);
  const latest = latestVideos(3);

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-label-red">
          {CHANNEL.name}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Tính lương Gross sang Net
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-ink-muted">
          {CHANNEL.tagline} Nhập lương tháng để ước tính bảo hiểm, giảm trừ gia
          cảnh và thuế TNCN theo biểu 5 bậc. Công cụ miễn phí, chỉ để tham khảo.
        </p>
        <FollowButtons />
      </section>

      <AdSlot label="Vị trí AdSense — trang chủ" />

      <GrossNetCalculator />

      <p className="text-base leading-relaxed text-ink-muted">
        Kết quả chỉ mang tính ước tính, không thay thế cơ quan thuế hay kế toán.{" "}
        <Link
          href="/huong-dan/cach-tinh-luong-net-2026"
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          Xem cách tính lương net
        </Link>
        .
      </p>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-2xl font-semibold text-ink">Video mới</h2>
          <Link href="/video" className="text-base font-medium text-accent underline-offset-4 hover:underline">
            Xem tất cả
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-ink">Video dài đáng xem</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section className="space-y-3 border-t border-ink/10 pt-6">
        <h2 className="text-xl font-semibold text-ink">Công cụ khác</h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-base">
          {otherTools.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                className="text-accent underline-offset-4 hover:underline"
              >
                {t.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
