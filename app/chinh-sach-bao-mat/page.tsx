import type { Metadata } from "next";
import Link from "next/link";
import { CHANNEL } from "@/lib/channel";

export const metadata: Metadata = {
  title: "Chính sách bảo mật",
  description:
    `Chính sách bảo mật của ${CHANNEL.name}: dữ liệu kỹ thuật, cookie, Google AdSense và việc không lưu số lương người xem nhập.`,
};

export default function ChinhSachBaoMatPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          Chính sách bảo mật
        </h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Cập nhật: tháng 12/2026
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-ink-muted">
        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">1. Giới thiệu</h2>
          <p>
            Trang <strong className="text-ink">{CHANNEL.name}</strong> cung cấp
            công cụ tính toán tham khảo về lương và thuế, cùng thư viện video của
            kênh. Chính sách này mô tả dữ liệu có thể được thu thập khi bạn dùng
            trang.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">
            2. Số liệu bạn nhập vào máy tính
          </h2>
          <p>
            Các công cụ tính lương và thuế chạy trên trình duyệt của bạn. Trang
            không gửi số lương, doanh thu hay chi phí bạn nhập lên máy chủ, và
            không lưu các số đó.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">3. Dữ liệu kỹ thuật</h2>
          <p>
            Khi bạn truy cập, máy chủ hoặc dịch vụ bên thứ ba có thể ghi nhận dữ
            liệu kỹ thuật thông thường như địa chỉ IP, loại trình duyệt, hệ điều
            hành, trang được xem và cookie cần thiết để vận hành trang. Trang
            dùng Vercel Web Analytics để đếm lượt xem ở mức tổng hợp.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">
            4. Quảng cáo và cookie bên thứ ba
          </h2>
          <p>
            Trang có thể dùng <strong className="text-ink">Google AdSense</strong>.
            Google và đối tác có thể dùng cookie để hiển thị quảng cáo dựa trên
            lần truy cập trước đây của bạn vào trang này hoặc các trang khác.
          </p>
          <p>
            Bạn có thể tắt quảng cáo cá nhân hóa tại{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-4 hover:underline"
            >
              https://www.google.com/settings/ads
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">5. Video YouTube</h2>
          <p>
            Thư viện video hiện ảnh thu nhỏ từ YouTube và mở video trên YouTube
            khi bạn bấm vào. Việc xem video tuân theo chính sách của YouTube.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">
            6. Không bán dữ liệu cá nhân
          </h2>
          <p>
            Chúng tôi không bán dữ liệu cá nhân của người dùng. Dữ liệu kỹ thuật
            có thể được xử lý bởi nhà cung cấp hạ tầng hoặc quảng cáo chỉ để vận
            hành trang và hiển thị quảng cáo.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">7. Liên hệ</h2>
          <p>
            Câu hỏi về chính sách bảo mật: nhắn qua trang Facebook{" "}
            <a
              href={CHANNEL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              facebook.com/taichinhthucte
            </a>
            .
          </p>
        </section>
      </div>

      <p className="text-base text-ink-muted">
        Quay lại{" "}
        <Link href="/" className="text-accent underline-offset-4 hover:underline">
          trang chủ
        </Link>{" "}
        hoặc{" "}
        <Link href="/lien-he" className="text-accent underline-offset-4 hover:underline">
          liên hệ
        </Link>
        .
      </p>
    </div>
  );
}
