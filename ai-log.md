# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Review the codebase in `E:\ai_driven_sw\baitapvenha\ss13\ex03\app` (focus on `server/index.js`, `src/RoomsView.jsx`, `src/MyBookingsView.jsx`, `src/BookingForm.jsx`, and `tests/`). Look for: Logic bugs, missing filters or state checks, Data consistency or API/UI contract mismatches, Missing test coverage or edge-case issues. Report at least 3 concrete findings with Title & severity, Exact file path and line numbers, Detailed explanation and how to reproduce. Do NOT modify any files, do NOT run destructive commands, and do NOT propose fixes in code—only report your review findings. | Báo 5 phát hiện (Nghiêm trọng: `GET /api/rooms?date=...` thiếu `AND status = 'booked'`; cùng 4 phát hiện Vừa/Nhẹ khác), không kể trước lỗi vẫn tự tìm ra. | Chạy `git status --short` xác nhận reviewer không sửa file nào; mở `server/index.js:86-88` đối chiếu và viết `tests/rooms-cancelled.test.js` tái hiện thành công (`fail 1`), lập `docs/reviews/review-report.md`. |
| 2 | Sửa riêng lỗi lịch đã hủy còn hiện ở `GET /api/rooms?date=...` trong `server/index.js`, không sửa file test, chạy lại `npm test`. | Thêm `AND status = 'booked'` vào `slotStmt` tại `server/index.js:87`. | Chạy `npm test` đạt `28/28` (`pass 28, fail 0`); kiểm `git diff --stat` chỉ đổi `server/index.js`. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Không thấy chỗ lệch: agent review độc lập ở hội thoại mới không sửa file, chỉ ra đúng lỗi gốc (`server/index.js:86-88`) và thêm các phát hiện có căn cứ; khi sửa chỉ sửa đúng 1 dòng SQL ở `server/index.js`, không sửa `tests/` hay các phát hiện ngoài phạm vi.
