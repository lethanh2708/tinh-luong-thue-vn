import { WORKER_FIGURES } from "./legal";

/** Tóm tắt ngắn đầu mỗi bài: ai, hạn, giấy tờ, nộp ở đâu. */
export const GUIDE_FACTS: Record<
  string,
  { who: string; deadline: string; papers: string; where: string }
> = {
  "dang-ky-nguoi-phu-thuoc": {
    who: "Người có lương và muốn giảm trừ cho người thân đủ điều kiện.",
    deadline: "Trước ngày 31/12 của năm tính thuế.",
    papers: "Giấy tờ tùy thân và giấy tờ chứng minh người phụ thuộc.",
    where: "Nơi trả lương, hoặc kênh điện tử của cơ quan thuế.",
  },
  "quyet-toan-thue-tncn": {
    who: "Người có lương, nhất là khi có nhiều nơi trả lương hoặc muốn giảm trừ y tế, học phí.",
    deadline: "Công ty: chậm nhất 31/3 năm sau. Tự quyết toán: chậm nhất ngày cuối tháng 4.",
    papers: "Chứng từ khấu trừ thuế, hóa đơn y tế và học phí nếu có.",
    where: "Công ty quyết toán thay, hoặc cơ quan thuế nếu bạn tự làm.",
  },
  "xem-qua-trinh-dong-bhxh": {
    who: "Người đang hoặc đã đi làm có đóng bảo hiểm xã hội.",
    deadline: "Không có hạn chung. Nên xem khi đổi việc hoặc đổi lương.",
    papers: "Giấy tờ tùy thân, hợp đồng và phiếu lương.",
    where: "Cổng hoặc ứng dụng chính thức của bảo hiểm xã hội, hoặc cơ quan bảo hiểm xã hội nơi cư trú.",
  },
  "rut-bhxh-mot-lan": {
    who: "Người đã dừng đóng bảo hiểm và thuộc một trường hợp luật cho nhận một lần.",
    deadline: `Tùy trường hợp. Có trường hợp phải chờ đủ ${WORKER_FIGURES.lumpSumWaitMonths} tháng không tham gia.`,
    papers: "Giấy tờ tùy thân, sổ bảo hiểm và giấy tờ chứng minh trường hợp đề nghị.",
    where: "Cơ quan bảo hiểm xã hội.",
  },
  "tro-cap-that-nghiep": {
    who: "Người mất việc đúng điều kiện và đã đóng bảo hiểm thất nghiệp.",
    deadline: `Nộp hồ sơ trong ${WORKER_FIGURES.unemploymentFileMonths} tháng kể từ ngày chấm dứt hợp đồng.`,
    papers: "Mẫu số 10, giấy tờ chấm dứt hợp đồng và sổ bảo hiểm xã hội.",
    where: "Tổ chức dịch vụ việc làm công, hoặc Cổng Dịch vụ công Quốc gia.",
  },
  "quyen-loi-bhyt": {
    who: "Người có thẻ bảo hiểm y tế.",
    deadline: `Gián đoạn trong vòng ${WORKER_FIGURES.bhytGapDays} ngày vẫn được tính liên tục khi xét mốc ${WORKER_FIGURES.bhytContinuousYears} năm.`,
    papers: "Thẻ bảo hiểm y tế và giấy tờ tùy thân.",
    where: "Cơ sở khám, chữa bệnh; việc cấp thẻ hỏi cơ quan bảo hiểm xã hội.",
  },
  "thu-viec": {
    who: "Người mới đi làm và đang thử việc.",
    deadline: "Thời hạn thử việc tùy loại công việc, tối đa theo Điều 25.",
    papers: "Hợp đồng thử việc hoặc hợp đồng có nội dung thử việc, phiếu lương.",
    where: "Tại nơi làm việc, với người sử dụng lao động.",
  },
  "phep-nam": {
    who: "Người lao động có hợp đồng lao động.",
    deadline: "Khi thôi việc, ngày phép chưa nghỉ được thanh toán.",
    papers: "Hợp đồng và bảng theo dõi ngày phép.",
    where: "Hỏi công ty nơi đang làm.",
  },
  "tang-ca": {
    who: "Người được yêu cầu làm thêm ngoài giờ bình thường.",
    deadline: "Tiền làm thêm trả cùng kỳ lương.",
    papers: "Phiếu lương và bảng chấm công.",
    where: "Đối chiếu với công ty. Nếu không giải quyết, hỏi cơ quan lao động.",
  },
  "cong-ty-cham-tra-luong": {
    who: "Người chưa được trả lương đúng hạn.",
    deadline: `Chậm từ ${WORKER_FIGURES.latePayInterestFromDays} ngày trở lên thì được đề nghị đền bù tiền lãi.`,
    papers: "Hợp đồng, phiếu lương, tin nhắn đã hỏi công ty.",
    where: "Hỏi công ty trước. Nếu không trả, mang giấy tờ đến cơ quan lao động.",
  },
  "thuong-tet-thang-13": {
    who: "Người muốn biết mình có được thưởng hay không.",
    deadline: "Không có hạn chung. Hạn cụ thể nằm trong thỏa thuận của công ty, nếu có.",
    papers: "Hợp đồng và quy chế thưởng.",
    where: "Hỏi công ty nơi đang làm.",
  },
  "nghi-viec-dung-luat": {
    who: "Người muốn thôi việc.",
    deadline: `Báo trước ${WORKER_FIGURES.noticeIndefiniteDays} ngày, ${WORKER_FIGURES.noticeFixedDays} ngày hoặc ${WORKER_FIGURES.noticeShortWorkingDays} ngày làm việc, tùy loại hợp đồng.`,
    papers: "Hợp đồng và thông báo nghỉ việc.",
    where: "Gửi cho người sử dụng lao động, giữ bản lưu.",
  },
  "sa-thai-ep-nghi-trai-luat": {
    who: "Người bị cho nghỉ hoặc bị ép ký đơn thôi việc.",
    deadline: "Nên giữ giấy tờ và hỏi cơ quan lao động sớm.",
    papers: "Hợp đồng, quyết định cho nghỉ, tin nhắn, phiếu lương.",
    where: "Tổ chức đại diện người lao động, hòa giải hoặc cơ quan quản lý lao động.",
  },
  "tai-nan-lao-dong": {
    who: "Người bị tai nạn tại nơi làm việc, hoặc người thân đang giúp.",
    deadline: "Cấp cứu và báo tin ngay. Quyền tự thông tin theo luật mới áp dụng từ 01/03/2027.",
    papers: "Giấy tờ tùy thân, giấy khám chữa bệnh, hợp đồng nếu có.",
    where: "Cơ sở y tế trước. Sau đó báo người sử dụng lao động và cơ quan theo hướng dẫn.",
  },
  "doi-can-cuoc-het-han": {
    who: "Người đến tuổi cấp đổi thẻ căn cước, hoặc giấy tờ sắp hết hiệu lực.",
    deadline: `Cấp đổi khi đủ ${WORKER_FIGURES.idRenewAges.join(", ")} tuổi. Ngân hàng báo trước ít nhất ${WORKER_FIGURES.bankIdNoticeDays} ngày.`,
    papers: "Thẻ căn cước hiện có.",
    where: "Công an cấp xã, Bộ phận một cửa cấp xã, hoặc cơ quan quản lý căn cước cấp tỉnh. Sau đó cập nhật với ngân hàng trên kênh chính thức.",
  },
  "tra-no-xau-cic": {
    who: "Người muốn xem thông tin tín dụng của chính mình.",
    deadline: `Được xem miễn phí ${WORKER_FIGURES.cicFreeLookupsPerYear} lần trong một năm.`,
    papers: "Giấy tờ tùy thân theo yêu cầu của kênh tra cứu chính thức.",
    where: "Kênh chính thức của Trung tâm Thông tin tín dụng Quốc gia.",
  },
  "doi-lai-coc-thue-tro": {
    who: "Người thuê nhà, thuê trọ đã đặt cọc.",
    deadline: "Không có hạn chung nếu hợp đồng không ghi. Nên đòi bằng tin nhắn có lưu lại.",
    papers: "Hợp đồng thuê, giấy nhận cọc, ảnh hiện trạng phòng.",
    where: "Đòi chủ nhà trước. Nếu không trả, mang giấy tờ đi hòa giải hoặc khởi kiện.",
  },
};
