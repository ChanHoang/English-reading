# Tài khoản (login)

Trang web mở ra bằng ID và mật khẩu do chủ dự án cấp (v1.16). Không có trang đăng ký.

- **Máy chủ:** Cloudflare Worker `ei-login` (`worker.js`) với cơ sở dữ liệu D1 `ei-login` nối tên `DB` (bảng: `schema.sql`). Worker `ei-sync` giữ nguyên: tài khoản chỉ biết mã đồng bộ của mình, tiến độ vẫn đi qua `sync/worker.js`.
- **Mật khẩu:** trình duyệt kéo dài mật khẩu bằng PBKDF2 (400.000 vòng) rồi mới gửi; D1 chỉ giữ SHA-256 của kết quả đó. **Không ghi mật khẩu, mã băm hay mã đồng bộ vào repo**: repo công khai, mật khẩu ngắn sẽ bị dò ra từ mã băm.
- **Chống dò:** sai 8 lần thì ID đó nghỉ 15 phút. Máy đã đăng nhập không bị ảnh hưởng.
- **Một máy nhiều người:** tiến độ của người khác nằm ở `ei.v1@<ID>` trong trình duyệt cho tới khi họ đăng nhập lại. Tiến độ có sẵn chưa thuộc ai thì trang hỏi “Is this progress yours?”.
- **Bảng “Who is learning” ở Today:** mỗi máy gửi số chuyện đã đọc theo cấp, mã bài đang đọc, số từ đang ôn, số ngày học trong 7 ngày. Chỉ người đã đăng nhập xem được. Xếp theo ID, không xếp hạng.
- **Giới hạn:** trang này là web tĩnh công khai, nên đăng nhập bảo vệ **tiến độ**, không giấu được nội dung bài đọc với người biết kỹ thuật.

## Thêm người hoặc đặt lại mật khẩu

Tính mã băm trên máy của mình (không commit): `hashOf(keyOf(id, mật_khẩu))` trong `tools/login-dev-server.mjs`, rồi trong D1 `ei-login`:

```sql
INSERT INTO users (id, hash) VALUES ('004', '<mã băm>');          -- thêm người
UPDATE users SET hash = '<mã băm>', fails = 0, lock = 0 WHERE id = '002'; DELETE FROM sess WHERE id = '002';   -- đặt lại
```

## Kiểm thử

`node tools/login-test.mjs` (Worker, D1 giả trong bộ nhớ); `tools/e2e-test.py` chạy cả trang với `tools/login-dev-server.mjs`. Trên localhost trang không đòi đăng nhập, trừ khi đặt `localStorage['ei.loginUrl']`.
