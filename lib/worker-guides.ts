import {
  CITATIONS,
  LEGAL_CHECKED_ON,
  MEDICAL_DEDUCTION_CAP_YEAR,
  TUITION_DEDUCTION_CAP_YEAR,
  WORKER_FIGURES,
} from "./legal";

export const GUIDE_GROUPS = [
  "Lương và thuế",
  "Bảo hiểm",
  "Quyền lợi khi làm việc",
  "Khi nghỉ việc",
  "Giấy tờ và ngân hàng",
] as const;

export type GuideGroup = (typeof GUIDE_GROUPS)[number];

export type WorkerGuide = {
  slug: string;
  group: GuideGroup;
  title: string;
  summary: string;
  appliesTo: string[];
  steps: string[];
  documents: string[];
  deadlines: string[];
  mistakes: string[];
  citations: string[];
  /** Video hướng dẫn riêng. Để trống thì trang hiện ô chờ; có mã thì phát video. */
  guideVideoId: string | null;
  relatedHref?: { href: string; label: string };
  officialLinks?: { href: string; label: string }[];
  note?: string;
};

export const WORKER_GUIDES: WorkerGuide[] = [
  {
    slug: "dang-ky-nguoi-phu-thuoc",
    group: "Lương và thuế",
    title: "Đăng ký người phụ thuộc",
    summary:
      "Nếu bạn đang nuôi con, bố mẹ hoặc người thân đủ điều kiện, việc đăng ký giúp được giảm trừ khi tính thuế thu nhập cá nhân.",
    appliesTo: [
      "Người có thu nhập từ tiền lương, tiền công và đã đăng ký thuế.",
      "Người muốn tính giảm trừ cho người phụ thuộc trong năm tính thuế.",
    ],
    steps: [
      "Xem người thân có thuộc nhóm được tính là người phụ thuộc hay không, và thu nhập của họ có vượt mức Bộ Tài chính quy định hay không.",
      "Chuẩn bị giấy tờ chứng minh quan hệ và điều kiện nuôi dưỡng.",
      "Đăng ký người phụ thuộc cùng hồ sơ chứng minh. Có thể làm qua nơi trả lương hoặc kênh điện tử của cơ quan thuế.",
      "Giữ bản sao hồ sơ. Nếu thông tin không đổi, đăng ký được dùng ổn định cho các năm sau.",
      "Khi quyết toán năm, đối chiếu xem giảm trừ đã được tính đủ tháng hay chưa.",
    ],
    documents: [
      "Giấy tờ tùy thân của người nộp thuế.",
      "Giấy tờ chứng minh quan hệ với người phụ thuộc, tùy từng trường hợp.",
      "Giấy tờ chứng minh điều kiện về tuổi, học tập, khả năng lao động hoặc thu nhập, nếu luật yêu cầu cho nhóm đó.",
    ],
    deadlines: [
      `Đăng ký cùng hồ sơ chứng minh ${WORKER_FIGURES.dependentRegisterBy}. Chữ trong nghị định là “trước ngày 31/12”, nên làm xong trước ngày đó.`,
      "Nếu chưa tính giảm trừ trong năm, vẫn được tính từ tháng phát sinh nghĩa vụ nuôi dưỡng khi quyết toán, theo điểm a khoản 2 Điều 48.",
    ],
    mistakes: [
      "Để hai người cùng đăng ký một người phụ thuộc trong cùng năm.",
      "Đăng ký khi người phụ thuộc có thu nhập vượt mức quy định.",
      "Nghĩ rằng đã khai miệng với công ty là đủ, trong khi chưa có hồ sơ chứng minh.",
    ],
    citations: [
      CITATIONS.dependentRegister,
      CITATIONS.dependentForm,
      CITATIONS.familyDeduction,
      CITATIONS.dependentIncome,
      "Nghị định 253/2026/NĐ-CP Điều 47 về đối tượng người phụ thuộc",
    ],
    guideVideoId: null,
    officialLinks: [
      { href: "https://www.gdt.gov.vn", label: "Cổng thông tin của cơ quan thuế" },
    ],
  },
  {
    slug: "quyet-toan-thue-tncn",
    group: "Lương và thuế",
    title: "Quyết toán thuế thu nhập cá nhân",
    summary:
      "Cuối năm hoặc đầu năm sau, bạn đối chiếu thuế đã tạm nộp với thuế phải nộp cả năm. Có người được công ty quyết toán thay, có người phải tự làm.",
    appliesTo: [
      "Cá nhân cư trú có thu nhập từ tiền lương, tiền công.",
      "Người có nhiều nơi trả lương, hoặc muốn tính khoản giảm trừ chỉ áp dụng khi tự quyết toán.",
    ],
    steps: [
      "Gom chứng từ lương, thuế đã khấu trừ và các khoản muốn giảm trừ.",
      "Xem mình thuộc trường hợp được ủy quyền cho nơi trả thu nhập quyết toán thay, hay phải tự quyết toán.",
      "Nếu tự quyết toán, nộp hồ sơ trên kênh điện tử của cơ quan thuế hoặc theo hướng dẫn của cơ quan thuế nơi quản lý.",
      "Đối chiếu số thuế phải nộp thêm hoặc được hoàn. Giữ biên nhận.",
      "Muốn ước tính trước, dùng máy tính trên trang này. Kết quả chỉ để tham khảo.",
    ],
    documents: [
      "Chứng từ khấu trừ thuế, nếu có.",
      "Hóa đơn, chứng từ y tế và học phí nếu muốn giảm trừ các khoản này.",
      "Giấy tờ người phụ thuộc nếu chưa đăng ký đủ trong năm.",
    ],
    deadlines: [
      `Tổ chức trả thu nhập nộp hồ sơ quyết toán chậm nhất ${WORKER_FIGURES.pitOrgDeadline}. Với năm 2026, mốc này là 31/3/2027.`,
      `Cá nhân tự quyết toán chậm nhất ${WORKER_FIGURES.pitPersonDeadline}. Với năm 2026, mốc luật định là 30/4/2027. Ngày này là ngày lễ, nên hạn được tính là ngày làm việc liền kề sau ngày nghỉ. Nên nộp sớm, đừng chờ sát hạn.`,
    ],
    mistakes: [
      "Vứt hóa đơn viện phí, học phí rồi mới nhớ ra khi quyết toán.",
      "Có hai nơi trả lương nhưng chỉ quyết toán một nơi.",
      `Nghĩ khoản y tế ${MEDICAL_DEDUCTION_CAP_YEAR.toLocaleString("vi-VN")} đồng và học phí ${TUITION_DEDUCTION_CAP_YEAR.toLocaleString("vi-VN")} đồng được trừ ngay trên lương tháng. Hai khoản này chỉ tính khi tự quyết toán năm.`,
    ],
    citations: [
      CITATIONS.pitSettlementDeadline,
      CITATIONS.pitSettlementForm,
      CITATIONS.medicalTuitionSettlement,
      CITATIONS.otherDeductions,
      CITATIONS.familyDeduction,
    ],
    guideVideoId: null,
    relatedHref: { href: "/tinh-luong", label: "Mở máy tính lương và quyết toán" },
    officialLinks: [
      { href: "https://www.gdt.gov.vn", label: "Cổng thông tin của cơ quan thuế" },
    ],
  },
  {
    slug: "xem-qua-trinh-dong-bhxh",
    group: "Bảo hiểm",
    title: "Xem quá trình đóng bảo hiểm xã hội",
    summary:
      "Quá trình đóng cho biết công ty đã đóng tháng nào và trên mức lương nào. Nên xem định kỳ, nhất là khi đổi việc.",
    appliesTo: [
      "Người đang hoặc đã tham gia bảo hiểm xã hội bắt buộc.",
      "Người thấy lương thực nhận khác với mức dùng để đóng bảo hiểm.",
    ],
    steps: [
      "Vào cổng hoặc ứng dụng chính thức của cơ quan bảo hiểm xã hội, hoặc hỏi cơ quan bảo hiểm xã hội nơi cư trú. Trang này không thay thế các kênh đó.",
      "Đối chiếu từng tháng: có đóng hay không, và mức lương làm căn cứ đóng.",
      "So với hợp đồng và phiếu lương. Căn cứ đóng gồm tiền lương tháng, phụ cấp lương và khoản bổ sung trả thường xuyên, ổn định theo thỏa thuận.",
      "Nếu thiếu tháng hoặc mức đóng thấp hơn thỏa thuận, hỏi công ty bằng văn bản và giữ phiếu lương.",
      "Khi nghỉ việc, xin xác nhận thời gian đã đóng.",
    ],
    documents: [
      "Giấy tờ tùy thân.",
      "Hợp đồng lao động và phiếu lương các tháng cần đối chiếu.",
      "Sổ hoặc mã số bảo hiểm xã hội, nếu đã được cấp.",
    ],
    deadlines: [
      "Không có một hạn chung để xem quá trình đóng. Nên xem khi nhận việc, khi đổi lương và trước khi nghỉ việc.",
    ],
    mistakes: [
      "Chỉ nhìn số tiền thực nhận mà không xem mức công ty dùng để đóng bảo hiểm.",
      "Đưa mật khẩu, mã xác thực cho người lạ để “xem hộ”.",
      "Để đến lúc làm hồ sơ hưu hoặc thất nghiệp mới phát hiện thiếu tháng.",
    ],
    citations: [
      "Luật Bảo hiểm xã hội 41/2024/QH15 điểm b khoản 1 Điều 31",
      CITATIONS.bhxhRates,
      CITATIONS.bhxhBhytCeiling,
    ],
    guideVideoId: null,
    officialLinks: [
      {
        href: "https://baohiemxahoi.gov.vn",
        label: "Cổng thông tin Bảo hiểm xã hội Việt Nam",
      },
    ],
  },
  {
    slug: "rut-bhxh-mot-lan",
    group: "Bảo hiểm",
    title: "Hưởng bảo hiểm xã hội một lần",
    summary:
      "Không phải ai nghỉ việc cũng được nhận bảo hiểm xã hội một lần. Luật chỉ mở một số trường hợp, và nhận một lần thì phần thời gian đó không còn để tính lương hưu.",
    appliesTo: [
      "Người đã dừng tham gia bảo hiểm xã hội và thuộc một trường hợp tại Điều 70 Luật Bảo hiểm xã hội 2024.",
      "Người đang cân nhắc giữa nhận một lần và giữ thời gian đóng để chờ lương hưu.",
    ],
    steps: [
      `Xem mình có thuộc một trong các trường hợp: đủ tuổi hưu nhưng chưa đủ ${WORKER_FIGURES.lumpSumPensionMinYears} năm đóng; ra nước ngoài định cư; mắc bệnh thuộc danh mục; suy giảm khả năng lao động từ ${WORKER_FIGURES.lumpSumDisabilityPercent}% trở lên; hoặc đã đóng trước ngày luật có hiệu lực, sau ${WORKER_FIGURES.lumpSumWaitMonths} tháng không đóng bắt buộc cũng không đóng tự nguyện, và chưa đủ ${WORKER_FIGURES.lumpSumMaxYearsIfWait} năm.`,
      "Hỏi cơ quan bảo hiểm xã hội để xác nhận điều kiện trước khi nộp hồ sơ.",
      "Nộp hồ sơ theo hướng dẫn của cơ quan bảo hiểm xã hội.",
      "Đọc kỹ quyết định về số năm được tính và số tiền.",
    ],
    documents: [
      "Giấy tờ tùy thân và sổ hoặc mã số bảo hiểm xã hội.",
      "Giấy tờ chứng minh trường hợp đề nghị, ví dụ giấy tờ định cư hoặc giấy tờ y tế theo danh mục.",
    ],
    deadlines: [
      `Trường hợp sau ${WORKER_FIGURES.lumpSumWaitMonths} tháng không tham gia bảo hiểm bắt buộc và không tham gia tự nguyện chỉ áp dụng với người có thời gian đóng trước ngày Luật Bảo hiểm xã hội 2024 có hiệu lực, và thời gian đóng chưa đủ ${WORKER_FIGURES.lumpSumMaxYearsIfWait} năm.`,
    ],
    mistakes: [
      "Nghĩ cứ nghỉ việc là được rút ngay.",
      "Rút một lần rồi sau này thiếu năm đóng để hưởng lương hưu.",
      "Nhờ người lạ làm hồ sơ và đưa giấy tờ gốc, mật khẩu.",
    ],
    citations: [
      CITATIONS.bhxhLumpSum,
      CITATIONS.bhxhLumpSumFile,
      CITATIONS.bhxhBookElectronic,
    ],
    guideVideoId: null,
    officialLinks: [
      {
        href: "https://baohiemxahoi.gov.vn",
        label: "Cổng thông tin Bảo hiểm xã hội Việt Nam",
      },
    ],
  },
  {
    slug: "tro-cap-that-nghiep",
    group: "Bảo hiểm",
    title: "Trợ cấp thất nghiệp",
    summary:
      "Khi mất việc đúng điều kiện, người đã đóng bảo hiểm thất nghiệp có thể được hưởng trợ cấp hằng tháng. Hồ sơ phải nộp trong thời hạn.",
    appliesTo: [
      "Người lao động đang đóng bảo hiểm thất nghiệp và chấm dứt hợp đồng theo quy định.",
      "Không áp dụng nếu người lao động đơn phương chấm dứt hợp đồng trái pháp luật, hoặc nghỉ việc khi đã đủ điều kiện hưởng lương hưu.",
    ],
    steps: [
      "Khi nghỉ việc, xin quyết định hoặc văn bản chấm dứt hợp đồng và xác nhận thời gian đóng bảo hiểm.",
      "Nộp hồ sơ tại tổ chức dịch vụ việc làm công nơi mình muốn nhận trợ cấp, hoặc nộp qua Cổng Dịch vụ công Quốc gia. Hồ sơ gồm đề nghị theo Mẫu số 10, giấy tờ chấm dứt hợp đồng và sổ bảo hiểm xã hội.",
      "Trong thời gian hưởng, thực hiện thông báo tìm việc theo hướng dẫn. Bỏ việc này có thể bị dừng chi trả.",
      "Đối chiếu mức hưởng trên quyết định với mức lương đã đóng.",
    ],
    documents: [
      "Đề nghị hưởng trợ cấp thất nghiệp theo Mẫu số 10 ban hành kèm theo Nghị định 374/2025/NĐ-CP.",
      "Giấy tờ xác nhận chấm dứt hợp đồng, ví dụ quyết định thôi việc.",
      "Sổ bảo hiểm xã hội.",
    ],
    deadlines: [
      `Nộp đủ hồ sơ trong ${WORKER_FIGURES.unemploymentFileMonths} tháng kể từ ngày chấm dứt hợp đồng.`,
      `Thời điểm hưởng là ngày làm việc thứ ${WORKER_FIGURES.unemploymentStartWorkingDay} kể từ ngày nộp đủ hồ sơ, nếu đủ điều kiện.`,
    ],
    mistakes: [
      "Nghỉ ngang, không báo trước, rồi vẫn nghĩ mình được hưởng.",
      `Để quá ${WORKER_FIGURES.unemploymentFileMonths} tháng mới nộp hồ sơ.`,
      "Quên thông báo tìm việc trong thời gian đang hưởng.",
    ],
    citations: [
      CITATIONS.unemploymentBenefit,
      "Nghị định 374/2025/NĐ-CP khoản 1 và khoản 2 Điều 14: hồ sơ gồm Mẫu số 10, giấy tờ chấm dứt hợp đồng và sổ bảo hiểm xã hội; nộp cho tổ chức dịch vụ việc làm công",
      `Mức hưởng hằng tháng bằng ${WORKER_FIGURES.unemploymentRate * 100}% bình quân tiền lương đóng bảo hiểm thất nghiệp của ${WORKER_FIGURES.unemploymentAvgMonths} tháng gần nhất, tối đa ${WORKER_FIGURES.unemploymentCapMultiple} lần lương tối thiểu vùng.`,
      CITATIONS.minWage2027,
      CITATIONS.bhxhBookElectronic,
    ],
    guideVideoId: null,
    officialLinks: [
      {
        href: "https://baohiemxahoi.gov.vn",
        label: "Cổng thông tin Bảo hiểm xã hội Việt Nam",
      },
    ],
  },
  {
    slug: "quyen-loi-bhyt",
    group: "Bảo hiểm",
    title: "Quyền lợi bảo hiểm y tế",
    summary:
      "Thẻ bảo hiểm y tế giúp giảm tiền khám, chữa bệnh trong phạm vi được hưởng. Thời gian tham gia liên tục ảnh hưởng tới mức được thanh toán.",
    appliesTo: [
      "Người đang có thẻ bảo hiểm y tế, kể cả người đi làm được công ty đóng.",
      "Người vừa nghỉ việc và muốn giữ thời gian tham gia liên tục.",
    ],
    steps: [
      "Kiểm tra thẻ còn hạn và thông tin trên thẻ khớp giấy tờ tùy thân.",
      "Khi đi khám, mang thẻ và giấy tờ theo yêu cầu của cơ sở khám, chữa bệnh.",
      "Nếu đổi việc, hỏi công ty mới về việc tiếp tục đóng để tránh đứt quãng dài.",
      "Giữ giấy tờ viện phí nếu sau này cần đối chiếu phần cùng chi trả.",
    ],
    documents: [
      "Thẻ bảo hiểm y tế hoặc thông tin thẻ trên ứng dụng chính thức.",
      "Giấy tờ tùy thân.",
    ],
    deadlines: [
      `Gián đoạn tham gia trong vòng ${WORKER_FIGURES.bhytGapDays} ngày vẫn được tính là liên tục khi xét mốc 5 năm. Gián đoạn dài hơn thì không được tính như vậy.`,
      `Người tham gia đủ ${WORKER_FIGURES.bhytContinuousYears} năm liên tục và có số tiền cùng chi trả trong năm lớn hơn ${WORKER_FIGURES.bhytCopayBaseMonths} tháng lương cơ sở thì được quỹ thanh toán 100% chi phí trong phạm vi được hưởng, theo điều kiện của nghị định.`,
    ],
    mistakes: [
      `Để thẻ hết hạn hoặc gián đoạn quá ${WORKER_FIGURES.bhytGapDays} ngày rồi mới đi làm lại thẻ.`,
      "Nghĩ mọi khoản viện phí đều được bảo hiểm trả hết.",
      "Đưa ảnh thẻ và giấy tờ cho người lạ trên mạng.",
    ],
    citations: [CITATIONS.bhytContinuous, CITATIONS.bhytRates],
    guideVideoId: null,
    officialLinks: [
      {
        href: "https://baohiemxahoi.gov.vn",
        label: "Cổng thông tin Bảo hiểm xã hội Việt Nam",
      },
    ],
  },
  {
    slug: "thu-viec",
    group: "Quyền lợi khi làm việc",
    title: "Thử việc",
    summary:
      "Thử việc có thời hạn tối đa và mức lương tối thiểu. Trong thời gian thử việc, mỗi bên được hủy thỏa thuận mà không cần báo trước.",
    appliesTo: [
      "Người mới vào làm và được thỏa thuận thử việc.",
      `Không áp dụng thử việc với hợp đồng lao động dưới ${WORKER_FIGURES.probationSkipUnderMonths} tháng.`,
    ],
    steps: [
      "Đọc hợp đồng: thời gian thử việc, công việc và lương thử việc.",
      `Đối chiếu thời hạn với loại công việc: không quá ${WORKER_FIGURES.probationCollegeDays} ngày nếu cần trình độ từ cao đẳng trở lên; không quá ${WORKER_FIGURES.probationMidDays} ngày nếu trung cấp, công nhân kỹ thuật, nhân viên nghiệp vụ; không quá ${WORKER_FIGURES.probationOtherWorkingDays} ngày làm việc với công việc khác. Người quản lý doanh nghiệp có mức riêng, không quá ${WORKER_FIGURES.probationManagerDays} ngày.`,
      `Lương thử việc do hai bên thỏa thuận nhưng ít nhất bằng ${Math.round(WORKER_FIGURES.probationPayMin * 100)}% mức lương của công việc đó.`,
      "Khi hết hạn, công ty phải báo kết quả. Đạt thì tiếp tục hợp đồng hoặc ký hợp đồng lao động.",
    ],
    documents: [
      "Hợp đồng thử việc hoặc hợp đồng lao động có nội dung thử việc.",
      "Phiếu lương tháng thử việc.",
    ],
    deadlines: [
      "Chỉ được thử việc một lần cho một công việc.",
      "Trong thời gian thử việc, mỗi bên được hủy thỏa thuận mà không cần báo trước và không phải bồi thường.",
    ],
    mistakes: [
      "Nhận việc nhiều tháng mà công ty vẫn gọi là thử việc.",
      `Chấp nhận lương thử việc thấp hơn ${Math.round(WORKER_FIGURES.probationPayMin * 100)}% lương của công việc đó.`,
      "Nghỉ ngang rồi nghĩ mình vẫn phải bồi thường như khi đã ký hợp đồng chính thức. Trong thử việc, luật cho mỗi bên hủy mà không phải bồi thường.",
    ],
    citations: [CITATIONS.labourProbation],
    guideVideoId: null,
  },
  {
    slug: "phep-nam",
    group: "Quyền lợi khi làm việc",
    title: "Phép năm",
    summary:
      `Làm đủ 12 tháng thì được nghỉ hằng năm hưởng nguyên lương. Khi thôi việc mà chưa nghỉ hết, những ngày còn lại được trả lương.`,
    appliesTo: [
      "Người lao động làm việc theo hợp đồng lao động.",
      "Người sắp nghỉ việc và còn ngày phép chưa dùng.",
    ],
    steps: [
      `Xem hợp đồng và nội quy về số ngày phép. Mức luật định với điều kiện bình thường là ${WORKER_FIGURES.annualLeaveDays} ngày làm việc khi làm đủ 12 tháng.`,
      "Làm chưa đủ 12 tháng thì số ngày nghỉ tính theo tỷ lệ số tháng đã làm.",
      `Cứ đủ ${WORKER_FIGURES.leaveBonusEveryYears} năm làm việc cho một người sử dụng lao động thì được thêm ${WORKER_FIGURES.leaveBonusDays} ngày.`,
      "Khi thôi việc, đề nghị thanh toán lương cho những ngày phép chưa nghỉ.",
    ],
    documents: [
      "Hợp đồng lao động.",
      "Bảng theo dõi ngày phép hoặc xác nhận của công ty.",
    ],
    deadlines: [
      `Luật cho phép thỏa thuận nghỉ thành nhiều lần hoặc nghỉ gộp tối đa ${WORKER_FIGURES.leaveCombineMaxYears} năm một lần. Không có một ngày cuối năm bắt buộc mọi người phải nghỉ hết phép.`,
      "Khi thôi việc hoặc mất việc, ngày phép chưa nghỉ được thanh toán cùng các khoản khi chấm dứt hợp đồng.",
    ],
    mistakes: [
      "Nghĩ ngày phép chưa nghỉ tự mất khi sang năm mới, mà không hỏi công ty về cách tính.",
      "Nghỉ việc mà không đòi thanh toán ngày phép còn lại.",
      "Nhầm phép năm với ngày nghỉ lễ.",
    ],
    citations: [CITATIONS.labourLeave, CITATIONS.labourEndPay],
    guideVideoId: null,
  },
  {
    slug: "tang-ca",
    group: "Quyền lợi khi làm việc",
    title: "Làm thêm giờ",
    summary:
      "Làm thêm giờ phải được trả cao hơn giờ bình thường. Mức tối thiểu khác nhau giữa ngày thường, ngày nghỉ hằng tuần và ngày lễ.",
    appliesTo: [
      "Người lao động được yêu cầu hoặc thỏa thuận làm thêm ngoài giờ bình thường.",
      "Người thấy phiếu lương ghi tiền làm thêm thấp hơn mức luật định.",
    ],
    steps: [
      "Ghi lại ngày, giờ làm thêm và loại ngày: ngày thường, ngày nghỉ hằng tuần hay ngày lễ.",
      `Đối chiếu phiếu lương với mức tối thiểu: ngày thường ít nhất ${Math.round(WORKER_FIGURES.overtimeWeekday * 100)}%, ngày nghỉ hằng tuần ít nhất ${Math.round(WORKER_FIGURES.overtimeWeeklyRest * 100)}%, ngày lễ ít nhất ${Math.round(WORKER_FIGURES.overtimeHoliday * 100)}%. Với người hưởng lương ngày, mức ${Math.round(WORKER_FIGURES.overtimeHoliday * 100)}% chưa kể tiền lương ngày lễ.`,
      `Làm việc ban đêm được trả thêm ít nhất ${Math.round(WORKER_FIGURES.overtimeNightExtra * 100)}%. Làm thêm vào ban đêm còn được cộng thêm ${Math.round(WORKER_FIGURES.overtimeNightOtExtra * 100)}% theo Điều 98.`,
      "Nếu bị cắt tiền làm thêm để bù khoản khác, hỏi lại bằng văn bản và giữ phiếu lương.",
    ],
    documents: [
      "Phiếu lương.",
      "Bảng chấm công hoặc tin nhắn phân công làm thêm, nếu có.",
    ],
    deadlines: [
      `Tiền làm thêm được trả cùng kỳ lương. Nếu chậm trả lương từ ${WORKER_FIGURES.latePayInterestFromDays} ngày trở lên, xem thêm hướng dẫn về chậm lương.`,
    ],
    mistakes: [
      "Nhận tiền làm thêm bằng đúng lương giờ bình thường.",
      "Không giữ bảng công khi công ty trả thiếu.",
      "Nhầm tiền làm thêm ngày lễ với tiền lương của chính ngày lễ.",
    ],
    citations: [CITATIONS.labourOvertime, CITATIONS.labourLatePay],
    guideVideoId: null,
  },
  {
    slug: "cong-ty-cham-tra-luong",
    group: "Quyền lợi khi làm việc",
    title: "Công ty chậm trả lương",
    summary:
      `Lương phải trả đúng kỳ. Nếu chậm từ ${WORKER_FIGURES.latePayInterestFromDays} ngày trở lên, người lao động được đền bù ít nhất bằng tiền lãi theo mức luật định.`,
    appliesTo: [
      "Người lao động chưa được trả lương đúng thời hạn đã thỏa thuận.",
      "Người đang cân nhắc nghỉ việc vì công ty không trả đủ lương hoặc trả không đúng hạn.",
    ],
    steps: [
      "Ghi lại ngày đáng lẽ được trả lương, số tiền còn thiếu và các lần đã hỏi công ty.",
      "Hỏi công ty bằng văn bản hoặc tin nhắn có lưu lại.",
      `Nếu chậm từ ${WORKER_FIGURES.latePayInterestFromDays} ngày trở lên, đề nghị khoản đền bù ít nhất bằng tiền lãi theo khoản 4 Điều 97.`,
      "Nếu không được trả đủ lương hoặc trả không đúng thời hạn, người lao động có quyền đơn phương chấm dứt hợp đồng mà không cần báo trước, trừ trường hợp bất khả kháng theo khoản 4 Điều 97.",
      "Nếu công ty vẫn không trả, mang hợp đồng, phiếu lương và tin nhắn đến cơ quan quản lý lao động hoặc hòa giải, khởi kiện theo hướng dẫn của cơ quan đó.",
    ],
    documents: [
      "Hợp đồng lao động và phiếu lương.",
      "Sao kê hoặc tin nhắn chứng minh đã đến kỳ trả lương.",
    ],
    deadlines: [
      `Vì bất khả kháng, sau khi đã tìm mọi biện pháp, công ty không được chậm quá ${WORKER_FIGURES.latePayForceMajeureDays} ngày.`,
      `Chậm từ ${WORKER_FIGURES.latePayInterestFromDays} ngày trở lên thì phải đền bù ít nhất bằng tiền lãi của số tiền trả chậm.`,
    ],
    mistakes: [
      "Chỉ nhắc miệng, không giữ bằng chứng.",
      "Nghỉ việc rồi không đòi phần lương còn thiếu.",
      "Ký giấy đã nhận đủ lương khi thực tế chưa nhận.",
    ],
    citations: [CITATIONS.labourLatePay, CITATIONS.labourNotice],
    guideVideoId: null,
  },
  {
    slug: "thuong-tet-thang-13",
    group: "Quyền lợi khi làm việc",
    title: "Thưởng Tết và lương tháng 13",
    summary:
      "Luật không bắt mọi công ty phải thưởng Tết. Nếu hợp đồng, thỏa ước hoặc quy chế thưởng đã ghi thì công ty phải thực hiện.",
    appliesTo: [
      "Người lao động muốn biết mình có được thưởng hay không.",
      "Người nghỉ việc trước Tết và lo bị mất khoản đã được hứa.",
    ],
    steps: [
      "Đọc hợp đồng, thỏa ước lao động tập thể và quy chế thưởng của công ty.",
      "Nếu các văn bản đó có ghi thưởng hoặc lương tháng 13, đối chiếu điều kiện được nhận.",
      "Nếu không có thỏa thuận, việc thưởng là do công ty quyết định trên cơ sở kết quả sản xuất, kinh doanh và mức độ hoàn thành công việc.",
      "Khi nhận thưởng, xem phiếu chi và khoản thuế nếu có khấu trừ.",
    ],
    documents: [
      "Hợp đồng lao động.",
      "Quy chế thưởng hoặc thông báo thưởng, nếu công ty đã ban hành.",
    ],
    deadlines: [
      "Không có một ngày luật định bắt mọi công ty phải chi thưởng Tết. Hạn cụ thể, nếu có, nằm trong thỏa thuận hoặc quy chế của công ty.",
    ],
    mistakes: [
      "Nghĩ luật bắt buộc mọi công ty phải trả tháng 13.",
      "Nghỉ việc mà không đọc điều kiện thưởng trong hợp đồng.",
      "Nhầm tiền thưởng với tiền lương tháng cuối.",
    ],
    citations: [CITATIONS.labourBonus],
    guideVideoId: null,
  },
  {
    slug: "nghi-viec-dung-luat",
    group: "Khi nghỉ việc",
    title: "Nghỉ việc đúng luật và thời hạn báo trước",
    summary:
      "Muốn nghỉ, người lao động thường phải báo trước. Số ngày tùy loại hợp đồng. Có một số trường hợp được nghỉ mà không cần báo trước.",
    appliesTo: [
      "Người lao động muốn đơn phương chấm dứt hợp đồng.",
      "Người cần biết khi nào được nghỉ ngay.",
    ],
    steps: [
      "Xem hợp đồng thuộc loại nào: không xác định thời hạn, từ 12 đến 36 tháng, hay dưới 12 tháng.",
      `Báo trước ít nhất ${WORKER_FIGURES.noticeIndefiniteDays} ngày, ${WORKER_FIGURES.noticeFixedDays} ngày hoặc ${WORKER_FIGURES.noticeShortWorkingDays} ngày làm việc, tương ứng với ba loại hợp đồng trên.`,
      "Gửi thông báo bằng cách có thể lưu lại.",
      `Khi nghỉ, đề nghị thanh toán lương, ngày phép chưa nghỉ và các khoản còn lại. Thời hạn thanh toán thường là ${WORKER_FIGURES.endContractPayWorkingDays} ngày làm việc, một số trường hợp không quá ${WORKER_FIGURES.endContractPayMaxDays} ngày.`,
      "Xin xác nhận thời gian đóng bảo hiểm xã hội và bảo hiểm thất nghiệp.",
    ],
    documents: [
      "Hợp đồng lao động.",
      "Thông báo nghỉ việc.",
      "Phiếu lương các tháng gần nhất.",
    ],
    deadlines: [
      `Báo trước ít nhất ${WORKER_FIGURES.noticeIndefiniteDays} ngày với hợp đồng không xác định thời hạn; ít nhất ${WORKER_FIGURES.noticeFixedDays} ngày với hợp đồng từ 12 đến 36 tháng; ít nhất ${WORKER_FIGURES.noticeShortWorkingDays} ngày làm việc với hợp đồng dưới 12 tháng.`,
      "Được nghỉ không cần báo trước trong các trường hợp khoản 2 Điều 35, trong đó có việc không được trả đủ lương hoặc trả lương không đúng thời hạn, trừ trường hợp bất khả kháng.",
    ],
    mistakes: [
      "Nghỉ ngang khi không thuộc trường hợp được miễn báo trước.",
      "Không xin giấy xác nhận thời gian đóng bảo hiểm.",
      "Ký đơn “tự nguyện thôi việc” khi thực tế bị ép, rồi mất căn cứ để đòi quyền lợi.",
    ],
    citations: [
      CITATIONS.labourNotice,
      CITATIONS.labourEndPay,
      CITATIONS.labourLeave,
      CITATIONS.labourSeverance,
    ],
    guideVideoId: null,
  },
  {
    slug: "sa-thai-ep-nghi-trai-luat",
    group: "Khi nghỉ việc",
    title: "Bị sa thải hoặc bị ép nghỉ trái luật",
    summary:
      `Nếu công ty đơn phương chấm dứt hợp đồng trái luật, người lao động có các quyền tại Điều 41, gồm được nhận lại làm việc và được trả thêm ít nhất ${WORKER_FIGURES.wrongfulEndMinMonths} tháng lương.`,
    appliesTo: [
      "Người bị cho nghỉ mà không đúng căn cứ, trình tự luật định.",
      "Người bị ép ký đơn thôi việc và muốn giữ bằng chứng.",
    ],
    steps: [
      "Giữ quyết định cho nghỉ, tin nhắn, email và hợp đồng. Đừng ký giấy khi chưa đọc.",
      "Hỏi công ty bằng văn bản về lý do và căn cứ chấm dứt hợp đồng.",
      "Nếu cho rằng việc cho nghỉ là trái luật, liên hệ tổ chức đại diện người lao động, hòa giải viên lao động hoặc cơ quan quản lý lao động.",
      `Theo Điều 41, nếu đơn phương chấm dứt trái luật, công ty phải nhận người lao động trở lại, trả lương và đóng bảo hiểm những ngày không được làm việc, và trả thêm ít nhất ${WORKER_FIGURES.wrongfulEndMinMonths} tháng tiền lương theo hợp đồng.`,
    ],
    documents: [
      "Hợp đồng lao động và quyết định hoặc thông báo chấm dứt.",
      "Phiếu lương, tin nhắn, email liên quan.",
    ],
    deadlines: [
      "Thời hiệu khởi kiện tranh chấp lao động có quy định riêng. Nếu bị cho nghỉ, nên hỏi cơ quan lao động sớm, đừng để quá lâu.",
    ],
    mistakes: [
      "Ký đơn tự nguyện nghỉ khi bị ép.",
      "Chỉ nói miệng, không giữ quyết định cho nghỉ.",
      "Nhầm trợ cấp thôi việc với khoản bồi thường khi công ty cho nghỉ trái luật.",
    ],
    citations: [CITATIONS.labourWrongfulEnd, CITATIONS.labourSeverance],
    guideVideoId: null,
    note: "Trang này không tính sẵn số tiền bồi thường cho từng người, vì còn tùy việc người lao động có muốn trở lại làm việc hay không và các khoản đã nhận.",
  },
  {
    slug: "tai-nan-lao-dong",
    group: "Khi nghỉ việc",
    title: "Tai nạn lao động",
    summary:
      "Khi xảy ra tai nạn tại nơi làm việc, việc cần làm ngay là cấp cứu, giữ giấy tờ và báo cho người có trách nhiệm. Từ 01/03/2027, luật bổ sung quyền của người lao động được tự thông tin về vụ tai nạn.",
    appliesTo: [
      "Người bị tai nạn tại nơi làm việc, hoặc người thân đang giúp làm thủ tục.",
      "Người làm theo hợp đồng lao động và người làm không theo hợp đồng, với nơi nhận tin khác nhau từ 01/03/2027.",
    ],
    steps: [
      "Đưa người bị nạn đi cấp cứu. Giữ giấy tờ khám, chữa bệnh.",
      "Báo cho người sử dụng lao động và lưu lại việc đã báo.",
      "Chụp hoặc giữ biên bản, giấy ra viện, hóa đơn và tin nhắn liên quan.",
      "Từ 01/03/2027, người làm theo hợp đồng được thông tin về vụ tai nạn tại nơi làm việc với cơ quan nhà nước có thẩm quyền hoặc tổ chức công đoàn. Người làm không theo hợp đồng thì thông tin với Ủy ban nhân dân cấp xã hoặc Công an cấp xã.",
      "Hỏi cơ quan bảo hiểm xã hội về chế độ tai nạn lao động nếu thuộc đối tượng tham gia.",
    ],
    documents: [
      "Giấy tờ tùy thân.",
      "Giấy tờ khám, chữa bệnh và hóa đơn.",
      "Hợp đồng lao động, nếu có.",
    ],
    deadlines: [
      "Việc cấp cứu và báo tin nên làm ngay khi xảy ra tai nạn.",
      "Quyền tự thông tin theo Luật 57/2026/QH16 áp dụng từ 01/03/2027, chưa áp dụng trước ngày đó.",
    ],
    mistakes: [
      "Không giữ giấy tờ bệnh viện.",
      "Im lặng vì sợ mất việc. Từ 01/03/2027, luật nghiêm cấm đe dọa, cản trở việc khai báo tai nạn lao động.",
      "Nhờ người lạ làm hồ sơ và giao giấy tờ gốc.",
    ],
    citations: [CITATIONS.accidentReport2027],
    guideVideoId: null,
    note: "Các bước cấp cứu và giữ giấy tờ là việc nên làm ngay. Quyền tự báo chỉ ghi theo luật có hiệu lực từ 01/03/2027.",
  },
  {
    slug: "doi-can-cuoc-het-han",
    group: "Giấy tờ và ngân hàng",
    title: "Đổi thẻ căn cước khi đến tuổi cấp đổi",
    summary:
      `Thẻ căn cước phải cấp đổi khi đủ ${WORKER_FIGURES.idRenewAges.join(", ")} tuổi. Nếu giấy tờ hết hiệu lực, ngân hàng phải tạm dừng giao dịch thanh toán và rút tiền cho đến khi khách cập nhật.`,
    appliesTo: [
      "Công dân đã được cấp thẻ căn cước và sắp hoặc đã đến tuổi cấp đổi.",
      "Người có tài khoản ngân hàng và nhận được thông báo giấy tờ sắp hết hiệu lực.",
    ],
    steps: [
      `Xem tuổi của mình có trùng mốc ${WORKER_FIGURES.idRenewAges.join(", ")} hay không. Thẻ cấp, cấp đổi hoặc cấp lại trong ${WORKER_FIGURES.idRenewGraceYears} năm trước tuổi cấp đổi thì có giá trị đến tuổi cấp đổi tiếp theo.`,
      "Làm thủ tục cấp đổi tại Công an cấp xã, Bộ phận một cửa cấp xã, hoặc cơ quan quản lý căn cước cấp tỉnh. Có thể đặt lịch qua Cổng Dịch vụ công Quốc gia hoặc ứng dụng định danh quốc gia.",
      "Sau khi có thẻ mới, cập nhật với ngân hàng trên ứng dụng chính thức hoặc tại quầy. Chỉ làm trên kênh chính thức.",
      "Không bấm đường dẫn lạ yêu cầu “cập nhật căn cước”, và không đưa mã xác thực cho người gọi đến.",
    ],
    documents: [
      "Thẻ căn cước hiện có.",
      "Giấy tờ ngân hàng yêu cầu khi cập nhật, theo hướng dẫn của chính ngân hàng đó.",
    ],
    deadlines: [
      `Ngân hàng phải báo cho khách ít nhất ${WORKER_FIGURES.bankIdNoticeDays} ngày trước ngày giấy tờ tùy thân hết hiệu lực.`,
      "Khi giấy tờ hết hiệu lực, ngân hàng tạm dừng giao dịch thanh toán và rút tiền trên tài khoản thanh toán.",
    ],
    mistakes: [
      "Đổi thẻ xong nhưng chưa cập nhật với ngân hàng.",
      "Làm theo tin nhắn giả mạo ngân hàng.",
      "Nghĩ tiền trong tài khoản mất khi giao dịch bị tạm dừng. Thông tư nói tạm dừng giao dịch, không nói tiền bị xóa.",
    ],
    citations: [
      CITATIONS.idCardRenew,
      CITATIONS.bankIdExpiry,
      CITATIONS.idCardRenewPlace,
    ],
    guideVideoId: null,
    officialLinks: [
      {
        href: "https://dichvucong.gov.vn",
        label: "Cổng Dịch vụ công Quốc gia",
      },
    ],
  },
  {
    slug: "tra-no-xau-cic",
    group: "Giấy tờ và ngân hàng",
    title: "Tra thông tin tín dụng và nợ xấu",
    summary:
      "Bạn được xem thông tin tín dụng của chính mình. Nợ xấu là thông tin tiêu cực, và thông tin tiêu cực chỉ được cung cấp trong thời hạn luật định.",
    appliesTo: [
      "Người từng vay, dùng thẻ tín dụng, hoặc muốn biết mình có bị ghi nợ xấu hay không.",
      "Người bị đòi một khoản vay mình không hề ký.",
    ],
    steps: [
      "Tra trên kênh chính thức của Trung tâm Thông tin tín dụng Quốc gia Việt Nam. Trang này không tra hộ và không nhận số căn cước.",
      "Đọc nhóm nợ và khoản vay đang ghi. Nếu thấy khoản mình không vay, lưu kết quả và hỏi lại tổ chức tín dụng đã báo tin.",
      "Nếu thông tin sai, yêu cầu tổ chức tín dụng kiểm tra và điều chỉnh theo hướng dẫn của họ và của CIC.",
      "Không trả tiền cho người lạ hứa “xóa nợ xấu”.",
    ],
    documents: [
      "Giấy tờ tùy thân theo yêu cầu của kênh tra cứu chính thức.",
    ],
    deadlines: [
      `Khách hàng vay được khai thác miễn phí thông tin tín dụng của chính mình ${WORKER_FIGURES.cicFreeLookupsPerYear} lần trong một năm.`,
      `Thông tin tiêu cực chỉ được cung cấp tối đa ${WORKER_FIGURES.cicNegativeYears} năm kể từ ngày kết thúc thông tin tiêu cực đó, trừ trường hợp phục vụ cơ quan quản lý nhà nước.`,
    ],
    mistakes: [
      "Nhờ trang lạ tra cứu và gửi ảnh căn cước.",
      "Nghĩ nợ xấu dưới một mức tiền thì không bị lưu. Quy định cũ theo hướng đó không còn là căn cứ để dựa vào.",
      "Nhận nợ hoặc chuyển tiền khi bị đòi một khoản vay không rõ nguồn gốc.",
    ],
    citations: [CITATIONS.cicLookup],
    guideVideoId: null,
    officialLinks: [
      { href: "https://cic.gov.vn", label: "Trang của Trung tâm Thông tin tín dụng Quốc gia" },
    ],
  },
  {
    slug: "doi-lai-coc-thue-tro",
    group: "Giấy tờ và ngân hàng",
    title: "Đòi lại tiền cọc thuê trọ",
    summary:
      "Tiền cọc để bảo đảm việc giao kết hoặc thực hiện hợp đồng. Khi trả phòng, cần đối chiếu hợp đồng xem khoản nào được trừ và khoản nào phải trả lại.",
    appliesTo: [
      "Người thuê nhà, thuê trọ đã đặt cọc.",
      "Người đã trả phòng nhưng chưa nhận lại tiền cọc.",
    ],
    steps: [
      "Đọc hợp đồng thuê và giấy nhận cọc: số tiền, điều kiện trả lại, khoản được trừ.",
      "Khi trả phòng, chụp hiện trạng phòng và lập biên bản bàn giao nếu có thể.",
      "Đề nghị chủ nhà trả cọc bằng tin nhắn hoặc văn bản, ghi rõ số tiền và hạn trả.",
      "Nếu chủ nhà giữ cọc mà không có căn cứ trong thỏa thuận, mang hợp đồng, giấy nhận tiền và ảnh hiện trạng đến hòa giải hoặc khởi kiện theo hướng dẫn của cơ quan có thẩm quyền.",
    ],
    documents: [
      "Hợp đồng thuê. Hợp đồng về nhà ở phải lập thành văn bản.",
      "Giấy nhận cọc, sao kê hoặc tin nhắn chuyển tiền.",
      "Ảnh hiện trạng phòng và biên bản bàn giao, nếu có.",
    ],
    deadlines: [
      `Bên đơn phương chấm dứt hợp đồng thuê nhà ở phải báo trước ít nhất ${WORKER_FIGURES.housingNoticeDays} ngày, trừ khi các bên có thỏa thuận khác.`,
      "Không có một hạn chung buộc chủ nhà phải trả cọc trong bao nhiêu ngày nếu hợp đồng không ghi. Nên ghi hạn trong tin nhắn đòi tiền.",
    ],
    mistakes: [
      "Đưa cọc mà không có giấy nhận tiền hoặc tin nhắn xác nhận.",
      "Trả phòng mà không chụp hiện trạng.",
      "Chấp nhận bị trừ tiền cho hao mòn tự nhiên mà không đối chiếu hợp đồng và luật.",
    ],
    citations: [
      CITATIONS.depositCivil,
      CITATIONS.housingLease,
      "Bộ luật Dân sự 91/2015/QH13 Điều 479 và Điều 482 về nghĩa vụ của bên thuê",
    ],
    guideVideoId: null,
  },
];

export function guideBySlug(slug: string): WorkerGuide | undefined {
  return WORKER_GUIDES.find((g) => g.slug === slug);
}

export function guidesByGroup(group: GuideGroup): WorkerGuide[] {
  return WORKER_GUIDES.filter((g) => g.group === group);
}

export const GUIDE_UPDATED_ON = LEGAL_CHECKED_ON;
