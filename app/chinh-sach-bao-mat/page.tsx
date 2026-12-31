import type { Metadata } from "next";
import Link from "next/link";
import { CHANNEL } from "@/lib/channel";
import { CITATIONS, LEGAL_CHECKED_ON } from "@/lib/legal";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Chính sách bảo mật",
  description: `Chính sách bảo mật của ${CHANNEL.name}: máy tính không gửi số liệu, cookie đo lường và quảng cáo chỉ bật khi bạn đồng ý.`,
  ...canonical("/chinh-sach-bao-mat"),
};

export default function ChinhSachBaoMatPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          Chính sách bảo mật
        </h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Cập nhật ngày {LEGAL_CHECKED_ON}. Căn cứ: {CITATIONS.personalDataLaw}.
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-ink-muted">
        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">1. Ai giữ trang này</h2>
          <p>
            Trang thuộc kênh <strong className="text-ink">{CHANNEL.name}</strong>.
            Đây là trang thông tin của kênh, không phải cơ quan nhà nước. Liên hệ
            về dữ liệu cá nhân: nhắn trang Facebook{" "}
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

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">
            2. Số liệu bạn nhập vào máy tính
          </h2>
          <p>
            Máy tính lương và thuế chạy trên trình duyệt của bạn. Trang không
            gửi số lương, doanh thu, người phụ thuộc hay chi phí bạn nhập lên máy
            chủ, và không lưu các số đó. Đóng trang thì số liệu trên máy tính
            không được giữ lại bởi trang này.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">
            3. Những gì trang không thu
          </h2>
          <p>
            Trang không có tài khoản, không có ô gửi số căn cước, không hỏi mật
            khẩu hay mã xác thực. Đừng gửi các thông tin đó qua tin nhắn cho
            người tự xưng là kênh.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">
            4. Cookie và sự đồng ý
          </h2>
          <p>
            Lần đầu vào trang, bạn được hỏi có đồng ý bật đo lường và quảng cáo
            hay không. Không có lựa chọn nào được chọn sẵn. Im lặng không được
            coi là đồng ý. Lựa chọn được lưu trên trình duyệt của bạn, kèm thời
            điểm chọn, để trang nhớ lần sau. Bạn đổi ý bằng nút “Tùy chọn cookie”
            ở cuối trang.
          </p>
          <p>
            Nếu bạn chỉ chọn phần cần thiết, trang không tải mã Google AdSense
            và không bật Vercel Web Analytics.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">
            5. Đo lường và quảng cáo, chỉ khi bạn đồng ý
          </h2>
          <p>
            Khi bạn đồng ý, Vercel Web Analytics đếm lượt xem ở mức tổng hợp, và
            Google AdSense có thể dùng cookie để hiện quảng cáo. Việc theo dõi
            trang để đo lường hoặc quảng cáo theo hành vi có thể là dữ liệu theo
            dõi hành vi, thuộc nhóm dữ liệu cá nhân nhạy cảm theo Nghị định
            356/2025/NĐ-CP điểm l khoản 1 Điều 4. Luật Bảo vệ dữ liệu cá nhân
            điểm a khoản 8 Điều 28 chỉ cho thu thập dữ liệu bằng cách theo dõi
            trang khi có sự đồng ý.
          </p>
          <p>
            Bạn có thể tắt quảng cáo cá nhân hóa của Google tại{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-4 hover:underline"
            >
              google.com/settings/ads
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">6. Video YouTube</h2>
          <p>
            Thư viện video hiện ảnh thu nhỏ lấy từ máy chủ của YouTube, nên
            YouTube có thể nhận dữ liệu kỹ thuật như địa chỉ IP khi ảnh được
            tải. Trình phát chỉ mở khi bạn bấm phát, bằng trình phát chính thức
            của YouTube. Việc xem video tuân theo chính sách của YouTube.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">7. Quyền của bạn</h2>
          <p>
            Bạn có quyền được biết, đồng ý hoặc không đồng ý, rút lại sự đồng ý,
            và yêu cầu xem, sửa hoặc xóa dữ liệu cá nhân theo Điều 4 Luật Bảo vệ
            dữ liệu cá nhân 91/2025/QH15. Vì trang không giữ số liệu máy tính và
            không có tài khoản, phần lớn yêu cầu sẽ liên quan tới lựa chọn cookie
            trên máy bạn hoặc dữ liệu do Google, YouTube, Vercel xử lý theo chính
            sách của họ. Bạn vẫn có thể nhắn trang Facebook để hỏi.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">8. Không bán dữ liệu</h2>
          <p>
            Kênh không bán dữ liệu cá nhân. Dữ liệu kỹ thuật chỉ phát sinh khi
            bạn dùng trang, và với đo lường hoặc quảng cáo thì chỉ khi bạn đã
            đồng ý.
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
