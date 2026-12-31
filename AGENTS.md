# AGENTS.md — hướng dẫn cho AI làm việc trên repo này

Đọc hết file này trước khi làm. Sau đó đọc `CONTENT_GUIDE.md` (bắt buộc với mọi việc nội dung) và mục mới nhất của `DECISIONS.md`.

## Dự án

English Improve: web tĩnh (HTML/CSS/JS thuần, không build, không thư viện) để người Việt tự học tiếng Anh A2–C1 qua **chuyện có thật**. Chủ dự án: Kai (trình độ A2, đi làm toàn thời gian). Giao diện tiếng Anh, giải thích học tập tiếng Việt.

```
index.html, css/app.css, js/core.js, js/ui.js     ứng dụng
data/manifest.js                                  danh sách file nội dung (thứ tự nạp)
data/words-*.js, data/grammar-*.js                bộ từ, bài ngữ pháp
data/missions-*.js, data/tasks-*.js              nhiệm vụ của bước Practice (CONTENT_GUIDE 4b)
data/readings/<level>-p<pass>-<nn>.js             mỗi bài đọc một file
data/ex-vi-<level>.js                             bản dịch tiếng Việt của câu ví dụ mỗi từ
data/pics.js, img/w/                              hình minh họa của mỗi từ
data/missions-<level>.js, data/emails*.js         nhiệm vụ của bước Practice (CONTENT_GUIDE.md mục 4b)
data/trails.js                                    mạch chuyện: nhóm bài theo một câu hỏi (CONTENT_GUIDE.md mục 4c)
data/places.js, data/map.js                      bản đồ chuyện: nơi xảy ra của từng bài (mục 4d), đường viền đất liền
data/themes.js                                    từ điển hình: từ xếp theo chủ đề
data/sounds.js, data/phrases.js                    âm người Việt hay sai; câu mẫu cho email công việc
data/mixups.js, data/numbers.js                   từ hay nhầm; cách nói con số (DECISIONS.md §71)
data/family.js                                    kiểu đổi từ (decide → decision); cặp từ lấy từ ô family của bộ từ (§86)
data/roots.js, data/smallroots.js, data/rootpics.js, data/parts.js    gốc từ Latin, gốc chỉ có một, hai từ, và hình; từ ghép, tiền tố, đuôi tiếng Anh (CONTENT_GUIDE 4f)
data/calls.js                                     Practice a call: các cuộc nói chuyện tưởng tượng (§87)
data/phrasal.js                                   cụm từ (give up, in front of) hiện ra khi bấm một từ trong cụm (§101)
data/basic.js, data/mail.js                       nghĩa của từ cơ bản; cụm từ và email mẫu cho Read an email (DECISIONS.md §79)
js/check.js, data/forms.js                        Check my text: quy tắc tìm lỗi và danh sách từ (DECISIONS.md §66)
data/verbs.js, data/gramart.js, tools/test-verbs.js   máy dựng câu 12 thì; hình của từng chủ điểm ngữ pháp; kiểm thử câu
tools/test-check.js, tools/make-forms.js          đo chất lượng của js/check.js; tạo lại data/forms.js
tools/make-map.mjs                                tạo lại data/map.js khi cần
data/tells-*.js                                   chuyện kể lại trong một phút, tiếng Anh dễ (bắt buộc với mọi bài)
js/film.js, data/films/<mã bài>.js                phim vẽ trong trang (CONTENT_GUIDE mục 4e), chỉ tải khi mở bài có phim
tools/check-content.js                            kiểm tra nội dung — phải 0 error
tools/film-index.js                               chạy lại sau khi thêm hoặc sửa phim: câu nào có trong phim nào (EI.FSAY)
tools/tag-targets.js                              tìm từ mục tiêu chưa đánh dấu
tools/mc-review.js                                rà và sửa giải thích từng phương án trắc nghiệm (status, dump, apply)
tools/e2e-test.py                                 kiểm thử giao diện (Playwright)
tools/live-test.py                                kiểm thử trang đã đăng (chạy trên GitHub sau mỗi lần đăng)
tools/fetch-images.py, tools/image-items.js       ảnh bài đọc từ Wikimedia Commons (chạy trên GitHub Actions; img/, img/t/ là bản nhỏ cho thẻ, tools/img-review/)
tools/bundle.js                                   khi đăng web: một file chung và các file phần khoảng 20 bài (không dùng khi viết bài; xem DECISIONS.md §64)
tools/pack-mp3.c                                  khi đăng web: thu nhỏ file giọng đọc, âm thanh giữ nguyên từng mẫu
tools/sync-test.mjs, tools/sync-dev-server.mjs   kiểm thử và chạy thử máy chủ đồng bộ
login/worker.js, login/README.md                  tài khoản: ID và mật khẩu (Cloudflare Worker + D1); không ghi mật khẩu hay mã băm vào repo
sync/worker.js, sync/README.md                    máy chủ đồng bộ (Cloudflare Worker + KV) và cách cài
media/worker.js, media/README.md                   kho giọng đọc trên Cloudflare R2 và cách chuyển (§102–103); tools/voice-worker-test.mjs, tools/fill-voice.mjs
CONTENT_GUIDE.md, DECISIONS.md                    chuẩn nội dung, nhật ký quyết định
ROADMAP.md                                        lộ trình và số phiên bản (EI.VERSION trong js/core.js)
```

## Vai trò

- **Quản lý** (Claude, trong Project “English improve” của chủ dự án): chia việc, phân từ mục tiêu, duyệt PR, ghi `DECISIONS.md`. Việc được giao dưới dạng file `tasks/<mã việc>.md` trên nhánh `main` (hoặc một issue có cùng nội dung).
- **Người làm** (bạn): nhận **một việc**, làm trên **một nhánh**, mở **một PR**. Không tự mở việc ngoài danh sách. Khi xong, ghi `Status: done (PR #…)` ở đầu file việc trong chính PR đó.

## Ràng buộc cứng (vi phạm = PR bị trả lại)

1. Bài đọc là **sự thật**. Dựa trên ít nhất **một nguồn đáng tin** mà bạn **đã mở và đọc trong phiên này** (có nguồn thứ hai càng tốt); kiến thức phổ thông dùng được. Không bịa chuyện, chi tiết, số liệu, lời thoại, cảm xúc nhân vật hay nguồn. Giai thoại phải nói rõ là giai thoại.
2. Không ghi “đã xác minh” cho thứ chưa xác minh. Chi tiết một nguồn hoặc kiến thức phổ thông ghi vào trường `note` của bài.
3. Không flashcard, không bài kiểm tra rời, không bảng xếp hạng, không đồng hồ đếm ngược. Mọi câu hỏi gắn với một bài đọc hoặc một chủ điểm ngữ pháp.
4. Mỗi bài học xong trong một lần ngồi: bài A2 ước tính 25–32 phút (cột `lesson` của công cụ kiểm tra).
5. **Chủ dự án đã từ chối, không tự thêm lại** (kể cả khi được cho tự do cải tiến; muốn làm thì hỏi trước): nghe lại cách quãng; câu hỏi dừng giữa bài đọc; flashcard và quiz rời; biến web thành game; giới hạn hoặc mục tiêu số phút mỗi ngày; tài khoản đăng nhập; cấp C1; bài kiến thức sách giáo khoa hoặc chuyện Việt Nam quen thuộc; bài Career mới khi chưa yêu cầu.

**Codex / ChatGPT và các AI chạy trong máy ảo:** cần bật truy cập Internet cho môi trường (để mở nguồn). Repo không cần cài gì thêm ngoài Node và Python có sẵn; nếu không có Playwright thì bỏ qua `tools/e2e-test.py` và ghi trong PR (CI chạy). Lộ trình bổ sung Pass 2 (`tasks/v0.18.md`, v0.18–v0.20) đã xong; chưa có đợt việc mới. Đợt Pass 1 cuối: `tasks/v0.10.md` (B2 · Pass 1, phần 4: 17 bài, 234 mục từ B2), đã xong; bộ từ B2 đã đủ (xem `DECISIONS.md` §35). C1 đã bỏ khỏi kế hoạch hiện tại (2026-11-29). Pass 3 (chuyện mới lạ, không thêm từ): A2 xong 20 bài (v0.11), B1 xong 20 bài (v0.12), B2 xong 15 bài (v0.15, 1.600–2.000 từ mỗi bài); kế hoạch và danh sách ở `tasks/v0.11.md`. B2 · Pass 2 xong 52 bài (v0.16, v0.17, v0.20); còn khoảng 100 từ B2 và 45 từ B1 mới gặp ở một bài, dùng lại khi viết bài mới. Career không thuộc lộ trình, chỉ làm khi chủ dự án yêu cầu. Đợt rà soát v0.16.1–v0.16.12 đã thay 36 bài là kiến thức phổ thông, chuyện Việt Nam quen thuộc hoặc trùng chuyện (`DECISIONS.md` §49): khi viết bài mới, không chọn chuyện sách giáo khoa, chuyện Việt Nam phổ biến, hay chuyện đã có trong bài khác. 20 bài về nghề đo lường và giao tiếp ở chỗ làm, `car-01` … `car-20` (v0.13 và v0.14, `DECISIONS.md` §45–46): từ v1.11 thuộc cấp A2 (7 bài) và B1 (13 bài), có `job: 1`; từ của các bài này khai báo bằng `EI.words('A2+job', …)` hoặc `'B1+job'` (§192). Không còn mục Career, Build an MSOP step và Write up FAI results. Bài B2 dài 1.000–1.300 từ, ước tính 30–40 phút. Chính tả Anh trong bảng tham chiếu được đổi sang chính tả Mỹ bằng bảng `UK` trong `tools/unused-words.js` và bảng `IRR` trong `tools/check-content.js`. Từ v0.5 có **khóa nghĩa** `từ~loại` (xem `CONTENT_GUIDE.md` mục 2).

**Nếu bạn không truy cập được web**, đừng viết bài đọc. Ghi vào PR/issue: “Không tra cứu được nguồn, dừng lại”. Việc mã và kiểm thử thì vẫn làm được.

## Quy trình một bài đọc

1. Đọc file việc (`tasks/a2-p1-18.md`) hoặc issue: mã bài (`a2-p1-18`…), chủ đề, chuyện gợi ý, **danh sách từ mục tiêu đã phân sẵn** (chỉ đổi từ khi bắt buộc, và nói rõ lý do trong PR).
2. Nếu cần đổi từ mục tiêu, chọn trong `node tools/unused-words.js A2 --content` (từ chưa dùng của cấp đó). Tra nguồn trước khi viết. Nếu chuyện không đủ hai nguồn cho các chi tiết chính thì báo trong issue, đề xuất chuyện khác, không viết.
3. Viết theo `CONTENT_GUIDE.md` mục 1–4: A2 600–800 từ, mỗi từ mục tiêu ở ít nhất hai câu, từ vượt cấp có trong `gloss`, chính tả Mỹ, dịch từng câu, số câu Practice theo độ khó của bài (không theo con số cố định).
4. Từ mục tiêu mới khai báo **ngay đầu file bài đọc** bằng ``EI.words('A2', `…`)``. Trong `data/manifest.js`, chỉ bỏ `//` ở dòng đã đặt sẵn cho bài của bạn.
5. Chạy và sửa đến khi đạt:
   ```sh
   node tools/check-content.js a2-p1-18     # 0 error, 0 warning mới
   node tools/tag-targets.js data/readings/a2-p1-18.js   # đọc lại từng gợi ý, chỉ đánh dấu khi đúng nghĩa
   node tools/check-content.js              # toàn bộ: 0 error
   ```
   Kiểm thử giao diện (CI cũng chạy): `python3 -m http.server 8765 &` rồi `python3 tools/e2e-test.py`.
6. Mở PR theo mẫu (`.github/pull_request_template.md`). Bắt buộc có **bảng chi tiết → nguồn**: mỗi chi tiết chính, nguồn nào nói (hoặc “kiến thức phổ thông”), trích ngắn câu gốc. Đây là thứ quản lý dùng để duyệt.

## Không được làm (trừ khi issue yêu cầu rõ)

- Sửa `js/`, `css/`, `tools/`, `sw.js`, bài đọc hay từ đã merge.
- Sửa `DECISIONS.md` (quản lý ghi). Ghi quyết định của bạn trong mô tả PR, mục “Ghi chú cho quản lý”.
- Thêm thư viện, bước build, file nhị phân lớn, hoặc dữ liệu cá nhân.
- Push thẳng vào `main`.

## Nhánh và commit

- Nhánh: `reading/a2-p1-18`, `fix/<mô-tả-ngắn>`, `tool/<mô-tả-ngắn>`.
- Commit ngắn, tiếng Anh, thì hiện tại: `Add reading a2-p1-18 (Domesday Book)`.
