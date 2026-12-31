export type StepScene = {
  /** Câu mô tả ảnh, dùng làm chữ thay ảnh */
  alt: string;
  /** Ghi chú khi chữ trên hình là lời mô tả, không phải chữ nguyên văn trên màn hình */
  note?: string;
  draw: SceneDraw;
};

export type SceneDraw =
  | {
      kind: "phone";
      screen: string;
      rows: string[];
      tap: number;
      next?: string;
    }
  | {
      kind: "form";
      title: string;
      fields: { label: string; value: string }[];
    }
  | { kind: "docs"; items: string[] }
  | { kind: "office"; place: string; handOver: string[] }
  | { kind: "calendar"; headline: string; detail: string }
  | {
      kind: "compare";
      leftTitle: string;
      left: string[];
      rightTitle: string;
      right: string[];
    }
  | { kind: "message"; title: string; lines: string[] }
  | { kind: "warn"; bad: string; good: string };

const phoneNote =
  "Chữ trên hình là lời mô tả việc cần làm. Tên nút trên ứng dụng thật có thể khác đôi chút.";

export const STEP_SCENES: Record<string, StepScene[]> = {
  "dang-ky-nguoi-phu-thuoc": [
    {
      alt: "Tờ giấy ghi tên người thân, quan hệ và thu nhập để xem có đủ điều kiện người phụ thuộc",
      draw: {
        kind: "form",
        title: "Xem điều kiện",
        fields: [
          { label: "Người thân", value: "Mẹ, ví dụ" },
          { label: "Quan hệ", value: "Mẹ đẻ" },
          { label: "Thu nhập tháng", value: "Ghi số thật" },
        ],
      },
    },
    {
      alt: "Ba giấy tờ xếp cạnh nhau: căn cước, giấy khai sinh và giấy tờ điều kiện",
      draw: {
        kind: "docs",
        items: ["Căn cước", "Giấy khai sinh", "Giấy tờ điều kiện"],
      },
    },
    {
      alt: "Màn hình điện thoại có nút Đăng ký thuế được khoanh đỏ, bước tiếp theo là kê khai hồ sơ",
      note: "Tên mục lấy theo hướng dẫn của cơ quan thuế trên Cổng Thông tin Chính phủ, tháng 5/2026.",
      draw: {
        kind: "phone",
        screen: "Ứng dụng thuế",
        rows: ["Đăng nhập", "Đăng ký thuế", "Kê khai hồ sơ đăng ký thuế"],
        tap: 1,
        next: "Chọn Nộp hồ sơ",
      },
    },
    {
      alt: "Bản sao hồ sơ đã nộp được bỏ vào túi cùng phiếu lương",
      draw: { kind: "docs", items: ["Hồ sơ đã nộp", "Phiếu lương", "Biên nhận"] },
    },
    {
      alt: "Hai tờ đặt cạnh nhau: giấy quyết toán và danh sách tháng được giảm trừ",
      draw: {
        kind: "compare",
        leftTitle: "Quyết toán",
        left: ["Giảm trừ", "người phụ thuộc"],
        rightTitle: "Tháng nuôi",
        right: ["Từ tháng", "bắt đầu nuôi"],
      },
    },
  ],
  "quyet-toan-thue-tncn": [
    {
      alt: "Các chứng từ gom vào một túi: chứng từ khấu trừ thuế, hóa đơn viện phí, hóa đơn học phí",
      draw: {
        kind: "docs",
        items: ["Chứng từ thuế", "Hóa đơn viện phí", "Hóa đơn học phí"],
      },
    },
    {
      alt: "Hai lựa chọn đặt cạnh nhau: một nơi trả lương thì hỏi công ty, nhiều nơi thì tự quyết toán",
      draw: {
        kind: "compare",
        leftTitle: "Một nơi lương",
        left: ["Hỏi công ty", "quyết toán thay"],
        rightTitle: "Nhiều nơi",
        right: ["Tự quyết toán", "với cơ quan thuế"],
      },
    },
    {
      alt: "Màn hình cổng thuế có nút quyết toán thuế được khoanh đỏ",
      note: phoneNote,
      draw: {
        kind: "phone",
        screen: "Cổng thuế",
        rows: ["Đăng nhập", "Quyết toán thuế", "Gửi hồ sơ"],
        tap: 1,
        next: "Lưu biên nhận",
      },
    },
    {
      alt: "Biên nhận nộp hồ sơ và giấy báo số thuế phải nộp thêm hoặc được hoàn",
      draw: { kind: "docs", items: ["Biên nhận", "Giấy báo thuế"] },
    },
    {
      alt: "Máy tính trên trang này với ô nhập lương năm, kết quả chỉ để tham khảo",
      draw: {
        kind: "phone",
        screen: "Máy tính trên trang",
        rows: ["Nhập lương năm", "Xem thuế ước tính", "Chỉ để tham khảo"],
        tap: 0,
      },
    },
  ],
  "xem-qua-trinh-dong-bhxh": [
    {
      alt: "Màn hình cổng bảo hiểm xã hội, nút Tra cứu trực tuyến được khoanh đỏ",
      note: "Tên mục lấy theo hướng dẫn của Bảo hiểm xã hội Việt Nam trên Cổng Thông tin Chính phủ, ngày 30/12/2026.",
      draw: {
        kind: "phone",
        screen: "Cổng bảo hiểm xã hội",
        rows: ["Tra cứu trực tuyến", "Tra cứu quá trình tham gia BHXH", "Nhập thông tin"],
        tap: 0,
        next: "Xác thực mã gửi về",
      },
    },
    {
      alt: "Bảng quá trình đóng hiện từng tháng và mức lương đóng",
      draw: {
        kind: "form",
        title: "Quá trình tham gia",
        fields: [
          { label: "Tháng", value: "03/2026, ví dụ" },
          { label: "Đã đóng", value: "Có" },
          { label: "Mức lương đóng", value: "Đối chiếu phiếu" },
        ],
      },
    },
    {
      alt: "Phiếu lương đặt cạnh bảng quá trình đóng để đánh dấu tháng bị lệch",
      draw: {
        kind: "compare",
        leftTitle: "Phiếu lương",
        left: ["Lương tháng 3", "12 triệu, ví dụ"],
        rightTitle: "Mức đóng",
        right: ["Lương đóng", "tháng 3"],
      },
    },
    {
      alt: "Tin nhắn gửi công ty hỏi tháng đóng thiếu hoặc mức đóng lệch",
      draw: {
        kind: "message",
        title: "Nhắn công ty",
        lines: ["Tháng 3 chưa thấy đóng.", "Xin công ty kiểm tra giúp."],
      },
    },
    {
      alt: "Khi nghỉ việc, nhận giấy xác nhận thời gian đã đóng bảo hiểm",
      draw: { kind: "docs", items: ["Sổ BHXH", "Giấy xác nhận đóng"] },
    },
  ],
  "rut-bhxh-mot-lan": [
    {
      alt: "Danh sách điều kiện nhận bảo hiểm xã hội một lần, chỉ nộp khi khớp một dòng",
      draw: {
        kind: "form",
        title: "Điều kiện Điều 70",
        fields: [
          { label: "Đủ tuổi hưu", value: "Chưa đủ 15 năm" },
          { label: "Định cư nước ngoài", value: "Có giấy tờ" },
          { label: "Nghỉ việc", value: "Chưa đủ điều kiện rút ngay" },
        ],
      },
    },
    {
      alt: "Quầy cơ quan bảo hiểm xã hội, người đến hỏi mang sổ bảo hiểm",
      draw: {
        kind: "office",
        place: "Cơ quan bảo hiểm xã hội",
        handOver: ["Sổ BHXH", "Căn cước"],
      },
    },
    {
      alt: "Hồ sơ nộp gồm sổ bảo hiểm xã hội và văn bản đề nghị hưởng một lần",
      note: "Luật ghi sổ bảo hiểm xã hội và văn bản đề nghị. Tên mẫu giấy có thể được cơ quan bảo hiểm xã hội cập nhật.",
      draw: {
        kind: "docs",
        items: ["Sổ BHXH", "Văn bản đề nghị", "Căn cước"],
      },
    },
    {
      alt: "Quyết định hưởng ghi số năm đóng và số tiền được nhận",
      draw: {
        kind: "form",
        title: "Quyết định hưởng",
        fields: [
          { label: "Số năm đóng", value: "Đọc kỹ" },
          { label: "Số tiền", value: "Đọc kỹ" },
          { label: "Chưa hiểu", value: "Hỏi lại trước khi nhận" },
        ],
      },
    },
  ],
  "tro-cap-that-nghiep": [
    {
      alt: "Khi nghỉ việc, xin quyết định thôi việc và sổ bảo hiểm xã hội",
      draw: {
        kind: "docs",
        items: ["Quyết định thôi việc", "Sổ BHXH", "Căn cước"],
      },
    },
    {
      alt: "Lịch ghi hạn nộp hồ sơ trong 3 tháng kể từ ngày chấm dứt hợp đồng",
      draw: {
        kind: "calendar",
        headline: "Trong 3 tháng",
        detail: "kể từ ngày nghỉ việc",
      },
    },
    {
      alt: "Quầy tổ chức dịch vụ việc làm công, nộp mẫu số 10, giấy thôi việc và sổ bảo hiểm",
      note: "Nơi nộp theo Nghị định 374/2025: tổ chức dịch vụ việc làm công, hoặc nộp qua Cổng Dịch vụ công Quốc gia.",
      draw: {
        kind: "office",
        place: "Dịch vụ việc làm công",
        handOver: ["Mẫu số 10", "Giấy thôi việc", "Sổ BHXH"],
      },
    },
    {
      alt: "Quyết định trợ cấp ghi mức hưởng để đối chiếu với lương đã đóng",
      draw: {
        kind: "compare",
        leftTitle: "Quyết định",
        left: ["Mức hưởng", "mỗi tháng"],
        rightTitle: "Lương đã đóng",
        right: ["6 tháng", "gần nhất"],
      },
    },
  ],
  "quyen-loi-bhyt": [
    {
      alt: "Thẻ bảo hiểm y tế đặt cạnh căn cước để xem họ tên và hạn dùng",
      draw: {
        kind: "compare",
        leftTitle: "Thẻ BHYT",
        left: ["Họ tên", "Hạn dùng"],
        rightTitle: "Căn cước",
        right: ["Họ tên", "phải khớp"],
      },
    },
    {
      alt: "Quầy tiếp nhận của cơ sở khám chữa bệnh, đưa thẻ bảo hiểm và căn cước",
      draw: {
        kind: "office",
        place: "Nơi khám, chữa bệnh",
        handOver: ["Thẻ BHYT", "Căn cước"],
      },
    },
    {
      alt: "Lịch ghi gián đoạn trong vòng 90 ngày vẫn được tính liên tục",
      draw: {
        kind: "calendar",
        headline: "Trong 90 ngày",
        detail: "gián đoạn vẫn tính liên tục",
      },
    },
    {
      alt: "Hóa đơn viện phí được giữ lại để đối chiếu phần cùng chi trả",
      draw: { kind: "docs", items: ["Hóa đơn viện phí", "Giấy ra viện"] },
    },
  ],
  "thu-viec": [
    {
      alt: "Hợp đồng thử việc ghi số ngày, tên việc và lương thử việc",
      draw: {
        kind: "form",
        title: "Hợp đồng thử việc",
        fields: [
          { label: "Số ngày", value: "Ghi trong hợp đồng" },
          { label: "Công việc", value: "Tên việc" },
          { label: "Lương thử việc", value: "Số tiền" },
        ],
      },
    },
    {
      alt: "Ba mức thời hạn thử việc: 60 ngày, 30 ngày và 6 ngày làm việc",
      draw: {
        kind: "form",
        title: "Thời hạn tối đa",
        fields: [
          { label: "Cao đẳng trở lên", value: "60 ngày" },
          { label: "Trung cấp, nghiệp vụ", value: "30 ngày" },
          { label: "Việc khác", value: "6 ngày làm việc" },
        ],
      },
    },
    {
      alt: "Phép tính lương thử việc ít nhất bằng 85 phần trăm lương của công việc",
      draw: {
        kind: "compare",
        leftTitle: "Lương công việc",
        left: ["Ví dụ", "10 triệu"],
        rightTitle: "Thử việc tối thiểu",
        right: ["85%", "8,5 triệu"],
      },
    },
    {
      alt: "Khi hết hạn thử việc, xin thông báo kết quả bằng giấy hoặc tin nhắn",
      draw: {
        kind: "message",
        title: "Kết quả thử việc",
        lines: ["Xin công ty báo kết quả.", "Đạt thì ký tiếp hợp đồng."],
      },
    },
  ],
  "phep-nam": [
    {
      alt: "Hợp đồng và nội quy ghi số ngày phép năm",
      draw: {
        kind: "form",
        title: "Ngày phép",
        fields: [
          { label: "Làm đủ 12 tháng", value: "12 ngày" },
          { label: "Việc nặng nhọc", value: "14 ngày" },
          { label: "Việc đặc biệt nặng", value: "16 ngày" },
        ],
      },
    },
    {
      alt: "Phép tính ngày nghỉ khi làm chưa đủ 12 tháng",
      draw: {
        kind: "form",
        title: "Làm chưa đủ năm",
        fields: [
          { label: "Số tháng đã làm", value: "Ví dụ 6 tháng" },
          { label: "Ngày phép", value: "Tính theo tỷ lệ" },
        ],
      },
    },
    {
      alt: "Cứ đủ 5 năm làm việc thì được thêm 1 ngày phép",
      draw: {
        kind: "calendar",
        headline: "Đủ 5 năm",
        detail: "thêm 1 ngày phép",
      },
    },
    {
      alt: "Đơn nghỉ việc ghi số ngày phép chưa nghỉ và đề nghị thanh toán",
      draw: {
        kind: "form",
        title: "Khi thôi việc",
        fields: [
          { label: "Phép chưa nghỉ", value: "Ghi số ngày" },
          { label: "Đề nghị", value: "Thanh toán lương" },
        ],
      },
    },
  ],
  "tang-ca": [
    {
      alt: "Sổ ghi ngày, giờ làm thêm và loại ngày",
      draw: {
        kind: "form",
        title: "Sổ làm thêm",
        fields: [
          { label: "Ngày", value: "Thứ Ba, ví dụ" },
          { label: "Giờ", value: "18 giờ đến 20 giờ" },
          { label: "Loại ngày", value: "Ngày thường" },
        ],
      },
    },
    {
      alt: "Phiếu lương đối chiếu với mức 150 phần trăm, 200 phần trăm và 300 phần trăm",
      draw: {
        kind: "compare",
        leftTitle: "Phiếu lương",
        left: ["Tiền làm thêm", "tháng này"],
        rightTitle: "Mức tối thiểu",
        right: ["150% ngày thường", "200% ngày nghỉ"],
      },
    },
    {
      alt: "Làm đêm được trả thêm ít nhất 30 phần trăm",
      draw: {
        kind: "form",
        title: "Làm ban đêm",
        fields: [
          { label: "Làm đêm", value: "Thêm ít nhất 30%" },
          { label: "Làm thêm ban đêm", value: "Cộng thêm 20%" },
        ],
      },
    },
    {
      alt: "Tin nhắn hỏi công ty khi tiền làm thêm bị cắt",
      draw: {
        kind: "message",
        title: "Nhắn công ty",
        lines: ["Tiền làm thêm tháng này bị cắt.", "Xin giải thích và giữ phiếu lương."],
      },
    },
  ],
  "cong-ty-cham-tra-luong": [
    {
      alt: "Sổ ghi ngày đáng lẽ nhận lương và số tiền còn thiếu",
      draw: {
        kind: "form",
        title: "Ghi lại",
        fields: [
          { label: "Ngày hẹn trả", value: "Ngày 5, ví dụ" },
          { label: "Còn thiếu", value: "Ghi số tiền" },
        ],
      },
    },
    {
      alt: "Tin nhắn hỏi công ty về tháng lương chưa trả",
      draw: {
        kind: "message",
        title: "Nhắn công ty",
        lines: ["Lương tháng 11 chưa nhận.", "Xin công ty trả và báo ngày trả."],
      },
    },
    {
      alt: "Lịch ghi chậm từ 15 ngày trở lên thì được đề nghị đền bù tiền lãi",
      draw: {
        kind: "calendar",
        headline: "Từ 15 ngày",
        detail: "chậm lương thì có tiền lãi",
      },
    },
    {
      alt: "Giấy báo nghỉ việc khi công ty không trả đủ lương hoặc trả không đúng hạn",
      draw: {
        kind: "form",
        title: "Nghỉ không cần báo trước",
        fields: [
          { label: "Lý do", value: "Không trả đúng lương" },
          { label: "Ngoại lệ", value: "Bất khả kháng" },
        ],
      },
    },
    {
      alt: "Mang hợp đồng, phiếu lương và tin nhắn đến cơ quan quản lý lao động",
      draw: {
        kind: "office",
        place: "Cơ quan lao động",
        handOver: ["Hợp đồng", "Phiếu lương", "Tin nhắn"],
      },
    },
  ],
  "thuong-tet-thang-13": [
    {
      alt: "Hợp đồng và quy chế thưởng được mở ra để tìm chữ thưởng",
      draw: {
        kind: "docs",
        items: ["Hợp đồng", "Quy chế thưởng", "Thỏa ước"],
      },
    },
    {
      alt: "Điều kiện nhận thưởng ghi trong quy chế, ví dụ còn làm đến ngày nào",
      draw: {
        kind: "form",
        title: "Điều kiện thưởng",
        fields: [
          { label: "Có ghi thưởng", value: "Đọc điều kiện" },
          { label: "Còn làm đến", value: "Ngày công ty ghi" },
        ],
      },
    },
    {
      alt: "Tin nhắn hỏi công ty năm nay có thưởng hay không",
      draw: {
        kind: "message",
        title: "Hỏi công ty",
        lines: ["Năm nay công ty có thưởng Tết không?", "Xin trả lời giúp."],
      },
    },
    {
      alt: "Phiếu chi thưởng và dòng thuế bị khấu trừ nếu có",
      draw: {
        kind: "compare",
        leftTitle: "Phiếu chi",
        left: ["Tiền thưởng", "đã nhận"],
        rightTitle: "Thuế",
        right: ["Khoản bị trừ", "nếu có"],
      },
    },
  ],
  "nghi-viec-dung-luat": [
    {
      alt: "Hợp đồng ghi loại hợp đồng để biết phải báo trước bao lâu",
      draw: {
        kind: "form",
        title: "Loại hợp đồng",
        fields: [
          { label: "Không xác định hạn", value: "Báo trước 45 ngày" },
          { label: "Từ 12 đến 36 tháng", value: "Báo trước 30 ngày" },
          { label: "Dưới 12 tháng", value: "3 ngày làm việc" },
        ],
      },
    },
    {
      alt: "Lịch ghi số ngày phải báo trước khi nghỉ việc",
      draw: {
        kind: "calendar",
        headline: "Báo trước",
        detail: "45, 30 hoặc 3 ngày",
      },
    },
    {
      alt: "Thông báo nghỉ việc được gửi và giữ bản chụp",
      draw: {
        kind: "message",
        title: "Thông báo nghỉ",
        lines: ["Tôi xin nghỉ việc.", "Ngày làm việc cuối: ghi ngày."],
      },
    },
    {
      alt: "Khi nghỉ, đề nghị thanh toán lương và ngày phép chưa nghỉ",
      draw: {
        kind: "docs",
        items: ["Lương còn lại", "Phép chưa nghỉ", "Các khoản khác"],
      },
    },
    {
      alt: "Xin giấy xác nhận thời gian đóng bảo hiểm xã hội và bảo hiểm thất nghiệp",
      draw: { kind: "docs", items: ["Sổ BHXH", "Xác nhận thất nghiệp"] },
    },
  ],
  "sa-thai-ep-nghi-trai-luat": [
    {
      alt: "Giữ quyết định cho nghỉ, tin nhắn và hợp đồng, chưa ký khi chưa đọc",
      draw: {
        kind: "docs",
        items: ["Quyết định cho nghỉ", "Tin nhắn", "Hợp đồng"],
      },
    },
    {
      alt: "Tin nhắn hỏi công ty lý do và căn cứ cho nghỉ",
      draw: {
        kind: "message",
        title: "Hỏi công ty",
        lines: ["Xin cho biết lý do cho nghỉ.", "Và căn cứ trong quyết định."],
      },
    },
    {
      alt: "Mang giấy tờ đến cơ quan quản lý lao động",
      draw: {
        kind: "office",
        place: "Cơ quan lao động",
        handOver: ["Hợp đồng", "Quyết định", "Phiếu lương"],
      },
    },
    {
      alt: "Nếu cho nghỉ trái luật, yêu cầu nhận lại việc và trả thêm ít nhất 2 tháng lương",
      draw: {
        kind: "form",
        title: "Điều 41",
        fields: [
          { label: "Nhận lại làm việc", value: "Nếu muốn trở lại" },
          { label: "Trả thêm", value: "Ít nhất 2 tháng lương" },
        ],
      },
    },
  ],
  "tai-nan-lao-dong": [
    {
      alt: "Đưa người bị nạn đi cấp cứu và giữ giấy tờ khám chữa bệnh",
      draw: {
        kind: "office",
        place: "Cơ sở cấp cứu",
        handOver: ["Căn cước", "Giấy tờ đang có"],
      },
    },
    {
      alt: "Tin nhắn báo người quản lý về vụ tai nạn",
      draw: {
        kind: "message",
        title: "Báo công ty",
        lines: ["Có tai nạn tại nơi làm việc.", "Tôi đã đưa người bị nạn đi cấp cứu."],
      },
    },
    {
      alt: "Giữ giấy ra viện, hóa đơn và tin nhắn liên quan",
      draw: {
        kind: "docs",
        items: ["Giấy ra viện", "Hóa đơn", "Tin nhắn"],
      },
    },
    {
      alt: "Từ ngày 1 tháng 3 năm 2027, người lao động được tự báo vụ tai nạn",
      draw: {
        kind: "calendar",
        headline: "Từ 01/03/2027",
        detail: "được tự báo vụ tai nạn",
      },
    },
    {
      alt: "Hỏi cơ quan bảo hiểm xã hội về hồ sơ chế độ tai nạn lao động",
      draw: {
        kind: "office",
        place: "Cơ quan bảo hiểm xã hội",
        handOver: ["Giấy ra viện", "Hợp đồng"],
      },
    },
  ],
  "doi-can-cuoc-het-han": [
    {
      alt: "Thẻ căn cước ghi tuổi để xem đã đến mốc 14, 25, 40 hoặc 60 hay chưa",
      draw: {
        kind: "form",
        title: "Tuổi cấp đổi",
        fields: [
          { label: "Các mốc", value: "14, 25, 40, 60" },
          { label: "Tuổi hiện tại", value: "Đối chiếu căn cước" },
          { label: "Cấp trong 2 năm", value: "Có thể dùng tiếp" },
        ],
      },
    },
    {
      alt: "Quầy làm căn cước, mang thẻ căn cước hiện có",
      draw: {
        kind: "office",
        place: "Cơ quan làm căn cước",
        handOver: ["Căn cước hiện có"],
      },
    },
    {
      alt: "Màn hình ngân hàng có mục cập nhật giấy tờ được khoanh đỏ",
      note: phoneNote,
      draw: {
        kind: "phone",
        screen: "Ứng dụng ngân hàng",
        rows: ["Đăng nhập", "Cập nhật giấy tờ", "Chụp căn cước mới"],
        tap: 1,
        next: "Hoặc mang thẻ ra quầy",
      },
    },
    {
      alt: "Tin nhắn lạ đòi cập nhật căn cước bị gạch bỏ, không bấm đường dẫn",
      draw: {
        kind: "warn",
        bad: "Bấm link lạ để cập nhật",
        good: "Chỉ dùng ứng dụng chính thức",
      },
    },
  ],
  "tra-no-xau-cic": [
    {
      alt: "Mở đúng trang chính thức của trung tâm thông tin tín dụng, không gửi căn cước cho trang lạ",
      note: "Chưa xác nhận được tên nút hiện tại trên trang cic.gov.vn. Hình chỉ nhắc mở đúng trang chính thức.",
      draw: {
        kind: "phone",
        screen: "cic.gov.vn",
        rows: ["Mở đúng trang chính thức", "Không gửi căn cước", "Không đưa mã xác thực"],
        tap: 0,
      },
    },
    {
      alt: "Báo cáo tín dụng ghi nhóm nợ và khoản vay để đọc từng dòng",
      draw: {
        kind: "form",
        title: "Báo cáo tín dụng",
        fields: [
          { label: "Nhóm nợ", value: "Đọc từng khoản" },
          { label: "Khoản lạ", value: "Chụp lại kết quả" },
        ],
      },
    },
    {
      alt: "Gửi yêu cầu kiểm tra cho tổ chức tín dụng đã ghi khoản vay",
      draw: {
        kind: "office",
        place: "Ngân hàng đã cho vay",
        handOver: ["Kết quả tra cứu", "Căn cước"],
      },
    },
    {
      alt: "Không chuyển tiền cho người hứa xóa nợ xấu",
      draw: {
        kind: "warn",
        bad: "Trả tiền để xóa nợ xấu",
        good: "Hỏi ngân hàng đã ghi khoản đó",
      },
    },
  ],
  "doi-lai-coc-thue-tro": [
    {
      alt: "Hợp đồng thuê và giấy nhận cọc ghi số tiền và điều kiện trả lại",
      draw: {
        kind: "compare",
        leftTitle: "Hợp đồng thuê",
        left: ["Tiền cọc", "Điều kiện trừ"],
        rightTitle: "Giấy nhận cọc",
        right: ["Số tiền", "Ngày nhận"],
      },
    },
    {
      alt: "Ngày trả phòng, chụp hiện trạng và xin biên bản bàn giao",
      draw: {
        kind: "docs",
        items: ["Ảnh hiện trạng", "Biên bản bàn giao"],
      },
    },
    {
      alt: "Tin nhắn đề nghị chủ nhà trả lại tiền cọc và ghi hạn trả",
      draw: {
        kind: "message",
        title: "Nhắn chủ nhà",
        lines: ["Tôi đã trả phòng.", "Đề nghị trả lại tiền cọc trước ngày..."],
      },
    },
    {
      alt: "Mang hợp đồng, giấy nhận tiền và ảnh phòng đi hòa giải",
      draw: {
        kind: "office",
        place: "Nơi hòa giải",
        handOver: ["Hợp đồng", "Giấy nhận cọc", "Ảnh phòng"],
      },
    },
  ],
};
