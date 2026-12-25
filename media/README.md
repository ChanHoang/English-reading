# Kho giọng đọc trên Cloudflare R2

GitHub Pages giới hạn mỗi trang 1 GB, và giọng đọc chiếm gần hết. Khi giọng đọc nằm ở R2, trang chỉ còn chữ và hình.

## Cách hoạt động

- `media/worker.js` là một Cloudflare Worker tên `ei-voice`, nối với kho R2 `ei-voice` (biến `VOICE`).
- Trang hỏi Worker một file. R2 có thì trả ngay. Chưa có, hoặc có bản cũ, thì Worker lấy từ trang đã đăng (hoặc từ repo), cất vào R2 rồi trả. Vì vậy **không cần khóa bí mật nào** và không phải tải file lên bằng tay; chuyện mới cũng tự vào kho ở lần nghe đầu.
- Chỉ file có tên và đúng phiên bản trong `audio/index.js` mới được cất. Không ai ghi được vào kho qua địa chỉ này.
- Không kết nối được R2 thì trang thử file đăng cùng trang (nếu còn), rồi mới dùng giọng của trình duyệt.

## Thứ tự chuyển

1. Chủ dự án bật R2 trong dashboard Cloudflare (**Storage & databases → R2 → Overview**).
2. Quản lý tạo kho và Worker, ghi địa chỉ Worker vào `media/address.txt`. Đẩy file này lên thì workflow **Fill the voice store (R2)** hỏi Worker đủ mọi file một lần, và báo số file đã vào kho.
3. Đủ file thì ghi địa chỉ vào `EI.AUDIO_URL` trong `js/core.js` và phát hành. Bản đăng vẫn còn giọng đọc để phòng khi có lỗi.
4. Dùng ổn vài ngày thì bỏ giọng đọc khỏi bản đăng (`.github/workflows/pages.yml`, giữ `audio/index.js`).

Giọng đọc vẫn được lưu trong repo để làm bản gốc. Muốn quay lại như cũ: để trống `EI.AUDIO_URL`.

## Kiểm thử

```sh
node tools/voice-worker-test.mjs          # Worker với kho và trang giả
```

`tools/e2e-test.py` kiểm tra trang phát giọng từ địa chỉ khác, và tự quay về file của trang khi địa chỉ đó không trả lời. `localStorage['ei.audioUrl']` ghi đè `EI.AUDIO_URL`, chỉ dùng khi thử.
