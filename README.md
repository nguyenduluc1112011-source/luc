# Live Sale Assistant

Dashboard chạy cục bộ để quản lý 20 câu thoại, cấp kịch bản theo số mắt xem mô phỏng, và đọc bằng giọng trình duyệt hoặc ElevenLabs.

## Chạy ứng dụng

Cần Node.js 18 trở lên:

```bash
npm install
npm start
```

Mở `http://localhost:8080`. Chọn giọng AI bằng cách nhập API key và Voice ID trong khung **Giọng AI clone · ElevenLabs**. Các thông tin này chỉ được giữ trong trang hiện tại và gửi qua backend cục bộ để gọi ElevenLabs; app không ghi key vào file, localStorage hay log. Tải lại/đóng trang sẽ xóa key khỏi giao diện.

Sử dụng chỉ giọng bạn sở hữu hoặc có quyền rõ ràng để nhân bản. Dùng API key có quyền tối thiểu cần thiết; nếu nghi ngờ key bị lộ, thu hồi key tại nhà cung cấp.

Nếu chưa nhập key/Voice ID, ứng dụng dùng giọng đọc có sẵn của trình duyệt.

## OBS

Browser Source phải trỏ đến `http://localhost:8080`. Endpoint TTS gọi dịch vụ ElevenLabs từ máy đang chạy Node. Không mở backend ra Internet công cộng nếu chưa thêm xác thực và HTTPS.

> TikTok handle trong dashboard chỉ là nhãn cấu hình, không tạo kết nối live hay lấy số mắt xem thật. Số mắt hiện được mô phỏng bằng thanh trượt.
