# Trả lời câu hỏi — S13 Bài 03: Mời một người soi mới thay vì hỏi lại người viết

## 1. Lời giao review đã dùng ở hội thoại mới (đủ 4 điều)
- **Đọc cái gì:** Toàn bộ `ex03/app` (`server/index.js`, `src/RoomsView.jsx`, `src/MyBookingsView.jsx`, `src/BookingForm.jsx`, `tests/`).
- **Tìm cái gì:** Lỗi logic, thiếu điều kiện lọc/trạng thái, lệch hợp đồng API/UI và thiếu độ phủ test.
- **Báo thế nào:** Liệt kê ít nhất 3 phát hiện kèm mức độ, đường dẫn + dòng code, giải thích và cách tái hiện.
- **Không làm gì:** Không sửa file, không chạy lệnh phá hủy, không tự viết code sửa lỗi. (Đã kiểm `git status --short` sạch sau review.)

## 2. Kết quả tái hiện và sửa lỗi
- **Test đỏ trước khi sửa (`tests/rooms-cancelled.test.js`):** `tests 28, pass 27, fail 1` — `GET /api/rooms?date=2099-11-10` vẫn trả `{ startTime: '09:00', endTime: '10:00' }` trong `bookedSlots` dù lịch đã hủy.
- **Sau khi sửa riêng câu SQL ở `server/index.js:87` (`AND status = 'booked'`):** `npm test` đạt **28/28** (`pass 28, fail 0`).
- **Bằng chứng:** `evidence/test-red.txt`, `evidence/test-pass.txt`, và `docs/reviews/review-report.md`.
