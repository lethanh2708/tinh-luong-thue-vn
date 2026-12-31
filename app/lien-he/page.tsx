import type { Metadata } from "next";
import Link from "next/link";
import { FollowButtons } from "@/components/FollowButtons";
import { CHANNEL } from "@/lib/channel";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Liên hệ",
  description:
    `Liên hệ ${CHANNEL.name} qua trang Facebook.`,
  ...canonical("/lien-he"),
};

export default function LienHePage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Liên hệ</h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Góp ý, báo lỗi công cụ hoặc câu hỏi về nội dung kênh.
        </p>
      </header>

      <section className="card space-y-4 text-lg leading-relaxed text-ink-muted">
        <p>
          Trang không nhận hồ sơ thuế, bảo hiểm hay giấy tờ tùy thân. Cách liên
          hệ chính: nhắn tin qua trang Facebook của{" "}
          <strong className="text-ink">{CHANNEL.name}</strong>.
        </p>
        <p>
          <a
            href={CHANNEL.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline-offset-4 hover:underline"
          >
            facebook.com/taichinhthucte
          </a>
        </p>
        <p>Bạn cũng có thể theo dõi kênh trên YouTube và TikTok.</p>
        <FollowButtons />
      </section>

      <p className="text-base text-ink-muted">
        Xem thêm{" "}
        <Link href="/gioi-thieu" className="text-accent underline-offset-4 hover:underline">
          Giới thiệu
        </Link>{" "}
        và{" "}
        <Link
          href="/chinh-sach-bao-mat"
          className="text-accent underline-offset-4 hover:underline"
        >
          Chính sách bảo mật
        </Link>
        .
      </p>
    </div>
  );
}
