# Tài Chính Thực Tế

Trang chính thức của kênh Tài Chính Thực Tế: công cụ tính lương và thuế miễn phí, thư viện video.

## Công cụ

- `/` — Trang chủ, máy tính Gross → Net
- `/tinh-luong` — Gross → Net
- `/thue-ho-kinh-doanh` — Ước tính thuế hộ kinh doanh
- `/luong-toi-thieu` — Lương tối thiểu vùng 2026 và 2027
- `/video` — Thư viện video theo chủ đề

## Tech

- Next.js App Router + TypeScript + Tailwind
- Máy tính chạy trên trình duyệt, không gửi số liệu người xem nhập
- Số liệu và căn cứ pháp lý: `lib/legal.ts` (sửa tại đây khi quy định đổi)
- `lib/tax-2026.ts` chỉ xuất lại từ `lib/legal.ts`
- Kiểm thử: `npm test`

## Chạy local

```bash
npm install
npm run dev
```

Build: `npm run build` rồi `npm start`.

## Lưu ý

- Kết quả chỉ để tham khảo.
- Trần BHXH/BHYT = 20 × 2.530.000 = 50.600.000 đ/tháng (NĐ 161/2026).
- Năm 2027 dùng lương tối thiểu NĐ 399/2026.
