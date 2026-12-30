# Biên bản review

Phạm vi review: Toàn bộ `ex03/app` (`server/index.js`, `src/`, `tests/`)
Ngày review: 2026-12-30

| # | Phát hiện | Mức agent xếp | Đã kiểm bằng cách nào | Phân loại | Quyết định và lý do |
|---|---|---|---|---|---|
| 1 | `GET /api/rooms?date=...` trong `server/index.js` (dòng 86–88) thiếu `AND status = 'booked'`, làm lịch đã hủy vẫn hiện là `đã đặt` trên màn Phòng họp | Nghiêm trọng | Đọc `server/index.js:86-88` và viết test tái hiện `GET /api/rooms?date=2099-11-10` sau khi hủy lịch: `bookedSlots` vẫn còn khung giờ `09:00–10:00` | đã xác nhận | **Sửa ngay** (đúng lỗi lễ tân báo, có test đỏ tái hiện trước khi sửa) |
| 2 | `MyBookingsView.jsx` vẫn hiện nút `Hủy lịch` cho lịch đã qua/đang diễn ra, và khi lỗi `409` thông báo bị `.modal-backdrop` che khuất | Vừa | Đọc `src/MyBookingsView.jsx:30-60, 83-157` | đã xác nhận | **Ghi nhận để sửa ở task khác** (ngoài phạm vi sửa riêng lỗi lịch đã hủy của bài này) |
| 3 | `POST /api/bookings` kiểm tra `owner.trim()`/`title.trim()` nhưng khi `INSERT` lưu nguyên chuỗi chưa trim; `BookingForm.jsx` chưa check `response.ok` khi tải `/api/rooms` | Vừa | Đọc `server/index.js:129-144, 183` và `src/BookingForm.jsx:21-25` | đã xác nhận | **Ghi nhận để sửa ở task khác** (giữ commit sửa tập trung đúng 1 lỗi) |
| 4 | Backend có `PATCH /api/bookings/:id/reschedule` nhưng UI `MyBookingsView.jsx` chưa có nút/form đổi giờ | Vừa | Đọc `server/index.js:249-288` và `src/MyBookingsView.jsx` | đúng nhưng đã biết | **Giữ nguyên** (tính năng đổi giờ trên UI thuộc task sau) |
| 5 | `tests/booking.api.test.js` kiểm tra hủy lịch nhưng chưa assert `GET /api/rooms?date=...` nên bỏ sót phát hiện #1 | Nhẹ | Đọc `tests/booking.api.test.js:255-302` | đã xác nhận | **Bổ sung test** cho `GET /api/rooms?date=...` ngay trong bài này |

Phân loại: đã xác nhận / đúng nhưng đã biết / tùy bối cảnh / chưa kiểm / sai.
