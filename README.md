# Live Sale Assistant

Dashboard livestream chạy cục bộ với 20 câu thoại, cấp kịch bản theo số người xem mô phỏng, giọng trình duyệt hoặc ElevenLabs, và lời chào người xem mới khi số đếm mô phỏng tăng.

## Chạy ứng dụng

Cần Node.js 18 trở lên:

```bash
npm install
npm start
```

Mở `http://localhost:8080`. Nhập ElevenLabs API key và Voice ID trong khung giọng AI nếu muốn dùng TTS. Key chỉ được giữ ở phiên trang hiện tại và gửi qua backend cục bộ; không lưu vào file, localStorage hay log.

## Lời chào người xem mới

Bật **Tự chào khi số người xem tăng**, rồi tăng thanh **Số mắt xem mô phỏng** để thử. App đợi ngắn để gộp lượt tăng liên tiếp, chọn lời chào ngẫu nhiên và có thời gian nghỉ mặc định 30 giây để tránh lặp quá dày. Có thể thử thủ công bằng nút **Thử lời chào**.

**Giới hạn quan trọng:** ứng dụng hiện chưa kết nối TikTok LIVE và không nhận sự kiện người vào xem thật. Thanh trượt chỉ mô phỏng sự kiện. Muốn tự động chào người thật cần tích hợp một nguồn sự kiện LIVE hợp lệ/được cấp quyền; username TikTok không đủ để truy cập sự kiện.

Chỉ sử dụng giọng clone mà bạn sở hữu hoặc có quyền sử dụng. Không mở backend ra Internet công cộng nếu chưa bổ sung xác thực và HTTPS.
