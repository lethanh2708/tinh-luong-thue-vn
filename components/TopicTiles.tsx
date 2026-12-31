import Link from "next/link";
import { WORKER_GUIDES } from "@/lib/worker-guides";

const ICONS: Record<string, string> = {
  "dang-ky-nguoi-phu-thuoc": "👨‍👩‍👧",
  "quyet-toan-thue-tncn": "🧾",
  "xem-qua-trinh-dong-bhxh": "📒",
  "rut-bhxh-mot-lan": "📤",
  "tro-cap-that-nghiep": "🧭",
  "quyen-loi-bhyt": "🏥",
  "thu-viec": "📝",
  "phep-nam": "🌴",
  "tang-ca": "⏱️",
  "cong-ty-cham-tra-luong": "💵",
  "thuong-tet-thang-13": "🎁",
  "nghi-viec-dung-luat": "🚪",
  "sa-thai-ep-nghi-trai-luat": "⚖️",
  "tai-nan-lao-dong": "🦺",
  "doi-can-cuoc-het-han": "🪪",
  "tra-no-xau-cic": "🔎",
  "doi-lai-coc-thue-tro": "🏠",
};

const SHORT: Record<string, string> = {
  "dang-ky-nguoi-phu-thuoc": "Người phụ thuộc",
  "quyet-toan-thue-tncn": "Quyết toán thuế",
  "xem-qua-trinh-dong-bhxh": "Xem đóng BHXH",
  "rut-bhxh-mot-lan": "Rút BHXH một lần",
  "tro-cap-that-nghiep": "Trợ cấp thất nghiệp",
  "quyen-loi-bhyt": "Bảo hiểm y tế",
  "thu-viec": "Thử việc",
  "phep-nam": "Phép năm",
  "tang-ca": "Làm thêm giờ",
  "cong-ty-cham-tra-luong": "Công ty chậm lương",
  "thuong-tet-thang-13": "Thưởng Tết",
  "nghi-viec-dung-luat": "Nghỉ việc đúng luật",
  "sa-thai-ep-nghi-trai-luat": "Bị cho nghỉ trái luật",
  "tai-nan-lao-dong": "Tai nạn lao động",
  "doi-can-cuoc-het-han": "Đổi căn cước",
  "tra-no-xau-cic": "Tra nợ xấu",
  "doi-lai-coc-thue-tro": "Đòi tiền cọc",
};

export function TopicTiles() {
  return (
    <section className="space-y-3" aria-labelledby="topic-tiles-title">
      <h2 id="topic-tiles-title" className="text-2xl font-semibold text-ink">
        Chọn việc bạn đang cần
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {WORKER_GUIDES.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={`/goc-nguoi-di-lam/${guide.slug}`}
              className="flex min-h-[7.5rem] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-gold px-3 py-4 text-center shadow-card"
            >
              <span className="text-4xl leading-none" aria-hidden="true">
                {ICONS[guide.slug] ?? "📌"}
              </span>
              <span className="text-lg font-semibold leading-snug text-ink">
                {SHORT[guide.slug] ?? guide.title}
              </span>
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/lich-viec-can-lam"
            className="flex min-h-[7.5rem] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-ink px-3 py-4 text-center"
          >
            <span className="text-4xl leading-none" aria-hidden="true">
              📅
            </span>
            <span className="text-lg font-semibold leading-snug text-gold">
              Lịch cả năm
            </span>
          </Link>
        </li>
      </ul>
    </section>
  );
}
