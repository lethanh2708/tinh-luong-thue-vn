import { CITATIONS, LEGAL_CHECKED_ON } from "./legal";

export type CalendarItem = {
  when: string;
  title: string;
  detail: string;
  citation: string;
  href: string;
  linkLabel: string;
};

export type CalendarMonth = {
  month: number;
  name: string;
  items: CalendarItem[];
};

export const CALENDAR_UPDATED_ON = LEGAL_CHECKED_ON;

export const WORKER_CALENDAR: CalendarMonth[] = [
  {
    month: 1,
    name: "Tháng 1",
    items: [
      {
        when: "Từ 01/01/2027",
        title: "Lương tối thiểu vùng mới",
        detail:
          "Từ ngày này áp dụng mức lương tối thiểu vùng theo Nghị định 399/2026. Mức trần trợ cấp thất nghiệp cũng tính theo lương tối thiểu vùng của tháng cuối đóng bảo hiểm.",
        citation: CITATIONS.minWage2027,
        href: "/luong-toi-thieu",
        linkLabel: "Xem bảng lương tối thiểu",
      },
      {
        when: "Chậm nhất 31/01",
        title: "Hộ kinh doanh thông báo doanh thu năm trước",
        detail:
          "Hộ, cá nhân kinh doanh tự xác định doanh thu năm từ 01 tỷ đồng trở xuống phải thông báo doanh thu thực tế với cơ quan thuế chậm nhất ngày 31/01 năm sau. Với doanh thu năm 2026, mốc luật định là 31/01/2027. Ngày này là Chủ nhật, nên nên nộp trước.",
        citation: CITATIONS.hkdRevenueNotice,
        href: "/thue-ho-kinh-doanh",
        linkLabel: "Xem thuế hộ kinh doanh",
      },
    ],
  },
  {
    month: 2,
    name: "Tháng 2",
    items: [
      {
        when: "Trong tháng",
        title: "Giữ hóa đơn để quyết toán",
        detail:
          "Nếu định tự quyết toán thuế năm trước, gom chứng từ khấu trừ thuế, hóa đơn y tế và học phí. Hai khoản y tế và học phí chỉ được tính khi tự quyết toán.",
        citation: CITATIONS.medicalTuitionSettlement,
        href: "/goc-nguoi-di-lam/quyet-toan-thue-tncn",
        linkLabel: "Xem hướng dẫn quyết toán",
      },
    ],
  },
  {
    month: 3,
    name: "Tháng 3",
    items: [
      {
        when: "Chậm nhất ngày cuối tháng 3",
        title: "Công ty quyết toán thuế thu nhập cá nhân",
        detail:
          "Tổ chức trả thu nhập nộp hồ sơ quyết toán chậm nhất ngày cuối cùng của tháng thứ 3 sau năm tính thuế. Với năm 2026, mốc này là 31/3/2027. Nếu bạn ủy quyền cho công ty quyết toán thay, hỏi xem công ty đã làm chưa.",
        citation: CITATIONS.pitSettlementDeadline,
        href: "/goc-nguoi-di-lam/quyet-toan-thue-tncn",
        linkLabel: "Xem hướng dẫn quyết toán",
      },
      {
        when: "Từ 01/03/2027",
        title: "Một số luật lao động và bảo hiểm bắt đầu áp dụng",
        detail:
          "Từ ngày này, số ngày nghỉ lễ hưởng nguyên lương theo Điều 112 tăng lên, gồm thêm ngày 27/7 và ngày 24/11. Người lao động cũng được thông tin về tai nạn tại nơi làm việc theo luật mới. Trước ngày này, các quy định đó chưa áp dụng.",
        citation: `${CITATIONS.holiday2027}; ${CITATIONS.accidentReport2027}`,
        href: "/goc-nguoi-di-lam/tai-nan-lao-dong",
        linkLabel: "Xem hướng dẫn tai nạn lao động",
      },
    ],
  },
  {
    month: 4,
    name: "Tháng 4",
    items: [
      {
        when: "Chậm nhất ngày cuối tháng 4",
        title: "Cá nhân tự quyết toán thuế",
        detail:
          "Người tự quyết toán nộp hồ sơ chậm nhất ngày cuối cùng của tháng thứ 4 sau năm tính thuế. Với năm 2026, mốc luật định là 30/4/2027. Ngày này trùng ngày lễ, nên hạn được tính là ngày làm việc liền kề sau ngày nghỉ. Nên nộp trước 30/4.",
        citation: CITATIONS.pitSettlementDeadline,
        href: "/tinh-luong",
        linkLabel: "Mở máy tính để ước tính",
      },
    ],
  },
  {
    month: 5,
    name: "Tháng 5",
    items: [
      {
        when: "Nếu còn việc quyết toán",
        title: "Đối chiếu giấy báo thuế",
        detail:
          "Sau khi nộp hồ sơ, giữ biên nhận và đối chiếu số thuế phải nộp thêm hoặc được hoàn. Nếu hạn năm đó rơi vào ngày nghỉ, hạn là ngày làm việc liền kề sau ngày nghỉ.",
        citation: CITATIONS.pitSettlementDeadline,
        href: "/goc-nguoi-di-lam/quyet-toan-thue-tncn",
        linkLabel: "Xem lại các bước quyết toán",
      },
    ],
  },
  {
    month: 6,
    name: "Tháng 6",
    items: [
      {
        when: "Trước tháng 7",
        title: "Xem lương đóng bảo hiểm",
        detail:
          "Nếu lương cơ sở hoặc mức tham chiếu đổi, trần đóng bảo hiểm xã hội và bảo hiểm y tế đổi theo. Tính đến 31/12/2026 chưa có văn bản đổi lương cơ sở cho năm 2027. Hãy xem lại quá trình đóng nếu công ty điều chỉnh mức lương.",
        citation: `${CITATIONS.baseSalary}; ${CITATIONS.bhxhBhytCeiling}`,
        href: "/goc-nguoi-di-lam/xem-qua-trinh-dong-bhxh",
        linkLabel: "Xem cách đối chiếu quá trình đóng",
      },
    ],
  },
  {
    month: 7,
    name: "Tháng 7",
    items: [
      {
        when: "Khi có văn bản mới",
        title: "Lương cơ sở, nếu được điều chỉnh",
        detail:
          "Lương cơ sở hiện hành là 2.530.000 đồng/tháng từ 01/7/2026. Không có quy định bắt buộc lương cơ sở phải đổi vào mỗi ngày 01/7. Chỉ khi có nghị định mới thì mới đổi mức và trần đóng theo.",
        citation: CITATIONS.baseSalary,
        href: "/tinh-luong",
        linkLabel: "Tính lại lương nếu mức đóng đổi",
      },
    ],
  },
  {
    month: 8,
    name: "Tháng 8",
    items: [
      {
        when: "Trong năm",
        title: "Xem ngày phép còn lại",
        detail:
          "Làm đủ 12 tháng thì được nghỉ hằng năm. Luật cho nghỉ thành nhiều lần hoặc gộp tối đa 3 năm một lần. Đây là lúc nên hỏi công ty còn bao nhiêu ngày, không phải một hạn luật định phải nghỉ hết trong tháng 8.",
        citation: CITATIONS.labourLeave,
        href: "/goc-nguoi-di-lam/phep-nam",
        linkLabel: "Xem hướng dẫn phép năm",
      },
    ],
  },
  {
    month: 9,
    name: "Tháng 9",
    items: [
      {
        when: "Trước 30/9, từ năm luật mới có hiệu lực",
        title: "Lịch nghỉ lễ năm sau",
        detail:
          "Từ 01/03/2027, Bộ trưởng Bộ Nội vụ thông báo lịch nghỉ lễ, Tết của năm sau trước ngày 30/9. Khi có thông báo, đối chiếu với lịch làm việc của công ty.",
        citation: CITATIONS.holiday2027,
        href: "/goc-nguoi-di-lam/phep-nam",
        linkLabel: "Phân biệt phép năm và ngày lễ",
      },
    ],
  },
  {
    month: 10,
    name: "Tháng 10",
    items: [
      {
        when: "Khi đổi việc",
        title: "Xin xác nhận thời gian đóng bảo hiểm",
        detail:
          "Khi chấm dứt hợp đồng, hai bên thanh toán các khoản trong 14 ngày làm việc, một số trường hợp không quá 30 ngày. Nên xin xác nhận thời gian đã đóng bảo hiểm xã hội và bảo hiểm thất nghiệp.",
        citation: CITATIONS.labourEndPay,
        href: "/goc-nguoi-di-lam/nghi-viec-dung-luat",
        linkLabel: "Xem việc cần làm khi nghỉ",
      },
    ],
  },
  {
    month: 11,
    name: "Tháng 11",
    items: [
      {
        when: "Trước hạn 31/12",
        title: "Chuẩn bị đăng ký người phụ thuộc",
        detail:
          "Nếu trong năm có người phụ thuộc mới, chuẩn bị hồ sơ sớm. Hạn đăng ký là trước ngày 31/12 của năm tính thuế.",
        citation: CITATIONS.dependentRegister,
        href: "/goc-nguoi-di-lam/dang-ky-nguoi-phu-thuoc",
        linkLabel: "Xem hướng dẫn đăng ký",
      },
    ],
  },
  {
    month: 12,
    name: "Tháng 12",
    items: [
      {
        when: "Trước ngày 31/12",
        title: "Đăng ký người phụ thuộc",
        detail:
          "Đăng ký người phụ thuộc cùng hồ sơ chứng minh trước ngày 31/12 của năm tính thuế. Nếu thông tin không đổi, không phải đăng ký lại mỗi năm.",
        citation: CITATIONS.dependentRegister,
        href: "/goc-nguoi-di-lam/dang-ky-nguoi-phu-thuoc",
        linkLabel: "Xem hướng dẫn đăng ký",
      },
      {
        when: "Cuối năm",
        title: "Ngày phép chưa nghỉ khi sắp thôi việc",
        detail:
          "Nếu thôi việc hoặc mất việc mà chưa nghỉ hết phép, những ngày chưa nghỉ được thanh toán lương. Người vẫn đang làm thì hỏi công ty về số ngày còn lại.",
        citation: CITATIONS.labourLeave,
        href: "/goc-nguoi-di-lam/phep-nam",
        linkLabel: "Xem hướng dẫn phép năm",
      },
      {
        when: "Khi có nghị định mới",
        title: "Lương tối thiểu vùng năm sau",
        detail:
          "Lương tối thiểu vùng năm 2027 đã được ban hành và áp dụng từ 01/01/2027. Với các năm sau, chỉ ghi mức mới khi đã có nghị định. Đừng dựa vào tin đồn.",
        citation: CITATIONS.minWage2027,
        href: "/luong-toi-thieu",
        linkLabel: "Xem mức đang áp dụng",
      },
    ],
  },
];
