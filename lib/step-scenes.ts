import {
  DEPENDENT_INCOME_CAP,
  WORKER_FIGURES,
} from "./legal";

export type StepScene = {
  /** Câu mô tả ảnh, dùng làm chữ thay ảnh */
  alt: string;
  draw: SceneDraw;
  /** Chỉ 3 hình mẫu dùng style mới; các hình còn lại giữ style hiện tại đến khi được duyệt. */
  look?: "sample";
};

export type SceneDraw =
  | {
      kind: "phone";
      screen: string;
      rows: string[];
      tap: number;
      next?: string;
      /** Nguồn chính thức đã đối chiếu tên nút hoặc tên mục */
      sourceUrl: string;
    }
  | {
      kind: "form";
      title: string;
      fields: { label: string; value: string }[];
    }
  | { kind: "docs"; items: string[] }
  | { kind: "office"; place: string; handOver: string[] }
  | { kind: "calendar"; headline: string; detail: string; mark?: string }
  | {
      kind: "compare";
      leftTitle: string;
      left: string[];
      rightTitle: string;
      right: string[];
    }
  | { kind: "message"; title: string; lines: string[] }
  | { kind: "warn"; bad: string; good: string }
  | {
      kind: "calc";
      fields: { label: string; value: string }[];
      button: string;
    }
  | { kind: "notebook"; title: string; lines: string[] }
  | { kind: "idcard"; name: string; birth: string; ages: string }
  | { kind: "photo"; subject: string; items: string[] }
  | {
      kind: "payslip";
      title: string;
      lines: { label: string; value: string }[];
    };

const incomeCap = `${DEPENDENT_INCOME_CAP.toLocaleString("vi-VN")} đồng`;
const leaveDays = `${WORKER_FIGURES.annualLeaveDays} ngày`;
const otWeekday = `${Math.round(WORKER_FIGURES.overtimeWeekday * 100)}%`;
const otRest = `${Math.round(WORKER_FIGURES.overtimeWeeklyRest * 100)}%`;
const otHoliday = `${Math.round(WORKER_FIGURES.overtimeHoliday * 100)}%`;
const probationMin = `${Math.round(WORKER_FIGURES.probationPayMin * 100)}%`;
const noticeLong = `${WORKER_FIGURES.noticeIndefiniteDays} ngày`;
const noticeMid = `${WORKER_FIGURES.noticeFixedDays} ngày`;
const noticeShort = `${WORKER_FIGURES.noticeShortWorkingDays} ngày làm việc`;
const lateDays = `${WORKER_FIGURES.latePayInterestFromDays} ngày`;
const gapDays = `${WORKER_FIGURES.bhytGapDays} ngày`;

export const STEP_SCENES: Record<string, StepScene[]> = {
  "dang-ky-nguoi-phu-thuoc": [
    {
      alt: "Tờ giấy ví dụ ghi mẹ Nguyễn Thị B, quan hệ mẹ đẻ, thu nhập tháng thấp hơn mức trần",
      draw: {
        kind: "form",
        title: "Xem điều kiện",
        fields: [
          { label: "Người thân", value: "Nguyễn Thị B, mẹ đẻ" },
          { label: "Thu nhập tháng", value: "2.000.000 đồng" },
          { label: "Mức trần thu nhập", value: incomeCap },
        ],
      },
    },
    {
      alt: "Ba giấy tờ: căn cước, giấy khai sinh và giấy tờ chứng minh thu nhập của người phụ thuộc",
      draw: {
        kind: "docs",
        items: [
          "Căn cước",
          "Giấy khai sinh",
          "Giấy xác nhận thu nhập",
        ],
      },
    },
    {
      alt: "Màn hình ứng dụng thuế, mục Đăng ký thuế được khoanh đỏ, bước sau là kê khai hồ sơ đăng ký thuế",
      look: "sample",
      draw: {
        kind: "phone",
        screen: "Ứng dụng thuế",
        rows: [
          "Đăng ký thuế",
          "Kê khai hồ sơ đăng ký thuế",
          "Nhập người phụ thuộc",
        ],
        tap: 0,
        next: "Tiếp: kê khai hồ sơ",
        // Nguồn: https://xaydungchinhsach.chinhphu.vn/huong-dan-dang-ky-moi-thay-doi-thong-tin-nguoi-phu-thuoc-tren-etax-mobile-119260317091940213.htm
        sourceUrl:
          "https://xaydungchinhsach.chinhphu.vn/huong-dan-dang-ky-moi-thay-doi-thong-tin-nguoi-phu-thuoc-tren-etax-mobile-119260317091940213.htm",
      },
    },
    {
      alt: "Tập hồ sơ đã nộp, phiếu lương và biên nhận được cất cùng một chỗ",
      draw: {
        kind: "docs",
        items: ["Hồ sơ đã nộp", "Phiếu lương", "Biên nhận"],
      },
    },
    {
      alt: "Giấy quyết toán thuế đặt cạnh lịch các tháng được giảm trừ người phụ thuộc",
      draw: {
        kind: "compare",
        leftTitle: "Quyết toán",
        left: ["Giảm trừ", "người phụ thuộc", "Đủ tháng nuôi"],
        rightTitle: "Tháng nuôi",
        right: ["Từ tháng 3", "đến tháng 12", "ví dụ"],
      },
    },
  ],
  "quyet-toan-thue-tncn": [
    {
      alt: "Ba chứng từ: chứng từ khấu trừ thuế, hóa đơn viện phí và hóa đơn học phí",
      draw: {
        kind: "docs",
        items: [
          "Chứng từ khấu trừ thuế",
          "Hóa đơn viện phí",
          "Hóa đơn học phí",
        ],
      },
    },
    {
      alt: "Hai trường hợp: một nơi trả lương thì hỏi công ty, nhiều nơi thì tự quyết toán",
      draw: {
        kind: "compare",
        leftTitle: "Một nơi lương",
        left: ["Hỏi công ty", "quyết toán thay"],
        rightTitle: "Nhiều nơi",
        right: ["Tự quyết toán", "với cơ quan thuế"],
      },
    },
    {
      alt: "Màn hình ứng dụng thuế, mục Hỗ trợ quyết toán thuế TNCN được khoanh đỏ",
      draw: {
        kind: "phone",
        screen: "Ứng dụng thuế",
        rows: [
          "Hỗ trợ quyết toán thuế TNCN",
          "Hỗ trợ lập tờ khai quyết toán",
          "Nộp tờ khai",
        ],
        tap: 0,
        next: "Tiếp: lập tờ khai",
        // Nguồn: https://xaydungchinhsach.chinhphu.vn/huong-dan-lap-to-khai-quyet-toan-thue-thu-nhap-ca-nhan-tren-etax-mobile-119260317154318243.htm
        sourceUrl:
          "https://xaydungchinhsach.chinhphu.vn/huong-dan-lap-to-khai-quyet-toan-thue-thu-nhap-ca-nhan-tren-etax-mobile-119260317154318243.htm",
      },
    },
    {
      alt: "Biên nhận nộp hồ sơ và giấy báo số thuế phải nộp thêm hoặc được hoàn",
      draw: {
        kind: "docs",
        items: ["Biên nhận nộp hồ sơ", "Giấy báo thuế"],
      },
    },
    {
      alt: "Máy tính trên trang với ô lương năm ví dụ và nút Tính lương net",
      draw: {
        kind: "calc",
        fields: [{ label: "Lương gross tháng", value: "12.000.000 đồng" }],
        button: "Tính lương net",
      },
    },
  ],
  "xem-qua-trinh-dong-bhxh": [
    {
      alt: "Màn hình cổng bảo hiểm xã hội, mục Tra cứu trực tuyến được khoanh đỏ",
      draw: {
        kind: "phone",
        screen: "Cổng bảo hiểm",
        rows: [
          "Tra cứu trực tuyến",
          "Tra cứu quá trình tham gia BHXH",
          "Nhập thông tin",
        ],
        tap: 0,
        next: "Tiếp: quá trình BHXH",
        // Nguồn: https://xaydungchinhsach.chinhphu.vn/huong-dan-4-cach-tra-cuu-qua-trinh-tham-gia-bhxh-11926101614521491.htm
        sourceUrl:
          "https://xaydungchinhsach.chinhphu.vn/huong-dan-4-cach-tra-cuu-qua-trinh-tham-gia-bhxh-11926101614521491.htm",
      },
    },
    {
      alt: "Bảng quá trình tham gia ví dụ: tháng 3 đã đóng, mức lương đóng 12.000.000 đồng",
      draw: {
        kind: "form",
        title: "Quá trình tham gia",
        fields: [
          { label: "Tháng", value: "Tháng 3" },
          { label: "Đã đóng", value: "Có" },
          { label: "Mức lương đóng", value: "12.000.000 đồng" },
        ],
      },
    },
    {
      alt: "Phiếu lương ví dụ đặt cạnh mức đóng bảo hiểm tháng 3 để đánh dấu chỗ lệch",
      draw: {
        kind: "compare",
        leftTitle: "Phiếu lương",
        left: ["Tháng 3", "12.000.000 đồng"],
        rightTitle: "Mức đóng",
        right: ["Tháng 3", "10.000.000 đồng"],
      },
    },
    {
      alt: "Tin nhắn gửi công ty hỏi tháng 3 đóng thiếu hoặc mức đóng lệch",
      draw: {
        kind: "message",
        title: "Nhắn công ty",
        lines: [
          "Tháng 3 mức đóng lệch phiếu lương.",
          "Xin công ty kiểm tra giúp.",
        ],
      },
    },
    {
      alt: "Khi nghỉ việc, nhận sổ bảo hiểm xã hội và giấy xác nhận thời gian đã đóng",
      draw: {
        kind: "docs",
        items: ["Sổ bảo hiểm xã hội", "Giấy xác nhận đóng"],
      },
    },
  ],
  "rut-bhxh-mot-lan": [
    {
      alt: "Tờ điều kiện hưởng bảo hiểm xã hội một lần theo Điều 70, ví dụ chưa đủ 15 năm khi đủ tuổi hưu",
      draw: {
        kind: "form",
        title: "Điều kiện Điều 70",
        fields: [
          { label: "Đủ tuổi hưu", value: `Chưa đủ ${WORKER_FIGURES.lumpSumPensionMinYears} năm` },
          { label: "Định cư nước ngoài", value: "Có giấy tờ" },
          { label: "Nghỉ việc", value: "Chưa đủ điều kiện rút" },
        ],
      },
    },
    {
      alt: "Quầy cơ quan bảo hiểm xã hội, người đến hỏi mang sổ bảo hiểm xã hội và căn cước",
      draw: {
        kind: "office",
        place: "Cơ quan bảo hiểm xã hội",
        handOver: ["Sổ bảo hiểm xã hội", "Căn cước"],
      },
    },
    {
      alt: "Hồ sơ gồm sổ bảo hiểm xã hội, văn bản đề nghị hưởng một lần và căn cước",
      look: "sample",
      draw: {
        kind: "docs",
        items: [
          "Sổ bảo hiểm xã hội",
          "Văn bản đề nghị",
          "Căn cước",
        ],
      },
    },
    {
      alt: "Quyết định hưởng ví dụ ghi 12 năm đóng và số tiền 48.000.000 đồng",
      draw: {
        kind: "form",
        title: "Quyết định hưởng",
        fields: [
          { label: "Họ tên", value: "Nguyễn Văn A" },
          { label: "Số năm đóng", value: "12 năm" },
          { label: "Số tiền", value: "48.000.000 đồng" },
        ],
      },
    },
  ],
  "tro-cap-that-nghiep": [
    {
      alt: "Khi nghỉ việc, xin quyết định thôi việc, sổ bảo hiểm xã hội và căn cước",
      draw: {
        kind: "docs",
        items: [
          "Quyết định thôi việc",
          "Sổ bảo hiểm xã hội",
          "Căn cước",
        ],
      },
    },
    {
      alt: `Quầy tổ chức dịch vụ việc làm công, nộp Mẫu số 10, quyết định thôi việc và sổ bảo hiểm xã hội trong ${WORKER_FIGURES.unemploymentFileMonths} tháng`,
      draw: {
        kind: "office",
        place: "Dịch vụ việc làm công",
        handOver: [
          "Mẫu số 10",
          "Quyết định thôi việc",
          "Sổ bảo hiểm xã hội",
        ],
      },
    },
    {
      alt: "Tờ thông báo tìm việc làm ví dụ nộp mỗi tháng trong thời gian hưởng trợ cấp",
      draw: {
        kind: "form",
        title: "Thông báo tìm việc làm",
        fields: [
          { label: "Họ tên", value: "Nguyễn Văn A" },
          { label: "Tháng hưởng", value: "Tháng thứ 1" },
          { label: "Việc đã tìm", value: "Nộp hồ sơ 2 nơi" },
        ],
      },
    },
    {
      alt: "Quyết định trợ cấp ví dụ đặt cạnh lương đóng 6 tháng gần nhất",
      draw: {
        kind: "compare",
        leftTitle: "Quyết định",
        left: ["Mức hưởng", "7.200.000 đồng"],
        rightTitle: "Lương đã đóng",
        right: [`${WORKER_FIGURES.unemploymentAvgMonths} tháng gần nhất`, "12.000.000 đồng"],
      },
    },
  ],
  "quyen-loi-bhyt": [
    {
      alt: "Thẻ bảo hiểm y tế đặt cạnh căn cước, họ tên Nguyễn Văn A phải khớp",
      draw: {
        kind: "compare",
        leftTitle: "Thẻ BHYT",
        left: ["Nguyễn Văn A", "Còn hạn dùng"],
        rightTitle: "Căn cước",
        right: ["Nguyễn Văn A", "Họ tên phải khớp"],
      },
    },
    {
      alt: "Quầy tiếp nhận nơi khám chữa bệnh, đưa thẻ bảo hiểm y tế và căn cước",
      draw: {
        kind: "office",
        place: "Nơi khám, chữa bệnh",
        handOver: ["Thẻ bảo hiểm y tế", "Căn cước"],
      },
    },
    {
      alt: `Lịch ghi gián đoạn trong vòng ${WORKER_FIGURES.bhytGapDays} ngày vẫn được tính liên tục`,
      draw: {
        kind: "calendar",
        mark: "Đổi việc",
        headline: `Trong ${gapDays}`,
        detail: "gián đoạn vẫn tính liên tục",
      },
    },
    {
      alt: "Hóa đơn viện phí và giấy ra viện được giữ lại để đối chiếu",
      draw: {
        kind: "docs",
        items: ["Hóa đơn viện phí", "Giấy ra viện"],
      },
    },
  ],
  "thu-viec": [
    {
      alt: "Hợp đồng thử việc ví dụ ghi 30 ngày, việc kế toán và lương 10.200.000 đồng",
      draw: {
        kind: "form",
        title: "Hợp đồng thử việc",
        fields: [
          { label: "Số ngày", value: "30 ngày" },
          { label: "Công việc", value: "Kế toán" },
          { label: "Lương thử việc", value: "10.200.000 đồng" },
        ],
      },
    },
    {
      alt: "Ba mức thời hạn thử việc tối đa: 60 ngày, 30 ngày và 6 ngày làm việc",
      draw: {
        kind: "form",
        title: "Thời hạn tối đa",
        fields: [
          { label: "Cao đẳng trở lên", value: `${WORKER_FIGURES.probationCollegeDays} ngày` },
          { label: "Trung cấp, nghiệp vụ", value: `${WORKER_FIGURES.probationMidDays} ngày` },
          { label: "Việc khác", value: `${WORKER_FIGURES.probationOtherWorkingDays} ngày làm việc` },
        ],
      },
    },
    {
      alt: "Lương công việc 12.000.000 đồng, thử việc tối thiểu 85 phần trăm là 10.200.000 đồng",
      draw: {
        kind: "compare",
        leftTitle: "Lương công việc",
        left: ["Ví dụ", "12.000.000 đồng"],
        rightTitle: "Thử việc tối thiểu",
        right: [probationMin, "10.200.000 đồng"],
      },
    },
    {
      alt: "Tin nhắn xin công ty báo kết quả thử việc",
      draw: {
        kind: "message",
        title: "Kết quả thử việc",
        lines: [
          "Xin công ty báo kết quả.",
          "Đạt thì ký hợp đồng lao động.",
        ],
      },
    },
  ],
  "phep-nam": [
    {
      alt: "Hợp đồng lao động ví dụ ghi 12 ngày phép khi làm đủ 12 tháng",
      draw: {
        kind: "form",
        title: "Hợp đồng lao động",
        fields: [
          { label: "Làm đủ 12 tháng", value: leaveDays },
          { label: "Việc nặng nhọc", value: `${WORKER_FIGURES.leaveHeavyDays} ngày` },
          { label: "Việc đặc biệt nặng", value: `${WORKER_FIGURES.leaveVeryHeavyDays} ngày` },
        ],
      },
    },
    {
      alt: "Sổ tính phép ví dụ: làm 6 tháng thì được 6 ngày",
      draw: {
        kind: "notebook",
        title: "Làm chưa đủ năm",
        lines: [
          "Đã làm: 6 tháng",
          "Phép năm: 12 ngày",
          "Được nghỉ: 6 ngày",
        ],
      },
    },
    {
      alt: "Lịch ghi đủ 5 năm làm việc thì được thêm 1 ngày phép",
      draw: {
        kind: "calendar",
        mark: "Thâm niên",
        headline: `Đủ ${WORKER_FIGURES.leaveBonusEveryYears} năm`,
        detail: `thêm ${WORKER_FIGURES.leaveBonusDays} ngày phép`,
      },
    },
    {
      alt: "Đơn thôi việc ví dụ ghi còn 4 ngày phép chưa nghỉ, đề nghị thanh toán",
      draw: {
        kind: "form",
        title: "Đơn thôi việc",
        fields: [
          { label: "Họ tên", value: "Nguyễn Văn A" },
          { label: "Phép chưa nghỉ", value: "4 ngày" },
          { label: "Đề nghị", value: "Thanh toán lương" },
        ],
      },
    },
  ],
  "tang-ca": [
    {
      alt: "Sổ ghi ngày thứ Ba, làm thêm 18 giờ đến 20 giờ, ngày thường",
      look: "sample",
      draw: {
        kind: "form",
        title: "Sổ làm thêm",
        fields: [
          { label: "Ngày", value: "Thứ Ba" },
          { label: "Giờ", value: "18 giờ đến 20 giờ" },
          { label: "Loại ngày", value: "Ngày thường" },
        ],
      },
    },
    {
      alt: "Phiếu lương ví dụ đối chiếu tiền làm thêm với mức 150 phần trăm ngày thường",
      draw: {
        kind: "payslip",
        title: "Phiếu lương",
        lines: [
          { label: "Lương giờ", value: "50.000 đồng" },
          { label: "Làm thêm ngày thường", value: otWeekday },
          { label: "Ngày nghỉ / ngày lễ", value: `${otRest} / ${otHoliday}` },
        ],
      },
    },
    {
      alt: "Tờ ghi làm đêm được trả thêm ít nhất 30 phần trăm",
      draw: {
        kind: "form",
        title: "Làm ban đêm",
        fields: [
          { label: "Giờ làm", value: "22 giờ đến 6 giờ" },
          { label: "Làm đêm", value: `Thêm ít nhất ${Math.round(WORKER_FIGURES.overtimeNightExtra * 100)}%` },
          { label: "Làm thêm ban đêm", value: `Cộng thêm ${Math.round(WORKER_FIGURES.overtimeNightOtExtra * 100)}%` },
        ],
      },
    },
    {
      alt: "Tin nhắn hỏi công ty khi tiền làm thêm bị cắt",
      draw: {
        kind: "message",
        title: "Nhắn công ty",
        lines: [
          "Tiền làm thêm tháng này bị cắt.",
          "Xin giải thích, tôi giữ phiếu lương.",
        ],
      },
    },
  ],
  "cong-ty-cham-tra-luong": [
    {
      alt: "Sổ ghi ngày 5 là ngày hẹn trả lương và còn thiếu 12.000.000 đồng",
      draw: {
        kind: "notebook",
        title: "Ghi lại",
        lines: [
          "Ngày hẹn trả: ngày 5",
          "Còn thiếu: 12.000.000 đồng",
          "Đã hỏi: 2 lần",
        ],
      },
    },
    {
      alt: "Tin nhắn hỏi công ty về lương tháng còn thiếu",
      draw: {
        kind: "message",
        title: "Nhắn công ty",
        lines: [
          "Lương tháng này chưa nhận đủ.",
          "Xin công ty trả 12.000.000 đồng.",
        ],
      },
    },
    {
      alt: `Lịch ghi chậm từ ${WORKER_FIGURES.latePayInterestFromDays} ngày trở lên thì được đề nghị đền bù tiền lãi`,
      draw: {
        kind: "calendar",
        mark: "Chậm lương",
        headline: `Từ ${lateDays}`,
        detail: "được đề nghị tiền lãi",
      },
    },
    {
      alt: "Giấy báo nghỉ việc ví dụ vì công ty không trả đủ lương đúng hạn",
      draw: {
        kind: "form",
        title: "Nghỉ không cần báo trước",
        fields: [
          { label: "Họ tên", value: "Nguyễn Văn A" },
          { label: "Lý do", value: "Không trả đúng lương" },
          { label: "Ngoại lệ", value: "Bất khả kháng" },
        ],
      },
    },
    {
      alt: "Mang hợp đồng lao động, phiếu lương và tin nhắn đến cơ quan quản lý lao động",
      draw: {
        kind: "office",
        place: "Cơ quan lao động",
        handOver: ["Hợp đồng lao động", "Phiếu lương", "Tin nhắn"],
      },
    },
  ],
  "thuong-tet-thang-13": [
    {
      alt: "Hợp đồng lao động, quy chế thưởng và thỏa ước lao động tập thể để tìm chữ thưởng",
      draw: {
        kind: "docs",
        items: [
          "Hợp đồng lao động",
          "Quy chế thưởng",
          "Thỏa ước lao động",
        ],
      },
    },
    {
      alt: "Quy chế thưởng ví dụ: còn làm đến ngày 15 thì được nhận thưởng",
      draw: {
        kind: "form",
        title: "Quy chế thưởng",
        fields: [
          { label: "Có ghi thưởng", value: "Có, lương tháng 13" },
          { label: "Còn làm đến", value: "Ngày 15" },
          { label: "Mức ví dụ", value: "12.000.000 đồng" },
        ],
      },
    },
    {
      alt: "Tin nhắn hỏi công ty năm nay có thưởng Tết hay không",
      draw: {
        kind: "message",
        title: "Hỏi công ty",
        lines: [
          "Năm nay công ty có thưởng Tết không?",
          "Xin trả lời giúp bằng tin nhắn.",
        ],
      },
    },
    {
      alt: "Phiếu chi thưởng ví dụ và dòng thuế bị khấu trừ nếu có",
      draw: {
        kind: "payslip",
        title: "Phiếu chi thưởng",
        lines: [
          { label: "Người nhận", value: "Nguyễn Văn A" },
          { label: "Tiền thưởng", value: "12.000.000 đồng" },
          { label: "Thuế nếu có", value: "Xem dòng khấu trừ" },
        ],
      },
    },
  ],
  "nghi-viec-dung-luat": [
    {
      alt: "Hợp đồng lao động ghi loại hợp đồng để biết phải báo trước bao lâu",
      draw: {
        kind: "form",
        title: "Hợp đồng lao động",
        fields: [
          { label: "Không xác định hạn", value: `Báo trước ${noticeLong}` },
          { label: "Từ 12 đến 36 tháng", value: `Báo trước ${noticeMid}` },
          { label: "Dưới 12 tháng", value: noticeShort },
        ],
      },
    },
    {
      alt: "Lịch ghi ngày gửi thông báo và ngày làm việc cuối sau thời hạn báo trước",
      draw: {
        kind: "calendar",
        mark: "Báo trước",
        headline: `${noticeLong}, ${noticeMid}`,
        detail: `hoặc ${noticeShort}`,
      },
    },
    {
      alt: "Thông báo nghỉ việc ví dụ ghi ngày làm việc cuối và giữ bản chụp",
      draw: {
        kind: "message",
        title: "Thông báo nghỉ việc",
        lines: [
          "Tôi xin nghỉ việc.",
          "Ngày làm việc cuối: ngày 30.",
        ],
      },
    },
    {
      alt: "Ba khoản đề nghị thanh toán: lương còn lại, ngày phép chưa nghỉ, xác nhận bảo hiểm",
      draw: {
        kind: "docs",
        items: [
          "Phiếu lương còn lại",
          "Bảng ngày phép",
          "Hợp đồng lao động",
        ],
      },
    },
    {
      alt: "Xin sổ bảo hiểm xã hội và giấy xác nhận thời gian đóng bảo hiểm thất nghiệp",
      draw: {
        kind: "docs",
        items: [
          "Sổ bảo hiểm xã hội",
          "Xác nhận bảo hiểm thất nghiệp",
        ],
      },
    },
  ],
  "sa-thai-ep-nghi-trai-luat": [
    {
      alt: "Giữ quyết định cho nghỉ việc, tin nhắn và hợp đồng lao động, chưa ký khi chưa đọc",
      draw: {
        kind: "docs",
        items: [
          "Quyết định cho nghỉ việc",
          "Tin nhắn, email",
          "Hợp đồng lao động",
        ],
      },
    },
    {
      alt: "Tin nhắn hỏi công ty lý do và căn cứ cho nghỉ",
      draw: {
        kind: "message",
        title: "Hỏi công ty",
        lines: [
          "Xin cho biết lý do cho nghỉ.",
          "Và căn cứ ghi trên quyết định.",
        ],
      },
    },
    {
      alt: "Mang hợp đồng lao động, quyết định cho nghỉ việc và phiếu lương đến cơ quan lao động",
      draw: {
        kind: "office",
        place: "Cơ quan lao động",
        handOver: [
          "Hợp đồng lao động",
          "Quyết định cho nghỉ",
          "Phiếu lương",
        ],
      },
    },
    {
      alt: "Tờ ghi quyền theo Điều 41: nhận lại việc và trả thêm ít nhất 2 tháng lương",
      draw: {
        kind: "form",
        title: "Điều 41",
        fields: [
          { label: "Nhận lại làm việc", value: "Nếu muốn trở lại" },
          { label: "Trả thêm", value: `Ít nhất ${WORKER_FIGURES.wrongfulEndMinMonths} tháng lương` },
          { label: "Lương ví dụ", value: "12.000.000 đồng/tháng" },
        ],
      },
    },
  ],
  "tai-nan-lao-dong": [
    {
      alt: "Đưa người bị nạn đi cấp cứu, mang căn cước và giấy tờ khám chữa bệnh",
      draw: {
        kind: "office",
        place: "Cơ sở cấp cứu",
        handOver: ["Căn cước", "Giấy tờ khám bệnh"],
      },
    },
    {
      alt: "Tin nhắn báo người quản lý về vụ tai nạn tại nơi làm việc",
      draw: {
        kind: "message",
        title: "Báo công ty",
        lines: [
          "Có tai nạn tại nơi làm việc.",
          "Tôi đã đưa người bị nạn đi cấp cứu.",
        ],
      },
    },
    {
      alt: "Giữ giấy ra viện, hóa đơn viện phí và tin nhắn liên quan",
      draw: {
        kind: "docs",
        items: ["Giấy ra viện", "Hóa đơn viện phí", "Tin nhắn"],
      },
    },
    {
      alt: "Lịch ghi từ ngày luật mới, người lao động được tự thông tin vụ tai nạn",
      draw: {
        kind: "calendar",
        mark: "Luật mới",
        headline: "Từ 01/03/2027",
        detail: "được tự báo vụ tai nạn",
      },
    },
    {
      alt: "Hỏi cơ quan bảo hiểm xã hội, mang giấy ra viện và hợp đồng lao động",
      draw: {
        kind: "office",
        place: "Cơ quan bảo hiểm xã hội",
        handOver: ["Giấy ra viện", "Hợp đồng lao động"],
      },
    },
  ],
  "doi-can-cuoc-het-han": [
    {
      alt: "Thẻ căn cước ví dụ của Nguyễn Văn A, sinh ngày 12/05/1980, đối chiếu mốc tuổi cấp đổi",
      draw: {
        kind: "idcard",
        name: "Nguyễn Văn A",
        birth: "12/05/1980",
        ages: `Mốc cấp đổi: ${WORKER_FIGURES.idRenewAges.join(", ")} tuổi`,
      },
    },
    {
      alt: "Màn hình ứng dụng định danh, mục Thủ tục hành chính được khoanh đỏ để cấp đổi thẻ căn cước",
      draw: {
        kind: "phone",
        screen: "Ứng dụng định danh",
        rows: [
          "Thủ tục hành chính",
          "Cấp đổi thẻ Căn cước",
          "Tạo mới yêu cầu",
        ],
        tap: 0,
        next: "Rồi chọn cấp đổi thẻ",
        // Nguồn: https://congan.lamdong.gov.vn/huong-dan-cap-doi-the-can-cuoc-do-thay-doi-dia-gioi-hanh-chinh-tren-ung-dung-vneid-N1077.aspx
        sourceUrl:
          "https://congan.lamdong.gov.vn/huong-dan-cap-doi-the-can-cuoc-do-thay-doi-dia-gioi-hanh-chinh-tren-ung-dung-vneid-N1077.aspx",
      },
    },
    {
      alt: "Mang thẻ căn cước mới ra quầy ngân hàng để cập nhật giấy tờ",
      draw: {
        kind: "office",
        place: "Quầy ngân hàng",
        handOver: ["Thẻ căn cước mới"],
      },
    },
    {
      alt: "Tin nhắn lạ đòi cập nhật căn cước bị gạch bỏ, không bấm đường dẫn",
      draw: {
        kind: "warn",
        bad: "Bấm đường dẫn lạ để cập nhật",
        good: "Chỉ dùng ứng dụng chính thức",
      },
    },
  ],
  "tra-no-xau-cic": [
    {
      alt: "Mở đúng kênh chính thức của trung tâm thông tin tín dụng, không gửi căn cước cho trang lạ",
      draw: {
        kind: "warn",
        bad: "Gửi ảnh căn cước cho trang lạ",
        good: "Chỉ dùng kênh chính thức của CIC",
      },
    },
    {
      alt: "Báo cáo tín dụng ví dụ ghi nhóm nợ và một khoản vay để đọc từng dòng",
      draw: {
        kind: "form",
        title: "Báo cáo tín dụng",
        fields: [
          { label: "Họ tên", value: "Nguyễn Văn A" },
          { label: "Nhóm nợ", value: "Nhóm 1" },
          { label: "Khoản vay", value: "12.000.000 đồng" },
        ],
      },
    },
    {
      alt: "Mang kết quả tra cứu và căn cước đến ngân hàng đã ghi khoản vay",
      draw: {
        kind: "office",
        place: "Ngân hàng đã cho vay",
        handOver: ["Kết quả tra cứu", "Căn cước"],
      },
    },
    {
      alt: "Không đưa tiền cho người hứa xóa nợ xấu",
      draw: {
        kind: "warn",
        bad: "Đưa tiền để được xóa nợ xấu",
        good: "Hỏi ngân hàng đã ghi khoản đó",
      },
    },
  ],
  "doi-lai-coc-thue-tro": [
    {
      alt: "Hợp đồng thuê ví dụ ghi tiền cọc 12.000.000 đồng, đặt cạnh giấy nhận cọc",
      draw: {
        kind: "compare",
        leftTitle: "Hợp đồng thuê",
        left: ["Tiền cọc", "12.000.000 đồng", "Điều kiện trừ"],
        rightTitle: "Giấy nhận cọc",
        right: ["Nguyễn Văn A", "12.000.000 đồng", "Ngày nhận"],
      },
    },
    {
      alt: "Ngày trả phòng, chụp hiện trạng phòng và xin biên bản bàn giao",
      draw: {
        kind: "photo",
        subject: "Chụp hiện trạng phòng",
        items: ["Ảnh tường, nền, cửa", "Biên bản bàn giao"],
      },
    },
    {
      alt: "Tin nhắn đề nghị chủ nhà trả lại tiền cọc 12.000.000 đồng và ghi hạn trả",
      draw: {
        kind: "message",
        title: "Nhắn chủ nhà",
        lines: [
          "Tôi đã trả phòng.",
          "Đề nghị trả lại 12.000.000 đồng.",
        ],
      },
    },
    {
      alt: "Mang hợp đồng thuê, giấy nhận cọc và ảnh hiện trạng phòng đi hòa giải",
      draw: {
        kind: "office",
        place: "Nơi hòa giải",
        handOver: ["Hợp đồng thuê", "Giấy nhận cọc", "Ảnh phòng"],
      },
    },
  ],
};

