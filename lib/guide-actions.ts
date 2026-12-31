import { WORKER_FIGURES } from "./legal";

/** Việc cụ thể bên cạnh từng bước. Số dòng phải khớp số bước của bài. */
export const GUIDE_ACTIONS: Record<string, string[]> = {
  "dang-ky-nguoi-phu-thuoc": [
    "Ghi tên người thân, quan hệ với bạn, và thu nhập tháng của họ nếu có.",
    "Xếp giấy tờ thành một tập: giấy tờ của bạn, giấy tờ chứng minh quan hệ, giấy tờ điều kiện.",
    "Nếu làm trên mạng, mở đúng cổng của cơ quan thuế, chọn mục đăng ký người phụ thuộc, điền họ tên và quan hệ, rồi đính kèm hồ sơ. Nếu nhờ công ty, đưa tập hồ sơ cho người phụ trách lương.",
    "Chụp hoặc photo bộ hồ sơ đã nộp và cất cùng phiếu lương.",
    "Khi có giấy quyết toán, dò dòng giảm trừ người phụ thuộc xem đã đủ tháng nuôi dưỡng chưa.",
  ],
  "quyet-toan-thue-tncn": [
    "Gom chứng từ khấu trừ thuế, hóa đơn viện phí và học phí vào một túi.",
    "Đánh dấu: chỉ một nơi trả lương và đang làm ở đó thì hỏi công ty quyết toán thay; nhiều nơi thì tự làm.",
    "Nếu tự làm, mở cổng thuế, chọn quyết toán thuế thu nhập cá nhân, điền số liệu theo chứng từ, rồi gửi.",
    "Lưu biên nhận. Nếu phải nộp thêm thì nộp đúng số trên thông báo.",
    "Muốn ước tính trước, mở máy tính trên trang này và nhập lương cả năm. Kết quả chỉ để tham khảo.",
  ],
  "xem-qua-trinh-dong-bhxh": [
    "Mở cổng hoặc ứng dụng chính thức của bảo hiểm xã hội. Không đưa mật khẩu cho người khác.",
    "Chọn phần quá trình tham gia, xem từng tháng đã đóng và mức lương đóng.",
    "Đặt phiếu lương cạnh màn hình, đánh dấu tháng nào lệch.",
    "Nhắn công ty bằng tin nhắn: tháng nào thiếu, mức nào lệch, và xin giải thích.",
    "Khi nghỉ việc, xin giấy xác nhận thời gian đã đóng trước khi rời công ty.",
  ],
  "rut-bhxh-mot-lan": [
    "Đánh dấu trường hợp của bạn trong danh sách điều kiện. Nếu không khớp dòng nào, chưa nộp.",
    "Mang sổ bảo hiểm đến cơ quan bảo hiểm xã hội và hỏi đúng trường hợp của bạn.",
    "Nộp hồ sơ tại nơi cơ quan bảo hiểm xã hội hướng dẫn. Giữ giấy hẹn.",
    "Đọc quyết định: số năm được tính và số tiền. Chỗ nào không hiểu thì hỏi lại trước khi nhận.",
  ],
  "tro-cap-that-nghiep": [
    "Khi nghỉ, xin giấy chấm dứt hợp đồng và giấy xác nhận đã đóng bảo hiểm.",
    `Trong ${WORKER_FIGURES.unemploymentFileMonths} tháng, mang giấy tờ đến nơi tiếp nhận hồ sơ thất nghiệp và nộp đủ.`,
    "Mỗi tháng, làm thông báo tìm việc đúng hướng dẫn trên giấy hẹn.",
    "Khi có quyết định, đối chiếu mức hưởng với lương đã đóng 6 tháng gần nhất.",
  ],
  "quyen-loi-bhyt": [
    "Xem thẻ còn hạn và họ tên khớp giấy tờ tùy thân.",
    "Khi đi khám, đưa thẻ và giấy tờ tùy thân tại quầy tiếp nhận.",
    "Nếu đổi việc, hỏi công ty mới ngày bắt đầu đóng lại để không bị đứt quá thời hạn gián đoạn luật định.",
    "Giữ hóa đơn viện phí trong một túi, phòng khi cần đối chiếu.",
  ],
  "thu-viec": [
    "Đọc hợp đồng: số ngày thử việc, tên công việc, và số lương thử việc.",
    `Đối chiếu số ngày với loại việc: ${WORKER_FIGURES.probationCollegeDays}, ${WORKER_FIGURES.probationMidDays} hoặc ${WORKER_FIGURES.probationOtherWorkingDays} ngày làm việc, hoặc mức riêng của người quản lý.`,
    `Tính ${Math.round(WORKER_FIGURES.probationPayMin * 100)}% lương của công việc đó. Lương thử việc không được thấp hơn mức này.`,
    "Khi hết hạn, xin thông báo kết quả bằng giấy hoặc tin nhắn.",
  ],
  "phep-nam": [
    "Mở hợp đồng và nội quy, ghi số ngày phép được hưởng.",
    "Nếu làm chưa đủ 12 tháng, lấy số ngày phép nhân với số tháng đã làm rồi chia 12.",
    "Nếu đã làm đủ mỗi 5 năm cho cùng công ty, cộng thêm 1 ngày.",
    "Khi xin nghỉ việc, ghi vào đơn: còn bao nhiêu ngày phép chưa nghỉ, đề nghị thanh toán.",
  ],
  "tang-ca": [
    "Ghi sổ: ngày, giờ bắt đầu, giờ kết thúc, và hôm đó là ngày thường, ngày nghỉ hay ngày lễ.",
    `Trên phiếu lương, tìm dòng làm thêm và so với mức ${Math.round(WORKER_FIGURES.overtimeWeekday * 100)}%, ${Math.round(WORKER_FIGURES.overtimeWeeklyRest * 100)}% hoặc ${Math.round(WORKER_FIGURES.overtimeHoliday * 100)}%.`,
    "Nếu có làm đêm, kiểm tra đã cộng thêm phần làm đêm chưa.",
    "Nếu bị cắt tiền làm thêm, nhắn công ty và giữ phiếu lương tháng đó.",
  ],
  "cong-ty-cham-tra-luong": [
    "Ghi ngày đáng lẽ nhận lương và số tiền còn thiếu.",
    "Nhắn công ty, ghi rõ tháng lương và số tiền. Giữ tin nhắn.",
    `Nếu đã chậm từ ${WORKER_FIGURES.latePayInterestFromDays} ngày, nhắn thêm: đề nghị trả lương và khoản đền bù theo luật.`,
    "Nếu vẫn không được trả, bạn có thể nghỉ mà không cần báo trước, trừ trường hợp bất khả kháng.",
    "Mang hợp đồng, phiếu lương và tin nhắn đến cơ quan lao động nếu công ty vẫn không trả.",
  ],
  "thuong-tet-thang-13": [
    "Mở hợp đồng và quy chế thưởng, tìm chữ thưởng hoặc tháng 13.",
    "Nếu có ghi, đọc điều kiện: còn làm việc đến ngày nào thì được nhận.",
    "Nếu không có thỏa thuận, hỏi công ty bằng tin nhắn xem năm nay có thưởng không.",
    "Khi nhận tiền, xem phiếu chi và khoản thuế bị trừ nếu có.",
  ],
  "nghi-viec-dung-luat": [
    "Xem hợp đồng thuộc loại không xác định thời hạn, từ 12 đến 36 tháng, hay dưới 12 tháng.",
    `Ghi ngày báo trước: ${WORKER_FIGURES.noticeIndefiniteDays} ngày, ${WORKER_FIGURES.noticeFixedDays} ngày, hoặc ${WORKER_FIGURES.noticeShortWorkingDays} ngày làm việc.`,
    "Gửi thông báo nghỉ việc và giữ bản chụp.",
    "Ngày nghỉ, đề nghị thanh toán lương và ngày phép còn lại.",
    "Xin giấy xác nhận thời gian đóng bảo hiểm xã hội và bảo hiểm thất nghiệp.",
  ],
  "sa-thai-ep-nghi-trai-luat": [
    "Chụp quyết định cho nghỉ, tin nhắn và hợp đồng. Chưa ký giấy khi chưa đọc.",
    "Nhắn công ty hỏi lý do và căn cứ cho nghỉ.",
    "Mang giấy tờ đến tổ chức đại diện người lao động hoặc cơ quan lao động.",
    "Nếu việc cho nghỉ là trái luật, yêu cầu các khoản tại Điều 41, gồm nhận lại làm việc và trả thêm ít nhất 2 tháng lương.",
  ],
  "tai-nan-lao-dong": [
    "Gọi cấp cứu hoặc đưa người bị nạn đến cơ sở y tế ngay.",
    "Báo người quản lý và giữ tin nhắn đã báo.",
    "Chụp giấy ra viện, hóa đơn và hiện trường nếu an toàn.",
    "Từ 01/03/2027, nếu công ty không khai báo, người lao động có thể thông tin vụ tai nạn với cơ quan nhà nước hoặc công đoàn.",
    "Hỏi cơ quan bảo hiểm xã hội về hồ sơ chế độ tai nạn lao động.",
  ],
  "doi-can-cuoc-het-han": [
    `Tính tuổi. Nếu sắp đủ ${WORKER_FIGURES.idRenewAges.join(", ")}, xem thẻ có thuộc trường hợp được dùng tiếp đến mốc sau hay không.`,
    "Đến Công an cấp xã, Bộ phận một cửa cấp xã, hoặc cơ quan quản lý căn cước cấp tỉnh. Mang theo thẻ căn cước hiện có.",
    "Có thẻ mới thì cập nhật trên ứng dụng chính thức của ngân hàng hoặc mang thẻ ra quầy.",
    "Không bấm đường dẫn trong tin nhắn lạ. Không đọc mã xác thực cho người gọi đến.",
  ],
  "tra-no-xau-cic": [
    "Mở đúng trang cic.gov.vn. Không gửi ảnh căn cước cho trang lạ.",
    "Đọc từng khoản vay. Khoản nào không phải của bạn thì chụp màn hình kết quả.",
    "Gửi yêu cầu kiểm tra cho tổ chức tín dụng đã ghi khoản đó.",
    "Không chuyển tiền cho người hứa xóa nợ xấu.",
  ],
  "doi-lai-coc-thue-tro": [
    "Đọc hợp đồng và giấy nhận cọc, ghi số tiền và điều kiện được trừ.",
    "Ngày trả phòng, chụp từng phòng và xin biên bản bàn giao.",
    "Nhắn chủ nhà: đề nghị trả lại số tiền cọc, ghi hạn trả.",
    "Nếu không được trả, mang hợp đồng, giấy nhận tiền và ảnh phòng đi hòa giải hoặc khởi kiện.",
  ],
};
