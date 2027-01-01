# DECISIONS — English Improve, giai đoạn 1

Ngày: 2026-11-12. Ghi các quyết định đáng kể và mọi chỗ làm khác tài liệu yêu cầu, kèm lý do.

## 1. Đã giao gì

- Ứng dụng tĩnh đầy đủ: Today, Vocabulary, Grammar, Reading, Progress, Settings, Info; ôn cách quãng; âm thanh; nói theo; sao lưu; chạy offline và cài lên màn hình chính (khi mở qua https hoặc localhost).
- 8 bài đọc A2 · Pass 1 (603–671 từ), mỗi bài có nguồn, bản dịch từng câu, luyện tập, bài viết ngắn, thẻ sự thật.
- 194 từ A2 (từ mục tiêu của 8 bài), mỗi từ đủ: từ loại, phiên âm Mỹ, định nghĩa English–English, ví dụ, cụm từ, họ từ, nghĩa tiếng Việt, ghi chú, độ khó.
- 16 bài ngữ pháp A2 (4–7 câu luyện mỗi bài).
- `tools/check-content.js` (0 error), `tools/e2e-test.py` (56/56 đạt), `CONTENT_GUIDE.md`, `README.md`.

## 2. Chỗ làm khác yêu cầu

| # | Yêu cầu | Đã làm | Vì sao |
|---|---|---|---|
| 1 | Giai đoạn 1 có “bộ từ A2” | 194 từ, không phải toàn bộ A2 (bản tham chiếu có 867 mục từ mang nghĩa cấp A2) | Mỗi mục từ cần định nghĩa, ví dụ, ghi chú viết tay. Yêu cầu cấm lấp chỗ trống bằng nội dung viết vội. Từ đi vào bộ từ cùng lúc với bài đọc mang nó; khoảng 28 bài nữa sẽ phủ hết A2 · Pass 1. Info ghi rõ phần chưa có. |
| 2 | “Lộ trình ngữ pháp A2” | 16 bài: các thì quá khứ, hiện tại hoàn thành, tương lai, bị động, mệnh đề quan hệ, so sánh, động từ khuyết thiếu, điều kiện loại 1, mạo từ, lượng từ, từ nối, to + V | Đủ để phủ mọi cấu trúc được tô trong 8 bài đọc. Chưa có: danh động từ/động từ nguyên mẫu, giới từ thời gian/nơi chốn, used to, câu hỏi đuôi, too/enough. Thêm ở lô sau. |
| 3 | Từ mới chiếm khoảng 4–5% văn bản | Số từ mục tiêu ÷ số từ của bài = 3,6–4,3% | Hiểu “4–5%” là tỷ lệ từ mới khác nhau trên tổng số từ. Tính theo lượt xuất hiện thì là 8–12%, vì mỗi từ phải lặp lại ít nhất hai lần. Muốn lượt xuất hiện cũng chỉ 4–5% thì bài phải dài trên 1.100 từ, vượt khung A2 và khó xong trong một lần ngồi. Công cụ in cả hai con số. |
| 4 | A2 600–800 từ | 603–671 từ | Nằm ở nửa dưới của khung để cả bài học giữ ở 18–21 phút. |
| 5 | Nhóm 25–30 từ | 23–26 từ | Không ép thêm từ khi câu chuyện không cần. |
| 6 | Dạng ôn thứ tư: “chọn câu diễn đạt lại đúng nghĩa” | Thay bằng “chọn đúng nghĩa của từ trong câu này” | Câu diễn đạt lại phải viết tay cho từng từ (194 × ít nhất 3 câu). Dạng thay thế vẫn nằm trong một câu có ngữ cảnh và vẫn khó hơn điền từ. Nên viết câu diễn đạt lại cho các từ độ khó 3 ở lô sau. |
| 7 | Bấm vào bất kỳ từ nào để hiện nghĩa ngắn | Từ trong bộ từ: đủ nghĩa, phiên âm, nghe. Từ vượt cấp đã chú thích: nghĩa tiếng Việt, nghe. Từ A1 còn lại: nghe, bản dịch cả câu, liên kết Cambridge | Không có từ điển A1 đã kiểm chứng; không bịa nghĩa hàng loạt. |
| 8 | Bấm giữ một câu để hiện bản dịch | Có (giữ khoảng nửa giây), và thêm nút “Tiếng Việt” trong bảng hiện ra khi bấm vào câu | Bấm giữ khó phát hiện và không dùng được bằng bàn phím. |
| 9 | Phát bản thu Cambridge nếu xác minh được quyền | Không tích hợp; phát giọng máy en-US của trình duyệt, kèm liên kết mở đúng mục từ trên Cambridge | Không xác minh được quyền nhúng âm thanh của Cambridge. Nhãn nguồn âm thanh luôn hiện. |
| 10 | Bản thu người thật cho bài đọc | Giọng máy en-US của trình duyệt, ghi rõ là giọng máy, tô sáng câu đang đọc | Chưa có bản thu có quyền sử dụng. |
| 11 | “Tua” trong trình nghe | Tua theo câu (câu trước / câu sau), không tua theo giây | Giọng máy của trình duyệt không cho tua trong một câu. |
| 12 | Xuất tiến độ bằng file | Tải file .json; đồng thời hiện nội dung sao lưu để sao chép | Một số trình xem (ví dụ trang nhúng) chặn tải file. Nhập nhận cả file lẫn đoạn chữ dán vào. |
| 13 | Rà nhanh khi bắt đầu một cấp | Có nút “Quick scan” trong Vocabulary; không tự bật khi mở web lần đầu | Mục tiêu số một là mở web học được ngay. Trong bước Learn words của mỗi bài cũng có nút Known. |
| 14 | Chỉnh tỷ lệ chủ đề | Trọng số 0–10 cho từng chủ đề trong Settings; mặc định lịch sử 6, sáu chủ đề còn lại mỗi chủ đề 1 | Bài kế tiếp được chọn sao cho tỷ lệ đã học tiến gần trọng số, và tránh ba bài liên tiếp cùng vùng. |

## 3. Quyết định thiết kế

**Kỹ thuật.** HTML, CSS và JavaScript thuần, không thư viện, không bước build. Lý do: mở được bằng cách bấm đúp `index.html`, sống lâu, phiên làm việc sau đọc được ngay. Nội dung nằm trong `data/`; thêm lô mới chỉ cần thêm file và một dòng trong `data/manifest.js`.

**Today.** Một phiên = lượt ôn (tối đa 15 mục, chỉnh được 8–40) rồi một bài học. Sau một bài đọc, phiên kế tiếp gợi ý một bài ngữ pháp ngắn (ưu tiên chủ điểm vừa gặp trong bài đọc) để từ mới không dồn quá nhanh; khi lượng ôn đến hạn vượt hai lần giới hạn cũng gợi ý ngữ pháp thay cho bài đọc mới. Bài đang dở luôn được ưu tiên.

**Thời gian ước tính của bài đọc** = 8 giây mỗi từ mục tiêu + thời gian đọc ở 85 từ/phút + 35 giây mỗi câu luyện + 2 phút viết. Kết quả 18–21 phút. Đây là ước tính, chưa đo trên người học thật.

**Ôn cách quãng.**
- Lịch: cuối buổi → 1 → 3 → 7 → 14 → 30 → 60 → 120 ngày, đúng như tài liệu.
- Mỗi từ có hệ số riêng nhân vào khoảng cách: từ độ khó 3 bắt đầu ở 0,8; độ khó 1 ở 1,25; mỗi lần sai nhân 0,85 (sàn 0,5); mỗi lần đúng nhân 1,03 (trần 1,6).
- Từ độ khó 1 trả lời đúng thì bỏ qua mốc 1 ngày và mốc 7 ngày.
- “Cuối buổi”: sau bài đọc có lượt Quick recall gồm tối đa 8 từ khó nhất (ưu tiên từ vừa làm sai trong Practice). Các từ còn lại đến hạn ngay hôm đó và xuất hiện trong Today. Giới hạn 8 để cuối buổi không kéo dài.
- Thứ tự ưu tiên khi lượng ôn dồn lại: mức quá hạn so với khoảng cách của từ (từ khoảng cách ngắn mà quá hạn lâu là từ sắp quên nhất), cộng thêm cho từ đã sai nhiều.
- Từ sai từ 3 lần trở lên là “từ khó”: lần ôn kế chuyển sang dạng chọn nghĩa trong câu, phần giải thích hiện thêm cụm từ đi kèm và ghi chú.
- Câu ngữ pháp làm sai vào hàng ôn với cùng lịch; đúng qua mốc 30 ngày thì ra khỏi hàng ôn.
- Trạng thái: Learning (mốc cuối buổi và 1 ngày), Familiar (3–7), Strong (14–30), Mastered (60–120).
- Từ của bài khác xuất hiện đúng nghĩa trong bài vừa học được ghi “met in a story” và tăng nhẹ hệ số.

**Không có điểm số.** Tiến độ trong bài chỉ là hàng chấm. Bài viết và bài nói theo tự so với mẫu.

**Luyện tập linh hoạt.** 9–14 câu mỗi bài đọc; lý do của từng bài ghi trong `practiceNote` và hiện trong Info. Sai một điểm thì chèn thêm đúng một câu về điểm đó.

**Chính tả Mỹ** (behavior, traveler, realize), vì phiên âm và giọng đọc là Mỹ.

**Nói theo.** Bản thu chỉ nằm trong bộ nhớ của trang, mất khi đóng bảng. Cần trình duyệt cho phép micro (https hoặc localhost).

**Phím nghe lại** mặc định Alt+R; chọn Alt+R, R, Space hoặc Off trong Settings.

## 4. Những gì CHƯA xác minh

1. **Cấp độ từ.** 194 từ được đối chiếu ngày 2026-11-12 với một bản sao Oxford 3000/5000 do bên thứ ba đăng trên GitHub (`tyypgzl/Oxford-5000-words`), theo đúng từ loại. Chưa đối chiếu với danh sách chính thức của Oxford University Press. Info ghi đúng như vậy. `tools/cefr-reference.json` rút từ cùng nguồn và chỉ dùng cho công cụ kiểm tra.
2. **Phiên âm** so với cùng nguồn trên, chưa so với từ điển chính thức.
3. **Độ khó của từ** là ước tính của người viết.
4. **Bản dịch tiếng Việt** (nghĩa từ, từng câu trong bài, giải thích) do AI soạn, chưa có người hiệu đính.
5. **Nguồn bài đọc.** Mỗi bài có ít nhất hai nguồn và đã được đối chiếu lại lần hai sau khi viết; lần đối chiếu đó sửa khoảng 30 chi tiết (ví dụ: bỏ “vài giờ sau”, “cọc đốn từ cây lớn”, “ăn bằng nĩa” ở Mỹ năm 1966, “còn giữ được căn nhà”). Tuy vậy vẫn có những chi tiết chỉ nằm ở một nguồn hoặc là kiến thức phổ thông; chúng được liệt kê trong `note` của từng bài và hiện trong Info. Hai bài dùng Wikipedia làm một trong các nguồn (Bạch Đằng) hoặc một trang tổng hợp phổ thông (History Hit cho Mansa Musa).
6. **Âm thanh.** Chưa thử với tai người: bộ kiểm thử chỉ xác nhận lệnh phát được gọi. Chất lượng giọng tùy thiết bị. Micro chưa thử.
7. **Thiết bị thật.** Kiểm thử chạy trên Chromium giả lập máy tính và Pixel 7. Chưa thử trên iPhone/Safari, chưa thử thao tác cài lên màn hình chính trên điện thoại thật.

## 5. Tự kiểm theo mục nghiệm thu

| Mục | Kết quả |
|---|---|
| Mở web là học được ngay từ Today, xong trong một lần ngồi | Đạt (ước tính 18–21 phút) |
| Mỗi bài có nguồn trong Info, mọi từ mục tiêu xuất hiện đúng nghĩa | Đạt: 194/194 từ có mặt ở ít nhất hai câu |
| Số câu luyện khác nhau giữa các bài | Đạt: 11, 12, 10, 14, 13, 11, 9, 11 |
| Không có thẻ lật hay bài kiểm tra rời | Đạt |
| Đổi ngày thì từ đến hạn đúng lịch; sai thì về mốc đầu | Đạt (thử +1, +2, +40 ngày) |
| Tắt giữa chừng, mở lại đúng bài đúng bước | Đạt |
| Xuất, xóa, nhập lại khôi phục đủ, kể cả lịch ôn | Đạt (Replace và Merge) |
| Dùng được trên điện thoại và khi mất mạng | Đạt trên giả lập; xem mục 4.7 |
| `DECISIONS.md` và `CONTENT_GUIDE.md` | Có |

Còn một cảnh báo của công cụ kiểm tra được giữ có chủ ý: “position” trong câu “Anyone would be nervous in that position” mang nghĩa “hoàn cảnh”, khác nghĩa mục tiêu “vị trí”, nên không đánh dấu.

## 6. Lô kế tiếp nên là gì

1. **A2 · Pass 1, bài 9–16** (khoảng 190 từ nữa). Chủ đề còn thiếu: đời sống, khoa học; lịch sử châu Á ngoài Việt Nam, châu Mỹ Latinh. Ứng viên cần xác minh trước khi nhận: lịch Gregory “mất” mười ngày năm 1582; con tàu Vasa chìm ngay chuyến đầu năm 1628; kênh đào Suez; vì sao bàn phím có thứ tự QWERTY; giấc ngủ của cá heo; đợt dịch nhảy múa năm 1518.
2. Bài ngữ pháp còn thiếu ở mục 2 và câu diễn đạt lại cho các từ độ khó 3.
3. Đối chiếu cấp độ từ với danh sách chính thức của Oxford.
4. Nhờ một người Việt giỏi tiếng Anh đọc lại bản dịch của 8 bài đầu.
5. Sau khi A2 · Pass 1 đủ bộ từ: Pass 2 (chia lại nhóm, chuyện mới), rồi B1.

## 7. Việc cần bạn

Để dùng trên điện thoại và cài lên màn hình chính, web phải nằm ở một địa chỉ https. Việc đó cần một tài khoản lưu trữ web tĩnh của bạn (GitHub Pages, Netlify, Cloudflare Pages đều có gói miễn phí). Đây là điểm dừng theo quy tắc “cần tài khoản”.

## 8. Cập nhật 2026-11-12 (theo phản hồi đầu tiên của bạn)

Các mục dưới đây **thay thế** những chỗ tương ứng ở mục 1–5.

| Yêu cầu của bạn | Đã làm |
|---|---|
| Bấm Start ở Today thì vào một bài đọc | Start mở thẳng bài đọc của hôm nay (bài đang dở, nếu không thì bài mới). Bài ngữ pháp không còn chen vào Today; chỉ khi đã học hết bài đọc mới gợi ý ngữ pháp hoặc đọc lại bài có điểm thấp nhất. |
| Các nút bước (Learn words / Read & listen / Practice) bấm được để lùi hoặc tiến | Bấm được, đi theo mọi hướng, vị trí trong từng bước được giữ. |
| Practice đầy đủ hơn: hiểu bài, từ vựng của bài, ngữ pháp | Practice là một bài kiểm tra ba phần: **Understanding the story** (6–10 câu), **Vocabulary of this story** (cả 23–26 từ mục tiêu được hỏi trong chính bài đọc, dạng “The story with gaps”, cộng các câu về từ dễ nhầm), **Grammar of this story** (4–7 câu). Tổng 25–34 mục mỗi bài. |
| Có chấm điểm, hiện điểm cạnh tên bài | Mỗi câu 1 điểm, cần gợi ý thì nửa điểm, mỗi chỗ trống 1 điểm. Điểm phần trăm hiện cạnh tên bài trong danh sách Reading, trong bài, ở Today (điểm trung bình) và trong Progress (lần gần nhất, cao nhất, số lần làm, điểm từng phần). Làm lại được. |
| Tìm từ vựng bằng tiếng Việt | Ô tìm kiếm có lựa chọn English / Tiếng Việt; gõ có dấu hay không dấu đều được (“ky su” ra “engineer”). |

**Thay đổi kéo theo, do tôi quyết định:**

1. **Ràng buộc cứng số 3 được nới theo lời bạn.** Bản yêu cầu gốc cấm điểm số; yêu cầu mới của bạn có chấm điểm, nên tôi làm theo yêu cầu mới. Chỉ Practice của bài đọc được chấm. Ôn cách quãng, bài ngữ pháp, bài viết và nói theo vẫn không có điểm. Vẫn không có thẻ lật, bảng xếp hạng, đồng hồ đếm ngược.
2. **Thêm bước “Grammar” giữa Read & listen và Practice.** Bước này tự dựng từ dữ liệu sẵn có: mỗi cấu trúc chính của bài có cách dùng, công thức và các câu lấy từ chính bài đọc. Lý do: Practice giờ hỏi ngữ pháp có tính điểm, nên cần chỗ xem lại trước khi làm. Bỏ qua được bằng nút “Go to practice”.
3. **Lượt ôn chuyển xuống cuối bài.** Vì Start phải vào thẳng bài đọc, các từ đến hạn được hỏi trong “Quick recall” ở cuối bài (từ khó nhất của bài vừa học cộng từ cũ đến hạn, trong giới hạn mỗi ngày). Today vẫn có nút “Review now” để ôn trước nếu muốn.
4. **Câu luyện thêm khi sai không tính điểm.** Sai một từ thì thêm một câu mới với từ đó; sai một cấu trúc thì thêm một câu khác của bài ngữ pháp tương ứng.
5. **Bài học dài hơn: ước tính 28–32 phút** (trước là 18–21 phút), vì Practice tăng từ 9–14 lên 25–34 mục. Con số này vẫn là ước tính. Nó chạm vào ràng buộc “xong trong một lần ngồi”; vị trí được lưu ở mọi bước, nhưng nếu bạn thấy quá dài thì cần chọn: rút bớt Practice, hoặc cho phép làm Practice vào hôm sau.

**Tự kiểm sau cập nhật:** `tools/e2e-test.py` 62/62 đạt, `tools/check-content.js` 0 lỗi. Số mục kiểm tra theo bài (hiểu bài / từ vựng / ngữ pháp): 27 (8/14/5), 29 (8/14/7), 27 (8/15/4), 34 (9/18/7), 32 (10/17/5), 29 (9/14/6), 25 (6/14/5), 30 (10/15/5).

## 9. Cập nhật 2026-11-12 (theo phản hồi thứ hai của bạn)

**Bạn quyết định:** làm đề xuất 1 và 3; không làm đề xuất 2 (nghe lại cách quãng) và 4 (câu hỏi dừng chân giữa bài); giữ nguyên độ dài bài học; bỏ yêu cầu về số phút học mỗi ngày.

| Việc | Đã làm |
|---|---|
| Thêm từ bất kỳ vào hàng ôn khi đọc | Bấm một từ trong bài, chọn “Add to my review”. Từ có trong bộ từ thì vào hàng ôn như từ mục tiêu. Từ ngoài bộ từ được lưu thành “từ của riêng bạn” kèm đúng câu trong bài, và được ôn theo cùng lịch 1 → 3 → 7 … ngày bằng ba dạng luân phiên: điền từ vào câu đó, nghe câu rồi gõ từ, tự viết một câu (không lặp một dạng hai lần liên tiếp). Xem và gỡ ở Progress → My words. |
| Kể lại bằng giọng nói | Ở bước cuối sau Practice có khối “Or tell it out loud”: thu âm, nghe lại mình, nghe bài mẫu. Không chấm điểm; bản thu chỉ nằm trong bộ nhớ của trang. |
| Bỏ yêu cầu về thời lượng | Ràng buộc cứng số 4 (“xong trong một lần ngồi”) bị bỏ khỏi `CONTENT_GUIDE.md`. Bài đọc giữ 28–32 phút. Thời gian ước tính vẫn hiện để biết trước, không còn là giới hạn. Giới hạn số mục ôn mỗi ngày vẫn mặc định 15 để lượng ôn dồn lại được chia nhỏ, và có thêm lựa chọn “No limit” trong Settings. |

**Giới hạn cần biết của “từ của riêng bạn”:**

- Từ ngoài bộ từ không có định nghĩa tiếng Anh hay phiên âm. Phần giải thích khi ôn là nghĩa tiếng Việt ngắn (nếu từ đó đã được chú thích trong bài) và bản dịch cả câu. Tôi không tự sinh nghĩa hàng loạt cho các từ này.
- Mỗi từ chỉ có một ngữ cảnh: câu mà bạn đã bấm. Dạng từ được giữ nguyên như trong câu (ví dụ “melting”, không quy về “melt”).
- Thu âm cần trình duyệt cho phép micro, tức là web chạy qua https hoặc localhost. Trang xuất bản trên claude.ai chặn micro, nên ở đó chỉ nghe được bài mẫu.

**Tự kiểm:** `tools/e2e-test.py` 68/68 đạt (thêm 6 phép kiểm cho hai tính năng mới), `tools/check-content.js` 0 lỗi. Việc thu âm thật qua micro chưa được thử; bộ kiểm thử chỉ xác nhận các nút có mặt và bài mẫu hiện ra.

## 10. Lô A2 · Pass 1, bài 9–17 (2026-11-12)

**Yêu cầu:** viết lô bài kế tiếp (8–10 bài) cho lượt đang dở, đúng `CONTENT_GUIDE.md`, tự động hoàn toàn. Đã viết 9 bài, mỗi bài chạy `node tools/check-content.js <id>` đến khi 0 lỗi, 0 cảnh báo.

| n | Bài | Chủ đề · vùng · thời kỳ | Từ | Từ mục tiêu | Practice (hiểu/từ/ngữ pháp) | Ước tính | Nguồn |
|---|---|---|---|---|---|---|---|
| 9 | The Warship That Sank on Its First Day | history · Thụy Điển · 1628 | 746 | 24 | 27 (8/12/7) | 31 phút | Bảo tàng Vasa (2 trang), Britannica, The World, Smithsonian |
| 10 | Half Asleep, Half Awake | nature · đại dương · hiện nay | 710 | 24 | 27 (9/12/6) | 30 phút | Scientific American, Live Science, National Geographic |
| 11 | The Farmers Who Dug for Water and Found an Army | history · Trung Quốc · 210 TCN / 1974 | 720 | 22 | 27 (9/11/7) | 30 phút | Britannica, National Geographic (2 bài), World History Encyclopedia |
| 12 | The Doctor Who Asked Doctors to Wash Their Hands | science · Áo · 1847 | 761 | 23 | 28 (9/12/7) | 31 phút | James Lind Library, Embryo Project (ASU), Wikipedia |
| 13 | The Olympic Race With a Car, a Dog and Some Apples | life · Mỹ · 1904 | 748 | 23 | 25 (8/11/6) | 29 phút | Smithsonian, HISTORY |
| 14 | The Year February Had 30 Days | history · châu Âu · 1582–1923 | 783 | 23 | 28 (9/13/6) | 31 phút | Britannica (2 trang), timeanddate (2 trang), Tøndering, Mental Floss (2 bài), Snopes, Historic UK, History of Parliament |
| 15 | The Doctor in the Hut (Yersin) | history · Việt Nam / Hồng Kông · 1894 | 738 | 21 | 27 (9/12/6) | 30 phút | Britannica, J. Military & Veterans’ Health, SCMP, Whonamedit, Victorian Web |
| 16 | The Dog Walk That Gave Us Velcro | engineering · Thụy Sĩ · 1941–1955 | 661 | 21 | 24 (7/12/5) | 28 phút | National Inventors Hall of Fame, Lemelson-MIT, Velcro Companies, HookandLoop |
| 17 | The Lost City That Was Never Lost | history · Peru · 1450 / 1911 | 624 | 20 | 26 (9/12/5) | 27 phút | UNESCO, Yale News, Andina, History Today, EBSCO, History Collection |

Từ mới của lô nằm ở `data/words-a2-02.js` (201 từ, mỗi bài một mục `# ---- <id>`).

**Quyết định mới:**

1. **Khôi phục ràng buộc cứng số 4 (“xong trong một lần ngồi”).** Ở mục 9, tôi đã bỏ cả ràng buộc này, trong khi bạn chỉ yêu cầu bỏ giới hạn số phút học mỗi ngày. Đó là tôi hiểu quá tay. `CONTENT_GUIDE.md` nay ghi lại: không giới hạn phút mỗi ngày, nhưng mỗi bài (Learn words → Read & listen → Grammar → Practice) phải làm xong trong một buổi, A2 ước tính 25–32 phút. Cả 17 bài A2 nằm trong khoảng 25–32 phút.
2. **Số câu Practice theo độ khó, không theo con số cố định.** Từ 24 đến 28 câu. Mỗi bài ghi lý do trong `practiceNote`. Ví dụ: bài lịch (14) có quy tắc năm nhuận và nhiều mốc năm nên có câu áp dụng quy tắc và câu nối năm với nước; bài Yersin (15) dồn câu từ vựng vào các từ chức năng khó (while, whose, among, against); bài Velcro (16) ngữ pháp đơn giản nên chỉ 5 câu ngữ pháp.
3. **Số từ mục tiêu thấp hơn chuẩn.** `CONTENT_GUIDE.md` yêu cầu 23–26 từ mỗi bài, tỷ lệ từ mới 3,5–5%. Lô này có 20–24 từ mỗi bài, tỷ lệ 2,8–3,4% (8 bài đầu: 3,6–4,3%). Lý do: các bài dài hơn (620–790 từ, để kể đủ sự thật), và với ba bài cuối (15–17) tôi không tìm được thêm từ A2 khớp tự nhiên với chuyện mà không phải thêm chi tiết thiếu nguồn. Kho A2 chưa dùng vẫn còn 474 mục (446 là từ nội dung), nên đây không phải do hết từ. Bù lại, các từ của bài trước xuất hiện lại đúng nghĩa đều được đánh dấu `{…}` (ôn nhẹ trong ngữ cảnh). Nếu bạn muốn giữ đúng 3,5%, lô sau cần bài ngắn hơn (600–650 từ) hoặc nhóm từ khác.
4. **Giai thoại ghi rõ là giai thoại.** “One report says…” (Yersin trả tiền cho hai lính canh — chỉ SCMP ghi; sách phổ thông kể là thủy thủ), “There is an old story…” (quần của Carvajal bị cắt — Smithsonian ghi “legend has it”), “People say…” (Carvajal thua xúc xắc — “reportedly”), bạo loạn “Give us our eleven days” (bốn nguồn nói có lẽ không có thật). Không đưa vào: câu “ngày 30/2 duy nhất trong lịch sử” (Mental Floss, có nguồn khác nhắc ngày 30/2 ở Liên Xô), nguyên văn lời đùa của Franklin (hai nguồn trích hai câu khác nhau), tên Jan Mashiani (chỉ trong chú thích ảnh), tuổi 11 của cậu bé ở Machu Picchu (một nguồn).
5. **Sửa nhỏ trong ứng dụng:** khi bấm một từ không đánh dấu mà bài có `gloss` cho nó, nghĩa trong câu hiện trước, mục từ điển hiện sau kèm lời nhắc. Lý do: “World’s Fair” (hội chợ) trước đây hiện nghĩa “fair = công bằng”; “waved” (vẫy tay) hiện nghĩa “wave = sóng”. Giới hạn: nút “Add to my review” trên từ đó vẫn thêm mục từ điển, không thêm nghĩa trong câu. Đã ghi cách dùng vào `CONTENT_GUIDE.md` mục 2.
6. **Công cụ kiểm tra:** thêm các dạng chính tả Mỹ còn thiếu (color, favorite, neighbor, center, meters, liters, kilometer…) vào bảng quy đổi về dạng Anh của bảng tham chiếu.
7. **Ghi chú cấp độ từ** ở `data/words-a2.js` không còn ghi “194 từ”, mà áp dụng cho mọi từ A2 ở cả hai file.
8. `sw.js`: tăng tên bộ nhớ đệm lên `english-improve-v4` để máy đã mở web tải dữ liệu mới.

**Chỗ các nguồn lệch nhau (chi tiết đầy đủ trong `note` của từng bài, hiện ở Info):** số người chết trên tàu Vasa (khoảng 30 hay 30–50); số tượng đất nung (khoảng 7.000 hay 8.000); tỷ lệ tử vong ở hai khoa sản của Semmelweis (ba nguồn ba con số — bài theo James Lind Library); quãng đường Lorz ngồi ô tô (10 hay 11 dặm), táo hỏng hay táo xanh, một hay nhiều con chó; năm bằng sáng chế Thụy Sĩ của Velcro được cấp (1954 hay 1955 — bài không nêu); chuyến đi của de Mestral (rừng hay dãy Alps — bài viết “mountains”); tên gia đình ở Machu Picchu (Recharte hay Richarte); ngày mất của Yersin trên Whonamedit tự mâu thuẫn (bài theo Britannica).

**Kiểm thử:** `tools/check-content.js` 0 lỗi; còn 9 cảnh báo cũ có chủ ý (“position” ở bài 7, danh từ “half” ở bài 10 — từ mục tiêu là trạng từ). `tools/e2e-test.py` 68/68 đạt. Thêm một phép thử riêng: bấm “Fair” trong bài 13 hiện “hội chợ (World’s Fair)” trước, không lỗi JavaScript.

**Độ phủ hiện tại của A2 · Pass 1:** 17 bài, 395 từ mục tiêu khác nhau, không từ nào lặp trong lượt. Bảng tham chiếu có 867 mục A2; đã phủ 393 mục (45%) cộng 2 từ viết kiểu Mỹ (behavior, traveler). Còn 474 mục chưa dùng, trong đó 28 chỉ là từ chức năng (his, may, shall…), thường được học qua ngữ pháp hơn là làm từ mục tiêu.

**Chưa xác minh (bổ sung cho mục 4):**

- Mỗi bài liệt kê trong `note` các chi tiết chỉ có một nguồn hoặc là kiến thức phổ thông. Đáng chú ý: Yersin lập trường y Hà Nội năm 1902, cây cao su và ký ninh (một nguồn mỗi chi tiết); Simond và bọ chét năm 1898 (một nguồn); Velcro dùng trên Apollo 11 và trên giày cuối thập niên 1960 (chỉ trang của công ty Velcro); độ cao 2.430 m và khoảng 200 công trình ở Machu Picchu (chỉ UNESCO); nhiều thành phố Việt Nam có đường Yersin (kiến thức phổ thông).
- Bài 13 chỉ có hai nguồn; nhiều chi tiết nhỏ (bảy ngọn đồi, bốn bác sĩ và một giờ, chuyện Garcia) chỉ có ở Smithsonian.
- Một số nguồn là trang phổ thông hoặc trang của bên liên quan: Wikipedia (bài 12), History Collection (bài 17), HookandLoop và Velcro Companies (bài 16, đều là bên bán hàng). Mỗi chi tiết chính vẫn có thêm ít nhất một nguồn khác.
- Bản dịch tiếng Việt, định nghĩa, ví dụ và ghi chú của 201 từ mới do AI soạn, chưa có người hiệu đính. Phiên âm lấy từ cùng nguồn với bảng tham chiếu, đổi /əʊ/ thành /oʊ/ theo giọng Mỹ, và sửa tay vài chỗ theo cách đọc Mỹ phổ biến (catch /kætʃ/, against /əˈɡenst/).
- Chưa đọc lại lô này bằng một người khác hoặc một tác tử độc lập.
- Giới hạn đã biết của bản xuất bản trên claude.ai: trình xem chặn việc tải tệp, nên nút xuất dữ liệu (tệp sao lưu) không hoạt động ở đó. Bản chạy từ thư mục `english-improve` (hoặc sau này trên GitHub Pages/Netlify) không bị giới hạn này.

**Lô kế tiếp đề xuất:** A2 · Pass 1, bài 18–26 (khoảng 200 từ nữa). Chủ đề còn ít: body, space, nature; châu Phi ngoài Mali, Trung Đông, Đông Nam Á ngoài Việt Nam. Ứng viên cần xác minh trước: kênh đào Suez; thứ tự QWERTY của bàn phím; đợt “dịch nhảy múa” năm 1518; con chó Laika bay vào vũ trụ năm 1957; trận lụt mật đường ở Boston năm 1919; vụ nổ Tunguska năm 1908. Khi Pass 1 đủ khoảng 860 từ thì sang Pass 2.

## 11. Cập nhật 2026-11-12 (theo phản hồi thứ ba của bạn)

**Bạn yêu cầu:** thích chuyện lịch sử châu Âu thời Trung cổ; lịch sử chỉ cần nhỉnh hơn các chủ đề khác một chút; áp dụng cho các bài sau, 17 bài hiện có giữ nguyên. Đưa dự án lên GitHub để AI khác làm, Claude đóng vai trò quản lý.

1. **Tỷ lệ chủ đề (từ bài 18).** `CONTENT_GUIDE.md` không còn ghi “khoảng một nửa là lịch sử”. Quy định mới: trong mỗi lô, số bài lịch sử nhiều hơn chủ đề đứng thứ hai tối đa 1 bài (lô 9 bài: 3 lịch sử, các chủ đề khác 1–2). Khoảng một nửa số bài lịch sử là châu Âu Trung cổ (thế kỷ 5–15). 17 bài đầu có 9 bài lịch sử; không sửa.
2. **Chuẩn bị cho làm việc song song.** Thêm `AGENTS.md` (luật cho AI làm việc; `CLAUDE.md` và `GEMINI.md` trỏ về đây), CI chạy công cụ kiểm tra và kiểm thử giao diện trên mọi PR (`.github/workflows/check.yml`), xuất bản GitHub Pages khi merge (`.github/workflows/pages.yml`), mẫu issue và PR. Để các PR không sửa chung một file: từ bài 18, từ mục tiêu mới khai báo ngay đầu file bài đọc; `data/manifest.js` có sẵn một dòng bị chú thích cho mỗi bài của lô, người viết chỉ bỏ `//`. Đã thử: chuyển phần từ của bài 17 vào file bài đọc thì công cụ kiểm tra vẫn 0 lỗi.
3. **Người làm không sửa `DECISIONS.md`.** Quyết định và chỗ lệch nguồn ghi trong mô tả PR; quản lý ghi vào đây khi merge. Mỗi PR bài đọc phải có bảng “chi tiết → nguồn” có trích câu gốc, để việc duyệt không phải tra lại từ đầu.
4. **Repo GitHub cũ.** `ChanHoang/English-Improve` đã có một dự án khác: bản trước, kiến trúc khác (một file `index.html` 31 MB, 5.943 từ, có flashcard và quiz), khoảng 280 MB, tự đồng bộ từ Google Drive, đang chạy ở chanhoang.github.io/English-Improve. Bản này không đẩy lên đó. Ngày 12/11/2026, bạn tạo repo mới `ChanHoang/English-reading`; mã nguồn đã đẩy lên nhánh `main`. Lần chạy CI đầu tiên trên GitHub: Content checker và End-to-end test đều đạt; Publish site lỗi vì Pages chưa bật (Settings → Pages → Source: GitHub Actions).

**Lô kế tiếp đề xuất (bài 18–26):** 3 lịch sử (2 châu Âu Trung cổ + 1 vùng khác), 2 khoa học hoặc cơ thể, và mỗi chủ đề thiên nhiên, vũ trụ, kỹ thuật, đời sống 1 bài. Ứng viên Trung cổ cần xác minh trước: người Viking ở Bắc Mỹ (L’Anse aux Meadows, vòng gỗ cho năm 1021); sách Domesday năm 1086; “tấm thảm” Bayeux thật ra là tranh thêu; mộ thuyền Sutton Hoo; các phiên tòa xử động vật thời Trung cổ (con lợn ở Falaise năm 1386). Ứng viên khác: kênh đào Suez, thứ tự QWERTY, con chó Laika năm 1957, trận lụt mật đường ở Boston năm 1919.

## 12. Lô A2 · Pass 1, bài 18–26 (2026-11-13)

**Yêu cầu:** Claude tự viết lô 18–26 như lô trước (không giao cho AI khác), theo quy định chủ đề mới.

| n | Bài | Chủ đề · vùng · thời kỳ | Từ | Từ mục tiêu | Practice (hiểu/từ/ngữ pháp) | Ước tính | Số nguồn |
|---|---|---|---|---|---|---|---|
| 18 | The Viking Village and the Storm on the Sun | history · Canada · 1021 | 613 | 19 | 25 (8/12/5) | 27 phút | 6 |
| 19 | The Slowest Drop in the World | science · Úc · 1927–nay | 604 | 13 | 23 (7/11/5) | 25 phút | 5 |
| 20 | The Elephants Who Call Each Other by Name | nature · Kenya · 2024 | 610 | 15 | 23 (7/11/5) | 25 phút | 2 |
| 21 | The Tapestry That Is Not a Tapestry | history · Anh / Pháp · 1066–nay | 606 | 11 | 23 (8/10/5) | 24 phút | 4 |
| 22 | The First Webcam Watched a Coffee Pot | engineering · Anh · 1991–2001 | 612 | 12 | 23 (8/11/4) | 25 phút | 3 |
| 23 | Two Peach Baskets and Thirteen Rules | life · Mỹ · 1891 | 600 | 10 | 24 (8/11/5) | 25 phút | 3 |
| 24 | One Twin in Space, One Twin on Earth | body · Mỹ / vũ trụ · 2015–2019 | 605 | 7 | 21 (7/10/4) | 23 phút | 2 |
| 25 | The King Who Gave His People an Alphabet | history · Hàn Quốc · 1443 | 604 | 9 | 22 (8/10/4) | 23 phút | 3 |
| 26 | A Hello in Vietnamese, Far Out in Space | space · vũ trụ · 1977–nay | 601 | 7 | 21 (7/10/4) | 23 phút | 4 |

Tỷ lệ chủ đề: lịch sử 3 (2 bài châu Âu Trung cổ: Viking, Bayeux), mỗi chủ đề khác 1. `CONTENT_GUIDE.md` sửa lại câu chữ cho khớp: lịch sử nhiều nhất nhưng không quá một phần ba lô. Câu cũ “hơn chủ đề đứng thứ hai tối đa 1 bài” mâu thuẫn với chính ví dụ của nó.

**Quyết định mới:**

1. **Đổi hai bài so với kế hoạch.** Kế hoạch đầu có hiệu ứng Mpemba và tháp nghiêng Pisa. Đã tra nguồn cho cả hai, nhưng bỏ vì mỗi bài chỉ dùng được 6–8 từ A2 còn lại. Thay bằng bài webcam đầu tiên (Cambridge 1991) và bài bóng rổ (Springfield 1891), vì hai chuyện này có nhiều từ đời sống hơn (screen, laptop, app, coach, score…).
2. **Số từ mục tiêu giảm mạnh và còn thấp hơn chuẩn.** Lô này có 7–19 từ mỗi bài (tổng 103), tỷ lệ từ mới 1,2–3,1%, trong khi chuẩn là 23–26 từ và 3,5–5%. Nguyên nhân: 348 từ nội dung A2 còn lại gần như chỉ thuộc đời sống hằng ngày (nhà cửa, đồ ăn, công việc, đi lại, giải trí, sức khỏe, công nghệ). Chúng không có chỗ tự nhiên trong chuyện lịch sử hay khoa học, và tôi không thêm chi tiết thiếu nguồn để nhét từ. Bù lại, từ của các bài trước được đánh dấu lại nhiều hơn ở đúng nghĩa. Mỗi bài vẫn 600–613 từ và 21–25 câu luyện, nên vẫn xong trong một lần ngồi (23–27 phút).
3. **Công cụ mới `tools/unused-words.js`:** liệt kê từ của một cấp chưa có trong bộ từ. `CONTENT_GUIDE.md` thêm bước 0: xem danh sách này trước khi chọn chuyện.
4. **Từ mới khai báo ngay đầu file bài đọc** (quy ước của mục 11), áp dụng cho cả 9 bài.
5. **Công cụ kiểm tra:** thêm `toward`, `percent`, `flown` vào bảng quy đổi.
6. **Chuyện có câu tiếng Việt (bài 26).** Câu chào tiếng Việt trên Đĩa Vàng chỉ đặt ở dòng dịch tiếng Việt. Trong câu tiếng Anh chỉ dùng bản dịch tiếng Anh của NASA, để công cụ kiểm tra không coi các chữ tiếng Việt là từ vượt cấp.

**Chưa xác minh hoặc chỉ một nguồn** (chi tiết trong `note` của từng bài):

- **Bài 20 (voi) và bài 24 (cặp song sinh) chỉ có hai nguồn.** Không mở được bài gốc trên nature.com và trang của NASA vì các trang này chặn truy cập tự động.
- **Một số nguồn là trang phổ thông.** Today I Found Out (bài 23) là nguồn duy nhất cho tỉ số 1–0, chuyện trèo thang và giá 4,3 triệu đô.
- **Chi tiết chỉ có một nguồn, tiêu biểu:**
  - Bài 21: 627 nhân vật và hơn 700 con vật; khoản bảo đảm 800 triệu bảng.
  - Bài 22: người mua là Spiegel Online.
  - Bài 25: lời Jeong In-ji về “một buổi sáng, mười ngày”.
  - Bài 26: tên người nói tiếng Việt (Trần Trọng Hải) và chi tiết giọng miền Nam.
- **Kiến thức phổ thông, không lấy từ nguồn đã đọc:**
  - Bài 26: Voyager 1 cách Trái Đất hơn 20 tỷ km; tín hiệu radio mất gần một ngày.
  - Bài 25: cách ghép khối chữ Hangul.
  - Bài 19: một số loại nhựa biến dạng chậm khi chịu tải lâu.
- **Bài 21 (Bayeux) có chi tiết hiện tại:** tấm thêu đang ở Bảo tàng Anh từ 10/9/2026 đến 11/7/2027. Sau tháng 7/2027, phần “Right now” của bài sẽ cần sửa.

**Độ phủ A2 · Pass 1 sau lô này:** 26 bài, 498 từ mục tiêu không lặp. Đã phủ 496 trên 867 mục A2 của bảng tham chiếu (57%). Còn 371 mục, trong đó 348 là từ nội dung.

**Đề xuất cho lô 27 trở đi:** chọn chuyện có thật thuộc đời sống hằng ngày để dùng hết các từ còn lại. Ứng viên cần xác minh trước:
- William Addis làm bàn chải đánh răng trong tù (khoảng năm 1780): prison, brush.
- Trận khói mù ở London năm 1952: pollution, smoke.
- Chuyến bay chở khách thương mại đầu tiên năm 1914: airline, passenger.
- Tàu điện ngầm London năm 1863: railway, platform, passenger.
- Chiếc xe đẩy siêu thị năm 1937: store.
- Bức ảnh “selfie” đầu tiên năm 1839: photograph.

Lịch sử Trung cổ châu Âu vẫn chiếm khoảng một nửa số bài lịch sử, nhưng nên chọn chuyện có nhiều từ đời sống (ăn uống, chợ, nghề nghiệp thời Trung cổ).


## 13. Lô A2 · Pass 1, bài 27–54: phủ hết từ A2 (2026-11-13)

**Yêu cầu (13/11/2026):** viết tiếp đến khi phủ hết từ A2; mở rộng thể loại bài đọc để dễ dùng từ mục tiêu; kiểm soát nguồn không cần quá chặt, nhưng không được bịa; không hỏi quyền truy cập web, trang nào không vào được thì bỏ qua.

| n | Bài | Chủ đề · vùng · thời kỳ | Từ | Từ mục tiêu | Practice (hiểu/từ/ngữ pháp) | Ước tính | Số nguồn |
|---|---|---|---|---|---|---|---|
| 27 | Is It a Lorry or a Truck? | language · Britain & USA · 1783 · nay | 795 | 28 | 27 (9/12/6) | 32 phút | 3 |
| 28 | Four Days of Work, Five Days of Pay | work · Britain · 2022–2024 | 726 | 28 | 27 (8/12/7) | 30 phút | 3 |
| 29 | The Day the Mona Lisa Disappeared | history · France & Italy · 1911–1914 | 778 | 25 | 24 (8/10/6) | 29 phút | 2 |
| 30 | Eleven Days Without Agatha Christie | culture · England · 1926 | 698 | 22 | 26 (8/12/6) | 29 phút | 2 |
| 31 | One Day, Two Concerts, the Whole World | culture · England & USA · 1985 | 682 | 18 | 25 (8/11/6) | 27 phút | 2 |
| 32 | The President and the Bear | history · USA & Germany · 1902–1906 | 613 | 12 | 24 (8/10/6) | 25 phút | 2 |
| 33 | A Hundred Years in a Bowl of Pho | food · Vietnam · 1900s · nay | 652 | 18 | 25 (8/11/6) | 27 phút | 2 |
| 34 | The King Who Built a Fairy-Tale Castle | travel · Germany · 1869–1892 | 622 | 15 | 23 (8/9/6) | 25 phút | 2 |
| 35 | What the Iceman’s Body Tells Us | body · Italy & Austria · khoảng 3300 TCN | 613 | 14 | 25 (8/11/6) | 26 phút | 1 |
| 36 | From a Penny Stamp to a Christmas Text | life · Britain · 1840 · 1992 | 605 | 13 | 23 (8/9/6) | 24 phút | 2 |
| 37 | Did Einstein Fail Math? | science · Germany & Switzerland · 1895–1935 | 625 | 14 | 24 (8/10/6) | 25 phút | 2 (chưa mở) |
| 38 | The First Train Under a City | engineering · England · 1863 · nay | 609 | 12 | 23 (8/9/6) | 24 phút | 1 |
| 39 | Marie Curie and Her Little Vans | science · Poland & France · 1867–1934 | 601 | 10 | 24 (8/10/6) | 25 phút | 2 |
| 40 | The First Space Travelers Were Not People | space · USA & Soviet Union · 1947–1998 | 606 | 9 | 24 (8/10/6) | 25 phút | 1 |
| 41 | A Park on Top of a Volcano | travel · USA · 1872 · nay | 600 | 11 | 24 (8/10/6) | 25 phút | 1 |
| 42 | The Town With 45 Kinds of Rubbish | life · Japan · 1997 · nay | 629 | 9 | 25 (8/11/6) | 25 phút | 4 |
| 43 | The Little Man Who Made the World Laugh | culture · England & USA · 1889–1977 | 614 | 10 | 25 (8/11/6) | 25 phút | 1 |
| 44 | A Hotel Room the Size of a Bed | travel · Japan · 1979 · nay | 604 | 9 | 23 (8/9/6) | 24 phút | 1 |
| 45 | How Do You Say Hello? | life · World · nay | 614 | 10 | 25 (8/11/6) | 25 phút | 1 |
| 46 | Cash, Cards and Tips | work · USA & World · 1950 · nay | 607 | 9 | 23 (8/9/6) | 24 phút | 2 |
| 47 | Eleven Days of Snow and Ice | sport · France · 1924 | 604 | 8 | 24 (8/10/6) | 24 phút | 1 |
| 48 | Sports Words at the Office | language · USA & Britain · nay | 616 | 6 | 21 (8/8/5) | 22 phút | 1 |
| 49 | A Diary in the Back House | history · Netherlands · 1942–1947 | 605 | 6 | 23 (8/9/6) | 23 phút | 1 |
| 50 | Old Stories Inside Everyday Words | language · England & USA · 1540 · nay | 627 | 7 | 25 (9/10/6) | 25 phút | 6 |
| 51 | The First Airline | travel · Florida, USA · 1914 | 618 | 4 | 26 (11/8/7) | 24 phút | 3 |
| 52 | The Red Carpet | culture · Greece & USA · 458 BC · nay | 619 | 5 | 25 (10/9/6) | 24 phút | 2 |
| 53 | Two Wheels, Three Wheels | engineering · Germany · 1885–1888 | 613 | 4 | 24 (9/9/6) | 23 phút | 5 |
| 54 | Home Words at Work | language · English at work · nay | 624 | 12 | 27 (9/12/6) | 26 phút | 2 |

**Quyết định mới:**

1. **Nới quy tắc nguồn từ bài 27.** Mỗi bài dựa trên ít nhất **một** nguồn đáng tin đã mở và đọc trong phiên; kiến thức phổ thông dùng được nhưng phải ghi trong `note`. Bài 1–26 vẫn theo chuẩn cũ (hai nguồn). Đã sửa `CONTENT_GUIDE.md` (quy tắc 1, bước 2), `AGENTS.md` (ràng buộc 1) và công cụ kiểm tra (`needs at least one source`). Trang Info trong app nói rõ hai mức này.
2. **Thêm chủ đề.** `EI.TOPICS` thêm work, travel, food, culture, sport, language. Mặc định: lịch sử 2, mỗi chủ đề khác 1. Có thêm thể loại **bài giải thích có thật**: nghĩa và nguồn gốc từ (27, 48, 50, 54), phong tục (45), cách trả tiền (46), địa điểm (34, 41, 44). Bài giải thích không có cốt truyện, nên phần hiểu bài là chọn nghĩa đúng trong ngữ cảnh.
3. **Cờ `unchecked`.** Bài 37 (Einstein) viết khi công cụ đọc web bị giới hạn. Nội dung là các sự kiện được ghi chép rộng rãi, chưa mở nguồn trong phiên. Bài có `unchecked: true`, và app hiện dòng “sources not opened yet” thay cho ngày kiểm tra.
4. **Số từ mục tiêu giảm dần.** Bài 27–28 có 28 từ; bài 47–53 chỉ còn 4–8 từ. Đây là các từ khó đặt vào chuyện. Không nhét từ bằng chi tiết thiếu nguồn: bài vẫn 600–800 từ, các từ của bài trước được đánh dấu lại ở đúng nghĩa.
5. **Mười bài ước tính 22–24 phút**, dưới chuẩn 25–32: 36, 38, 44, 46–49, 51–53. Công cụ không cảnh báo mức này. Vẫn xong trong một lần ngồi, nhưng nếu muốn đúng chuẩn thì cần thêm 1–2 câu luyện mỗi bài.
6. **Sửa bài 42 (Kamikatsu).** Bản cũ có ba câu không nguồn nào nói: lò đốt lớn mới quá đắt, không có xe chở rác, phân loại vất vả với người già. Đã đọc thêm World Economic Forum và zwtk.jp, rồi sửa: chính phủ coi khí thải dioxin là không an toàn; người không có xe nhờ thị trấn đến lấy rác; tình nguyện viên giúp người già không có xe. WEF còn nói người dân thấy phân loại “không khó đến thế”.
7. **Công cụ:**
   - `check-content.js` thêm `jewelry`, `math`, `organisation`, `anymore` vào bảng quy đổi.
   - `e2e-test.py` đổi từ khóa tìm `disc` thành `discover`. Bài 37 thêm từ `discussion`, nên từ khóa cũ trả về 3 dòng thay vì 2.
   - `sw.js` lên `english-improve-v6`.

**Tỷ lệ chủ đề.** Lô này: language 4, culture 4, travel 4, history 3, life 3, work 2, science 2, engineering 2, còn lại mỗi chủ đề 1. Trong lô, lịch sử không còn đứng đầu, vì phải chọn chuyện theo từ còn lại. Tính cả 54 bài, lịch sử vẫn nhiều nhất: 15 bài, các chủ đề đứng sau có 4–5 bài. Ba bài lịch sử của lô (Mona Lisa 1911, gấu Teddy 1902, Anne Frank 1942) không có bài nào thuộc châu Âu Trung cổ, trái với ưu tiên trong `CONTENT_GUIDE.md` (khoảng một nửa số bài lịch sử). Lý do: các từ còn lại là từ đời sống hiện đại. Lô tiếp theo nên bù lại.

**Chưa xác minh hoặc chỉ một nguồn** (chi tiết trong `note` của từng bài):

- **Bài 37:** chưa mở nguồn nào trong phiên (cờ `unchecked`).
- **Mười bài chỉ dựa trên một nguồn:** 35, 38, 40, 41, 43, 44, 45, 47, 48, 49. Ở các bài khác, nhiều chi tiết cũng chỉ có một nguồn; `note` ghi rõ nguồn nào nói gì.
- **Chi tiết mà các nguồn nói khác nhau** đã được viết chung chung:
  - Bài 51: ngày chuyến bay cuối cùng (27/4 hay 5/5/1914); người mua vé đầu tiên là cựu thị trưởng St. Petersburg theo IATA và Space.com (Vintage Aviation News ghi Tampa).
  - Bài 52: năm phát sóng màu.
  - Bài 53: dung tích và công suất động cơ.
- **Kiến thức phổ thông, không lấy từ nguồn đã đọc** (tiêu biểu):
  - Bài 27: các cặp từ Anh/Mỹ.
  - Bài 50: nguồn gốc từ lemon.
  - Bài 51: chuyến bay Hà Nội – TP.HCM khoảng hai giờ.
  - Bài 52: diễn viên trao giải; thảm đỏ đón tổng thống.
  - Bài 53: cách gọi “mô tô chạy xăng đầu tiên”.
  - Bài 54: phần lớn các nghĩa thông dụng (paper jam, a real headache, Lovely!, for good…).

**Độ phủ A2 · Pass 1 sau lô này:** 54 bài, 846 từ mục tiêu không lặp. `node tools/unused-words.js A2 --content` báo 0 mục còn lại: toàn bộ 867 mục A2 của bảng tham chiếu đã được phủ hoặc là từ chức năng được lọc ra.

**Đề xuất tiếp theo:**
- Pass 2 của A2: ôn lại từ đã học trong chuyện mới, ưu tiên các từ chỉ xuất hiện ở bài có mật độ từ thấp.
- Hoặc bắt đầu B1.
- Bổ sung câu luyện cho mười bài dưới 25 phút.
- Mở nguồn cho bài 37 khi có dịp.


## 14. Đồng bộ giữa các máy bằng mã, không có tài khoản (2026-11-13)

**Yêu cầu:** đồng bộ tiến độ khi học trên nhiều thiết bị. Bản dùng chính là GitHub Pages, dưới 5 người học.

**Quyết định:**

1. **Không làm hệ thống tài khoản.** Với dưới 5 người, tài khoản (email + mật khẩu, Supabase hay Firebase) buộc phải lưu dữ liệu cá nhân và thêm SDK, trái hai ràng buộc gốc. Thay vào đó dùng **mã đồng bộ** 16 ký tự ngẫu nhiên (80 bit, bảng chữ Crockford base32, không có I, L, O, U). Mã là khóa duy nhất trên máy chủ.
2. **Máy chủ:** một Cloudflare Worker (`sync/worker.js`) không phụ thuộc thư viện, lưu trong Workers KV. Ba lệnh GET/PUT/DELETE trên `/v1/s/<mã>`.
   - **Ghi kèm phiên bản:** máy gửi `base` là phiên bản nó đã đọc; nếu bản lưu đã khác thì máy chủ trả 409 kèm bản mới.
   - **Xóa để lại dấu:** xóa thì để lại dấu “deleted” (410) trong 90 ngày, để các máy khác tự ngừng.
   - **Giới hạn:** tối đa 1 MB mỗi mã; mã không ghi gì trong khoảng 13 tháng sẽ tự hết hạn.
   - **Trang được phép:** chỉ nhận yêu cầu từ `https://chanhoang.github.io`; đổi bằng biến `ALLOWED_ORIGINS`.
3. **Trình duyệt vẫn là bản chính** (học offline như cũ). Đồng bộ = đọc bản trực tuyến → gộp bằng đúng quy tắc Import → Merge → ghi lại nếu khác.
   - So sánh bằng “dấu vân tay” không phụ thuộc thứ tự, nên hai máy đã giống nhau thì không ghi thêm.
   - Đồng bộ khi mở web, khi quay lại tab, khi có mạng lại, 5 phút một lần nếu có thay đổi, và bằng nút Sync now. Khi đóng tab, máy gửi nhanh thay đổi nếu dữ liệu dưới 60 KB.
   - Không đồng bộ khi đang làm dở một bài học, để không đổi dữ liệu giữa chừng.
4. **Không đồng bộ** cài đặt, màn hình đang mở, ngày xuất file. Erase all progress cũng ngừng đồng bộ trên máy đó (bản trực tuyến không bị xóa).
5. **Ẩn khi chưa cài:** thẻ Sync chỉ hiện khi `EI.SYNC_URL` (trong `js/core.js`) có địa chỉ Worker. Bản một file trên claude.ai không có đồng bộ, vì trang ở đó không được gọi máy chủ ngoài.
6. **Service worker** không lưu cache các yêu cầu `/v1/s/`. Cache lên `english-improve-v7`.
7. **Kiểm thử:**
   - `tools/sync-test.mjs`: 13 kiểm tra cho Worker, với KV giả.
   - `tools/e2e-test.py`: thêm 9 kiểm tra hai “máy” trình duyệt, chạy Worker thật trên máy qua `tools/sync-dev-server.mjs` (tạo mã, nhập mã sai và đúng, gộp tiến độ hai chiều, cài đặt không bị đồng bộ, xóa bản trực tuyến).
   - CI chạy cả hai.

**Đánh đổi đã chấp nhận:**
- Ai có mã thì đọc và sửa được tiến độ của người đó. Đây là dữ liệu học, không nhạy cảm.
- Workers KV có độ trễ lan truyền giữa các vùng. Nhờ ghi kèm phiên bản và luôn gộp (không xóa), độ trễ đó chỉ làm chậm một lượt đồng bộ, không làm mất dữ liệu.
- Gói miễn phí giới hạn 1.000 lần ghi/ngày cho cả tài khoản. Khoảng 12 lần ghi mỗi giờ cho mỗi người đang học, nên đủ cho dưới 5 người.

**Trạng thái (13/11/2026, 13:30):** Worker đã cài ở `https://ei-sync.chanhoang226.workers.dev`; `/health` trả `{"ok":true,"kv":true}`. `EI.SYNC_URL` đã điền, thẻ Sync đã hiện trên GitHub Pages. Từ môi trường của quản lý không gọi được tới workers.dev (mạng bị chặn), nên lần thử tạo mã và nhập mã với máy chủ thật do chủ dự án làm trên hai máy.

## 15. Giọng đọc AI tạo sẵn (Kokoro) (2026-11-14)

- **Không dùng âm thanh của Cambridge** hay từ điển khác: điều khoản API của Cambridge cấm lưu bản sao, và muốn dùng trong ứng dụng phải ký thỏa thuận riêng.
- **Dùng Kokoro-82M** (Apache-2.0), tạo sẵn MP3 cho bài đọc và từ vựng; giọng trình duyệt chỉ còn làm dự phòng. Lý do: cùng giọng trên mọi máy, nghe được offline, không tốn phí theo lượt nghe, không cần khóa API.
- **Giọng:** `af_heart` (điểm A, cao nhất trong bảng chấm của tác giả Kokoro) và `af_bella` (A-). Chọn ngẫu nhiên nhưng ổn định theo từng bài đọc và từng mục từ. Giọng nam tốt nhất chỉ đạt C+, nên không dùng. Chủ dự án đã nghe mẫu và chọn cả hai giọng.
- **Ngắt dài hơn:** 0,45 s sau dấu phẩy, 0,55 s sau `;` `:` `—`, 0,9 s cuối câu. Không ngắt trong số (`3,000`) hay sau viết tắt (`St.`).
- **Ngoại lệ quy tắc “không file nhị phân lớn”:** cho phép thư mục `audio/`, MP3 đơn kênh 48 kbps, dự kiến khoảng 100 MB. Phải dừng lại báo nếu vượt 200 MB.
- **Nhãn trung thực:** web ghi rõ là “AI voice (Kokoro)”, không để người học nghĩ là giọng người thật.
- **Người làm:** chủ dự án đổi ý, giao cho Claude làm luôn trong phiên quản lý (không dùng Gemini). File việc `tasks/audio-kokoro.md` vẫn giữ làm đặc tả.
- **Cách đặt tên file:** theo băm của chính câu chữ (`audio/<EI.audioKey(text)>.mp3`, hàm cyrb53 dùng chung cho app và công cụ), nên mọi chỗ phát âm thanh (bài đọc, từ, câu ví dụ, luyện nghe, chính tả, shadowing) tự tìm được file mà không phải sửa từng chỗ. Câu trùng nhau chỉ có một file.
- **Phát:** một thẻ `<audio>` dùng chung, mở khóa bằng âm lặng ngay trong lần chạm đầu (điện thoại chặn phát tự động), tải file thành blob để tránh yêu cầu Range qua service worker; tốc độ phát theo cài đặt, giữ cao độ. Lỗi tải → giọng trình duyệt.
- **Service worker:** file âm thanh nằm trong cache riêng `ei-audio-v1`, không bị xóa khi app cập nhật; tải khi nghe lần đầu, không tải trước.
- **Công cụ:** `tools/audio-items.js` (danh sách câu và giọng), `tools/make-audio.py` (tạo, chỉ làm lại phần thay đổi, `--check`, `--shard k/n` để chạy song song), `tools/audio-lexicon.json` (sửa cách đọc: viết tắt, số La Mã, °C, £/$, p.m.). Mô hình tải về `tools/.kokoro/`, không commit.
- **Kết quả (2026-11-14):** 4.049 file (câu bài đọc, từ, câu ví dụ; câu trùng chỉ một file), 106 MB; Heart 1.974, Bella 2.075. Tạo bằng hai tiến trình song song, khoảng 2 giờ. Đo trên file: ngắt sau dấu phẩy khoảng 0,5 s, cuối câu khoảng 0,93 s. Kiểm thử 84/84, `make-audio.py --check` sạch. Chưa có người nghe hết: chủ dự án nghe và báo chỗ đọc sai để thêm vào `tools/audio-lexicon.json`, rồi chạy lại `make-audio.py` (chỉ tạo lại câu bị đổi).

## 16. Sửa giao diện v0.1.1 và cách đánh số phiên bản (2026-11-14)

- **Số phiên bản:** `v0.<giai đoạn>.<lần sửa>`, theo `ROADMAP.md`. Giai đoạn = một lô bài đọc và từ mới; lần sửa = thay đổi không thêm từ hay bài. Hiện cạnh nút Info (`EI.VERSION`). A2 · Pass 1 là v0.1; bản sửa này là v0.1.1.
- **Lộ trình:** v0.2 A2 Pass 2, v0.3–v0.4 B1, v0.5 B1 Pass 2, v0.6–v0.8 B2, v0.9–v1.0 C1. Số bài, số từ là ước tính từ danh sách Oxford.
- **Giữ chỗ đang xem:** Show meaning, Hide meaning, Known (Learn words, trang từ) và trả lời câu hỏi trong Practice không còn cuộn về đầu trang.
- **Trình phát:** thanh thời lượng của cả bài (tổng độ dài các câu; độ dài file lấy từ `audio/index.js`, giọng trình duyệt thì ước tính và ghi “~”), kéo để nhảy tới câu và đúng giây trong câu. Đổi tốc độ khi đang phát file thì đọc tiếp; giọng trình duyệt không đổi tốc độ giữa chừng được nên đọc lại câu đó. Pause rồi Play đọc tiếp từ chỗ dừng.
- **Practice chia phần:** mỗi phần (Understanding the story, Vocabulary, Grammar) hiện hết câu hỏi một lúc, trả lời theo thứ tự nào cũng được; câu thêm sau khi sai (không chấm điểm) nằm cuối phần đang làm. Phải trả lời hết một phần mới sang phần sau. Tiến độ làm dở của phiên bản cũ (mỗi câu một trang) được làm lại từ đầu bài luyện.
- **Sao lưu:** không bỏ. Đồng bộ không thay được file sao lưu: lỗi hoặc thao tác xóa trên một máy sẽ được chép sang mọi máy, và bản trên mạng hết hạn sau 400 ngày không dùng. Khi đã bật đồng bộ thì không còn nhắc sao lưu; nút Export/Import vẫn ở Settings.

## 17. v0.2 (A2 · Pass 2) giao cho ChatGPT (2026-11-14)

- Chủ dự án đã nối ChatGPT với GitHub và giao v0.2 cho ChatGPT. Quản lý (Claude) chia việc, duyệt và merge PR, tạo giọng đọc.
- **24 bài** (`a2-p2-01` … `24`), không thêm từ. Từ được phân: 594 từ A2 chỉ mới gặp ở một bài Pass 1, mỗi từ thuộc đúng một bài, 23–26 từ một bài, nhóm theo chủ đề của chuyện gợi ý. 65 từ còn lại (từ chức năng, chính tả Anh) ở `tasks/a2-p2-spare.md`. Lộ trình cũ ghi “khoảng 20 bài”; tăng lên 24 để phủ gần hết số từ mới gặp một lần.
- Chuyện gợi ý đã đối chiếu với tiêu đề 54 bài Pass 1 để không trùng (bỏ Semmelweis, bóng rổ, Mona Lisa, tin nhắn đầu tiên, tàu điện ngầm London, Bertha Benz, Diners Club vì Pass 1 đã kể). Chưa tra nguồn cho chuyện gợi ý; người làm phải tra.
- Chủ đề: lịch sử 2 bài (cả hai thời Trung cổ châu Âu: chiếc nĩa, Magna Carta), còn lại xen sport, body, food, work, travel, engineering, nature, science, culture, language, space, life. Châu Á 5 bài (có Việt Nam: chữ Quốc ngữ), châu Phi 2.
- 4 đợt × 6 bài. Một bài = một nhánh = một PR. `data/manifest.js` có dòng đặt sẵn cho từng bài, xen dòng chú thích để các PR song song merge không xung đột (đã thử bằng git).
- Quy định Pass 2: `CONTENT_GUIDE.md` mục 1b. App đã chạy được bài Pass 2 (thử bằng một bài giả): danh sách, Learn words, Practice chia phần, Coverage.
- v0.1.2: bước Learn words của bài Pass 2 ghi “Ôn lại … từ đã gặp ở Pass 1”.

## 18. Giọng Heart cho mọi nội dung mới; GitHub tự tạo giọng đọc (2026-11-14)

- **Chủ dự án:** “từ nay về sau hãy lấy giọng heart”. Mọi câu, từ và câu ví dụ **mới** dùng `af_heart`. 4.049 file đã có giữ nguyên giọng (Heart 1.974, Bella 2.075); chủ dự án đã quyết định không tạo lại (09:29 cùng ngày). `tools/audio-items.js` lấy giọng của file đã có trong `audio/manifest.json`, còn lại là Heart. Hệ quả: nếu sửa một câu của bài Pass 1 đang đọc bằng Bella, câu đó sẽ đọc bằng Heart.
- **Không giao việc tạo âm thanh cho ChatGPT.** Lý do: mỗi PR sẽ sửa cùng `audio/index.js` (một dòng dài) và `audio/manifest.json`, nên các PR làm song song chắc chắn xung đột; mỗi phiên phải tải mô hình 350 MB. Thay vào đó, workflow `.github/workflows/audio.yml` chạy trên GitHub sau mỗi lần nội dung vào `main`: kiểm tra (`make-audio.py --check`), nếu thiếu thì cài Kokoro (mô hình được cache), tạo file, kiểm tra lại, commit vào `main` bằng `github-actions[bot]`, rồi chạy lại “Publish site” (commit bằng GITHUB_TOKEN không tự kích hoạt workflow khác). Không ai phải làm tay.

## 19. Bỏ ChatGPT, Claude làm v0.2 (2026-11-14)

- Thử giao bài `a2-p2-01` cho Codex: lần đầu Codex bị chặn Internet nên dừng đúng quy định; lần sau viết được bài (theo Codex: 603 từ, 23 từ mục tiêu, kiểm tra đạt) nhưng không đẩy được lên GitHub (403) và giao diện Codex của chủ dự án không có nút tạo PR. Bài đó chưa lên repo và không dùng.
- Chủ dự án: “Hãy bỏ qua việc này. Sau này bạn sẽ làm những việc này.” Claude viết 24 bài v0.2 theo `tasks/a2-p2-*.md` khi chủ dự án yêu cầu. Các file việc, danh sách từ và quy định Pass 2 giữ nguyên.

## 20. Bài a2-p2-01 (Abebe Bikila), v0.1.3 (2026-11-14)

- Bài Pass 2 đầu tiên, Claude viết để chủ dự án xem thử trước khi làm tiếp. 679 từ, 23 từ mục tiêu (bỏ `track` vì mục từ là “vết, dấu vết”, không phải đường chạy; bỏ `goal`, `crowded` vì không có nguồn cho câu tự nhiên), ước tính 30 phút, 28 câu luyện.
- Nguồn: World Athletics (chính), Wikipedia (Abebe Bikila; Obelisk of Axum), Britannica. Bỏ câu “trước cuộc đua hầu như không ai biết tên anh” vì không nguồn nào đã đọc nói vậy. Không dùng cụm “người châu Phi da đen đầu tiên giành vàng” (nguồn đã đọc chỉ nói “người Ethiopia đầu tiên”).
- Số phiên bản: bài Pass 2 không thêm từ mới, nên theo quy tắc của chủ dự án là tăng số thứ ba (v0.1.3). Đủ 24 bài thì lên v0.2.

## 21. v0.2: đủ 24 bài A2 · Pass 2 (2026-11-14)

- Chủ dự án: “Hãy hoàn thành v0.2”. Claude viết `a2-p2-02` … `a2-p2-24` theo file việc, mỗi bài một commit trên `main`, kiểm tra `check-content` 0 error, 0 warning cho từng bài. Không có số phiên bản trung gian: v0.1.3 lên thẳng v0.2.
- Mỗi bài có ít nhất hai nguồn đã mở trong phiên (trừ khi một nguồn chính thức đủ chi tiết), ghi ở `sources`; chi tiết một nguồn, kiến thức phổ thông và chỗ các nguồn lệch nhau ghi ở `note`. Khi nguồn lệch (ví dụ ngày Amundsen khởi hành 19 hay 20/10/1911, ngày về 25 hay 26/1/1912), bài viết mức chung (“tháng 10”, “cuối tháng 1”). Giai thoại ghi rõ là giai thoại (“The story says…”, “Montessori wrote…”). Đoạn lời khuyên ở cuối một số bài (Hubble, Montessori, Glennie) ghi trong `note` là lời của bài, không phải của nhân vật.
- Từ mục tiêu: 563 từ ôn lại (534 từ đã phân, 29 từ lấy từ `a2-p2-spare.md`). 60 từ đã phân bị bỏ vì không có câu đúng nghĩa mục từ và có nguồn; danh sách ở cuối `tasks/v0.2.md`. Các từ này vẫn chỉ gặp ở Pass 1 và có thể dùng cho B1 · Pass 2 hoặc bài sau.
- Quy tắc nghĩa được áp chặt: chỉ đánh dấu một từ (mục tiêu hay “ôn kèm”) khi nghĩa **và** từ loại khớp mục từ. Ví dụ đã bỏ: `tip` (mục từ là tiền boa, không phải lời khuyên), `dark` (mục từ là danh từ “bóng tối”, không dùng cho “trời tối”), `goal` (mục từ là mục tiêu, không phải bàn thắng), `degree` (bằng đại học, không phải độ), `farm`, `text`, `copy`, `fish` (mục từ là động từ). Lượt rà cuối bỏ đánh dấu 29 chỗ “ôn kèm” sai nghĩa trong 11 bài.
- Bài Glennie là người đang sống: chỉ dùng chi tiết từ bài viết của chính bà (Hearing Essay, trang tiểu sử) và Polar Music Prize; câu nói của bà được diễn ý thay vì trích dài.

## 22. Sửa giao diện v0.2.1 (2026-11-14)

Yêu cầu của chủ dự án và cách làm:
1. **Pass 1 / Pass 2 trong Reading:** thêm hai nút chọn lượt dưới nút cấp độ; danh sách chỉ hiện bài của lượt đang chọn (mặc định là lượt của bài đang mở, nếu không thì Pass 1).
2. **Bấm câu khi đang phát:** lỗi có thật. Bấm vào câu chỉ đổi số câu hiện tại mà không dừng câu đang đọc, nên khi câu cũ đọc xong, trình phát tăng số câu thêm một (nhảy qua câu đã chọn). Nay bấm vào câu nào thì đọc ngay câu đó; bấm lại đúng câu đang đọc (ví dụ để tra từ) thì không đọc lại. Khi đang dừng, bấm câu chỉ chọn câu đó để Play đọc từ đấy.
   **Khung bên trái:** khi vùng bài đọc rộng từ khoảng 66rem (màn hình máy tính rộng, hoặc bật Focus), nghĩa từ (khung trên) và câu + bản dịch + nghe (khung dưới) hiện ở cột trống bên trái bài, không che bài. Màn hình hẹp và điện thoại vẫn dùng cửa sổ nổi. Lựa chọn “Tiếng Việt” được giữ khi bấm sang câu khác.
   **Cambridge:** trang Cambridge không cho nhúng vào trang khác (máy chủ của họ chặn), và file âm thanh của họ cũng không lấy trực tiếp được từ trình duyệt. Vì vậy liên kết mở một cửa sổ nhỏ riêng cạnh trang (trên điện thoại là tab mới). Thêm liên kết này ở bước Learn words.
3. **Cột bài đọc:** bỏ giới hạn 38rem của đoạn văn; trang đọc rộng tối đa 50rem (khoảng 48rem khi có khung bên trái).
4. **Lùi / tiến:** mỗi lần chuyển trang hoặc chuyển bước của bài được ghi vào lịch sử trình duyệt. Mũi tên ở đầu thanh menu (máy tính) và thanh trên cùng (điện thoại), nút Back/Forward của trình duyệt, cử chỉ vuốt lùi trên điện thoại đều quay lại đúng trang và đúng bước (ví dụ từ bài ngữ pháp về lại bài đang đọc, giữ chỗ đang đọc). Nút lên danh sách trên điện thoại đổi thành chữ “List” để khỏi nhầm với mũi tên lùi.
5. **Giải thích các lựa chọn sai:** giao diện đã hiện lý do dưới từng lựa chọn khi có dữ liệu. Hiện chỉ câu ngữ pháp có lý do cho từng lựa chọn (263 câu); 1.460 lựa chọn sai trong câu hiểu bài và từ vựng của 78 bài chưa có. Viết thêm là việc nội dung lớn, chờ chủ dự án quyết định.
6. **Bỏ ước tính:** bỏ số từ và số phút ở danh sách bài, phút ở Today, ở danh sách và trang ngữ pháp, ở Review và Quick recall. Vẫn giữ các số thống kê trong Progress (số từ đã đọc, thời gian học), vì đó là việc đã làm, không phải ước tính.

## 23. Phím tắt tự chọn, lùi/tiến theo giây, cột đọc 800 px (v0.2.2, 2026-11-14)

- Chủ dự án: phím tắt không dùng phím đặt sẵn mà do người học chọn. Settings → Audio có 4 dòng: Play / pause, Go back, Go forward, Hear the sentence again. Bấm “Set key” rồi nhấn một phím (có thể kèm Ctrl/Alt/Shift/Cmd); Esc để hủy; “Clear” để bỏ. Một phím chỉ gắn với một việc: gán phím đã dùng cho việc khác thì việc cũ mất phím đó. Mặc định không có phím nào, trừ phím “nghe lại câu” cũ (Alt+R) được giữ cho người đã dùng bản trước. Phím chỉ chạy ở bước Read & listen và khi không gõ vào ô nhập.
- Thanh phát có thêm nút −Ns / +Ns và ô chọn N (2, 3, 5, 10, 15, 30 giây; mặc định 5). Số giây tính theo thời gian nghe thật, nên ở tốc độ 1,5× vẫn lùi đúng N giây nghe. Với giọng trình duyệt (không có file), lùi/tiến rơi vào đầu câu gần nhất.
- Cột bài đọc: rộng 800 px và nằm chính giữa vùng đọc (trước đây cả cụm “khung bên trái + bài” được canh giữa nên bài lệch sang phải và khung lệch sang trái). Khung nghĩa từ/câu nằm ở khoảng trống bên trái khi vùng đọc rộng từ 1.360 px; hẹp hơn thì dùng cửa sổ nổi. Trên điện thoại, thanh phát xuống hai dòng.

## 24. Thêm 5 bài A2 · Pass 2 cho các từ còn gặp một lần (v0.2.3, 2026-11-15)

- Chủ dự án hỏi vì sao Pass 1 có 54 bài mà Pass 2 chỉ 24, rồi chọn cách 1: viết thêm bài Pass 2 cho 103 từ A2 vẫn chỉ gặp ở một bài sau v0.2.
- 5 bài mới: a2-p2-25 Jackie Robinson (16 từ), a2-p2-26 buổi chiếu phim của anh em Lumière (21 từ), a2-p2-27 tìm ra virus cúm năm 1933 (10 từ), a2-p2-28 golf trên Mặt Trăng (6 từ), a2-p2-29 trẻ em được gửi qua bưu điện (3 từ). Mỗi bài có 2–4 nguồn đã mở trong phiên; giai thoại (tàu hỏa lao ra màn ảnh, con chồn hắt hơi) được ghi rõ là giai thoại và nêu nguồn nói khác.
- Kết quả: còn **47 từ** chỉ gặp một lần. Phần lớn là từ đời sống hằng ngày khó đặt vào chuyện có thật (cupboard, dentist, sock, curly…) và từ chỉ dùng trong tiếng Anh-Anh (lorry, cooker, maths, chip, behaviour, traveller, jewellery) mà bài viết theo chính tả Mỹ. Đề xuất: để các từ này cho bài B1 dùng lại như từ quen, thay vì ép thêm bài A2.
- Pass 2 không bắt buộc 23–26 từ mục tiêu mỗi bài: 5 bài này có ít từ mục tiêu hơn vì chỉ nhắm đúng các từ còn thiếu; các từ A2 khác được đánh dấu “ôn kèm” khi đúng nghĩa.

## 25. v0.3: B1 · Pass 1, phần 1 (2026-11-15)

- Chủ dự án: “Hãy làm cách một đồng thời thực hiện luôn bản v3”. Làm theo `tasks/v0.3.md`.
- 16 bài B1 (b1-p1-01 … 16): Gutenberg; cơn sốt tulip; John Snow và cái bơm Broad Street; “Mùi hôi lớn” và cống Bazalgette; Shackleton và tàu Endurance; động đất San Francisco 1906; bộ cờ Lewis; chú chó Hachikō; tháp Eiffel; Apollo 13; hạ cánh trên sông Hudson 2009; Rosalind Franklin và Photo 51; ra đời World Wide Web; cỗ máy Antikythera; Everest 1953; lụt mật mía Boston 1919. Giữ đúng 16 chuyện của kế hoạch, không phải đổi chuyện.
- Từ: **364 từ B1 mới**, 20–25 từ mỗi bài (kế hoạch 22–26; ba bài cuối có 20–21 từ vì không ép từ không hợp chuyện). Mỗi từ có trong bảng tham chiếu Oxford 3000/5000 (bản bên thứ ba) ở cấp B1 đúng từ loại; định nghĩa chỉ dùng từ cấp B1 trở xuống; mỗi từ mục tiêu xuất hiện ở ít nhất hai câu đúng nghĩa. Phiên âm Mỹ của từ B1 do Claude viết, chưa đối chiếu với nguồn ngoài (ghi trong Info → Data sources).
- Ngữ pháp B1 nhóm 1: 8 bài (past perfect, used to/would, present perfect continuous, câu điều kiện loại 2, câu tường thuật, V-ing/to V, must/might/can’t để suy đoán, bị động ở các thì). Khi rà lại, phát hiện vài câu ở bài 03–06 bị gắn sai chủ điểm (câu không có modal gắn vào “suy đoán”, câu điều kiện thật gắn vào “loại 2”): đã sửa câu hoặc bỏ liên kết. Bài “must/might” thêm dạng quá khứ `must/might/can’t + have + V3` vì nhiều bài B1 dùng dạng này.
- Sự thật: mỗi bài dựa trên 2–3 nguồn đã mở trong phiên; chỗ các nguồn khác nhau (ngày chìm tàu Endurance, chiều cao Bậc Hillary, chiều cao và tốc độ sóng mật mía, tổng tiền bồi thường) ghi trong `note`, bài dùng con số tròn hoặc chung. Giai thoại (người tìm bộ cờ Lewis bỏ chạy, mùi mật mía mùa hè ở Boston) được ghi rõ là chuyện kể.
- Từ B1 có dạng giống từ A2 (ví dụ `leading`) có thể “chiếm” thẻ `{leading}` ở bài A2: đã sửa a2-p1-13 thành `{leading=lead}`. Khi thêm từ B1 là dạng -ing/-ed của từ A2, cần kiểm tra lại các thẻ trần ở bài A2.
- Công cụ kiểm tra thêm lỗi “topic not in EI.TOPICS” (ba bài B1 lúc đầu dùng chủ đề ngoài danh sách nên hiện “undefined”).
- Còn lại cho v0.4: khoảng 370 từ B1 chưa dùng (`node tools/unused-words.js B1 --content`), trong đó có các từ chỉ có cách viết Anh (analyse, centre, colour, favour, neighbourhood, queue…) cần quyết định cách xử lý; ngữ pháp B1 nhóm 2.

## 26. v0.4: B1 · Pass 1, phần 2 (2026-11-15)

- Chủ dự án: “Hãy làm tiếp v0.3” rồi “Đúng hãy làm v0.4”. Làm theo `tasks/v0.4.md`.
- 16 bài B1 (b1-p1-17 … 32): “The War of the Worlds” trên radio (1938); ảnh tiên nữ Cottingley; Mary Shelley và Frankenstein; Piggly Wiggly; quần jean Levi Strauss và Jacob Davis; Momofuku Ando và mì ăn liền; viên kim cương Cullinan; Kate Sheppard và quyền bầu cử của phụ nữ New Zealand (1893); cuộc tuần hành Jarrow (1936); đảo Ellis; Roger Bannister chạy một dặm dưới 4 phút; Helen Keller và Anne Sullivan; Deep Blue thắng Kasparov; chuyến bay đầu tiên vào bão (1943); Beatrix Potter và Lake District; Stanislav Petrov (1983). Đổi một chuyện so với kế hoạch: bánh quy sô-cô-la của Ruth Wakefield được thay bằng Momofuku Ando, vì chuyện bánh quy không đủ từ B1 còn lại.
- Từ: **283 từ B1 mới** (kế hoạch khoảng 370). Bảy bài đầu có 18–22 từ; các bài sau ít dần (24–25: 22–24 từ; 26–28: 17–20; 29–32: 8–14), vì các từ còn lại khó đặt đúng nghĩa vào một chuyện có thật. Không ép từ không hợp chuyện. Sau v0.4, bộ từ có 647 từ B1, tức 647/802 mục B1 của bảng tham chiếu. Trong 155 mục còn lại: 62 mục là nghĩa B1 của từ đã có trong bộ từ A2 (công cụ `unused-words.js` coi như đã có, nhưng nghĩa B1 chưa được dạy riêng), 17 mục là từ chức năng (giới từ, đại từ…) bị bỏ qua khi lọc `--content`, 76 mục được liệt kê là chưa dùng. Lưu ý: dòng “726 covered or filtered” của công cụ là tổng 647 + 62 + 17, không phải số từ đã dạy.
- Không dùng làm từ mục tiêu:
  - Từ chỉ có cách viết Anh trong bảng tham chiếu: analyse, centre (v), coloured, favour, neighbourhood, tyre (bài viết chính tả Mỹ).
  - Từ nhạy cảm, khó đặt tự nhiên vào bài học: sex, sexual, underwear, drunk, murder, killing.
  - Mục “nghĩa phụ” của từ A1–A2 (it (n), like (n), go (n), next (n), that (adv), this (adv), by (adv)): công cụ kiểm tra không phân biệt được nghĩa, nên mọi chỗ dùng nghĩa thường của từ đó đều bị báo “chưa đánh dấu”. Bài 27 thử that/this/by rồi bỏ vì lý do này.
  - cloth (n): mọi chữ “clothes” bị tính là cloth chưa đánh dấu (bài 21 bỏ từ này).
- Còn lại khoảng **57 từ B1 dùng được** (danh sách đầy đủ: `node tools/unused-words.js B1 --content`, trừ 19 mục ở trên), ví dụ: agent, album, apologize, appointment, arrest, bake, bee, border, campus, chest, clause, commit, consume, curtain, custom, diagram, discount, drum, educational, garage, gentleman, glove, grade, guilty, indoor, medium, poison, pray, princess, qualification, receipt, reference, reservation, rugby, shell, shy, slice, string, toe, tube. Đề xuất: v0.5 mở đầu bằng khoảng 3–4 bài B1 · Pass 1 bổ sung chọn chuyện theo nhóm từ này (ví dụ một chuyện về bưu điện, sân trường, bếp, thể thao), rồi mới làm B1 · Pass 2. Chủ dự án có thể đổi.
- Ngữ pháp B1 nhóm 2: 8 bài (n 9–16). Mỗi bài có ví dụ lấy từ bài đọc khi bài đọc có câu đúng cấu trúc (6/8 bài; wish và tương lai tiếp diễn/hoàn thành chưa có câu trong bài đọc nên chỉ dùng ví dụ tự viết). Bài câu hỏi đuôi: câu lỗi đổi thành “He works in the QC room, does he?” vì công cụ không tìm được từ sai có dấu nháy.
- Sự thật: mỗi bài dựa trên 2–6 nguồn đã mở trong phiên. Chỗ các nguồn khác nhau ghi trong `note`, và khi khác nhiều thì bài nêu thẳng trong truyện: số khán giả xem Bannister (khoảng 1.200 hay chưa đến 100), số trang trại Beatrix Potter để lại (14 hay 15, chính National Trust ghi cả hai), số chữ ký ở Jarrow (11.000 hay 12.000), tỷ lệ bị từ chối ở đảo Ellis (1% hay 2%). Câu nói không chắc chắn (một câu của Frances Griffiths về đinh ghim ở bài 18) đã bỏ. Lời nhận xét của bài (ví dụ “đó hẳn là năm phút dài nhất đời ông”) được liệt kê trong `note`.
- Bài học thêm: (1) gloss cho từ cấp A1–B1 cũng bị tính là “từ vượt cấp”, nên chỉ gloss từ B2 trở lên hoặc từ không có trong bảng tham chiếu; (2) thẻ trần ở bài cũ (`{expected}`, `{involved}`, ví dụ `{retired}`) có thể bị từ B1 mới cùng dạng chiếm: sau mỗi bài cần chạy kiểm tra toàn bộ và rà thẻ trần; (3) từ có dấu nháy trong lời trích (don’t, wasn’t…) cần gloss ngắn để không bị báo “không có trong bảng tham chiếu”.

## 27. v0.5: B1 · Pass 1, phần 3 — đủ bộ từ B1 (2026-11-15)

- Chủ dự án: “Chỉ cần thuộc bộ từ B1 mà chưa có thì làm hết, hãy làm tiếp các từ còn thiếu”. Làm theo `tasks/v0.5.md`.
- 20 bài B1 (b1-p1-33 … 52): bác sĩ Crippen bị bắt nhờ điện báo vô tuyến (1910); bánh mì cắt lát; William Webb Ellis và rugby; Karl von Frisch và điệu nhảy của ong; Thomas Cook (1841); sách Michelin; sáu nữ lập trình viên ENIAC; bộ đồ du hành Apollo của Playtex; cừu Dolly; Gertrude Ederle bơi qua eo biển Manche; gia đình von Trapp thật; “Silent Night” và đình chiến Giáng sinh 1914; Akira Yoshizawa và origami; lần quét mã vạch đầu tiên (1974); điều khoản “không có kẹo M&M nâu” của Van Halen; Grace Kelly gặp Hoàng tử Rainier; Nhà hát Opera Sydney; Starbucks và tên cỡ ly; Ruby Bridges (1960); phản xạ đầu gối, ngón chân và nước mắt.
- Từ: **155 mục B1 mới**, đủ **802/802** mục B1 của bảng tham chiếu (`node tools/unused-words.js B1` không còn mục nào). Gồm 57 từ còn lại, 62 nghĩa B1 của từ đã có ở A2, 17 từ chức năng, 7 nghĩa phụ của từ A1 (that/this/by trạng từ, like/go/next danh từ, it danh từ = IT), 6 từ có cách viết Anh, 6 từ nhạy cảm. Số từ mục tiêu mỗi bài giảm dần (15–16 ở bài đầu, 2–5 ở các bài cuối) vì các từ cuối khó đặt đúng nghĩa vào một chuyện có thật; không ép từ không hợp chuyện.
- **Khóa nghĩa** `từ~loại` (86 mục): mục từ có khóa như `award~v`, `that~adv`, `once~conj`, `water~v`; trong bài viết `{awarded=award~v}`; `targets` và khóa câu hỏi dùng khóa đầy đủ. Người học chỉ thấy phần trước `~` (`EI.hw`), nên nghe, Cambridge, ô gõ đáp án, câu hỏi ôn và danh sách từ đều dùng từ gốc. Chữ không đánh dấu ở bài khác vẫn tra mục từ cũ, nên nghĩa mới không chiếm chữ của bài A2. Sửa mã: `js/core.js` (thêm `EI.hw`, `e.hw`; câu hỏi ôn, phương án nhiễu và đề viết dùng `e.hw`), `js/ui.js` (mọi chỗ hiển thị từ), `tools/check-content.js` (kiểm tra định nghĩa theo `e.hw`; dạng bất quy tắc của analyze, colored, favor, neighborhood, tire, center), `tools/unused-words.js` (bảng đổi cách viết Anh–Mỹ; một mục tham chiếu được tính là đã dạy khi có mục từ cùng cấp cho từ đó; thêm `--pos`), `tools/audio-items.js` (đọc từ gốc).
- Cách viết Anh trong bảng tham chiếu (analyse, centre, coloured, favour, neighbourhood, tyre): bài viết chính tả Mỹ, công cụ hiểu hai cách viết.
- Từ nhạy cảm (sex, sexual, underwear, drunk, murder, killing): dùng trong ngữ cảnh lịch sử hoặc khoa học, viết nhẹ nhàng, không tả bạo lực (giới tính của mẫu mô trong vụ Crippen; sinh sản hữu tính ở cừu Dolly; công ty đồ lót làm bộ đồ du hành; người say trong chuyện Thomas Cook; “sự giết chóc dừng lại” trong đình chiến 1914).
- Chưa làm: **84 trường hợp từ loại thứ hai** (từ đã có ở B1 nhưng bảng tham chiếu còn ghi thêm một từ loại B1, ví dụ access (v), aim (v), extra (adv); xem `node tools/unused-words.js B1 --pos`). Đây không thuộc yêu cầu “từ chưa có”, có thể làm ở Pass 2 nếu chủ dự án muốn.
- Sự thật: mỗi bài dựa trên 2–8 nguồn đã mở trong phiên. Chỗ nguồn khác nhau ghi trong `note`, và khi quan trọng thì bài nói thẳng: thời gian của Ederle (14 giờ 31, 34 hay 39 phút; năm mất 2003 hay 2004), chuyện Utzon cắt quả cam (Bảo tàng Quốc gia Úc kể, chính Nhà hát Opera gọi là huyền thoại), Utzon không được mời hay từ chối dự lễ khánh thành, Grace Kelly đến cung điện đúng giờ hẹn (theo nhiếp ảnh gia Edward Quinn) hay đến muộn (Monaco Tribune), tuổi của cừu Dolly lúc chết, Il Giornale/“Il Giornali”, năm Grace Kelly lên Broadway (1949/1950). Giai thoại được nói rõ là giai thoại (chuột gặm đàn organ trong “Silent Night”, Saarinen nhặt bản vẽ trong đống bị loại).
- Bài học thêm: (1) không đánh dấu từ mục tiêu của bài khác (ví dụ `{shy}` trong bài Grace Kelly) — chỉ đánh dấu từ mục tiêu của chính bài; (2) độ dài bài thường bị ước tính thiếu khoảng 150 từ khi viết lần đầu, nên thêm chi tiết có nguồn chứ không thêm câu bình luận; (3) tránh “according to”, số thứ tự “-th”, “mid-” vì công cụ tính là từ ngoài bảng tham chiếu.
- Lộ trình dời: v0.6 = B1 · Pass 2 (khoảng 15 chuyện mới ôn từ B1, không thêm từ), B2 = v0.7–v0.9, C1 = v0.10, v0.11 và v1.0.

## 28. v0.5.1: danh sách từ trên điện thoại, nút nghe, hiện nghĩa nhanh, tải trang nhanh hơn (2026-11-16)

- Chủ dự án báo ba việc: ô chọn ở danh sách từ trên điện thoại bị lỗi (ảnh chụp: chữ “All states” bị cắt), muốn có nút âm thanh và nút hiện/ẩn nghĩa ngay ở danh sách, và trang mở chậm, nhất là lần đầu.
- Ô lọc bị cắt: cột danh sách là một cột flex có thanh cuộn; trình duyệt trên điện thoại co các mục trong cột lại, và ô `select` bị ép thấp hơn chữ. Sửa: `.list>*{flex-shrink:0}` và chiều cao cố định cho ô chọn ở cột này. Chưa kiểm tra được trên Safari iPhone thật (máy kiểm thử chỉ có Chromium); nếu vẫn lỗi, cần một ảnh chụp mới.
- Danh sách từ: mỗi dòng có nút nghe riêng (cùng biểu tượng tai nghe như trang từ, đọc bằng giọng AI nếu có file, không mở trang từ). Nút “Show meanings / Hide meanings” hiện nghĩa tiếng Việt (tối đa hai dòng) dưới mỗi từ; lựa chọn lưu trong Settings của máy (`settings.vmean`), không đồng bộ. Không hiện định nghĩa tiếng Anh ở danh sách để danh sách gọn; bấm vào từ vẫn mở trang chi tiết như cũ.
- Tốc độ, nguyên nhân: (1) khoảng 140 file nội dung được nạp **lần lượt**, file sau chờ file trước, nên lần đầu mất khoảng 140 lượt đi–về mạng; (2) mỗi lần mở app, trang gửi cho service worker cả danh sách file và service worker **tải lại tất cả** (khoảng 4 MB chưa nén), cộng thêm một lượt kiểm tra lại mỗi file khi trang dùng nó; (3) danh sách giọng đọc 240 KB và phông chữ Google chặn lần hiện đầu tiên.
- Sửa: tải song song nhưng chạy đúng thứ tự (`script.async = false`); khi đăng web, `tools/bundle.js` gộp các file nội dung thành `data/all.<mã băm>.js` và thêm một dòng `EI.bundle = …` vào bản `data/manifest.js` được đăng (mã nguồn trong repo không đổi, chạy thử tại máy vẫn dùng từng file); service worker chỉ tải file chưa có, dùng bản đã lưu của file gộp mà không kiểm tra lại (tên file đổi khi nội dung đổi), và xóa file gộp cũ; danh sách giọng đọc tải sau khi trang hiện; phông chữ tải không chặn trang (`media=print` rồi đổi sang `all`, kèm `preconnect`).
- Đây là bước gộp file khi đăng web, không phải bước build khi phát triển: người viết bài vẫn chỉ sửa file trong `data/`. CI chạy kiểm thử giao diện hai lần: với từng file và với bản đã gộp.
- Đo bằng Playwright, mạng giả lập độ trễ 120 ms, tải xuống 4 Mbps, CPU chậm 4 lần, máy chủ có nén gzip như GitHub Pages: lần mở đầu 23,2 giây → 5,2 giây (chỉ tải song song) → 4,1 giây (thêm file gộp); mở lại 1,4–2,8 giây → khoảng 0,9 giây. Đây là số đo giả lập, không phải đo trên điện thoại của chủ dự án.
- Còn có thể làm nếu vẫn chậm: file gộp khoảng 3 MB (1,1 MB khi nén); phần lớn là câu chữ, bản dịch và câu hỏi của 135 bài. Có thể tách nội dung từng bài ra và chỉ tải khi mở bài, nhưng đó là thay đổi lớn hơn (danh sách từ, “In stories” và ôn tập đang dùng toàn bộ bài), chưa làm.

## 29. v0.5.2: giải thích từng phương án trắc nghiệm (2026-11-16)

- Chủ dự án yêu cầu: viết giải thích cho phương án sai và rà lại giải thích của phương án đúng; giải thích phải cho người đọc biết **vì sao** sai để tránh lần sau, không phải kiểu “sai vì không đúng”; tránh phương án hiển nhiên sai (“như 1+1=3”); câu nào không đạt thì được đổi luôn câu hỏi.
- Phạm vi: toàn bộ 1.990 câu `mc` trong 135 bài đọc (gồm 123 câu đúng/sai), 74 câu `mc` trong 32 bài ngữ pháp A2–B1, và câu ôn tự tạo “Meaning in context”.
- Chuẩn viết giải thích ghi ở `CONTENT_GUIDE.md` mục 4 (“Giải thích phương án”): nhãn mở đầu cho biết loại lỗi (Sai nghĩa, Sai từ loại, Sai thì, Sai vì chỉ đúng một phần, Chưa đúng ở đây…), dẫn câu trong bài, nói rõ chỗ dễ nhầm.
- Đã thay phần lớn phương án vô lý hoặc chỉ giải thích được bằng “bài không nói vậy” bằng phương án dựng từ chi tiết khác của chính bài (con số khác, người khác, năm khác, nguyên nhân khác, điều bài nói ngược lại). Nhiều câu đúng/sai được viết lại thành bẫy thật (đổi số, đổi người, “both”, “always”, một vế đúng một vế sai), có `ref`. Câu từ vựng và ngữ pháp dùng phương án là từ cùng họ, từ gần chữ, từ gần nghĩa hoặc lỗi người Việt hay mắc.
- Bỏ các phương án có thể chấp nhận được bên cạnh đáp án (ví dụ “recently/previously”, “less” với danh từ đếm được, “who” cho con vật, “needs” trong câu tường thuật vẫn còn đúng, “very” thay cho “too”), bằng cách đổi phương án hoặc thêm ngữ cảnh vào câu hỏi.
- Câu ôn “Meaning in context”: nghĩa sai giờ lấy từ những từ dễ nhầm nhất — cùng từ loại, cùng bài đọc với câu đang ôn, cùng cấp — và mỗi phương án ghi rõ đó là nghĩa của từ nào, kèm nghĩa tiếng Việt. Trước đây chỉ ưu tiên cùng từ loại, chọn ngẫu nhiên trong cả bộ từ, và không có giải thích.
- `tools/check-content.js` giờ báo **lỗi** (không chỉ cảnh báo) khi một câu `mc` có phương án thiếu giải thích, khi giải thích của đáp án không bắt đầu bằng “Đúng”, khi phương án sai lại bắt đầu bằng “Đúng”, hoặc khi hai phương án trùng chữ. Thêm `tools/mc-review.js` (status, dump, apply) để rà và sửa hàng loạt.
- Không thêm từ hay bài đọc, nên là v0.5.2.

## 30. v0.5.3: sửa giao diện theo góp ý (2026-11-16)

- Chủ dự án góp ý 9 điểm (kèm ảnh chụp trang từ “accept” và trang Today). Đã sửa cả 9.
- Quick scan: mở ở B1 lại hiện bảng A2, vì nút “Quick scan” mở trang không mang theo cấp đang xem. Giờ trang mở đúng cấp trên màn hình, nút “Done” quay lại đúng cấp đó, và mục Vocabulary nhớ cấp xem gần nhất (chỉ trong lần mở app này). Nút chỉ ghi “Quick scan”.
- Nút lùi/tiến: chuyển từ cột menu sang đầu cột danh sách (cột 2), dính ở trên khi cuộn danh sách. Trang không có cột danh sách (Review, Quick scan) đặt nút ngay trên trang. Trên điện thoại vẫn ở thanh trên cùng.
- Danh sách từ: bỏ nút “Show meanings” hiện nghĩa mọi từ (thay quyết định ở §28); mỗi dòng có một con mắt riêng, nghĩa mở **cùng hàng** với từ, kèm loại từ. Loại từ không còn hiện ở dòng khi chưa mở. Cột danh sách của Vocabulary rộng hơn (20 → 23rem; 21rem ở màn hình 821–1100 px); các cột khác giữ nguyên để khung bên cạnh bài đọc vẫn hiện ở màn hình 1920 px. Khi tìm theo nghĩa tiếng Việt, nghĩa hiện ở mọi dòng (đó là thứ vừa tìm), không có con mắt.
- Nút hiện nghĩa (trang từ, bước Learn words, khung từ khi đọc): trước đây bấm “Show” ở bên trái, rồi nút “Hide” lại nằm tận bên phải. Giờ chỉ có một nút, đứng yên một chỗ; nghĩa mở ngay bên cạnh nó, bấm lại nút đó để ẩn. Nút đặt ngay dưới định nghĩa.
- Bỏ ghi chú nguồn giọng (Kokoro, giọng trình duyệt, “human US recording”) ở trang từ, bước Learn words, khung từ, câu hỏi nghe và thanh phát. Ghi chú này chỉ còn ở Settings → Audio và Info → Audio. Liên kết Cambridge Dictionary giữ lại, ngắn hơn.
- Bỏ dòng “Difficulty” ở trang từ (dữ liệu độ khó vẫn dùng nội bộ để chọn từ cho Quick recall).
- Chọn một từ ở dưới danh sách làm danh sách nhảy lên đầu, vì cả trang được vẽ lại. Giờ khi ở cùng một mục (chọn từ, chọn bài ngữ pháp, chọn chuyện, hay nút lùi/tiến), danh sách giữ nguyên vị trí cuộn.
- Practice của bài ngữ pháp: trước đây mỗi lần một câu, làm xong không xem lại được. Giờ hiện tất cả câu cùng lúc (như Practice của bài đọc), làm theo thứ tự nào cũng được; câu đã làm giữ nguyên lựa chọn và giải thích. Lựa chọn được lưu (`S.gram[id].a`), nên tải lại trang vẫn xem được. Bài xong khi mọi câu đã trả lời. “Practice again” xóa câu trả lời nhưng giữ trạng thái “done”. Tiến độ dở dang kiểu cũ (chỉ có số câu) không giữ được lựa chọn cũ, nên các câu đó hiện lại như chưa làm.
- Today: chữ “Today” hiện ba lần (menu, đầu cột 2, tiêu đề trang) và ngày hiện hai lần. Giờ “Today” chỉ còn ở menu, tiêu đề trang là ngày, cột 2 chỉ còn lịch ba tuần. Số từ đến hạn chỉ còn ở trang chính (cạnh nút Review now). Cùng lý do, bỏ tiêu đề mục ở đầu cột 2 của mọi mục (Vocabulary, Grammar, Reading, Progress, Settings, Info): menu đã cho biết đang ở mục nào.
- Kiểm thử giao diện thêm các kiểm tra cho từng điểm trên (122 kiểm tra).

## 31. v0.6: B1 · Pass 2 (2026-11-20)

- Chủ dự án: “Hoàn thành phần tiếp theo theo kế hoạch”. Claude (vai quản lý) tự viết cả 15 bài, commit thẳng vào `main` theo từng bài; kế hoạch và trạng thái ở `tasks/v0.6.md`. Phát hành từng đợt 5 bài: v0.5.4 (01–05), v0.5.5 (06–10), v0.6 (11–15).
- Không phân từ trước (khác v0.2). Chọn chuyện và đọc nguồn trước, rồi mới chọn từ B1 có câu đúng nghĩa, đúng từ loại trong chuyện. Từ chỉ chọn trong các mục B1 mới gặp ở đúng một bài Pass 1, không trùng giữa các bài Pass 2. Kế hoạch dự tính 20–24 từ mỗi bài; thực tế 13–19 từ (tổng 241), vì mỗi từ phải xuất hiện tự nhiên ở ít nhất hai câu có nguồn, và nhồi thêm từ làm câu gượng. Sau v0.6: 234/802 mục B1 đã gặp ở ít nhất hai bài.
- Hai chuyện dự kiến đã có ở Pass 1 nên được thay: Apollo 13 (b1-p1-10) → Valentina Tereshkova (b1-p2-01); Hưu chiến Giáng sinh 1914 (b1-p1-44) → Howard Carter và lăng mộ Tutankhamun (b1-p2-15). Từ nay, trước khi viết, grep các bài đã có để tránh kể lại chuyện.
- 15 bài: Valentina Tereshkova; anh em Wright; Nellie Bly; phiến đá Rosetta; hang Lascaux; Edward Jenner; Đại hỏa hoạn London 1666; Emily Roebling và cầu Brooklyn; Clarence Birdseye; Jesse Owens và Luz Long; sói ở Yellowstone; Henry Ford và lương 5 đô la; Jocelyn Bell Burnell; hang Sơn Đoòng; Howard Carter và Tutankhamun. Mỗi bài 800–1.000 từ, khoảng 30 câu Practice, 30–33 phút.
- Gloss: công cụ kiểm tra tính mọi từ có trong `gloss` là “vượt cấp”, nên bài B1 chỉ gloss từ trên B1 hoặc ngoài bảng tham chiếu. Từ A1–A2 chỉ giữ gloss khi dùng theo nghĩa đặc biệt (ví dụ lift, lines, match, pounds).
- Các chi tiết nguồn mâu thuẫn hoặc chưa chắc được kể là chưa chắc, và ghi rõ trong `note`: lời khuyên của Luz Long cho Owens (Wikipedia coi là chuyện chưa chắc có thật), chuyện cậu bé mang nước tìm ra bậc thang mộ Tutankhamun, câu “wonderful things”, “lời nguyền pharaoh”, cô gái vắt sữa của Jenner, lý do ông Hồ Khanh vào rừng (trú bão, tìm gỗ, kiếm ăn: bài kể theo bài viết của Howard Limbert), năm mở tour Sơn Đoòng (2013 hay 2014: bài theo 2013).
- Một trang (thehenryford.org) cần duyệt quyền truy cập mà không ai trả lời; bài 12 dùng nguồn khác và đoạn trích kết quả tìm kiếm, ghi trong `note`.
- Không sửa mã ứng dụng. Kiểm tra: `check-content` 0 lỗi (9 cảnh báo cũ), kiểm thử giao diện 122/122.

## 32. v0.7: B2 · Pass 1, phần 1 (2026-11-22)

- Chủ dự án: “Tiếp tục” (sau v0.6). Claude (vai quản lý) tự viết kế hoạch (`tasks/v0.7.md`), 8 bài ngữ pháp B2 (`data/grammar-b2.js`) và cả 19 bài, commit thẳng vào `main` theo từng bài; phát hành một lần ở cuối.
- Bài B2: 1.000–1.300 từ, câu dài và nhiều mệnh đề hơn B1, đúng 24 từ B2 mới mỗi bài (tổng 456), khoảng 32–34 câu Practice (8 câu đọc hiểu có một câu True/False bẫy, 1 sắp xếp, 1 nghe chép; khoảng 10 câu từ gồm 2 câu nối; 4–5 câu ngữ pháp), 36–39 phút. Mỗi bài liên kết 5 cụm ngữ pháp, ưu tiên 8 chủ điểm B2 mới.
- Chọn chuyện và đọc nguồn trước, rồi mới chọn từ B2 có câu đúng nghĩa, đúng từ loại trong chuyện. Danh sách từ chưa dùng (`unused-words.js B2`) có lẫn mục mà bảng tham chiếu xếp cấp khác theo từ loại (ví dụ account là B1 n): luôn kiểm tra cấp từng từ trong `tools/cefr-reference.json` và kiểm tra trùng khóa ở mọi cấp trước khi viết; từ đã có ở cấp thấp hơn với từ loại khác thì dùng khóa nghĩa (`survey~v`, `alarm~v`, `sentence~v`, `ideal~n`, `project~v`) hoặc bỏ, đặc biệt khi danh từ cấp thấp xuất hiện nhiều trong bài (fuel, progress, official đã bỏ vì lý do này).
- Bài 01 dự kiến (Kính Hubble) đã có ở `a2-p2-18` nên thay bằng tàu Mars Climate Orbiter. Bài học: grep **nội dung** các bài đã có (tên người, địa danh), không chỉ tiêu đề, trước khi chọn chuyện.
- 19 bài: Mars Climate Orbiter; Sách Domesday; Barry Marshall tự uống vi khuẩn; cầu Millennium rung; cách ly ở Ragusa; hồ Nyos; Han van Meegeren; tháp nghiêng Pisa; Sutton Hoo; Phineas Gage; Zamenhof và Esperanto; Kipchoge dưới 2 giờ; Parmentier và khoai tây; Gimli Glider; vụ nổ Halifax; cuộc săn chuột ở Hà Nội 1902; Tylenol 1982; Tunguska; giờ mùa hè. Nhiều bài có đoạn kết nối với công việc đo lường và chất lượng của chủ dự án (đơn vị đo, kiểm tra chéo, chỉ tiêu phản tác dụng, thu hồi sản phẩm); các đoạn này là nhận xét của bài và được ghi trong `note`.
- Nguồn mâu thuẫn được ghi trong `note` và bài kể theo nguồn chính hoặc kể cả hai phía: số người dẫn tốc của Kipchoge (36/41/42, theo 41), luật cấm khoai tây năm 1748 (bài trình bày là còn tranh cãi), số người chết ở Halifax (1.782/1.946/gần 2.000, bài viết “gần 2.000”), số chuột ngày cao nhất ở Hà Nội (20.112 ngày 21/6 theo Atlas Obscura), dự luật giờ mùa hè “thua một phiếu” (ghi rõ theo Science Museum). Giai thoại (lính canh ruộng khoai ở Sablons, Willett cưỡi ngựa thấy rèm còn đóng) được nói rõ là giai thoại.
- Trang nobelprize.org cần duyệt quyền truy cập mà không ai trả lời (bài 03 dùng nguồn khác); trang timeanddate.com lỗi khi mở (bài 19 dùng đoạn trích kết quả tìm kiếm và các nguồn khác). Không thử lại các trang cần duyệt.
- Mã ứng dụng: chỉ đổi số phiên bản (v0.7), bộ nhớ đệm (v26) và chữ trong mục Info (lộ trình, “Not available yet” có thêm số từ và bài B2). Kiểm tra: `check-content` 0 lỗi (9 cảnh báo cũ), kiểm thử giao diện 122/122.

## 33. v0.8: B2 · Pass 1, phần 2 (2026-11-22)

- Chủ dự án: “Tiếp tục” (sau v0.7). Claude (vai quản lý) tự viết kế hoạch (`tasks/v0.8.md`) và cả 20 bài (b2-p1-20 … 39), commit thẳng vào `main` theo từng bài; phát hành một lần ở cuối. Không thêm bài ngữ pháp (nhóm hai để dành cho v0.9); các bài dùng lại 8 chủ điểm B2 nhóm một và một số chủ điểm B1 (quá khứ hoàn thành, câu điều kiện loại 3, bị động, have something done).
- Chuẩn bài giữ như v0.7: 1.000–1.300 từ, đúng 24 từ B2 mới mỗi bài (tổng 480), 33–35 câu Practice, 37–41 phút.
- 20 bài: Deming ở Nhật; Marco Polo; Röntgen và tia X; insulin; Dorando Pietri; Từ điển Oxford và W. C. Minor; kênh đào Panama; Bức tường Berlin mở cửa; sushi băng chuyền; bức tranh Banksy tự cắt vụn; Lizzie Magie và Monopoly; George cô đơn; Titanic và SOLAS; Boeing 299 và bảng kiểm tra; làng Eyam; Penzias và Wilson; Sao Diêm Vương năm 2006; Tuần hành Muối; lụt 1953 và Công trình Delta; dịch nhảy múa ở Strasbourg.
- Chọn từ: trước mỗi bài, dựng lại danh sách từ B2 chưa dùng từ `b2clean` trừ mọi khóa đã có trong `data/` (danh sách cũ trong phiên bị lỗi thời sau vài bài và đã suýt dùng lại `identical`). Một số từ trong danh sách là từ loại hẹp (`urge` chỉ là v, `spite` chỉ là n): câu trong bài phải đúng từ loại đó, và định nghĩa không được chứa chính từ (`spite`, `advance` phải viết lại).
- Lỗi lặp lại nhiều nhất: viết mỗi từ mục tiêu chỉ một câu rồi phải thêm câu thứ hai sau khi chạy kiểm tra. Bài học: lập sẵn hai câu cho từng từ trước khi viết, và đánh dấu mọi lần xuất hiện của từ mục tiêu (kể cả khi từ là một phần của cụm như “in spite of”, “auction house”). Câu thêm vào để đủ hai lần xuất hiện phải là sự thật có nguồn hoặc nhận xét được ghi rõ trong `note`; chi tiết không có nguồn đã bị bỏ (trả giá qua điện thoại ở Sotheby’s, lời kêu gọi năm 2020 của dân Eyam, khoảng cách 30 dặm Holmdel–Princeton, “các máy bay thử nghiệm bay nhiều năm không tai nạn”).
- Nguồn mâu thuẫn và chi tiết chưa chắc được ghi trong `note`, bài kể thận trọng: năm Shiraishi thăm nhà máy bia (1947 hay khoảng 1953), năm thả dê lên đảo Pinta (1958/1959, theo 1959), số dân Eyam (350–800) và quan điểm của sử gia Patrick Wallis rằng phiên bản anh hùng được viết muộn, số người chết trong dịch nhảy múa (không rõ, có sử gia nghi ngờ), ai hỏi câu then chốt ở cuộc họp báo Schabowski, năm Magie gửi trò chơi cho Parker Brothers (1909/1910). Giai thoại (người chơi bài xòe quạt gợi ý cho băng chuyền sushi, thả bồ câu cách 30 dặm) được nói rõ là giai thoại.
- Lỗi kỹ thuật cần tránh: xóa câu đầu một đoạn bằng regex để lại `[,` (mảng có lỗ) mà kiểm tra vẫn qua; đã sửa và kiểm tra bằng cách nạp file trong Node. IPA chỉ được có một cặp gạch chéo (cách phát âm động từ khác thì ghi vào cột ghi chú).
- Một số trang không mở được (smithsonian airandspace: lỗi robots.txt; pmc: captcha): dùng đoạn trích kết quả tìm kiếm và nguồn khác, ghi rõ trong `note`.
- Mã ứng dụng: chỉ đổi số phiên bản (v0.8), bộ nhớ đệm (v27) và chữ trong mục Info. Kiểm tra: `check-content` 0 lỗi (9 cảnh báo cũ), kiểm thử giao diện 122/122.

## 34. v0.9: B2 · Pass 1, phần 3 (2026-11-23)

- Chủ dự án: “Tiếp tục” (sau v0.8). Claude (vai quản lý) viết kế hoạch (`tasks/v0.9.md`), 8 bài ngữ pháp B2 nhóm hai (`data/grammar-b2-02.js`: inversion, reporting-verbs, future-in-the-past, unreal-past, relative-prepositions, purpose-clauses, quantifiers-b2, passive-advanced) và 13 bài đọc (b2-p1-40 … 52), commit thẳng vào `main` theo từng bài; phát hành một lần ở cuối.
- 13 bài: cầu Quebec; bong bóng Biển Nam; Frances Kelsey và thalidomide; Challenger và vòng đệm chữ O; Leicester City 2016; Giao hưởng số 9 của Beethoven; Grace Hopper và “con bọ” năm 1947; Đại hỏa hoạn Chicago và con bò nhà O’Leary; siêu lạm phát Zimbabwe; James Lind và bệnh scorbut; 33 thợ mỏ Chile; Rapa Nui và lũ chuột; Steamboat Willie. Danh sách chuyện dự kiến trong `tasks/v0.9.md` (Jeanne d’Arc, Pompeii, Hedy Lamarr…) được thay từ bài 44 bằng chuyện hợp với nhóm từ còn lại (thể thao, âm nhạc, máy tính, đô thị, tiền tệ, dinh dưỡng, khai mỏ, sinh thái, hoạt hình).
- Số từ mỗi bài: 24 ở sáu bài đầu (40–45), rồi 22, 21, 17, 15, 13, 11, 10. Tổng 253 từ B2 mới. Dừng ở bài 52 thay vì 59: phần từ còn lại rời rạc (bộ phận cơ thể, đồ vật lặt vặt, từ kỹ thuật số), mỗi chuyện thật chỉ ghép được 6–8 từ một cách tự nhiên. Không ép từ vào chuyện chỉ để đủ số.
- Còn 235 mục B2 chưa dạy (`node tools/unused-words.js B2 --content`): nghĩa thứ hai của từ đã có (account (v), address (v)…), 13 từ chính tả Anh (colourful, defence, enquiry, flavour, fulfil, harbour, honour, humour, judgement, labour, licence, litre, offence), từ nhạy cảm hoặc khó viết trung tính (gay, sexy, naked, racist, slave, terrorism…), từ trùng dạng với từ khác (found, lower, rose, terms, making, opening, shot…) và khoảng 80 từ ít gặp còn lại. Đề xuất cho v0.10: (1) dạy các nghĩa thứ hai bằng khóa nghĩa `từ~loại` trong vài bài B2 bổ sung hoặc trong Pass 2; (2) chính tả Anh dạy theo chính tả Mỹ như ở B1 (§27) khi có chuyện phù hợp; (3) từ nhạy cảm chỉ dùng khi chuyện thật cần đến; (4) không chặn C1 vì phần còn lại này. Chủ dự án quyết định trước khi mở v0.10.
- Bài học khi chọn từ: dựng lại danh sách từ chưa dùng **trước mỗi bài** (bài 47 đã dùng lại `monster` của bài 46 vì danh sách cũ; kiểm tra báo lỗi và đã sửa). Không đánh dấu từ mục tiêu của bài khác (bài 50 suýt đánh dấu `ladder` của bài 47).
- Chi tiết chưa chắc hoặc nguồn mâu thuẫn ghi trong `note`, bài kể thận trọng: con số 20.000 bảng Newton mất và câu nói của ông (bằng chứng không chắc); tháng Merrell rút hồ sơ thalidomide (3 hay 4/1962); ngày thư BMJ về viêm dây thần kinh (12/1960 hay 2/1961); thời điểm Feynman làm thí nghiệm nước đá (phiên điều trần 11/2/1986, không phải “năm tháng sau”); số lính cứu hỏa Chicago (185 hay khoảng 190); độ dài đĩa CD 74 phút (giai thoại, bài nói rõ có thể chỉ đúng một phần); vai trò của chuột và của con người ở Rapa Nui (tranh luận chưa kết thúc). Một số chi tiết không có nguồn đã bị bỏ trước khi commit (câu hỏi về tin nhắn vệ tinh của Hopper, bà O’Leary ghét bị chụp ảnh, fantasy football của người hâm mộ Leicester).
- Hai lỗi sự thật được bắt khi tự rà trước commit và đã sửa: “các em trai của Beethoven còn sống đến năm 1824” (Carl mất năm 1815); “chuyến du lịch biển hai tuần đủ để mắc scorbut” (thường cần một đến ba tháng thiếu vitamin C).
- Mã ứng dụng: chỉ đổi số phiên bản (v0.9), bộ nhớ đệm (v28) và chữ trong mục Info. Xóa 7 dòng giữ chỗ b2-p1-53 … 59 trong `data/manifest.js`. Kiểm tra: `check-content` 0 lỗi (9 cảnh báo cũ), kiểm thử giao diện 122/122.

## 35. v0.10: B2 · Pass 1, phần 4 — đủ bộ từ B2 (2026-11-23)

- Chủ dự án: “Hãy làm nốt đi” (sau v0.9, về 235 mục B2 còn lại). Claude (vai quản lý) mở giai đoạn mới v0.10 thay vì nhét phần còn lại vào C1; viết `tasks/v0.10.md` và 17 bài đọc (b2-p1-53 … 69), commit thẳng vào `main` theo từng bài; phát hành một lần ở cuối. Lộ trình dời: C1 là v0.11, v0.12 và v1.0.
- Kết quả: 234 mục từ B2 mới; `node tools/unused-words.js B2 --content` không còn mục nào (1.424/1.424 mục nội dung; 4 mục là từ chức năng, bị ẩn như trước). Số 235 ở §34 thành 234 vì `inquiry` và `enquiry` là một mục (xem lỗi công cụ bên dưới).
- 17 bài: biểu đồ kiểm soát của Shewhart; Malcom McLean và container; chính tả Anh và Mỹ; Vesalius và cuốn Fabrica; Ken Aston và thẻ vàng, thẻ đỏ; nghĩa của từ thay đổi (gay, punk, terrorism, racism, slave, guy…); cung dài và Agincourt; tàu Orient Express; từ quả bi-a đến máy ép phun; March of Dimes và thử nghiệm vắc-xin bại liệt 1954; mật khẩu đầu tiên và vụ đánh cắp năm 1962; Rensis Likert và thang khảo sát; Beatles ở Cavern Club; Caroline Norton và luật về mẹ, ly hôn, thu nhập của vợ; vụ trộm Mona Lisa; Quetelet và chỉ số BMI; Angkor và vòng gỗ cây pơ mu ở Lâm Đồng. Vài bài gần với công việc của chủ dự án (biểu đồ kiểm soát, ép phun, khảo sát, đo lường và hiệu chuẩn).
- Số từ mục tiêu mỗi bài giảm dần: 24 ở các bài đầu, 5–8 ở các bài cuối, vì phần từ còn lại rời rạc. Bài có ít từ mục tiêu vẫn đủ 1.000 từ và 25–27 câu Practice (phần từ vựng ít câu hơn).
- Cách dạy phần còn lại:
  - Nghĩa thứ hai của từ đã có (account (v), close (n), seat (v), make (n), even (adj)…) và từ trùng dạng với từ khác (found = thành lập, rose = hoa hồng, lower (v), making (n), shot (n), failed/moving/pointed (adj)…): khóa nghĩa `từ~loại`. A1 chưa có mục (chart, map, picture, date…) cũng dùng khóa nghĩa để chữ không đánh dấu ở bài A2 không bị “chiếm”.
  - 12 từ có chính tả Anh trong bảng tham chiếu (colourful, defence, flavour, fulfil, harbour, honour, humour, judgement, labour, licence, litre, offence) dạy theo chính tả Mỹ trong bài về chính tả Anh – Mỹ; cột ghi chú của mục từ ghi cách viết Anh.
  - Từ nhạy cảm (gay, sexy, punk, racism, racist, slave, terrorism, terrorist, offensive, hell, naked, obesity, depression, AIDS) dùng trung tính, trong chuyện thật cần đến (lịch sử nghĩa của từ, Vesalius, Beatles, BMI, bại liệt); mục từ có ghi chú về cách dùng lịch sự.
- Thay đổi công cụ: `tools/unused-words.js` có bảng `UK` (cách viết Mỹ → cách viết Anh của bảng tham chiếu) và đếm một mục là đã dạy khi có mục cùng cấp với **cả hai** cách viết (trước đó `inquiry` bị tính là chưa dạy sau khi thêm `enquiry`). `tools/check-content.js` có thêm các dạng Mỹ trong bảng `IRR` và, khi từ Mỹ có mục khác từ loại trong bảng tham chiếu (license (v) C1), so cấp theo cách viết Anh (licence (n) B2).
- Thay một bài sau khi viết: bản đầu của b2-p1-60 kể đêm Titanic chìm, trùng chuyện với b2-p1-32 (“Enough Boats for Everyone”) ở cùng cấp. Đã thay bằng chuyện tàu Orient Express (8 từ); 5 từ của bản cũ không hợp chuyện mới được chuyển sang bài khác: firework, cry (n) và sense (v) vào bài 58 (đoạn về từ “guy” và Guy Fawkes), rub vào bài 59 (sáp chà dây cung, miếng bảo vệ cánh tay), desert (v) vào bài 69 (các vua bỏ Angkor). b2-p1-67 (Mona Lisa) kể cùng sự kiện với a2-p1-29 nhưng sâu hơn ở mức B2 (phân biệt robbery/theft, cuộc truy lùng, dấu vân tay, vì sao vụ trộm làm bức tranh nổi tiếng); giữ lại, ghi chú trong `tasks/v0.10.md`. Nếu chủ dự án muốn tránh cả trùng giữa các cấp, thay bài này bằng chuyện khác cho 5 từ catch (n), chain (v), hunt (n), robbery, try (n).
- Chi tiết chưa chắc hoặc nguồn mâu thuẫn ghi trong `note`, bài kể thận trọng: số quân ở Agincourt (các ước tính khác nhau, Anne Curry khác phần còn lại); chuyện Jack Charlton biết mình bị ghi thẻ qua báo hay qua văn phòng báo chí; lý do Đảng Lao động Úc viết “Labor” (McMullin cho là do người phụ trách in; chuyện King O’Malley không có bằng chứng); Peruggia trốn qua đêm hay vào cùng công nhân; số ngày tàu Orient Express kẹt tuyết năm 1929 (phần lớn nguồn 5, Europeana 11) và chuyện giết sói (giai thoại trong lưu trữ công ty); số người ở Angkor lúc cực thịnh (bài viết “vài trăm nghìn”). Câu nhận xét của bài (bài học đo lường, an ninh, khí hậu) ghi rõ là nhận xét trong `note`.
- Lỗi sự thật được bắt trước commit và đã sửa: chi tiết “cảnh sát lưu hồ sơ vân tay theo ngón cái phải” (không có nguồn mở được, thay bằng câu theo NZ Herald và Wikipedia); khoảng cách tàu Californian (bỏ con số); “xương vai” của cung thủ Mary Rose (nguồn chỉ nói xương cánh tay).
- Mã ứng dụng: số phiên bản (v0.10), bộ nhớ đệm (v29), chữ trong mục Info (lộ trình và “Not available yet”). Chủ đề `technology` không có trong `EI.TOPICS`, bài mật khẩu dùng `engineering`. Xóa dòng giữ chỗ b2-p1-70 trong `data/manifest.js`. Kiểm tra: `check-content` 0 lỗi (9 cảnh báo cũ).

## 36. v0.10.1: ảnh cho bài đọc, làm thử 5 bài (2026-11-26)

- Chủ dự án hỏi việc thêm ảnh cho từ vựng và bài đọc có tốn usage không, và nên làm gì với từ trừu tượng; rồi đồng ý làm thử ảnh cho khoảng 5 bài đọc. Kế hoạch đã thống nhất: (1) ảnh cho bài đọc trước; (2) sau đó ảnh cho từ cụ thể (bộ icon có giấy phép mở cộng ảnh Commons đã duyệt) và một bộ sơ đồ dùng chung cho giới từ, xu hướng tăng giảm, quan hệ nguyên nhân – kết quả; (3) **không** làm ảnh cho từ trừu tượng, vì hình mơ hồ dễ làm người học hiểu sai nghĩa; với các từ này, câu trong bài đọc và cụm từ đi kèm là ngữ cảnh tốt hơn. Bước (2) chưa làm.
- Nguồn ảnh: chỉ **Wikimedia Commons**, chỉ ảnh phạm vi công cộng, CC0, CC BY, CC BY-SA. Không dùng ảnh do AI tạo cho chuyện có thật (dễ sai chi tiết, trái quy tắc không bịa). Không để Claude tự vẽ SVG cho từng mục (rất tốn usage, hình kém).
- Cách làm: shell của phiên Claude không vào được Commons (proxy chặn), nên việc tìm và tải ảnh chạy trên GitHub Actions như giọng đọc. `tools/fetch-images.py` (workflow “Fetch images”, chạy khi bài đọc đổi):
  - bài có `image.q` → bảng 12 ảnh đánh số `tools/img-review/<id>.jpg` và danh sách tên file, tác giả, giấy phép `<id>.json`; ảnh NC, ND bị loại;
  - bài có `image.file` → `img/<id>.webp` (rộng tối đa 960 px, nén để dưới khoảng 250 KB) và một dòng ghi công trong `img/index.js` lấy đúng tác giả, giấy phép mà Commons báo; bảng ảnh của bài đó bị xóa.
  - Duyệt bảng ảnh tốn ít usage: một bảng 12 ảnh khoảng một nghìn token. Cả 219 bài khoảng vài trăm nghìn token.
- App: ảnh hiện ở đầu bước Before you read và ngay trên bài đọc, kèm chú thích tiếng Anh (`cap`), tác giả, giấy phép (có liên kết) và liên kết tới trang của ảnh trên Commons. `img/index.js` tải sau khi trang đã hiện; bài chưa có ảnh không hiện gì. Info → Data sources có một đoạn về ảnh. Bản một file trên claude.ai không hiện ảnh.
- 5 bài làm thử: a2-p1-09 (tàu Vasa trong bảo tàng, Peter Isotalo, CC BY-SA 3.0), b2-p1-40 (cầu Quebec đang xây năm 1907, F. E. Cudworth, phạm vi công cộng), b2-p1-46 (trang sổ nhật ký Mark II có con bướm đêm, Naval Surface Warfare Center, phạm vi công cộng), b2-p1-56 (trang bìa cuốn Fabrica 1543, phạm vi công cộng; Commons không ghi tác giả), b2-p1-69 (Angkor Wat, Satdeep Gill, CC BY-SA 4.0). Hai ảnh đầu chọn thẳng theo tên file đã tra; ba ảnh sau chọn từ bảng ảnh. Tên file ảnh con bướm đêm trên Commons ghi “1945” nhưng ngày đúng là 9/9/1947 (Smithsonian); chú thích trong app ghi 1947.
- Dung lượng: 5 ảnh khoảng 0,5 MB. Ước tính cho 219 bài khoảng 20–30 MB, dưới mức dừng 200 MB của repo (§15) khi cộng với âm thanh.
- Mã: `js/ui.js` (`heroHTML`, tải `img/index.js`), `css/app.css` (`.hero`), `sw.js` (bộ nhớ đệm v30), `pages.yml` và `check.yml` chép thêm `img/`. Kiểm thử giao diện thêm 3 kiểm tra (125/125). `check-content` 0 lỗi (9 cảnh báo cũ).

## 37. v0.10.2: xem lại câu hỏi “Before you read” (2026-11-27)

- Chủ dự án báo: câu hỏi Before you read chỉ hiện lần đầu; đoán xong thì không có chỗ nào xem lại. Đúng là vậy: chọn một phương án thì bài chuyển sang Learn words, và nút bước “Learn words” không đưa về câu hỏi.
- Sửa: câu hỏi, các phương án và lựa chọn của người học hiện ở hai chỗ:
  - đầu bước Learn words, thu gọn, tiêu đề có dòng “your guess: …”;
  - ngay sau bài đọc ở bước Read & listen, mở sẵn, để đọc xong đối chiếu với dự đoán.
- Bấm phương án khác thì đổi lựa chọn, không chuyển bước, vẫn không tính điểm. Dữ liệu bài đọc không có đáp án cho câu đoán (đây là câu đoán, không phải câu hỏi chấm điểm), nên app không nói đúng hay sai; người học tự đối chiếu với bài.
- Mã: `js/ui.js` (`predictRev`, `A.reguess`), `css/app.css` (`.prev`, `.opt.picked`), `sw.js` (bộ nhớ đệm v31). Kiểm thử giao diện thêm 2 kiểm tra (127/127).

## 38. v0.10.3: ảnh cho mọi bài đọc; bỏ C1 khỏi kế hoạch (2026-11-29)

- Chủ dự án: thêm ảnh cho các bài còn lại, bỏ C1 khỏi kế hoạch hiện tại, không cần quá khắt khe về nguồn gốc ảnh, tránh tốn usage, làm hết.
- **Chọn ảnh tự động.** Mỗi bài có `image: { q: '…', auto: true }`: một từ khóa tìm do Claude viết theo chuyện (tên người, địa danh, vật). `tools/fetch-images.py` lấy kết quả đầu tiên trên Wikimedia Commons có giấy phép mở (phạm vi công cộng, CC0, CC BY, CC BY-SA) và rộng từ 500 px, không qua bảng ảnh. Giấy phép vẫn giữ như cũ vì đó là điều kiện để được dùng ảnh; chỉ bỏ bước duyệt từng ảnh.
- Kiểm tra nhẹ: xem 4 bảng ảnh nhỏ của cả 219 ảnh (khoảng 3.000 token), đổi từ khóa cho 19 bài: 12 bài không tìm thấy ảnh, 1 bài lỗi tải (PNG có khối chữ quá lớn, đã sửa công cụ), 6 bài lệch rõ (con ngỗng cho “goose bumps”, ảnh mờ, trang văn bản, một bé gái trên thảm đỏ, logo phim “Goosebumps”).
- Kết quả: 219/219 bài có ảnh, `img/` khoảng 21 MB. Ảnh tự động **không có chú thích** (`cap`) và chưa được duyệt kỹ: có thể có ảnh chỉ liên quan chung (ví dụ chiếc ghế văn phòng cho bài làm việc bốn ngày một tuần) hoặc ảnh người thật không phải nhân vật chính. Gặp ảnh không hợp thì đổi `q` trong bài, workflow tự tải lại.
- **C1 bỏ khỏi kế hoạch hiện tại.** `ROADMAP.md` không còn các dòng v0.11, v0.12, v1.0; Info → Roadmap và “Not available yet” ghi tương ứng. Chưa có đợt nội dung kế tiếp.
- Mã: `tools/fetch-images.py` (chế độ `auto`; bài không tìm thấy ảnh được ghi một mục rỗng để không tìm lại mỗi lần; cho phép PNG có khối chữ lớn), `tools/image-items.js`, `js/ui.js` (bỏ qua mục rỗng; alt mặc định là tên bài), `sw.js` (v32). Kiểm thử giao diện 127/127, `check-content` 0 lỗi.

## 39. v0.10.4: ảnh nằm bên trái bài đọc (2026-11-29)

- Chủ dự án: ảnh nên nằm bên trái bài đọc, để bài không dài thêm khi kéo.
- Màn hình rộng (vùng đọc từ 1.360 px, như máy 1920 px): ở bước Read & listen, ảnh và chú thích nằm ở cột trống bên trái bài, ngay trên khung nghĩa từ và câu; bấm một từ thì khung nghĩa hiện dưới ảnh, ảnh vẫn giữ. Bài đọc bắt đầu ngay dưới các nút.
- Màn hình hẹp hơn và điện thoại (cột trái không có chỗ): ảnh thu nhỏ (rộng khoảng 42%, cao tối đa khoảng 11rem), chú thích nằm bên phải ảnh, nên chỉ chiếm vài dòng. Bước Before you read cũng dùng cách hiện nhỏ này.
- Mã: `js/ui.js` (cột trái gồm `.sidepic` và `#side`), `css/app.css`, `sw.js` (v33). Kiểm thử giao diện: kiểm tra ảnh nằm ở cột trái trên màn hình 1920 px (127/127).

## 40. v0.10.5: làm lại cách học từ, ngữ pháp và Practice (2026-11-29)

- Chủ dự án (sau khi học vài bài A2 đầu): số từ mới mỗi bài quá nhiều so với độ dài bài; nhiều bài là kiến thức phổ thông nên nhàm; bài tập nhàm và không thấy tiến bộ ngữ pháp; học từ chỉ là nhìn, đoán, bấm hiện tiếng Việt, không có cách lặp lại khác. Quyết định của chủ dự án: tập trung A2, B1, B2; giữ 10–12 từ trọng tâm mỗi bài; giảm số câu hỏi, tăng độ khó, giải thích chi tiết hơn; làm giai đoạn 1 (sửa app) trước. Chưa quyết định: thể loại Work English (tình huống mô phỏng), thay bài A2 nhàm (giai đoạn 2).
- **Từ trọng tâm** (`EI.focus`): A2 10, B1 11, B2 12 từ mỗi bài, chọn từ `targets` chỉ dựa vào nội dung (độ khó trước, rồi số bài có từ đó, rồi có cụm từ đi kèm), nên lựa chọn không đổi giữa các máy. Chỉ từ trọng tâm được tô trong bài, học, hỏi và đưa vào lịch ôn. Các từ mục tiêu khác: mục “Also in this story” (nghĩa tiếng Việt), không bị hỏi; muốn ôn thì bấm “Add to my review” khi đọc. Hệ quả: độ phủ “từ đã đưa vào lịch ôn” của mỗi lượt giảm khoảng một nửa; các từ còn lại vẫn gặp trong bài và ở các bài khác.
- **Check yourself** (sau Learn words, không chấm điểm): mỗi từ trọng tâm hai câu: chọn nghĩa của từ trong câu của bài (phương án nhiễu là nghĩa của từ trọng tâm khác cùng bài), rồi nhìn nghĩa tiếng Việt và câu ví dụ có chỗ trống để gõ từ tiếng Anh. Sai thì hiện thẻ từ (nghĩa, phát âm, cụm từ, ghi chú) và hỏi lại một lần ở cuối lượt; từ sai được ưu tiên trong Quick recall. Có thể bỏ qua.
- **Ôn tập theo bậc**: lần ôn 1 điền từ vào câu của bài, 2 nghe rồi gõ, 3 nhìn tiếng Việt gõ tiếng Anh (dạng mới), 4 điền từ vào câu mới, 5 tự viết câu; sau đó xoay vòng; từ sai từ 3 lần trở lên chuyển sang chọn nghĩa trong câu như cũ.
- **Một chủ điểm ngữ pháp chính mỗi bài** (`EI.mainGram`): đi theo thứ tự bài (A2 → B1 → B2), mỗi bài lấy trong các chủ điểm nó đã liên kết một chủ điểm cùng cấp, ưu tiên chủ điểm ít được làm chủ điểm chính nhất và có số thứ tự nhỏ hơn. 45/48 chủ điểm được dùng. Bước Grammar dạy kỹ chủ điểm này: cách dùng, mọi dạng (khẳng định, phủ định, câu hỏi…), các câu trong bài, lỗi người Việt hay mắc; các cấu trúc khác thu gọn ở dưới.
- **Practice khoảng 14 câu** (trước đây 25–34): 4 câu hiểu bài (bỏ bớt câu đúng/sai trước) + 1 nghe chép; “The story with gaps” chỉ gồm câu có chỗ trống, khoảng 4 chỗ mỗi câu hỏi, gõ từ nhớ với chữ cái đầu, không có khung từ, đúng từ sai dạng hoặc sai một chữ được nửa điểm; tối đa 2 câu từ vựng về từ trọng tâm (bỏ câu nối từ, vì có thể gồm từ không trọng tâm); 4 câu về chủ điểm ngữ pháp chính, ưu tiên câu phải gõ (gap, error, order) từ bài ngữ pháp. Bài kiểm tra đang làm dở của bản cũ được làm lại theo dạng mới.
- **Giải thích chi tiết hơn** khi trả lời chưa đúng: câu trong bài kèm bản dịch; từng chỗ trống sai kèm từ, nghĩa, câu và bản dịch, nói rõ “đúng từ, sai dạng” hay “sai chính tả một chữ”; câu ngữ pháp kèm công thức và một lỗi người Việt hay mắc; câu từ vựng kèm thẻ từ có nút nghe.
- **Grammar map** (Progress): 48 chủ điểm A2–B2, mỗi chủ điểm hiện Not started / Practising / Solid (6 câu gần nhất đúng từ 80%) và tỉ lệ đúng, tính từ Practice bài đọc, bài ngữ pháp và lượt ôn (`S.gstat`, có đồng bộ).
- Mã: `js/core.js` (`EI.focus`, `EI.drillItem`, `EI.drillQueue`, `EI.mainGram`, `EI.gNote`, `EI.gLevel`, `EI.practiceQueue`, `EI.cloze`, thứ tự ôn có dạng `V`), `js/ui.js`, `css/app.css`, `sw.js` (v34). Kiểm thử giao diện viết lại các kiểm tra liên quan và thêm kiểm tra mới (131/131). Không sửa dữ liệu bài đọc.

## 41. v0.10.6: dạy lại đủ mọi từ; lộ trình thêm Pass 3 (2026-11-29)

- Chủ dự án: tôi đã hiểu nhầm ý “giữ số từ”. Ý đúng: giữ nguyên số từ của mỗi bài, và thay đổi từ gốc rễ. Hỏi lại và chủ dự án chọn: (1) **làm thêm Pass 3** với nội dung mới mẻ, hữu ích, lạ, đọc thấy hứng thú; (2) **dạy lại đủ mọi từ ngay**.
- Bỏ cơ chế 10–12 từ trọng tâm của §40: `EI.focus(r)` nay trả về mọi từ mục tiêu, nên mọi từ lại được tô trong bài, học ở Learn words, hỏi trong “The story with gaps” và đưa vào lịch ôn. Mục “Also in this story” không còn.
- Giữ các phần khác của §40: Check yourself, ôn theo bậc có dạng nhìn tiếng Việt gõ tiếng Anh, chủ điểm ngữ pháp chính, Grammar map, Practice ngắn và giải thích chi tiết. Vì mỗi bài có lại 20–26 từ, Check yourself đổi thành: mỗi từ một câu nhìn tiếng Việt gõ tiếng Anh, từ độ khó 3 thêm một câu chọn nghĩa trong câu của bài (tối đa khoảng 30 câu). Practice có 11–18 câu (chỗ trống của bài chia khoảng 4 chỗ mỗi câu hỏi).
- **Pass 3** (v0.11 A2, v0.12 B1, v0.13 B2): chuyện mới, không thêm từ, chỉ dùng từ đã học, chọn theo ba tiêu chí lạ, có ích, có móc câu; mỗi bài A2 Pass 3 đọc được ngay sau một bài Pass 1 nhất định (chỉ dùng từ của các bài trước đó), để người học đang ở đầu A2 không phải chờ hết 54 bài. Quy định và 12 ứng viên (chưa tra nguồn) ở `tasks/v0.11.md`.
- Mã: `js/core.js` (`EI.focus`, `EI.drillQueue`), `js/ui.js` (Learn words), `sw.js` (v35). Kiểm thử giao diện sửa lại các kiểm tra liên quan.
- Bổ sung cùng ngày (chủ dự án): Pass 3 là **bài đọc dài** (A2 1.000–1.300 từ, B1 1.300–1.600, B2 1.600–2.000), và từ ôn của mỗi bài **lấy ngẫu nhiên trong toàn bộ từ của cấp**, không chỉ từ của các bài Pass 1 trước đó, để tránh nhàm. Bỏ quy định `after` (đọc được sau một bài Pass 1 nhất định). Thay vào đó, đầu mỗi bài Pass 3 sẽ hiện số từ mục tiêu người học đã học / chưa học, không khóa bài. `tasks/v0.11.md` và `ROADMAP.md` đã sửa theo.

## 42. v0.10.7: A2 · Pass 3, đợt 1 (2026-11-29)

- Chủ dự án: “bắt đầu” (Pass 3). Ba bài đầu để chủ dự án đọc thử độ dài và độ hấp dẫn: a2-p3-01 “Point at It, Say It Out Loud” (shisa kanko; thí nghiệm 1994: 2,38 → 0,38 lỗi trên 100 thao tác), a2-p3-02 “The Man Who Learned Nonsense” (Ebbinghaus 1879–1885 và thí nghiệm lặp lại năm 2015 ở Amsterdam), a2-p3-03 “Why Plane Windows Have Round Corners” (Comet 1954, bể nước ở Farnborough; bài nói rõ vết nứt đầu tiên ở lỗ ăng-ten chứ không phải cửa sổ hành khách). Cả ba gắn với công việc kiểm tra, đo lường và cách học của chủ dự án.
- Độ dài 1.101–1.199 từ; 22–25 từ A2 ôn lại mỗi bài, rút ngẫu nhiên trong nhóm từ A2 mới gặp ở 1–2 bài rồi chọn những từ hợp với chuyện; không có từ mới, từ ngoài bộ từ có `gloss` (từ vượt cấp sau khi trừ từ chủ đề: 1,3–3,3%). Practice theo khung v0.10.5 (khoảng 17 câu).
- Chi tiết không có trong nguồn đã mở được ghi ở `note` là kiến thức phổ thông hoặc nhận xét của bài; khi rà lại đã bỏ một câu không có nguồn (phi công đang nói chuyện qua radio trước vụ Elba) và viết lại vài câu thêm vào cho đủ hai lần xuất hiện của từ ôn để không thêm chi tiết mới.
- App: Reading có nút Pass 3 (chỉ hiện khi cấp đó có bài Pass 3); Learn words của bài Pass 3 ghi “Bạn đã học x / y từ này”; Progress → Coverage có dòng A2 · Pass 3. `tools/check-content.js`: độ dài Pass 3 là A2 1.000–1.300, B1 1.300–1.600, B2 1.600–2.000. Kiểm thử giao diện 133/133.

## 43. v0.11: A2 · Pass 3 đủ 20 bài (2026-11-29)

- Chủ dự án: “hãy làm nhiều bài vào”. Viết thêm 17 bài (a2-p3-04 … 20), mỗi bài một commit, cùng quy trình: rút nhóm từ bằng hạt giống mới, mở nguồn trong phiên, viết, kiểm tra, commit. Chủ đề chọn theo tiêu chí “lạ, có ích, có cú hích”, nhiều bài nối với công việc đo lường – chất lượng (mô hình phô mai Thụy Sĩ, con số 1/16 triệu của dabbawala, Citicorp và kiểm soát thay đổi, gãy giòn ở nhiệt độ thấp, tàu Nhật xin lỗi vì quy trình chứ không vì 20 giây, OK/NG trên báo cáo).
- Nhiều bài có “cú lật”: câu chuyện phổ biến được kiểm tra lại (QWERTY không phải để làm chậm người gõ; “Old Kinderhook” không phải nguồn gốc OK; con số Six Sigma của dabbawala đến từ ước tính; vai trò của sinh viên trong vụ Citicorp còn tranh cãi; hiệu ứng Mpemba chưa được giải). Khi nguồn mâu thuẫn, bài nói rõ là có nhiều phiên bản.
- Số từ ôn: 25 → 16. Từ khoảng bài 12, nhóm từ A2 mới gặp ở 1–2 bài còn lại chủ yếu là danh từ cụ thể (sock, spoon, castle…), khó đưa vào chuyện thật mà không gượng, nên các bài cuối ôn 16–21 từ. Quyết định: chấp nhận ít từ hơn thay vì nhét từ. Tổng 424 từ không trùng.
- Khi rà lại đã bỏ các chi tiết không có trong nguồn đã mở (ví dụ năm mất của James Reason, hệ giảm chấn chạy điện ở Citicorp, thử hầm gió, “vài học sinh cười to” khi Osborne đến trường, công ty chặt rừng mở đồn điền chuối). Chi tiết một nguồn và kiến thức phổ thông ghi ở `note`.
- Không đổi mã ứng dụng (chỉ đổi số phiên bản và bộ nhớ đệm). Ảnh: `image: { q, auto: true }`, bot “Fetch images” tự lấy.

## 44. v0.12: B1 · Pass 3 đủ 20 bài (2026-11-30)

- Chủ dự án: “Hãy tiếp tục làm tiếp, tự động chạy tiếp nếu hết usage giữa chừng và sau đó usage reset”. Viết 20 bài B1 · Pass 3 (b1-p3-01 … 20), mỗi bài một commit; khi hết usage giữa chừng, lời nhắc hẹn giờ cho phiên chạy tiếp từ bài chưa commit.
- Chủ đề nghiêng về sự cố và bài học cho người làm chất lượng – đo lường: số liệu gộp đánh lừa (Simpson), kiểm tra dữ liệu giả (Benford, Kobe Steel), phần mềm dùng lại không kiểm tra giả định (Ariane 5, Therac-25, Knight Capital), báo động hỏng im lặng (mất điện 2003), lời nói hai nghĩa và văn hóa dám hỏi (Tenerife, Alfa–Bravo, New Coke), nhiễm bẩn môi trường đo (Patterson), chuẩn cũ và hiệu chuẩn (Flynn), phòng ngừa trông như thừa (Y2K), thay đổi quy trình không kiểm tra lại (Pepsi 349), thiết kế để không lắp sai được (Murphy).
- Mỗi bài 25 từ B1 ôn, mỗi từ ở ít nhất hai câu, đúng nghĩa của khóa nghĩa (ví dụ `wrong` trạng từ, `set` danh từ, `worry~n`); không trùng giữa các bài; tổng 500 từ. Độ dài 1.379–1.589 từ; từ vượt cấp ngẫu nhiên dưới 5% sau khi đơn giản hóa.
- Khi nguồn mâu thuẫn, bài nói rõ (số cuộc gọi của New Coke theo từng nguồn, cách giải thích lỗi 349, các lời kể khác nhau về định luật Murphy, năm công bố tuổi Trái Đất, con số trên báo so với bài báo khoa học về hiệu ứng Flynn). Khi rà lại đã bỏ những câu thêm vào để đủ hai lần xuất hiện của từ ôn nhưng không có nguồn (ví dụ chi tiết về nạn nhân ở Manila, lời phỏng vấn khách hàng New Coke, kế hoạch tuyển người của Kobe Steel), thay bằng câu nhận xét chung của bài viết. Không nêu tên bệnh nhân Therac-25.
- Không đổi mã ứng dụng (chỉ đổi số phiên bản và bộ nhớ đệm). Coverage có thêm dòng B1 · Pass 3.

## 45. v0.13: mục Career (2026-12-03)

- Chủ dự án: “Hãy tạo riêng 10 tổ hợp bài đọc liên quan tới CV của tôi cũng như JD của samtec … chứa các từ vựng liên quan tới đo lường”; chủ đề: Gage R&R, tạo chương trình, FAI, giới thiệu bản thân, tốt nghiệp, Cp/Cpk/SPC, đo 2D và quang học, phỏng vấn và giao tiếp với khách hàng; “ngang cấp với Vocabulary và Reading và đặt tên là Career”.
- Cấp mới `CAREER` (không phải cấp CEFR): bài `car-01` … `car-10` (`level: 'CAREER', pass: 1, n`), mỗi bài khai báo 15 từ mới bằng `EI.words('CAREER', …)` ở đầu file; tổng 150 từ. Bài dài 900–1.300 từ; định nghĩa chỉ dùng từ đến B1; công cụ kiểm tra bỏ phần so cấp CEFR cho từ CAREER (`RANK.CAREER = 3`, `LEN.CAREER`).
- Ứng dụng: tab Career (biểu tượng cặp tài liệu) giữa Reading và Progress, liệt kê bài theo số; nhãn bài “Career · n”; Vocabulary có chip Career; `EI.nextReading` bỏ qua bài Career để Today giữ lộ trình CEFR; thanh tab điện thoại 6 cột.
- Nguồn: CV của chủ dự án (tệp tải lên trong phiên) và tin tuyển dụng Samtec Metrology Programmer (bản trên NSBE Career Center; không mở được đoạn chat “C-v” và trang Jobvite gốc). Phần kỹ thuật dựa trên nguồn đã mở (ZEISS, ASME/Wevolver, AS9102, Quality Magazine, Minitab, NIST, TIBCO, Keyence, OGP, Nikon, AHK Vietnam…). Bài dựa trên CV được ghi rõ là bài luyện tập trong `note`; thư mẫu và câu trả lời phỏng vấn mẫu là ví dụ do bài viết đặt ra; không bịa kinh nghiệm (bài phỏng vấn nói thẳng khoảng 3 năm so với yêu cầu 6+ năm).
- Riêng tư: không đưa ngày sinh, điện thoại, email, họ tên lên web; tên công ty và trường trong CV vẫn xuất hiện (repo và web công khai).

## 46. v0.14: Career, phần 2 (2026-12-03)

- Chủ dự án: “tiếp tục làm các bài liên quan tới chủ đề này, thêm các bài introduce”. Viết thêm 10 bài Career (car-11 … car-20), cùng cấp `CAREER`, mỗi bài 15 từ mới, 900–1.300 từ.
- Năm bài giới thiệu và giao tiếp, mỗi bài một tình huống: elevator pitch (car-11), ngày đầu với nhóm mới (car-12), họp khởi động qua video với khách hàng (car-13), email giới thiệu (car-14), trình bày kết quả FAI trong cuộc họp (car-15). Lời khuyên lấy từ trang hướng nghiệp đại học, trang việc làm và trang quản lý dự án đã mở; các nhân vật, cuộc gọi, email và con số mẫu là ví dụ được đặt ra và ghi rõ trong bài và `note`; câu giới thiệu mẫu chỉ dùng dữ kiện trong CV. Không đưa họ tên, biệt danh, ngày sinh, điện thoại, email của chủ dự án.
- Năm bài kỹ thuật bổ sung cho đợt 1: dụng cụ cầm tay (car-16), thử khuôn T0–T2 (car-17, nói rõ các nguồn khác nhau về T0), PPAP (car-18), nhiệt độ tham chiếu 20 °C (car-19, nói rõ ngày 15 hay 17/4/1931 và năm khuyến nghị ISO khác nhau giữa các nguồn), 8D và năm câu hỏi tại sao (car-20, nói rõ nguồn gốc 5 Whys còn tranh luận).
- Bài học khi viết: dấu nháy thẳng trong chuỗi nháy đơn làm hỏng tệp; tránh dạng rút gọn trong văn bản hoặc khai báo trong `gloss`; định nghĩa không được dùng chính từ đó (ví dụ không viết “(in \"Pareto chart\")”). Không đổi mã ứng dụng; chỉ đổi số phiên bản và bộ nhớ đệm.

## 47. v0.15: B2 · Pass 3 đủ 15 bài (2026-12-13)

- Chủ dự án (sau buổi phỏng vấn): “Hãy làm theo lộ trình”; rồi “Sau khi xong hãy tiếp tục làm phần kế và đặt lại lịch … để tiếp tục làm phòng khi hết usage”. Viết 15 bài B2 · Pass 3 (b2-p3-01 … 15) trong ba đợt: v0.14.1 (01–05), v0.14.2 (06–10), v0.15 (11–15).
- Mỗi bài 1.600–2.000 từ (thực tế 1.619–1.814), 25 từ B2 ôn lấy ngẫu nhiên trong nhóm từ B2 mới gặp ở 1–2 bài (hạt giống riêng mỗi bài), không trùng giữa các bài, mỗi từ ở ít nhất hai câu; tổng 375 từ. Mỗi bài một chủ điểm ngữ pháp B2 chính (15 chủ điểm, mỗi chủ điểm một lần).
- Chủ đề tiếp tục hướng “lạ, có ích, nối với đo lường – chất lượng”: định nghĩa lại kilôgam, Hyatt Regency, hiệu ứng kiểm tra, dữ liệu gốc Hawthorne, mã QR, ăn mòn điện hóa ở tượng Nữ thần Tự do, giả dược công khai, con số 3,4 của Six Sigma (Cpk 1,5), hai lỗi pin Galaxy Note 7, “con khỉ đột” trong ảnh CT và kiểm tra ngoại quan, thiên kiến người sống sót, Takata, quy tắc 72, hiệu ứng neo, thân nhiệt 37 °C.
- Nhiều bài tách rõ điều có bằng chứng và điều là giai thoại hoặc suy đoán: câu chuyện Abraham Wald (theo Casselman, AMS 2016: ý chính thật, sơ đồ chấm đỏ và đối thoại thiếu bằng chứng), câu nói về lãi kép gán cho Einstein (không có bằng chứng), câu “chất lượng tệ” ở Motorola (giai thoại), nguyên nhân thân nhiệt giảm (chưa chứng minh), lý do pin B của Note 7 không bị phát hiện sớm (nguồn không trả lời, bài không đoán). Ví dụ số do bài tự đặt (Wald, quy tắc 72) được ghi rõ là minh họa.
- Khi rà lại đã bỏ hoặc sửa các câu thêm vào nhưng không có nguồn (ví dụ “không ai bị thương” trên chuyến bay Southwest, “Samsung thông báo qua website”, năm Bill Smith vào Motorola, cảm xúc của người trong chuyện, “nhiều chủ xe lo lắng”). Không nêu tên ba cựu lãnh đạo Takata (người bị buộc tội được coi là vô tội), không nêu tên bệnh nhân trong nghiên cứu giả dược.
- Bài quy tắc 72 và bài thân nhiệt ghi rõ không phải lời khuyên tài chính hay y tế.
- Kiểm thử giao diện: thêm một thanh Coverage (B2 · Pass 3) nên số thanh trong `tools/e2e-test.py` đổi 10 → 11. Không đổi mã ứng dụng khác (chỉ số phiên bản và bộ nhớ đệm).
- Phần kế tiếp theo lộ trình: v0.16 B2 · Pass 2 (`tasks/v0.16.md`).

## 48. v0.16: B2 · Pass 2 đủ 15 bài (2026-12-13)

- Tiếp theo §47 (“Sau khi xong hãy tiếp tục làm phần kế”). Viết 15 bài B2 · Pass 2 (b2-p2-01 … 15) qua các bản v0.15.1 … v0.15.7 và v0.16: chuẩn ren Whitworth, Harrison và kinh độ, Mendeleev và gallium, Tycho – Kepler, hàm tổn thất Taguchi, kanban, Heinz và chai trong, Galton và con bò, thang điểm Apgar, Mariner 1, Chuông Tự do, Eratosthenes, Kwolek và Kevlar, Goodyear và cao su lưu hóa, Edwin Land và Polaroid.
- Mỗi bài 1.017–1.276 từ, 20 từ B2 chỉ gặp ở một bài Pass 1 (công cụ tạm `b2once.js` lọc bỏ từ đã là mục tiêu Pass 2), không trùng giữa các bài, mỗi từ ở ít nhất hai câu, đúng nghĩa của mục từ; tổng 300 từ. Từ có nghĩa khác mục từ thì không chọn (ví dụ `cast` nghĩa “đúc”, `tone` của chuông, `estate` nghĩa “di sản”, `positive~n`/`negative~n` nghĩa ảnh âm/dương bản). Sau đợt này còn khoảng 740 mục B2 mới gặp một lần.
- Từ vượt cấp ngẫu nhiên giữ dưới 5% bằng cách đổi từ đơn giản hơn và bỏ chi tiết phụ (ví dụ “syrup” → “honey”, “steered” → “controlled”).
- Khi nguồn khác nhau, bài nói rõ: lời kể của Goodyear (công ty Goodyear: “vô tình làm rơi”; Grace’s Guide: ông phản đối gọi là tai nạn), năm mẹo nhớ APGAR (1961–1963 → “đầu những năm 1960”), “dấu gạch nối” của Mariner 1 (báo chí và trang NASA cũ) so với gạch trên (NASA, Smithsonian ngày nay), năm đặt tên “Liberty Bell” (1835 hay 1839 → “những năm 1830”), cách đo khoảng cách của Eratosthenes. Giai thoại ghi rõ (mẩu giấy của Apgar, cái giếng ở Syene). Khi rà lại đã bỏ các câu không có nguồn (cảm xúc của Pass và Stow, “Norris vẫn chưa hài lòng”, giới tính Sĩ quan An toàn Trường bắn, “nhiều người cho rằng Kwolek xứng đáng hơn”, “nhiều người nghĩ Goodyear giàu”, lý do Polaroid suy giảm).
- b2-p3-11 (Pass 3) được viết lại: chủ dự án đã biết chuyện Abraham Wald và máy bay trở về, nên thay bằng chuyện Enrico Fermi thả giấy ở Trinity và bài toán Fermi; giữ 24 từ ôn, thay `shooting~n` bằng `roughly`; chỉ nói ở mức giai thoại lịch sử, không có chi tiết kỹ thuật vũ khí. Bài Apgar ghi rõ không phải lời khuyên y tế.
- Không đổi mã ứng dụng (chỉ số phiên bản và bộ nhớ đệm). Lộ trình hiện tại đã hết các giai đoạn đã lên kế hoạch; phần tiếp theo chờ chủ dự án chọn.

## 49. v0.16.1–v0.16.12: thay 36 bài kiến thức phổ thông (2026-12-13)

- Chủ dự án: “Kiểm tra tất cả các bài từ đầu tới cuối, những bài nào là kiến thức phổ thông, lịch sử Việt Nam (vì hầu hết các kiến thức lịch sử VN tôi đã biết trừ các fact, các kiến thức không có trong sách vở đi học) và thay thế những bài đó.” Rà toàn bộ bài đọc, chia bốn nhóm (chuyện Việt Nam phổ biến; kiến thức sách giáo khoa; chuyện rất nổi tiếng; bài trùng chuyện). Chủ dự án chọn cả bốn nhóm và “Thay hết”.
- 36 bài được thay qua 12 bản (v0.16.1 … v0.16.12); danh sách từng bài và chuyện mới ở `ROADMAP.md`. Mỗi bài giữ mã bài, cấp, Pass, từ mục tiêu và bộ chủ điểm ngữ pháp; chỉ thay câu chuyện, bài tập, `note`, `sources`. Ví dụ ngữ pháp trong `data/grammar-*.js` gắn với bài cũ được thay bằng câu của bài mới. Tiêu đề trong khối từ (`# ---- <mã> <tiêu đề>`) được cập nhật.
- Tiêu chí chọn chuyện mới: có thật, ít người biết, có ít nhất một nguồn đáng tin mở trong phiên; ưu tiên chuyện nối với kỹ thuật, đo lường, chất lượng. Bài Pass 1 giữ nguyên toàn bộ từ (từ được giới thiệu lần đầu ở đó).
- Bài Pass 2 được đổi một số từ ôn khi chuyện mới không có chỗ dùng tự nhiên, chọn trong nhóm từ mới gặp một lần của cấp đó: a2-p2-11 god → roof, number → light (v); b1-p2-01 cotton → ingredient; b1-p2-02 chain → fold, flood → cotton, mud → photography; b1-p2-04 priest → religion, sculpture → literature; b1-p2-15 disappointed → shell. Lý do ghi trong `practiceNote` và `note` từng bài.
- Khi nguồn khác nhau, bài viết theo cách chung hơn và ghi chi tiết trong `note` (ví dụ số người chết vụ Eastland 844/848 → “hơn 840”; năm tìm thấy tấm Linear B “tripod” 1952/1953 → “soon after”; “Chillup” là nhãn hiệu đăng ký năm 1959 theo DPMA, không phải bằng sáng chế năm 1951). Giai thoại được gọi rõ là giai thoại (lời trăng trối của Lilienthal). Nhận định của người viết ghi trong `note`.
- Chuyện về người thật có chi tiết nhạy cảm chỉ kể ở mức nguồn công khai nêu; không dùng ảnh người nổi tiếng, truy vấn ảnh là đồ vật hoặc địa điểm. Không đổi mã ứng dụng (chỉ số phiên bản và bộ nhớ đệm, v0.16.12, `english-improve-v63`).
- Quy tắc từ nay: trước khi viết bài mới, kiểm tra chuyện không phải kiến thức sách giáo khoa phổ thông hay chuyện Việt Nam quen thuộc, và không trùng chuyện với bài đã có.

## 50. v0.17: B2 · Pass 2, đợt 2 đủ 15 bài (2026-12-13)

- Chủ dự án hỏi đề xuất khi lộ trình đã hết; trong ba hướng (Career phần 3, B2 · Pass 2 đợt 2, rà ảnh và cảnh báo) chủ dự án chọn: “Tiến hành B2 pass 2”. Kế hoạch ở `tasks/v0.17.md`.
- 15 bài b2-p2-16 … 30 qua các bản v0.16.13 … v0.16.19 và v0.17: khớp nối vòi cứu hỏa Baltimore 1904, Heimaey 1973, quả dưa ở Peoria và penicillin, Đội quân ma, Habakkuk (pykrete), thẻ Shirley của Kodak, Người Piltdown, Kho hạt giống Svalbard, sập cầu Tay 1879, Rumford và nhiệt do ma sát, thang Beaufort, nhiệt lượng kế Atwater, nâng Chicago, huyền thoại bút không gian, Méchain và sai số của mét.
- Mỗi bài 1.100–1.230 từ, 20 từ B2 chỉ gặp ở một bài Pass 1 và chưa là mục tiêu Pass 2 (`b2once.js`), không trùng giữa các bài, mỗi từ ở ít nhất hai câu, đúng nghĩa mục từ; tổng 300 từ. Từ có nghĩa khác mục từ không chọn (ví dụ `cast` nghĩa “đúc” — đã bỏ khỏi b2-p2-24; `accommodate` nghĩa “thích ứng”; `register` nghĩa “ghi nhận”; `lean` tính từ). Sau đợt này còn khoảng 440 mục B2 mới gặp một lần.
- b2-p2-30 đổi chuyện: trò lừa “Dreadnought” 1910 dựa trên hóa trang da màu giả làm hoàng gia Abyssinia, không hợp làm trọng tâm bài học; thay bằng chuyện Méchain đo vĩ độ Barcelona hai lần không khớp và giấu sai số (theo Ken Alder).
- Khi nguồn khác nhau, bài viết chung hơn và ghi chi tiết trong `note`: số tòa nhà cháy ở Baltimore (“hơn 1.500”), năm Rumford được phong bá tước (“đầu những năm 1790”), năm cưới góa phụ Lavoisier (1804 hay 1805), năm Beaufort bắt đầu thang (1805 hay 1806), năm mô tả đất liền được thêm vào thang Beaufort (1906 hay 1916), số ngày nâng dãy Lake Street (bốn hay năm → “a few days”), giá NASA mua bút Fisher (2,95; 4 hay 6 đô → “khoảng 3 đến 6 đô”). Khi rà lại đã bỏ các câu không có nguồn (sinh viên làm người tham gia và ca trực ở buồng Atwater, “không ai được đứng dưới dãy nhà”, “nhiều nhà sử học coi…”, “nhiều chuyên gia coi…”, “lén mang bánh mì”), thay bằng chi tiết có nguồn.
- Mỗi bài có góc đo lường cho chủ dự án khi có thể: dung sai lắp bu lông (cầu Tay), hiệu chuẩn bằng giá trị đã biết (Atwater), định nghĩa mức bằng điều quan sát được (Beaufort), hỏi con số gồm những gì (bút không gian), báo cáo cả hai kết quả và sai số hệ thống (Méchain). Các so sánh này ghi là nhận định của người viết.
- Không đổi mã ứng dụng (chỉ số phiên bản và bộ nhớ đệm, v0.17, `english-improve-v71`).

## 51. Lộ trình bổ sung v0.18–v0.20 (2026-12-14)

- Chủ dự án hỏi “bây giờ tất cả các từ vựng đã có 2 lần lặp lại phải không?”. Đếm ngày 2026-12-14 (số bài có đánh dấu từ, gồm lần gặp kèm): A2 812/843 ở ≥ 2 bài (31 còn một bài), B1 567/802 (235), B2 980/1.423 (443), Career 1/300 (299). Chủ dự án: “Tạo lộ trình bổ sung cho các phần A2, B1, B2.”
- Thêm v0.18 (A2 · Pass 2 đợt 2, 2 bài), v0.19 (B1 · Pass 2 đợt 2, 12 bài), v0.20 (B2 · Pass 2 đợt 3, 22 bài). Quy định như các đợt Pass 2 trước và §49; chuyện dự kiến đã grep, phải kiểm lại khi viết. Kế hoạch chung ở `tasks/v0.18.md`.
- Từ chức năng hoặc nghĩa phụ khó đặt làm mục tiêu (by~adv, that~adv, nor, ought, upon…) và từ nhạy cảm chỉ dùng khi câu tự nhiên; số không đặt được sẽ ghi lại khi kết thúc. Career không thuộc lộ trình này.

## 52. v0.18: A2 · Pass 2, đợt 2 — mọi từ A2 gặp ít nhất hai lần (2026-12-14)

- Chủ dự án: “tôi đã biết radium girl, và hệ màu pantone hãy thay bằng chuyện khác. đồng thời thực hiện A2. và career sẽ không ở trong lộ trình khi nào cần tôi sẽ nói”. Hai chuyện B2 dự kiến được thay (b2-p2-31: Sputnik và tín hiệu Doppler; b2-p2-45: USAir 427 và van bánh lái). Career không thuộc lộ trình; chỉ làm khi chủ dự án yêu cầu.
- 10 bài a2-p2-30 … 39 (v0.17.1 … v0.17.4 và v0.18) cho 31 từ A2 còn mới gặp một lần: nhẫn trên củ cà rốt, Luật Cờ đỏ, mặt nạ thủ môn Jacques Plante, căn bếp Frankfurt, khách sạn Savoy, Shirley Temple, dây an toàn ba điểm Volvo, Horace Wells và khí gây cười, Ramanujan và taxi số 1729, Dhobi Ghat ở Mumbai. Kế hoạch ban đầu là 2 bài, nhưng 31 từ rời rạc (lorry, cooker, dentist, hockey, guy…) không ghép được vào ít chuyện thật, nên mỗi bài chỉ 1–6 từ mục tiêu. Kết quả: 843/843 mục từ A2 có ở ít nhất hai bài.
- Mục từ Anh-Anh dạy theo chính tả Mỹ trong bài (jewelry, behavior, math) như quy định cũ; lorry, cooker giữ từ Anh trong chuyện ở Anh/Đức. `number` (động từ) không đặt làm mục tiêu ở bài Ramanujan vì bài có nhiều `number` danh từ trong câu trích dẫn (công cụ không phân biệt nghĩa với mục từ không có khóa nghĩa); chuyển sang bài Dhobi Ghat, nơi tránh dùng danh từ number.
- Khi rà lại đã bỏ các câu không có nguồn (khán giả New York “không tin vào mắt mình”, “nhiều người cười Plante”, “huấn luyện viên ghét lối chơi”, “người dân Brighton ra xem xe”, “Lena không mua nhẫn mới”, “phòng nhìn ra sông được ưa chuộng nhất”), thay bằng chi tiết có nguồn. Chi tiết bạo lực, tự tử và sức khỏe nhạy cảm của nhân vật (cái chết của Woolf Joel, cuối đời Horace Wells) không đưa vào bài.
- Không đổi mã ứng dụng (chỉ số phiên bản và bộ nhớ đệm, v0.18, `english-improve-v76`).

## 53. v0.18.1: câu ví dụ của từ có nút nghe và bản dịch tiếng Việt (2026-12-21)

- Chủ dự án: “Các câu ví dụ ở phần từ vựng trước khi tôi học bài đọc đều không có tiếng để nghe. Và không có dịch hãy bổ sung phần này”.
- Bước Learn words: câu ví dụ của mỗi từ có nút nghe (cùng nút như trang từ; cả 3.368 câu ví dụ đã có giọng AI ghi sẵn trong `audio/index.js`, không cần ghi thêm).
- Bản dịch tiếng Việt cho cả 3.368 câu ví dụ (A2 843, B1 802, B2 1.423, Career 300), để trong file riêng `data/ex-vi-a2.js`, `-b1`, `-b2`, `-career` (lệnh `EI.exVi({...})`), không sửa các dòng từ trong file từ và file bài đọc đã merge. Bản dịch do Claude viết, dịch sát câu gốc.
- Câu dịch hiện dưới câu ví dụ khi bấm “Show meaning” (ở Learn words và trang từ), không hiện sẵn: câu dịch để lộ nghĩa của từ, nên đi cùng nghĩa tiếng Việt để người học vẫn có lúc đoán nghĩa từ định nghĩa tiếng Anh trước.
- `check-content.js` báo lỗi khi một từ chưa có bản dịch câu ví dụ hoặc có bản dịch cho từ không tồn tại; bài mới thêm từ phải thêm dòng vào file `ex-vi` của cấp đó (`CONTENT_GUIDE.md` mục 2). Kiểm thử giao diện thêm 3 mục (137/137).
- Phiên bản v0.18.1, bộ nhớ đệm `english-improve-v77`.

## 54. v0.18.2: thay 10 chuyện đầu của A2 · Pass 1; bài được thay tính là chưa học (2026-12-24)

- Chủ dự án: “10 câu chuyện đầu tiên của bài 1 tôi đã đọc bạn giúp tôi thay thế được không”. Mười chuyện cũ (lò vi sóng, hạm đội Mông Cổ, bạch tuộc Inky, Domagk, nổi da gà, Mansa Musa, cây bút của Aldrin, mì ăn liền, tàu Vasa, động vật ngủ nửa não) được thay hết.
- Chuyện mới: Stookey và gốm thủy tinh; tàu ngầm Turtle 1776; trái tim cá voi xanh ở Toronto; Schatz và streptomycin; nghiên cứu đỏ mặt bằng karaoke 2024; René Caillié ở Timbuktu; nút ABORT của Apollo 14; Chef Boyardee; cửa sổ tháp Hancock; Aserinsky và giấc ngủ REM. Không chuyện nào trùng bài đã có (Apollo 14 xuất hiện ở a2-p2-28 với trọng tâm khác: chơi golf).
- Giữ mã bài, cấp, Pass và toàn bộ từ mục tiêu; mỗi từ ở ít nhất hai câu; 600–705 từ. Mọi từ A2 vẫn ở ít nhất hai bài (843/843; đánh dấu thêm `human`, `ordinary` ở a2-p1-20, 29, 40).
- Ví dụ trong `data/grammar-a2.js` gắn với mười bài cũ được thay bằng câu của bài mới. Câu hỏi luyện ngữ pháp còn nhắc nhân vật cũ (Aldrin, Ando…) tự đủ nghĩa nên giữ.
- Thêm `rev` cho bài đọc: khi chuyện được thay dưới cùng mã bài, ứng dụng xóa tiến độ, điểm và thẻ sự kiện của chuyện cũ, giữ từ, câu đã lưu, lỗi và lịch ôn; nhập file hoặc đồng bộ từ máy khác không đưa chuyện cũ trở lại. Các bài đã thay ở v0.16.x không gắn `rev` (không đổi trạng thái học của chủ dự án khi chưa hỏi).
- Chủ dự án nói phần bài tập “rất chán” và hỏi ý kiến. Đề xuất đã gửi, chờ trả lời, chưa làm: mỗi bài một nhiệm vụ 6–8 lượt, luân phiên năm dạng (tìm lỗi sai, sửa email, nghe và quyết định, trả lời bạn, xếp lại câu chuyện); từ đã đúng ở Check yourself không hỏi lại; giải thích 1–2 dòng.
- Kiểm thử giao diện thêm một mục cho `rev`. Phiên bản v0.18.2, bộ nhớ đệm `english-improve-v78`.

## 55. v0.18.3: mỗi từ có một hình minh họa (2026-12-25)

- Chủ dự án: “thêm hình cho tất cả các từ vựng để dễ hiểu hơn”.
- Cả 3.368 từ (A2 843, B1 802, B2 1.423, Career 300) có hình ở bước Learn words, trang từ và khung nghĩa khi bấm một từ trong bài. Hình hiện sẵn, không cần bấm Show meaning, vì hình không phải tiếng Việt. Không hiện trong Check yourself, Quick recall và Practice để không lộ đáp án. Khi từ trong câu mang nghĩa khác mục từ thì không hiện hình.
- Không dùng ảnh tìm tự động: ảnh chụp hợp với đồ vật nhưng sai hoặc vô nghĩa với động từ, từ trừu tượng và từ nhiều nghĩa. Thay vào đó Claude ghép 1–5 biểu tượng thành một cảnh nhỏ theo đúng nghĩa đang dạy (ví dụ borrow, lend, enormous). Thuật ngữ đo lường, khuôn và SPC có khoảng 100 hình vẽ riêng (ký hiệu GD&T, đầu dò, thước cặp, panme, lòng khuôn, biểu đồ kiểm soát…).
- Bộ hình ARASAAC (hình cho giao tiếp hỗ trợ) đã xem xét nhưng phiên làm việc không truy cập được trang đó; giấy phép cũng chỉ cho dùng phi thương mại.
- Biểu tượng: Fluent Emoji Flat (MIT), Noto Emoji và Material Design Icons (Apache 2.0), Tabler Icons (MIT), game-icons.net (CC BY 3.0); ghi nguồn ở Info và `img/w/LICENSES.txt`. 1.133 file SVG, tổng 1,6 MB; mỗi trang chỉ tải hình đang xem, service worker giữ lại để xem ngoại tuyến.
- Hạn chế: với từ chức năng và từ trừu tượng (thus, moreover, whereas…) hình chỉ là gợi ý. `check-content.js` báo lỗi khi từ thiếu hình hoặc thiếu file.
- Phiên bản v0.18.3, bộ nhớ đệm `english-improve-v79`.

## 56. v0.18.4: Practice là vài nhiệm vụ ngắn thay cho bài kiểm tra dài; chọn chuyện ở Today (2026-12-25)

- Chủ dự án nói bài tập “rất chán”, và đêm 25/12 giao: “hãy dùng hết tất cả [usage] để làm bất kỳ điều gì bạn muốn với project này miễn là làm nó tốt hơn”. Đề xuất ở §54 được làm theo quyền này.
- Vì sao chán (nhận định của Claude): bài nào cũng cùng một khuôn khoảng 20 câu, hỏi lại đúng thứ vừa đọc, gõ lại mọi từ dù vừa làm đúng ở Check yourself.
- Practice mới có 3–4 phần, mỗi phần một việc khác nhau: “What happened?” (xếp thứ tự) hoặc “Listen and compare” (nghe câu, tìm từ bị đổi; tự tạo từ câu của bài và giọng đọc sẵn có, không thêm file âm thanh); “Answer …” (tin nhắn của một người bạn) hoặc “Find the mistakes” (đoạn kể lại có chi tiết sai); “Your words” (chỉ các từ sai hoặc chưa làm ở Check yourself; đúng hết thì bỏ); “Fix the email” (email công việc có 3 lỗi thuộc chủ điểm ngữ pháp chính). Vẫn chấm điểm và hiện cạnh tên bài.
- 144 email cho đủ 48 chủ điểm ngữ pháp (`data/emails.js`, `data/emails-b.js`), người và công ty là bịa cho mục đích luyện tập. Nhiệm vụ riêng theo bài ở `data/missions-*.js`; bài chưa có thì dùng “Listen and compare” cộng 3 câu hỏi hiểu có sẵn.
- Bài kiểm tra dài vẫn còn (nút “Long test”). Giải thích trong bài đọc ngắn lại: chỉ hiện lý do của đáp án đúng và phương án đã chọn; quy tắc ngữ pháp nằm trong mục bấm để mở. Bài ngữ pháp vẫn giải thích mọi phương án.
- Phần viết có nút “Copy my text for correction”: chép bài viết kèm lời nhờ sửa để dán vào Claude. Trang không gửi gì đi đâu.
- Today gợi ý thêm hai chuyện khác chủ đề; nút “Biết rồi” bỏ một chuyện khỏi gợi ý (đồng bộ giữa các máy, bấm lại để bỏ đánh dấu; mở bài và đoán thì tự bỏ đánh dấu). Từ của chuyện bị bỏ không được dạy qua bài đó; vẫn có trong Vocabulary và bài khác.
- Âm thanh: xóa 1.718 file mp3 không còn dùng (69 MB) của các bài đã thay; file mới dùng 40 kbps thay vì 48. Lý do: trang đăng trên GitHub Pages có giới hạn khoảng 1 GB, riêng âm thanh đã 951 MB.
- Phiên bản v0.18.4, bộ nhớ đệm `english-improve-v80`.

## 57. v0.18.5–v0.18.8: nhiệm vụ riêng cho cả 334 bài (2026-12-25)

- Claude viết nhiệm vụ riêng cho toàn bộ bài đọc theo thứ tự A2, B1, B2, Career (`data/missions-a2.js`, `-b1`, `-b2`, `-career`). Bài số lẻ: trả lời ba tin nhắn của một người bạn, thêm phần xếp thứ tự khi chuyện có trình tự thời gian không thể cãi. Bài số chẵn: đoạn kể lại có 3–5 chỗ sai.
- Tin nhắn đặt vào tình huống đời thường hoặc ở xưởng (không hỏi lại nguyên văn bài), để người học dùng ý của chuyện cho việc khác. Ở Career, người học đóng vai người được phỏng vấn, người trả lời khách hàng, người trình bày FAI.
- Chuyện có người chết: không xếp chi tiết đau thương vào phần đùa, không hỏi con số nạn nhân như câu đố.
- `check-content.js` báo lỗi khi một bài thiếu nhiệm vụ. Bài mới phải có khối nhiệm vụ cùng PR.
- v0.18.9: rà lại phần chat thấy câu trả lời đúng là câu dài nhất ở 489/507 lượt, nên đoán được mà không cần đọc. Viết lại khoảng 360 câu sai cho dài và hợp lý hơn (thường là chi tiết của bài bị nói ngược); còn khoảng 55% lượt câu đúng dài nhất, và chỉ 1/5 dài hơn rõ rệt.

## 58. v0.18.10–v0.19: B1 · Pass 2, đợt 2 (2026-12-25)

- 15 bài b1-p2-16 … 30 thay cho 12 bài trong kế hoạch, để nhiều từ B1 gặp lại ở chuyện thứ hai hơn. Mỗi bài có nhiệm vụ riêng. Chuyện được chọn vì ít người Việt đã nghe: hộp cười, phiếu kín, bột nở, Shakey, Dance-O-Mat, thợ mỏ Ashington, hàng rào ong, The Fantasticks…
- Đổi hai chuyện trong kế hoạch: Francisca Rojas (có bạo lực với trẻ em) → Harry Jackson và dấu ngón cái trên sơn ướt (London, 1902); thêm b1-p2-27 … 30 ngoài kế hoạch.
- Từ B1 còn lại chỉ gặp ở một bài (phần nhiều là từ lẻ như helicopter, hurricane, nuclear, rugby) không ép vào chuyện; ưu tiên dùng lại khi viết B2.
- `check-content.js` báo lỗi khi dấu từ mục tiêu ghi thẳng khóa nghĩa (`{will~n}`), vì trang sẽ hiện cả phần `~n`; phải viết `{will=will~n}`.

## 59. v0.19.1–v0.19.6: rà ảnh toàn bộ bài đọc; bắt đầu B2 · Pass 2 đợt 3 (2026-12-25)

- Xem ảnh của mọi bài bằng bảng ảnh nhỏ: 16 bài không có ảnh (Commons chỉ trả file khớp **mọi** từ của truy vấn, nên truy vấn dài không ra gì) và khoảng 30 ảnh lạc đề. Truy vấn nay ngắn 1–3 từ và có phương án dự phòng, viết `q: 'Quecreek mine | Quecreek'`. Sau mỗi đợt bài mới phải xem lại ảnh một lần.
- `tools/fetch-images.py` dừng sau 20 phút và giữ phần đã tải (job bị hủy ở phút 30 thì mất hết).
- Bản v0.19 bị đẩy lên khi `check-content` còn 8 lỗi; CI chặn nên web không bị ảnh hưởng. Từ đó chỉ commit khi `check-content` 0 lỗi và e2e đạt hết.
- Chủ dự án đồng ý giữ các chuyện tai nạn kỹ thuật trong kế hoạch B2 (Aberfan, Triangle, Sampoong…). Cách viết: tập trung vào cảnh báo, nguyên nhân và bài học; không mô tả đau thương, không hỏi số nạn nhân.

## 60. v0.19.7–v0.20: đóng B2 · Pass 2 đợt 3 (2026-12-25)

- Đủ 22 bài b2-p2-31 … 52, mỗi bài có nhiệm vụ riêng. Ba bài để ngỏ đã chọn: Homeless World Cup (50), đêm đầu của The Rite of Spring và câu chuyện “bạo loạn” (51), virus ILOVEYOU (52).
- Số từ ôn mỗi bài giảm còn 12–20 (kế hoạch 20): nhiều từ không hợp chuyện nếu ép vào. Vì vậy còn khoảng 100 từ B2 mới gặp ở một bài (phần nhiều thuộc nhóm nhạy cảm hoặc từ lẻ: terrorism, racism, breast, tsunami…). Không viết thêm bài chỉ để đếm đủ; dùng lại khi có bài mới.
- b2-p2-49 … 52 dựa chủ yếu vào nội dung các trang trong kết quả tìm kiếm, chưa mở toàn trang mọi nguồn; trường `note` của từng bài ghi rõ chi tiết nào là kiến thức phổ thông.
- b2-p2-52 không nêu tên người viết virus: chuyện không cần tên, và anh ta không phải người của công chúng.

## 61. v0.20.2: mạch chuyện (Trails) và Listen again (2026-12-25)

- Yêu cầu của chủ dự án: sáng tạo, thêm tính năng nhưng không thừa. Hai chỗ thiếu thật: 371 bài chỉ có danh sách theo cấp và lượt nên khó chọn; bài đã học xong gần như không được gặp lại trọn vẹn.
- **Trails** (`data/trails.js`): 16 mạch, 7–9 chuyện mỗi mạch, từ dễ tới khó, mỗi chuyện chỉ thuộc một mạch. Mỗi mạch đi quanh một câu hỏi; đọc xong ba chuyện (`EI.TRAIL_OPEN`) thì câu hỏi mở để viết 4–6 câu so sánh. Không điểm, không huy hiệu, không khóa bài. Không dùng để thay gợi ý hằng ngày: Today chỉ hiện mạch mà người học đã bắt đầu.
- **Listen again**: phát nối tiếp năm chuyện đã học mà lâu nhất chưa gặp lại (hoặc các chuyện đã đọc của một mạch). Cả chuyện được ghép thành một track mp3 trong bộ nhớ (bỏ thẻ ID3 và khung Info của từng file) để phát được khi khóa màn hình; điều khiển qua Media Session. Chỉ dùng giọng thu sẵn. Mới kiểm thử trên Chromium máy tính, chưa thử trên điện thoại thật.
- Dữ liệu mới được đồng bộ: `trail` (câu trả lời, bản lưu sau thắng) và `heard` (số lần nghe, ngày nghe cuối).
- Bỏ nút C1 trong Reading vì không có bài nào.
- b2-p2-49, 50, 52: đã mở nguồn và đối chiếu (§60 ghi là chưa). Sửa: Selfridge và hải quân, thứ tự thuê lâu đài; lý do rời New York; bản đầu của virus gửi cho người ở Philippines.

## 62. v0.20.3: gỡ nghe lại giãn cách; câu bạn đã gặp từ này (2026-12-25)

- **Sửa sai của quản lý:** §61 thêm “Listen again” (tự chọn chuyện lâu chưa gặp, nhắc ở Today) dù chủ dự án đã từ chối nghe lại cách quãng từ §9. Đã gỡ: thẻ ở Today, thứ tự theo ngày, dữ liệu `heard`. Chỉ giữ nút **Listen** trong trang của một mạch, phát theo thứ tự các chuyện đã đọc khi người học tự bấm.
- Câu hỏi dừng giữa bài cũng nằm trong danh sách đã từ chối (§9), không làm. Danh sách các điều đã từ chối nay ở `AGENTS.md` để đọc trước khi thêm tính năng.
- **Gặp lại từ trong chuyện cũ:** bấm một từ mục tiêu khi đọc thì khung nghĩa hiện câu có từ đó trong một chuyện đã học xong (chuyện gần nhất trước, có nút xem câu khác). Trang từ hiện các câu đã gặp trước, chuyện chưa đọc gấp lại. Lý do: chủ dự án nêu việc học từ thiếu lặp lại đa dạng; nội dung đã có sẵn, không thêm bài tập.
- Today chỉ hiện mạch chuyện khi người học đã mở chuyện từ trang của mạch đó (`lessons[id].tr`), không phải chỉ vì chuyện vừa đọc tình cờ thuộc một mạch.
- Bỏ nút C1 trống trong Vocabulary.

## 63. v0.21: khám phá chuyện, học từ theo nhóm nhỏ, tiến độ theo tab (2026-12-25)

- Yêu cầu của chủ dự án: “cải tiến 1 bản thật lớn với thật nhiều thay đổi, đừng chỉ lắt nhắt”. Đã đối chiếu danh sách điều đã từ chối (`AGENTS.md`, ràng buộc 5) trước khi làm; không có mục nào trong bản này thuộc danh sách đó. Số thứ hai của phiên bản tăng dù không thêm bài, vì đây là thay đổi lớn nhất về cách dùng web từ trước tới nay.
- **Reading** thay danh sách bằng ba tab. *Stories*: thẻ có ảnh, trạng thái, câu hỏi mở đầu; lọc theo cấp, chủ đề, lượt, đã đọc; tìm bằng tiếng Anh hoặc tiếng Việt; “Surprise me” mở một chuyện chưa đọc. *Trails*. *Map*: 351 chuyện ở 183 nơi trên bản đồ, lọc theo thời kỳ; các chấm gần nhau gộp lại, bấm để lại gần. Lý do: 371 tên bài trong một cột không giúp chọn chuyện.
- **Learn words**: bỏ một danh sách dài 15–24 từ rồi Check yourself từng câu. Nay mỗi nhóm 5–6 từ đi qua nhìn → nghe và chọn hình → viết cả nhóm một lần; từ viết sai quay lại ở nhóm sau. Vẫn dạy đủ mọi từ, không chấm điểm, bỏ qua được. Practice vẫn chỉ hỏi các từ chưa đúng.
- **Kể lại theo sáu hình**: sáu từ của bài theo thứ tự xuất hiện; bấm một hình để xem câu gốc. Không chấm.
- **Cuối bài**: “Meanwhile” gợi ý chuyện chưa đọc gần năm đó nhất nhưng ở nơi khác.
- **Khi đọc**: nút Aa (cỡ chữ, giãn dòng, màu giấy, có thêm nền giấy vàng), vạch cho biết đã đọc tới đâu, bấm ảnh để phóng to. Không có câu hỏi dừng giữa bài.
- **Tìm kiếm** toàn trang (Ctrl K): chuyện, từ, ngữ pháp. Gõ có dấu thì dấu phải khớp; gõ không dấu thì bỏ qua dấu.
- **Progress** chia năm tab; Collection thay dòng thời gian chữ bằng thẻ có ảnh. **Today** có ảnh lớn của chuyện hôm nay và hai chuyện khác để chọn. Trang Grammar và Vocabulary mở ra bản đồ ngữ pháp và tình hình từ thay cho trang trống. Info viết lại, bỏ phần “Not available yet” đã cũ.
- Ảnh nhỏ 400 × 250 (`img/t/`, 5 MB) tạo từ ảnh sẵn có; `fetch-images.py` tự tạo cho ảnh mới.
- Chưa thử trên điện thoại thật; chỉ thử bằng Chromium ở cỡ màn hình điện thoại.

## 64. v0.21.2: mở nhanh, nói sáu câu, ngữ pháp trong chuyện đã đọc (2026-12-25)

- **Lỗi của v0.21** (đã vá ở v0.21.1): `EI.storyParts` lưu tạm vào `r._sp`, trùng tên với chỗ lưu của `EI.spots`, nên tìm chuyện xong thì câu “Listen and compare” hỏng. Trước khi thêm chỗ lưu tạm `r._x` phải tìm xem tên đã dùng chưa.
- **Mở nhanh.** Trước đây trang tải một file 12,7 MB (nén còn 4,0 MB) và phân tích cả 371 bài trước khi hiện gì, mỗi lần mở. Nay `tools/bundle.js` tạo một file chung (từ, ngữ pháp, thông tin ngắn của mọi bài; nén còn 0,87 MB) và 19 file phần, mỗi file khoảng 20 bài, tải sau khi trang đầu đã hiện. Bài chỉ được phân tích khi mở. Đo trên Chromium giảm tốc CPU 4 lần: thời gian tới khi thấy trang từ khoảng 2,2 giây còn khoảng 0,4 giây; bộ nhớ từ 148 MB còn khoảng 31 MB. Chưa đo trên điện thoại thật. Sửa một bài chỉ làm người học tải lại một file phần.
- Mã: `EI.LIGHT` và `EI.HEAVY` trong `js/core.js` là danh sách trường của bài; thêm trường mới vào bài thì phải thêm vào một trong hai (bundle.js báo lỗi nếu quên). Đọc trường nặng khi phần chưa tải thì `EI.WAIT` được ném ra và trang tự hiện lại khi tải xong. Danh sách hoặc trang chung không được đọc trường nặng của mọi bài.
- Đã so toàn bộ dữ liệu của hai dạng (nguồn và bản đăng): giống nhau ở mọi bài và mọi từ. CI chạy kiểm thử giao diện trên cả hai dạng.
- **Say six lines** (khi đọc, hoặc trước khi kể lại): sáu câu ngắn của chuyện, nghe rồi thu giọng; hình nhịp nói của mẫu và của mình đặt cạnh nhau, kèm độ dài và số lần ngắt đo được. Không chấm điểm, bản thu không rời khỏi máy. Lý do: web chưa có chỗ luyện nói từng câu, phần “Speak along” cũ chỉ cho nghe lại.
- **Bài ngữ pháp** hiện tối đa năm câu có chủ điểm đó trong các chuyện đã đọc xong.
- Info: nguồn của từng bài chỉ được viết ra khi bấm mở.

## 65. v0.21.3: ôn từ theo trang; sửa “Fix the email” (2026-12-25)

- **Lỗi từ v0.18.4:** mỗi chủ điểm ngữ pháp có ba email, nhưng app dán cả ba thành một và hiện cả dòng `@ người gửi | chủ đề`. Kiểm thử chỉ xem số câu đúng nên không thấy. Nay mỗi bài một email, 2–4 lỗi; `check-content.js` và kiểm thử giao diện đều kiểm tra. Bài học: sau khi thêm dạng bài mới phải nhìn ảnh chụp màn hình của dạng đó.
- **Review**: 15 từ không còn là 15 trang. Câu điền từ gom tối đa năm câu một trang, kiểm tra một lần; từ từng sai nhiều lần thì chọn hình đúng nghĩa trong câu. Không đặt hai câu cạnh nhau nếu câu này lộ đáp án câu kia. Lịch ôn và dạng hỏi của từng từ giữ nguyên.
- Câu lấy từ chuyện có kèm bản dịch cả câu. Lý do: “So ___ used it” có nhiều từ điền đúng, chấm sai là oan.
- Cuối lượt ôn: số từ nhớ được không cần gợi ý và các từ quay lại ngày mai (hình, nghĩa, câu ví dụ).

## 66. v0.22: viết và từ điển hình (2026-12-25)

- Lý do: web có ba chỗ viết (kể lại chuyện, câu hỏi lớn của mạch, câu của mình) nhưng không chỗ nào phản hồi; muốn sửa phải chép sang Claude. Chủ dự án viết email và báo cáo tiếng Anh hằng ngày.
- **Check my text** (`js/check.js`): khoảng 90 quy tắc về lỗi người Việt hay mắc (sau did / modal / be, thêm s, a / an, số nhiều, although…but, giới từ, email công việc) và kiểm tra chính tả bằng danh sách 62.000 từ (SCOWL và mọi từ trong bài). Chạy trong trình duyệt, không gửi chữ đi đâu. Chỉ lên tiếng khi gần như chắc chắn: `tools/test-check.js` chạy trên 25.728 câu đúng của web, chỉ 3 câu bị nhắc oan; trên 143 câu sai của các bài ngữ pháp bắt được 93, trên các lỗi trong email mẫu bắt được 138/432 (phần còn lại là lỗi nghĩa hoặc thì, máy không đoán được). Vì vậy khi không thấy lỗi, trang nói rõ là đoạn văn vẫn có thể sai.
- Sửa quy tắc thì phải chạy `node tools/test-check.js` (CI cũng chạy): câu đúng bị nhắc quá 0,5% là không đạt. Thêm bài mới thì chạy lại `tools/make-forms.js`.
- **Writing desk**: ô viết tự do, chữ chỉ ở trong bộ nhớ của trang, không lưu và không đồng bộ, vì có thể là email công việc.
- **Write it back** (dịch ngược): đọc bản dịch từng câu của một đoạn đã học, tự viết tiếng Anh, so với câu gốc. Không chấm điểm. Bài viết lưu ở `lessons[id].back`.
- **Picture dictionary** (`data/themes.js`): 31 chủ đề, 1.950 từ, thêm một chủ đề là 300 từ Career. Từ trừu tượng không rõ chủ đề thì để ngoài. Đây là từ điển để xem, không phải flashcard: nghĩa luôn hiện sẵn, không có lượt hỏi.
- Bài kiểm tra dài: bỏ dòng tiêu đề lặp và dòng “Answer:” lặp lại phương án đã tô xanh.

## 67. v0.22.1: âm người Việt hay sai, câu mẫu cho email, Career có ảnh (2026-12-25)

- **Sounds** (Vocabulary): 18 điểm phát âm, xếp theo mức gây hiểu nhầm (bỏ âm cuối đứng đầu). Mỗi điểm: cách đặt lưỡi và môi, cặp từ chỉ khác một âm, câu nhiều âm đó, từ trong lộ trình (tìm bằng phiên âm). Dùng giọng đọc sẵn có. Không có lượt đố, không chấm điểm. Trang từ chỉ ra các âm cần để ý của từ đó. Lời giải thích do Claude viết theo hiểu biết chung về ngữ âm Anh-Mỹ, chưa đối chiếu sách.
- **Lines for work emails** (Writing desk): 45 câu mẫu theo mục đích (gửi báo cáo, báo vấn đề, hỏi về bản vẽ, thống nhất phương pháp đo, báo trễ, trả lời khiếu nại…). Đây là công cụ viết, không phải bài Career mới. Câu mẫu có giọng đọc.
- Career mở ra bằng thẻ có ảnh như Reading.
- Rà bằng `js/check.js` toàn bộ 30.656 câu tiếng Anh ngoài bài đọc (nhiệm vụ, câu hỏi, email, định nghĩa): không thấy lỗi thật nào ngoài các phương án cố ý sai; sửa một chữ “kilometres” trong a2-p3-08.

## 68. v0.23: sáu chuyện A2 từ những nơi còn trống trên bản đồ (2026-12-25)

- Story map cho thấy hơn một nửa số chuyện ở Anh, Tây Âu và miền đông nước Mỹ. Đợt nhỏ này lấy chuyện từ châu Phi, Nam Mỹ, Caribe và Thái Bình Dương: a2-p2-40 chai nước thắp sáng (Uberaba), 41 đuôi web .tv (Tuvalu), 42 El Paquete Semanal (Havana), 43 hải đồ que (quần đảo Marshall), 44 lưới bắt sương (Lima), 45 Friendship Bench (Harare).
- Không từ mới. 26 từ A2 trước nay chỉ là mục tiêu ở Pass 1 (electricity, government, ocean, source, care…) nay là mục tiêu lần hai.
- a2-p2-45 nói về sức khỏe tâm thần: chỉ kể cách làm và kết quả nghiên cứu; lý do trực tiếp khiến bác sĩ bắt đầu (một bệnh nhân qua đời) để trong `note`, không đưa vào bài.
- Mạch mới **A Lot From Very Little** (6 chuyện).
- **Dung lượng trang** đã sát giới hạn khoảng 1 GB của GitHub Pages (gần 1.000 MB, trong đó 952 MB là giọng đọc). File trong `audio/` có tốc độ bit cố định nên khoảng lặng tốn chỗ như tiếng nói. Khi đăng web, `tools/pack-mp3.c` xếp lại các khung sang cỡ nhỏ nhất chứa được dữ liệu, không nén lại: âm thanh giải mã giống hệt từng mẫu (đã so 500 file bằng ffmpeg, 40 file bằng Chromium; chương trình tự đọc lại và so mọi file trước khi thay). Giảm còn khoảng 774 MB. File trong repo giữ nguyên, để lịch sử git không phình thêm.

## 69. v0.23.1: học khi không có mạng; ảnh ở Today (2026-12-25)

- **Lỗi từ v0.21:** danh sách ảnh tải sau khi trang đầu đã hiện, nhưng chỉ trang Reading được vẽ lại, nên mở web lên thì Today không có ảnh cho tới khi bấm đi chỗ khác. Ảnh chụp kiểm tra trước đó luôn vẽ lại trang rồi mới chụp nên không thấy. Nay kiểm thử giao diện mở trang như lần đầu và đòi phải có ảnh.
- **Take it with you** (Today): lưu sẵn ba chuyện tiếp theo lên máy (chữ, giọng đọc của mọi câu, từ và ví dụ, hình) để học khi không có mạng. Trước đây chỉ câu đã nghe mới được giữ lại. Settings → Audio cho biết đang giữ bao nhiêu file và có nút xóa.
- **Listen to the trail** ghép các câu thành một file: nay thêm khung thông tin ở đầu để máy nào cũng biết đúng độ dài, vì giọng đọc đăng lên web giờ có tốc độ bit thay đổi (`tools/pack-mp3.c`).

## 70. v0.23.2: bốn chuyện A2 nữa (2026-12-25)

- a2-p2-46 cây Ténéré (Niger), 47 đồng hồ quay ngược (La Paz), 48 ngày thứ Sáu biến mất (Samoa), 49 Yacouba Sawadogo và loài mối (Burkina Faso). Không từ mới, 18 từ A2 được gặp lại. Làm được vì `tools/pack-mp3.c` đã giải phóng khoảng 180 MB.
- Mạch **A Lot From Very Little** có thêm bài 49; mạch **The Rules That Make Things Fit** có thêm bài 47.
- Việc bài 49 không nhắc: những năm cuối ông Sawadogo mất một phần đất vì dự án nhà ở (ghi trong `note`).

## 71. v0.24: từ hay nhầm, con số, loại lỗi hay lặp lại (2026-12-25)

- **Mix-ups** (Vocabulary, `data/mixups.js`): 46 nhóm từ người Việt hay dùng nhầm. Mỗi nhóm: chỗ khác nhau, câu ví dụ có dịch và giọng đọc, một câu sai hay gặp, và câu thật trong các chuyện đã học. Từ có nhiều cách dùng khác (by, for, so…) thì không tìm trong chuyện, để khỏi đưa ví dụ lạc. Trang của từng từ có liên kết tới nhóm.
- **Numbers** (Vocabulary, `data/numbers.js`): cách nói số thập phân, dung sai, số lớn, năm, ngày, giờ, tiền, mã số; phần đầu là các câu có con số trong chuyện đã học, số được che để nghe trước. Không chấm điểm, không phải bài kiểm tra rời.
- **Mistakes in my own writing** (Progress → My writing): Check my text đếm loại lỗi tìm thấy (`S.slips`), kèm quy tắc. Chỉ lưu loại lỗi và số lần, không lưu câu, vì Writing desk đã hứa không lưu.
- **Giọng đọc:** ba câu kế tiếp được tải trong lúc câu hiện tại đang phát (trước đây câu sau chỉ bắt đầu tải khi câu trước đã xong). Đây cũng là bước chuẩn bị nếu sau này chuyển giọng đọc sang Cloudflare R2.

## 72. v0.24.1: bốn chuyện B1 từ Mỹ Latin và Đông Nam Á (2026-12-25)

- b1-p2-31 nghệ sĩ kịch câm ở Bogotá, 32 dàn nhạc từ rác ở Cateura, 33 chuột tìm mìn Magawa, 34 thư viện trên lưng lừa. Không từ mới; 25 từ B1 trước nay chưa là mục tiêu ở Pass 2 (reliable, effective, educate, talent, poverty…) nay được gặp lại. Mỗi bài 5–7 từ mục tiêu, ít hơn bài Pass 2 cũ, vì các từ còn lại không hợp chuyện.
- Bài 31 nói về một chính trị gia: chỉ kể việc làm và số liệu, nói rõ có nhiều nguyên nhân khác, không khen chê. Bài 33 không mô tả thương tích.
- Mạch **A Lot From Very Little** có thêm bài 32 và 34.

## 73. v0.24.2: gọn lại trên điện thoại (2026-12-25)

- Đi hết một bài như người mới, chỉ bằng thao tác chạm, trên màn hình 390 px. Sửa: thẻ “Before you read” sau khi đã đoán chuyển xuống cuối bước Learn words; hàng tên từ, phiên âm và Known nằm trên một dòng, liên kết Cambridge xuống cạnh Show meaning; câu Listen and compare có nút nghe ở bên trái và không lặp tiêu đề từng thẻ; lời hướng dẫn chạm ở bước đọc thu lại thành một dòng sau ba chuyện đầu.

## 74. v0.25: tìm câu (“How do people say it?”) (2026-12-25)

- Tìm trong toàn bộ khoảng 26.000 câu có bản dịch của web (bài đọc, ví dụ của từ, câu mẫu email, Mix-ups). Gõ tiếng Anh: khớp mọi dạng của từ (depend → depends, depended), kèm các từ hay đứng ngay trước và ngay sau, bấm vào để thu hẹp. Gõ tiếng Việt: tìm trong bản dịch để thấy câu tiếng Anh tương ứng. Câu của chuyện đã học đứng trước.
- Vào từ: ô tìm kiếm chung, Writing desk, trang của từng từ (More sentences). Không thêm mục trên thanh chính.
- Lý do: khi viết, người học A2 thường biết từ nhưng không biết từ đó đi với từ nào. Đây là công cụ tra khi viết, không có câu hỏi hay điểm.

## 75. v0.25.1: hai bài A2 mới (2026-12-25)

- a2-p2-50 (đồ chơi nhựa trôi khắp Thái Bình Dương) và a2-p2-51 (Silbo, ngôn ngữ huýt sáo ở La Gomera). Từ mục tiêu là từ A2 chưa xuất hiện trong Pass 2. Hai nguồn nói khác nhau về việc vịt có tới châu Âu hay chưa: bài ghi rõ là khó biết chính xác.
- Đổi từ khóa ảnh cho b1-p2-31 và b1-p2-33 vì lần đầu không tìm được ảnh.

## 76. v0.26: Check my text đọc kỹ hơn (2026-12-25)

- Thêm khoảng 215 luật cho lỗi người Việt hay mắc: giới từ sau tính từ và động từ (responsible of, wait to, focus in), be + động từ thường (is depend on, are apologize), thiếu to / thừa to, câu hỏi nằm trong câu, thừa vế (Although … but, Because … so), số ít / số nhiều, mạo từ trong câu công việc.
- `tools/test-check.js` có thêm 202 câu sai điển hình: gợi ý đầu tiên phải ra đúng câu mong đợi. Với câu viết đúng, máy phải im lặng: 1 nhắc nhở trên 26.656 câu đúng của web.
- Giới hạn, ghi lại cho trung thực: 202 câu kia là câu đã dùng để viết luật. Trên các câu sai mới hoàn toàn, máy chỉ bắt được khoảng một phần ba. Vì vậy giao diện giữ câu “không có nhắc nhở không có nghĩa là bài đã đúng”.
- Luật mới tìm ra một lỗi thật trong bài mẫu của b1-p1-34 (“a new software”): đã sửa.

## 77. v0.26.1: mỗi nhắc nhở có câu thật để so (2026-12-25)

- Dưới mỗi gợi ý sửa của Check my text có nút **Real sentences**: hiện tới ba câu của web dùng đúng cụm đã sửa, có tiếng và bản dịch, ngay tại chỗ, không rời bài đang viết. Dùng chung phần tìm câu của §74.

## 78. v0.26.2: thêm một đợt luật cho Check my text (2026-12-25)

- Viết thêm hai đoạn văn mới (40 câu công việc rời và 15 câu nhật ký), xem máy bỏ sót gì rồi thêm khoảng 30 luật: thì quá khứ có mốc thời gian, will be + động từ, be + often, these + số ít, because of + mệnh đề. Trước khi thêm luật, máy bắt được khoảng 40% trong hai đoạn này.
- `tools/test-check.js` nay có 249 câu.

## 79. v0.27: đọc email nhận được, và nghĩa cho mọi từ (2026-12-25)

- **Read an email** (Career, Writing desk): dán một email tiếng Anh. Trang liệt kê các câu nhờ người đọc làm gì, tô ngày giờ và hạn chót, gạch chân 229 cụm hay dùng trong email và trong nghề (`data/mail.js`), bấm từ nào cũng có nghĩa. **Write a reply** mở Writing desk với lời chào đúng tên và một chỗ trả lời cho từng câu hỏi. Sáu email mẫu tự soạn có bản dịch.
- Riêng tư: văn bản dán vào chỉ nằm trong bộ nhớ của trang, không lưu, không đồng bộ, không gửi đi.
- Máy tìm theo dấu hiệu (please, could you, need, ngày giờ), không hiểu nội dung; trang nói rõ điều này.
- **Nghĩa cho từ cơ bản** (`data/basic.js`, hơn 1.000 từ): trước đây bấm also, however, enough… trong bài đọc thì hiện “Chưa có mục cho từ này”. `EI.look(từ)` tìm lần lượt: bộ từ, từ cơ bản, chú giải của mọi bài; bỏ đuôi và dạng bất quy tắc khi cần.
- Sửa lỗi cũ: bấm **asked** hiện nghĩa của *as*, **added** hiện *ad*, **painted** hiện *pain* (hơn 400 chỗ trong các bài). Nay chỉ bỏ phụ âm đôi khi đúng là phụ âm đôi (stopped → stop).

## 80. v0.27.1: bốn chuyện mới, mạch Things You Never Notice (2026-12-25)

- a2-p2-52 (truyền hình chậm ở Na Uy), a2-p2-53 (Repair Café), b1-p2-35 (mắt mèo trên đường, nói rõ ba phiên bản nguồn gốc ý tưởng), b1-p2-36 (cuộc bầu tên Boaty McBoatface). Từ mục tiêu là từ chưa xuất hiện trong Pass 2.
- Mạch thứ 18: **Things You Never Notice** – điều gì làm nên một thiết kế hay (6 chuyện).

## 81. v0.27.2: gợi ý câu trả lời, nghĩa hay gặp đứng trước (2026-12-25)

- Dưới mỗi câu người gửi nhờ có **How to answer**: ba tới bốn câu trả lời mẫu (có tiếng và bản dịch), chọn theo từ khóa trong câu hỏi (báo cáo, nguyên nhân gốc, giao hàng, họp, giá, chuẩn đo, xác nhận…). Chọn xong, **Write a reply** ghép chúng thành thư. Dữ liệu ở cuối `data/mail.js`.
- Bấm một từ như *can, will, still, last* không được đánh dấu trong bài: nghĩa hay gặp (có thể, sẽ, vẫn, trước) đứng đầu, nghĩa trong bộ từ (lon, ý chí…) chỉ còn một dòng.

## 82. v0.27.3: câu mẫu cho MSOP và báo cáo FAI (2026-12-25)

- Writing desk có thêm 30 câu mẫu để viết phương pháp đo (gá đặt, chuẩn và hệ tọa độ, cách đo, ghi kết quả) và ghi chú trong báo cáo FAI. Con số trong [ngoặc] chỉ là ví dụ; người viết thay bằng yêu cầu của bản vẽ và quy định của công ty.
- Read an email: nối lại những dòng bị phần mềm thư ngắt giữa câu, bỏ qua các thư cũ ở dưới, lấy tên người gửi sau câu chào cuối thư.

## 83. v0.28: Check my text, đợt ba (2026-12-25)

- Viết lần lượt bốn đoạn văn mới (email, báo cáo, nhật ký; 155 câu), mỗi đoạn đo trước rồi mới thêm luật. Tỉ lệ câu sai mà máy bắt được ngay ở lần đo đầu của từng đoạn: khoảng 26%, 25%, 34%, 50%. Mẫu nhỏ nên chỉ là ước lượng, nhưng cho thấy luật mới giúp cả với câu chưa gặp.
- `tools/test-check.js` giữ các câu này làm kiểm thử. Trên 26.903 câu đúng, máy nhắc nhầm 1–3 câu.

## 84. v0.28.1: bốn chuyện mới (2026-12-25)

- a2-p2-54 (thị trấn một người dân, Monowi), a2-p2-55 (cây mì Ý của BBC, 1957), b1-p2-37 (dời nhà thờ Kiruna, 2025), b1-p2-38 (căn phòng yên tĩnh nhất thế giới và lời đồn “45 phút”). Không thêm từ mới. Có nói rõ chỗ các nguồn khác nhau hoặc chỗ chỉ đọc được trích đoạn.
- Career: gộp hai thẻ email thành một thẻ **Work emails**.

## 85. v0.29: câu dài chia thành cụm; thêm luật cho Check my text (2026-12-25)

- **In pieces**: ô câu trong bài đọc có nút chia câu dài thành từng cụm, mỗi cụm một dòng (`EI.pieces` trong `js/core.js`). Khi thu giọng (Speak along, Say six lines) câu luôn hiện theo cụm để biết chỗ ngắt. Máy chọn chỗ ngắt bằng các từ mở đầu cụm (because, that, in, and…), dấu phẩy và độ dài cụm; đọc thử hai mẫu 40 và 60 câu, khoảng 5–8% chỗ ngắt chưa tự nhiên. Cài đặt nhớ lựa chọn; mặc định tắt.
- **Check my text**: khoảng 80 luật mới từ ba bộ câu tự viết. Lần đo đầu (trước khi viết luật): 50/62 câu lỗi kinh điển, 21/56 câu email công việc, 23/57 câu thuyết trình và chuyện hằng ngày. Sau khi thêm luật, 525/525 cặp câu mẫu đúng; 1 báo nhầm trong 27.116 câu đúng của web; 0 báo nhầm trong 70 câu đúng viết riêng để thử.
- Mọi gợi ý thay cho chữ mở đầu câu giữ chữ hoa.

## 86. v0.30: Word families; Check my text dùng họ từ (2026-12-25)

- **Vocabulary → Word families**: 11 kiểu đổi từ (decide → decision, approve → approval, danger → dangerous, short → shorten, work = work…), khoảng 1.100 cặp. Cặp lấy tự động từ ô “family” có sẵn của các bộ từ (`EI.famPairs`); `data/family.js` chỉ giữ kiểu, câu sai hay gặp, và nghĩa tiếng Việt của khoảng 460 từ hoặc dạng từ chưa có mục riêng (người viết soạn, không chép từ điển). Mỗi cặp có nút xem câu thật trong web cho từng dạng. Không có bài kiểm tra.
- Trang chi tiết của từ có link sang kiểu đổi từ tương ứng.
- **Check my text** dùng chính dữ liệu này: “your approve” → approval, “very danger” → dangerous. Danh sách động từ của máy kiểm tra thiếu khoảng 30 động từ thường gặp (compare, share, support…), đã bổ sung.

## 87. v0.31: Practice a call (2026-12-25)

- Tám cuộc nói chuyện ngắn (năm ở chỗ làm, ba ngoài đời), mỗi cuộc bốn lượt: nghe người kia nói (chữ ẩn), đọc việc cần nói bằng tiếng Việt, tự nói thành tiếng (thu giọng nếu muốn), rồi mới xem hai câu trả lời hay và chọn một câu để đi tiếp. Cuối cùng nghe lại cả cuộc gọi.
- Không chấm điểm, không giới hạn giờ. Máy không nghe hay đánh giá giọng nói; bản thu không lưu.
- Người, công ty và con số là tưởng tượng (`data/calls.js` ghi rõ, trang cũng ghi rõ). Cuộc nào đã xong được đánh dấu và đồng bộ.
- Vocabulary trên điện thoại: hàng nút công cụ kéo ngang, để danh sách từ không bị đẩy xuống.

## 88. v0.32: Check my text cho bài viết ngắn về chuyện đã đọc; Read an email nhận thêm lời nhờ (2026-12-25)

- Bốn đoạn viết mới theo đúng kiểu người học viết sau khi đọc chuyện, kể một chuyến đi, giới thiệu bản thân (169 câu, 160 câu có lỗi). Lần đo đầu, trước khi viết luật: 9/42, 18/44, 15/36, 19/38 câu có lỗi được nhận ra. Sau đó thêm khoảng 130 luật.
- Kiểm tra báo nhầm: 27.116 câu đúng của web (1–2 báo nhầm) và 112 câu đúng viết riêng (0 báo nhầm).
- Kết luận không đổi: máy tìm được khoảng một phần ba tới một nửa số câu sai trong một bài hoàn toàn mới. Trang vẫn ghi “Không thấy lỗi” không có nghĩa là không có lỗi.
- **Read an email**: thêm 65 cách nói thường ngày (turnaround, on our end, heads-up, no rush…); nhận ra việc được giao trong danh sách (“Nam to re-measure…”), câu mệnh lệnh ở đầu câu và “it would be good to…”.

## 89. v0.32.1: thêm bốn cuộc gọi (2026-12-25)

- Practice a call có mười hai cuộc: thêm giải thích cách đo và chuẩn A, B, C cho khách; hỏi nhà cung cấp về hàng trễ; nhà hàng mang nhầm món; hàng xóm mới. Vẫn là tình huống tưởng tượng.
- Bấm một từ trong bài đọc thì thấy thêm dòng Word family.

## 90. v0.32.2: luật chung cho danh từ số ít + động từ; nghĩa theo loại từ trong Word families (2026-12-25)

- Một đoạn viết thứ năm (30 câu, 23 câu có lỗi) lần đo đầu chỉ được 4/23. Vì vậy con số trung thực cho một bài hoàn toàn mới là từ khoảng một phần sáu tới một nửa, tùy đề tài. Đã thêm hơn 20 luật, trong đó có luật chung “the / my + danh từ số ít + động từ thiếu -s”.
- Word families lấy nghĩa theo đúng loại từ (fly động từ = bay, không phải con ruồi) và ưu tiên câu dùng -ed, -ing như tính từ.

## 91. v0.32.3: Check my text cho email gửi khách (2026-12-25)

- Đoạn viết thứ sáu, một email dài gửi khách (30 câu, 27 câu có lỗi): lần đo đầu 7/27. Đã thêm khoảng 30 luật (update on, still have not received, would like to, suggest + V-ing, thiếu be sau because / if, đơn vị tăng giảm…).

## 92. v0.32.4: Check my text cho biên bản họp (2026-12-25)

- Đoạn viết thứ bảy, một biên bản họp ngắn (20 câu, 20 câu có lỗi): lần đo đầu 10/20. Thêm 17 luật (minutes of the meeting, attendees, must be recorded, think of a solution, a 0.5 mm radius…).
- Bảy đoạn mới trong ngày, lần đo đầu cộng lại: 82/230 câu có lỗi (khoảng 36%), thấp nhất 17%, cao nhất 50%.

## 93. v0.32.5: bỏ chi tiết không đối chiếu được trong bốn chuyện mới (2026-12-25)

- Khi kéo dài bốn chuyện của §84, vài câu thêm vào không có trong ghi chép nguồn (lý do chọn tháng 8 và tên chương trình truyền hình ở Kiruna, ống nước của phòng Microsoft, chuyện nội bộ BBC, chắt của bà Elsie). Đã bỏ hoặc viết lại; phần còn là kiến thức phổ thông được ghi trong `note`.
- Bài ngắn hơn mức gợi ý một chút; giữ vậy, không kéo dài bằng chi tiết chưa có nguồn.

## 94. v0.33: bảy chuyện mới, có file ghi chép nguồn (2026-12-25)

- a2-p2-56 (Thụy Điển đổi bên đường, 1967), a2-p2-57 (con dê rơm ở Gävle), a2-p2-58 (chim B6 bay 11 ngày), b1-p2-39 (Rubik và khối lập phương của mình), b1-p2-40 (bóng đèn từ năm 1901), b1-p2-41 (hồ Peigneur chảy xuống mỏ muối), b2-p2-53 (khuôn LEGO trong móng nhà). Không thêm từ mới.
- Rút kinh nghiệm từ §93: mọi dữ kiện được ghi ra file riêng ngay sau khi đọc nguồn, và bài chỉ viết từ file đó. Phần bình luận, ví von hay kiến thức phổ thông được ghi rõ trong `note`.
- b2-p2-53 dựa chủ yếu trên trang lịch sử của chính LEGO; bài nói rõ đâu là lời công ty, đâu là suy đoán, và nhắc cách hỏi lại một dung sai “nổi tiếng”.

## 95. v0.34: Build an MSOP step, Words you looked up (2026-12-25)

- **Build an MSOP step** (`data/msop.js`, thẻ Emails and calls ở Career và Writing desk): chọn loại kích thước, thiết bị, hệ chuẩn, số điểm đo…; máy ghép ra từng bước bằng tiếng Anh đơn giản và tiếng Việt. Chép sang Excel thành ba cột, hoặc mở ở Writing desk để sửa. Câu do quản lý viết theo cách đo thông thường, không trích tiêu chuẩn nào; trang có dặn phải sửa theo bản vẽ và quy định công ty. Lựa chọn được nhớ trên máy (`S.msop`).
- Đo song song bằng thước đo cao: đặt chuẩn A úp xuống bàn máp. Độ đảo hướng kính: trục chuẩn lấy từ hai vòng điểm trên chuẩn A. Thước cặp, đồng hồ so và pin gauge chỉ ghi hai chữ số thập phân.
- **Words you looked up**: từ bấm trong lúc đọc được nhớ theo bài (`tp`) và liệt kê ở cuối bài, kèm câu có từ đó; thêm vào sổ từ bằng một lần bấm. Không phải bài tập, không chấm.
- Nhãn số phiên bản trên thanh đầu có thể co lại, để thanh này không tràn ở màn hình hẹp.
- Hình của b1-p2-41 là sơ đồ tiếng Ý và lộ trước diễn biến, nên đổi từ khóa tìm; b1-p2-40 chưa có hình, cũng đổi từ khóa.

## 96. v0.35: Write up FAI results, bảng MSOP nhiều kích thước (2026-12-25)

- **Write up FAI results** (`data/fai.js`): dán số đo, mỗi dòng một cavity (chép thẳng từ Excel được, nhận cả dấu phẩy thập phân và tên “Cav 2:”). Máy tính min, max, trung bình, số mẫu ngoài dung sai và viết nhận xét tiếng Anh kèm tiếng Việt. Số đo **không được lưu, không đồng bộ**, vì đó là dữ liệu công ty.
- Máy chỉ làm phép tính và câu chữ. Câu “đã đo lại” chỉ xuất hiện khi người dùng chọn “rồi”. Không tính Cpk từ vài mẫu. Câu “cần nhỏ hơn khoảng …” nói về kích thước chi tiết, không nói sửa thép thế nào.
- Phép tính được so với một cách tính độc lập trên 20.000 bộ số ngẫu nhiên: không lệch lần nào.
- **Bảng MSOP**: thêm nhiều kích thước vào một bảng; bước chung viết một lần ở đầu và cuối; chép sang Excel thành năm cột.

## 97. v0.36: Check my text đọc thêm tám đoạn mới; đối chiếu bản dịch (2026-12-25)

- Tám đoạn viết mới (chuyến đi Đà Lạt, hướng dẫn dùng máy, khiếu nại, ý kiến, giới thiệu bản thân, tin nhắn công việc, báo cáo khắc phục, email cho khách sạn), lần đo đầu, trước khi thêm luật: tìm được 108/228 câu có lỗi (47%, từ 39% tới 63% tùy đoạn). Lần đo trước là 36%. Sau đó thêm khoảng 170 luật. **Con số để nói với người dùng vẫn là “khoảng một nửa”**, vì đoạn mới tiếp theo sẽ lại có lỗi chưa gặp.
- Câu sai trong các bài ngữ pháp: nhận ra 126/143 (trước: 94). Các luật mới dẫn tới đúng bài ngữ pháp.
- Báo nhầm: 1 trên 27.517 câu đúng của trang, 0 trên 200 câu đúng viết riêng (một báo nhầm đã sửa). `tools/test-check.js` có thêm hơn 380 câu.
- Đối chiếu tự động 23.674 câu với bản dịch: con số, tên tháng, hướng, màu, phủ định, độ dài. Tìm ra 9 câu dịch thiếu hoặc lệch một chi tiết và một dấu ngoặc nhọn còn sót; đã sửa. `check-content.js` nay báo lỗi khi bản dịch còn ký hiệu đánh dấu và nhắc khi bản dịch thiếu một con số.
- 1.514 câu trích trong phần giải thích Practice đều có thật trong bài hoặc trong câu hỏi.

## 98. v0.37: sáu cuộc gọi mới; kiểm tra khả năng tiếp cận (2026-12-25)

- Practice a call có 18 cuộc: thêm lỗ ngoài dung sai (nói với khách), câu hỏi khi đánh giá phòng đo, gọi dịch vụ sửa máy CMM, đón khách ở nhà máy, đặt lịch phòng khám, trễ chuyến bay. Vẫn là tình huống tưởng tượng.
- Chạy axe-core trên 21 màn hình, nền sáng và tối: không có lỗi tương phản. Đã sửa: nút Back đọc đúng chữ hiển thị, màn hình danh sách Vocabulary và Grammar có tiêu đề và vùng chính, ô chọn ở MSOP và FAI giữ con trỏ bàn phím sau khi chọn. Mục Word families, Practice a call, MSOP, FAI nay sáng đúng tab.
- Đo lần mở đầu tiên trên bản đăng (mạng 8 Mbps, CPU chậm 4 lần): khoảng 1,9 giây; chuyển màn hình dưới 70 ms.

## 99. v0.38: nghĩa của từ khi bấm trong bài đọc (2026-12-25)

- Lấy mẫu ngẫu nhiên các từ bấm được thì thấy một lỗi lớn: dạng có đuôi của từ (wanted, stories, events, points…) lấy nghĩa mà **một bài khác** đã ghi riêng cho ngữ cảnh của bài đó (wanted = “áp phích truy tìm”, stories = “tầng nhà”), và vài từ rất thường gặp chỉ hiện nghĩa hiếm (check = “hóa đơn”, book = “đặt phòng”, minutes = “biên bản cuộc họp”). Khoảng 530 dạng từ bị ảnh hưởng, trong đó check, book, wanted, minutes, all mỗi từ xuất hiện 150–550 lần.
- Đã sửa `EI.look`: nghĩa riêng của bài đang đọc → nghĩa thường gặp của từ gốc → nghĩa của từ trong bộ từ → cuối cùng mới tới nghĩa ghi ở bài khác. Từ có đuôi -ed, -ing ưu tiên nghĩa động từ. Từ viết hoa có đuôi -er, -es không còn bị cắt (Miller, Hayes là tên người). riding là ride, không phải rid.
- Thêm nghĩa thường gặp cho khoảng 90 từ và 110 dạng từ (`EI.basic`, `EI.basicForms` trong `data/basic.js`).
- Tra từ nhanh hơn: bảng nghĩa không còn dựng lại mỗi lần bấm trong lúc nội dung đang tải.
- v0.38.1: thêm nghĩa cho 139 tên nước, quốc tịch, thành phố, hành tinh hay gặp (American có trong 126 bài nhưng trước đây chỉ hiện “có thể là tên riêng”), và nghĩa thứ hai cho 22 từ (heat = nhiệt; làm nóng…). Lấy mẫu lại 130 từ ngẫu nhiên: chỉ tên riêng là không có nghĩa.

## 100. v0.39: Check my text cho lời giới thiệu công ty và tin nhắn cho bạn (2026-12-25)

- Hai đoạn mới nữa (giới thiệu công ty, tin nhắn kể chuyện cuối tuần và Tết): lần đo đầu chỉ 14/50 câu có lỗi. Cộng cả mười đoạn trong buổi tối: **122/278 (44%)**. Câu trong Info vẫn nói đúng mức này; không ghi con số cao hơn.
- Thêm khoảng 35 luật: danh từ số ít + động từ sau Sometimes, So, But…; câu thiếu be (the dimension out of tolerance); in charge of; from … to; everyone + động từ -s; one week before Tet; come to Vietnam…
- Sửa một chỗ báo sai: “before use” là đúng, không đổi thành “before using”. Tên món ăn Việt Nam (banh chung, pho…) không bị coi là sai chính tả.
- 0 báo nhầm trên 250 câu đúng viết riêng; bộ kiểm tra có 1.186 câu.

## 101. v0.40: nghĩa của cả cụm khi bấm một từ (2026-12-25)

- `data/phrasal.js`: khoảng 470 cụm (động từ + tiểu từ, cụm cố định) kèm nghĩa ngắn do quản lý viết. Bấm bất kỳ từ nào trong cụm thì nghĩa của cả cụm hiện trước, rồi mới tới nghĩa của riêng từ đó. Tân ngữ có thể đứng giữa (turned the light off). Hiện có khoảng 5.600 chỗ trong các bài khớp với một cụm.
- Kiểm tra: liệt kê các chỗ khớp mà bản dịch không có chữ nào của nghĩa cụm, đọc lại từng cụm; bỏ hoặc viết lại nghĩa cho những cụm hay khớp nhầm (hand in, step in, check in, stand for, results in…). Vẫn có thể có chỗ khớp nhầm; bản dịch cả câu là căn cứ cuối cùng.
- Check my text khi không thấy lỗi nay nói rõ: trên bài viết mới, máy thường chỉ tìm ra khoảng một nửa số câu có lỗi.

## 102. v0.40.3: chuẩn bị chuyển giọng đọc sang Cloudflare R2 (2026-12-26)

- Chủ dự án quyết định chuyển. Mã đã sẵn, nhưng `EI.AUDIO_URL` còn trống nên trang chạy như cũ cho tới khi kho có đủ file.
- Worker tự lấy file còn thiếu từ trang hoặc repo rồi cất vào R2, nên không tạo khóa API và không có gì bí mật trong GitHub. Chỉ cất file có trong `audio/index.js`, nên người lạ không làm đầy kho được.
- Chuyển theo từng bước, giữ giọng đọc trong bản đăng tới khi dùng ổn (`media/README.md`).

## 103. v0.41: web nghe từ Cloudflare R2 (2026-12-26)

- Chủ dự án đã bật R2. Kho `ei-voice` (châu Á – Thái Bình Dương) và Worker `ei-voice` được tạo qua kết nối Cloudflare; workflow **Fill the voice store (R2)** đã chép đủ file.
- File trong máy (học offline) luôn lưu theo địa chỉ của trang, dù tải từ R2. Nhờ vậy các chuyện đã lưu trước đây vẫn dùng được, và đổi chỗ chứa sau này không phải tải lại.
- R2 không trả lời trong 6 giây, hoặc báo lỗi, thì trang dùng file đăng cùng trang và để R2 nghỉ một phút.
- Bản đăng vẫn còn giọng đọc. Chỉ bỏ sau khi chủ dự án nghe ổn vài ngày.

## 104. v0.42: Practice có thêm ba kiểu nhiệm vụ (2026-12-26)

- Chủ dự án nói phần bài tập chán. Trước đây mọi bài chỉ có hai kiểu nhiệm vụ gắn với chuyện (trả lời tin nhắn, tìm chỗ kể sai), đi kèm xếp thứ tự hoặc nghe tìm từ.
- Ba kiểu mới (`data/tasks-*.js`): **Ask the guide** (đã có câu trả lời, xếp từ thành câu hỏi, có từ thừa), **Numbers and names** (mỗi con số là gì trong chuyện), **From notes to sentences** (viết ghi chú thành câu; máy kiểm tra đủ ý, dạng động từ, mạo từ và các lỗi Check my text biết, rồi cho câu mẫu).
- Số nhiệm vụ mỗi bài không tăng: kiểu mới thay chỗ kiểu cũ. Ứng dụng chọn kiểu lâu chưa gặp nhất, nên các bài liền nhau khác nhau; làm lại thì gặp nhiệm vụ khác.
- Người trả lời luôn là hướng dẫn viên hoặc đồng nghiệp tưởng tượng, không để người thật trong chuyện tự nói.
- Đã viết cho toàn bộ A2, B1 và Career. B2 viết sau.

## 105. v0.42.1: rà cách đọc của 32.000 câu (2026-12-26)

- Kiểm tra bằng chuỗi âm vị mà máy đọc dùng, thay vì nghe từng câu. Độ dài mọi file đều bình thường; lỗi nằm ở cách đọc.
- Đã sửa khoảng 1.340 câu và từ. Các nhóm lỗi: từ một cách viết hai cách đọc (live, lead kim loại, read quá khứ, use, close, record, resume); chữ A trong FAI, PPAP, DNA bị đọc như mạo từ “a”; chữ viết tắt bị đọc thành từ (AIAG, USL, FMEA); tên Việt có dấu bị đánh vần; mm, cm, km đọc thành chữ cái; micrometer, distribute, versatile đặt sai trọng âm; động từ trên thẻ từ (insert, increase, export) đọc như danh từ, trái với phiên âm ghi trên thẻ.
- Luật nằm trong `tools/audio-lexicon.json` (có chú thích từng phần). Chỉ các câu đổi luật được tạo lại.
- Từ có cả hai cách đọc và cả hai đều được dạy (produce, survey, transport…) dùng chung một file nên vẫn đọc theo danh từ.

## 106. v0.43: tám chuyện mới và kiểm tra đường dẫn nguồn (2026-12-26)

- Tám chuyện mới chọn theo hai tiêu chí: không nằm trong sách giáo khoa, và có một chi tiết kể lại được cho đồng nghiệp. Từ mục tiêu lấy từ các từ mới gặp ở Pass 1, nên không thêm từ mới; số từ đã gặp hai lần tăng thêm 49.
- Bài xổ số nói rõ người chơi thường không có lợi và không khuyến khích đánh bạc. Hai nguồn không khớp về số tổ hợp đã mua, bài nêu cả hai.
- Hai mạch chuyện mới: Too Silly to Fail, What Is Left Behind.
- `tools/check-links.py` (chạy trên GitHub Actions, ngày 2 mỗi tháng hoặc bấm tay) mở thử khoảng 2.000 đường dẫn nguồn. Lần đầu: 111 đường dẫn không mở được. Đã đổi 44 sang bản lưu của Internet Archive, sửa 7 địa chỉ, bỏ 21 đường dẫn chết ở các bài còn nguồn khác. Số còn lại chỉ là máy chủ chậm hoặc chặn máy, mở bằng trình duyệt vẫn được.
- Khoảng 460 trang không cho máy đọc (403, 429); công cụ ghi riêng, không tính là hỏng.

## 107. v0.43.1: Check my text, ba bộ đoạn văn mới (2026-12-26)

- 30 đoạn văn mới kiểu người học A2–B1 viết (cuối tuần, đi chợ, email nhà cung cấp, tai nạn, nấu ăn, chỉ dẫn máy…), đo trước rồi mới thêm luật: bộ 1 đạt 62%, bộ 2 (nhiều lỗi hơn) 35%, bộ 3 đo sau khi đã có luật của hai bộ đầu 46%. Sau khi thêm khoảng 100 luật: 85%, 69%, 66%.
- Lần đầu ứng dụng nhìn cả đoạn thay vì từng câu: đoạn kể về hôm qua thì “After that we go home” được nhắc đổi thành went; “so I can't understand” thành couldn't.
- Báo nhầm vẫn là 1 trên 27.988 câu đúng; chạy trên 3.533 đoạn văn của các bài đọc không có nhắc nhầm nào.

## 108. v0.44: nghe câu thật, không chỉ nghe từ (2026-12-26)

- Người trình độ A2 đọc hiểu một câu mà nghe không ra, chủ yếu vì trong câu các từ dính vào nhau và từ nhỏ đọc rất nhẹ. Trang Sounds trước đây chỉ có âm và trọng âm của từng từ.
- `EI.flow` (js/core.js) tính cách một câu bất kỳ được nói liền: từ đọc nhẹ kèm phiên âm, chỗ nối, t đọc như d nhanh, t/d bị nuốt, h bị mất, âm y/w chêm giữa, did you / meet you, hai âm giống nhau. Tính từ phiên âm của bộ từ, nên chạy cho mọi câu mà không cần soạn tay.
- Dùng ở ba chỗ: nút **How it sounds** khi bấm một câu; phần phản hồi của câu nghe chép; và nhóm **When words meet** ở Sounds (tám điểm, mỗi điểm có câu thật từ các chuyện đã đọc, điểm đầu có phần đoán từ nhỏ bị che).
- Đuôi -ed không bao giờ hiện là “bị nuốt”, vì nó mang thì quá khứ. Trang nói rõ giọng đọc của web nói rõ hơn người thật một chút.
- Không chấm điểm, không thêm bài tập rời: ví dụ luôn là câu của các chuyện.

## 109. v0.44.1: ba kiểu nhiệm vụ mới cho toàn bộ B2 (2026-12-26)

- 139 bài B2 có thêm 272 nhiệm vụ (Ask the guide, Numbers and names, From notes to sentences). Giờ cả 410 bài đều có. Mỗi chi tiết và con số được đối chiếu với câu của chính bài đó.
- Máy chấm câu viết từ ghi chú nhận thêm các dạng quá khứ đều (guessed, closed…).

## 110. v0.45: cắt câu dài (2026-12-26)

- Đo lại 410 bài: 274 câu của các bài A2 dài từ 25 từ trở lên, và 69 câu của các bài B1 dài từ 34 từ trở lên. Người A2 mất ý chính ở những câu như vậy, và câu dài cũng khó nghe chép. 273 câu A2 và 69 câu B1 đó đã được cắt thành hai (vài câu thành ba), mỗi phần có bản dịch riêng. Câu còn lại là phép tính của số 1729.
- Chỉ sắp xếp lại lời, không thêm chi tiết mới. Từ mục tiêu, câu ngữ pháp và câu dẫn của bài tập vẫn khớp với chuyện. B2 giữ nguyên vì câu dài là một phần của cấp đó.
- Mức nên giữ khi viết mới: A2 không quá 24 từ một câu, B1 không quá 33 từ.
- Từ người học đã lưu từ một câu bị cắt được tìm lại trong câu mới (`EI.mineSent`).
- “Before you read”: đáp án đúng luôn được viết đầu tiên, nên ba phương án giờ xếp theo thứ tự riêng của từng bài.

## 111. v0.45.1: bài tập không còn đoán được bằng hình thức (2026-12-26)

- Đo 2.525 câu hỏi hiểu bài: ở 76–93% câu, đáp án đúng là câu dài nhất. 431 câu True or false thì khoảng 80% là False. Người học có thể đúng mà không cần đọc, nên điểm và lịch ôn đều sai theo.
- Đã viết lại một phương án sai cho khoảng 1.710 câu (thêm chi tiết cụ thể, vẫn sai theo bài, giải thích cũ vẫn đúng), và 253 lượt chọn trong các cuộc trò chuyện của nhiệm vụ. Đáp án đúng nay là câu dài nhất ở khoảng 40% số câu, và không câu nào dài hơn hẳn.
- 119 câu False được viết lại thành câu True, nên hai loại gần bằng nhau.
- `tools/check-content.js` cảnh báo khi đáp án đúng dài hơn 1,4 lần các câu còn lại, khi một câu A2 quá 24 từ hoặc B1 quá 33 từ, và báo lỗi khi dấu {…} sót lại trong câu hỏi (đã tìm thấy và sửa 6 chỗ).

## 112. v0.45.2: nhiều thứ tự đúng, và Check my text hiểu chuyện kể (2026-12-26)

- Bài xếp từ thành câu chỉ nhận đúng một thứ tự, nên “In 1981 Japan paid back the loan” bị chấm sai dù là tiếng Anh tốt. `data/orders.js` ghi các thứ tự đúng khác cho khoảng 135 câu; người học được điểm trọn và thấy “Also right. The usual order: …”. Công cụ kiểm tra bảo đảm mỗi thứ tự dùng đúng các từ của câu gốc.
- Check my text thêm khoảng 65 luật từ 16 đoạn văn mới. Lần đo đầu, khi chưa sửa gì: 49% và 43% (gần như mọi đoạn mới đều ở mức này, nên con số thật cho một bài bất kỳ là khoảng 45–60%). Sau khi thêm luật: 80% và 72%.
- Chế độ kể chuyện: sau “When I was a child …” hoặc “I remember a day when …”, các câu tiếp theo được nhắc về quá khứ, kể cả câu có every, often; dừng khi gặp now, today.
- Báo nhầm: 2 trên 28.336 câu đúng; 0 trên 3.533 đoạn văn của các bài đọc.

## 113. v0.46: năm bài dạng danh sách thành năm chuyện thật (2026-12-26)

- Năm bài A2 · Pass 1 (41, 45, 46, 48, 54) là bài liệt kê (thông tin công viên, cách chào ở các nước, lịch sử thẻ tín dụng, thành ngữ thể thao, từ nhiều nghĩa), không có người và không có chuyện. Đã thay bằng: Truman Everts 37 ngày ở Yellowstone (1870), hai du khách không nhận ra Nữ hoàng (Balmoral), nửa tờ vé số thay tiền boa (Yonkers, 1984), đội một người của Babe Didrikson (1932), thư ký pha sơn che lỗi đánh máy (Liquid Paper). Giữ mã bài và từ mục tiêu, đánh dấu `rev: 2`.
- Chỗ các nguồn không khớp thì bài không nói (cách Cunningham báo tin cho Penzo) hoặc nói rõ là lời kể của một người (Griffin, biệt danh Babe).
- Công cụ kiểm tra đọc được số viết bằng chữ (twenty-four, two and a half), nên cảnh báo số liệu trong nhiệm vụ giảm từ khoảng 70 xuống 6, đều là số tính ra từ bài.
- Thêm một vòng nữa (v0.46): sáu đoạn mới, lần đo đầu 36%, sau khoảng 25 luật 71%. Chế độ kể chuyện hiểu thêm “In 2019 …”, “Three years ago …”, và không bị ngắt bởi một câu có is hoặc every.

## 114. v0.46.1: ba chuyện mới, và lần gặp thứ hai cho các từ chỉ gặp một lần (2026-12-26)

- Đếm lại số bài có đánh dấu mỗi từ: 126 từ (3 A2, 39 B1, 84 B2) mới chỉ có ở một bài. Khoảng 75 từ trong số đó thật ra đã có trong một bài khác đúng nghĩa nhưng chưa được đánh dấu; nay đã đánh dấu, nên người học bấm được và lần gặp được tính.
- Ba chuyện mới: a2-p2-62 (mèo Tama làm trưởng ga Kishi), b1-p2-45 (nhà hàng số một London không có thật), b1-p2-46 (Reg Spiers gửi mình về Úc trong thùng gỗ). Mỗi bài nhắm vào các từ ít gặp nhất.
- Còn khoảng 60 từ B1, B2 chỉ gặp ở một bài: ưu tiên khi chọn từ cho bài Pass 2 mới.
- Hai bản dịch sai được sửa khi đối chiếu số liệu Anh – Việt của toàn bộ câu: “tàu ngầm” trong bài tàu điện ngầm London, “một năm sau” trong bài Starbucks.
- Phần ngữ pháp A2 vẫn lấy ví dụ từ mười chuyện đầu tiên đã bị thay (lò vi sóng, mì ăn liền, penicillin, cọc trên sông, bạch tuộc…). Khoảng 80 câu ví dụ và câu hỏi của 16 bài A2, cùng vài câu của B1, nay lấy từ các chuyện hiện có (tấm kính của Stookey, thuyền Turtle, cá voi xanh, Timbuktu, cái nút ABORT, Boiardi, tòa tháp kính).

## 115. v0.46.2: xem lại toàn bộ ảnh bài đọc (2026-12-26)

- Ảnh được lấy tự động từ kết quả tìm kiếm đầu tiên, nên đã xem lại cả 410 ảnh một lượt: 12 ảnh không đúng chuyện (bàn làm việc, Balmoral, máy chữ, mèo trên sách…) có từ khóa tìm mới.
- Ảnh dọc bị cắt mất đầu người trong thẻ chuyện: khoảng 30 ảnh nay giữ phần trên (danh sách `TOP` trong `tools/fetch-images.py`).
- “Publish site” hỏng hai lần trong đêm vì GitHub không thấy gói vừa tải lên; quy trình nay tự thử lại sau 45 giây.

## 116. v0.46.3: bốn chuyện mới cho các từ ít gặp (2026-12-26)

- b1-p2-47 (Eric Moussambani, Sydney 2000), b2-p2-56 (Toy Story 2 bị xóa, bản sao lưu hỏng), b2-p2-57 (tín hiệu lạ ở Parkes là lò vi sóng), b2-p2-58 (thăm dò Literary Digest 1936). Ba bài B2 đều nói về đo lường, mẫu và kiểm chứng, gần với công việc của người học.
- Bài Literary Digest nói rõ lời giải thích quen thuộc (danh bạ điện thoại) chỉ đúng một nửa, theo nghiên cứu năm 2012.
- Bài B2 Pass 2 mới dài khoảng 900–980 từ, ngắn hơn hướng dẫn cũ (1.000–1.300), để học xong trong một lần ngồi.

## 117. v0.46.4: ba chuyện B2 về cảnh báo, an toàn và thiết kế (2026-12-26)

- b2-p2-59 (tảng đá ở Aneyoshi), b2-p2-60 (tấm lưới cầu Golden Gate), b2-p2-61 (vỉa hè vát ở Berkeley). Chuyện có thảm họa chỉ nói tới lời cảnh báo, nguyên nhân và bài học; không kể nạn nhân cụ thể.
- Chỗ nào là huyền thoại (sinh viên đập vỉa hè ban đêm) thì bài nói rõ là huyền thoại.
- Bài Pass 2 mới được phép ngắn hơn: B1 từ 650 từ, B2 từ 700 từ.

## 118. v0.46.5: thêm năm bài A2 · Pass 1 được viết lại thành chuyện (2026-12-26)

- Các bài liệt kê còn lại ở đầu lộ trình (27 từ Anh – Mỹ, 28 tuần bốn ngày, 36 lịch sử thư và tin nhắn, 50 gốc từ, 52 thảm đỏ) được thay bằng chuyện có người và có diễn biến, giữ nguyên mã bài và từ mục tiêu (`rev: 2`): cuốn sách nhỏ của lính Mỹ ở Anh 1942, ngày làm sáu tiếng của nhà máy Kellogg, con tem máy bay in ngược 1918, cây đàn tồi ở Cologne 1975, màu xanh lá năm 1934.
- Bài về màu xanh lá là chuyện quảng cáo thuốc lá: bài nói rõ mặt trái và việc Bernays về sau chống hút thuốc.
- Chỗ các nguồn không khớp (300 hay 400 việc làm mới, 1984 hay 1985; 17 hay 18 tuổi) ghi trong `note` của bài, bài đọc dùng cách nói không cần con số chính xác.
- Bỏ các báo sai của phần kiểm tra bài viết: “arrived to repair”, “peryton”.

## 119. v0.46.6: hai bài A2 nữa được viết lại (2026-12-26)

- a2-p1-42 (thị trấn 45 loại rác) thành chuyện Afroz Shah dọn bãi biển Versova; a2-p1-44 (khách sạn con nhộng) thành chuyện Nikola Tesla ở khách sạn New Yorker. Cùng mã bài và từ mục tiêu.
- Chuyện mười tám chiếc khăn của Tesla chỉ có trong các bài kể lại, nên bài viết “People also say …” và ghi rõ trong phần chú thích.
- Đến đây 12 bài A2 · Pass 1 từng là bài liệt kê đã có nhân vật và diễn biến.

## 120. v0.47: kể lại trong một phút (2026-12-26)

- **Vì sao:** sau Practice có mục tự kể chuyện, nhưng nút “Hear the model” lại đọc bài viết mẫu về bản thân, không phải lời kể câu chuyện, nên người học không có gì để so. Người học A2 cũng thiếu bước đệm khi sang bài B1, B2 dài.
- **Làm gì:** viết lời kể mẫu bằng tiếng Anh dễ cho cả 400 bài ngoài Career (khoảng 27.000 từ, có dịch từng câu). Dùng ở ba chỗ: lời kể mẫu sau Practice; bản dễ đóng sẵn trước bài B1/B2, có cảnh báo là kể luôn phần kết; One-minute stories trong Reading, chỉ gồm chuyện đã đọc, hiện khi đã xong ba chuyện.
- Không phải bài tập, không chấm điểm, không tính vào lịch ôn.
- **Lỗi đã sửa:** nhiệm vụ “Sửa lời kể” của b2-p2-32, 42, 46, 48, 50, 52 có 24 chỗ viết ngược chữ sai và chữ đúng, nên chấm sai câu trả lời đúng. Công cụ kiểm tra nay phát hiện được lỗi này.
- Âm thanh thêm khoảng 2.370 câu; cả trang sau khi nén ước tính 951 MB, vẫn dưới 1 GB.

## 121. v0.47.1: hai bài sách giáo khoa thành chuyện, và “Say it first” (2026-12-26)

- b1-p1-52 (phản xạ đầu gối) và b2-p1-58 (lịch sử nghĩa của từ) giống bài kiến thức, trái với tiêu chí của chủ dự án. Thay bằng chuyện ly Sourtoe ở Dawson City và chuyện phim Life of Brian bị cấm. Giữ mã bài và từ mục tiêu.
- Chuyện Life of Brian kể cả hai phía của cuộc tranh cãi và không phán xét niềm tin tôn giáo. Hai chuyện đều ghi trong chú thích chỗ các nguồn không khớp.
- Lời kể mẫu có thêm nút **Say it first**: chỉ hiện tiếng Việt, người học tự nói câu tiếng Anh rồi bấm để so. Không chấm điểm.

## 122. v0.47.2: bài chính tả Anh – Mỹ thành chuyện (2026-12-26)

- b2-p1-55 vốn là danh sách khác biệt chính tả. Thay bằng chuyện Theodore Roosevelt ra lệnh viết “thru”, “altho” năm 1906. Giữ mã bài, 22 từ mục tiêu, và phần chọn một chuẩn cho báo cáo ở cuối bài.
- Đánh dấu lần gặp thứ hai cho sáu từ A2, vì chuyện chứa lần gặp cũ đã bị thay (laptop, rubbish, bin, queen, furniture, towel).

## 123. v0.48: ba chuyện mới và tám mạch chuyện mới (2026-12-26)

- Ba chuyện B2 · Pass 2 (62–64): vẹt kakapo Sirocco, người làm ra máy karaoke, thị trấn Djenné trát lại thánh đường. Không có từ mới; mỗi chuyện gặp lại sáu, bảy từ B2 mới chỉ có ở một bài.
- Chuyện Djenné kể quy định nam nữ và chuyện khủng bố như nguồn ghi, không phán xét.
- Mạch chuyện từ 20 lên 28: thêm All Alone, Who Really Won?, Why Things Fall Down, Why Do We Sing?, You Have Mail, Try It on Yourself, It Looked So Real, Many Hands. Trước đó hơn một nửa số chuyện chưa thuộc mạch nào.
- Trên điện thoại, danh sách mạch chuyện hiện gọn (ảnh nhỏ bên trái), mạch đang đọc dở lên đầu.

## 124. v0.48.1: hết đứng hình khi mở ứng dụng (2026-12-26)

- **Lỗi:** mỗi lần hỏi một câu có giọng đọc hay không, ứng dụng đếm lại toàn bộ danh sách giọng đọc (hơn 34.000 dòng). Trang Today hỏi hàng trăm lần cho mục “Take it with you”, nên điện thoại đứng hình khoảng chín giây sau khi mở (đo với CPU chậm 4 lần).
- **Sửa:** chỉ đếm một lần cho mỗi danh sách. Tác vụ dài nhất còn khoảng 0,3 giây. Có thêm bài kiểm thử để lỗi này không quay lại.

## 125. v0.49: nói rồi thấy chữ (2026-12-26)

- Cuối Practice có thêm **Say it, see the text**: người học kể lại chuyện, trình duyệt đổi tiếng nói thành chữ (Web Speech API có sẵn của Chrome, Edge, Safari), rồi dùng Check my text như bài viết. Đây là phản hồi thật đầu tiên cho phần nói: máy nghe ra từ nào khác thì từ đó cần nói lại.
- Tùy chọn, không chấm điểm. Trang nói rõ giọng nói được gửi tới máy chủ của hãng làm trình duyệt. Trình duyệt không hỗ trợ thì nút không hiện.
- Nhận từng cụm một (không bật chế độ liên tục) vì điện thoại hay lặp từ ở chế độ đó. Rời trang thì micro tắt.
- **What does it hear?** (v0.49.1, trong Speak along và Say six lines): đọc một câu, ứng dụng gạch dưới những từ máy không nghe ra để nghe lại rồi nói lại. Tên riêng và số không bị tính, vì máy viết chúng theo cách riêng; từ đồng âm được coi là đúng. Lấy phỏng đoán gần câu gốc nhất trong ba phỏng đoán: mục tiêu là người khác hiểu được, không phải thắng cái máy.
- **Say it first** (v0.49.2) cũng có nút **Say it**: nhìn câu tiếng Việt, nói câu tiếng Anh, ứng dụng chỉ ra từ nào khác lời kể mẫu (thiếu mạo từ, sai thì…). Nói khác mẫu mà vẫn đúng là bình thường; phần này không chấm điểm.
- **Sounds** (v0.49.3): nói một từ của cặp (light / lie), máy viết ra từ nó nghe thấy và từ đó sáng lên trong bảng. Kiểm tra được âm cuối, chỗ người Việt hay bỏ. Trang nói rõ máy cũng có lúc nghe nhầm.

## 126. Giới hạn 1 GB của GitHub Pages (2026-12-26)

- Bản đăng hiện khoảng 852 MB (giới hạn 1 GB). Khi vượt 930 MB, bước đăng tự bỏ bớt file giọng đọc khỏi bản đăng thay vì hỏng cả lần đăng. Các file đó vẫn nghe được qua R2, vì Worker lấy thẳng từ repo.

## 127. v0.49.4: quy tắc 72 thành chuyện bà cụ 122 tuổi (2026-12-26)

- b2-p3-13 là bài kiến thức sách giáo khoa về lãi kép. Thay bằng chuyện luật sư Raffray và bà Jeanne Calment. Giữ mã bài, 25 từ mục tiêu và ngữ pháp chính (unreal past).
- Bài ngắn hơn chuẩn Pass 3 của B2 (khoảng 1.180 từ so với 1.600) vì chuyện chỉ dài chừng đó; không viết thêm cho đủ chữ.
- Giả thuyết năm 2018 về việc con gái lấy tên mẹ được kể cùng lời phản bác của giới chuyên môn.

## 128. v0.49.6: nói để viết (2026-12-26)

- Cạnh Check my text có thêm **Speak English** ở mọi ô viết (bài viết cuối bài, câu hỏi lớn của mạch chuyện, email, Writing desk): nói tiếng Anh, chữ hiện vào ô. Micro trên bàn phím điện thoại thường nghe tiếng Việt, nên cần nút riêng.
- Lần bấm đầu chỉ báo giọng nói được gửi đi đâu; bấm lần nữa mới bắt đầu nghe.

## 129. v0.49.7: chuyện khoai tây chiên lát mỏng (2026-12-26)

- a2-p2-63 kể một câu chuyện nổi tiếng nhưng sai (đầu bếp George Crum và ông Vanderbilt). Đoạn đầu kể như sách vở hay kể, đoạn hai nói rõ là sai. Tám từ A2 chưa gặp lại ở Pass 2 được dùng ở đây.
- “How do people say it?” tìm cả trong các bản kể nửa phút, nên có thêm câu dễ.

## 130. v0.49.8 và v0.50: ngữ pháp có hình (2026-12-26)

- **Lỗi đã sửa (v0.49.8):** nút nghe lại câu ở câu hỏi nghe chép gọi nhầm chức năng thu giọng nói từ khi có Say it, see the text (v0.49), vì hai chức năng trùng tên. Kiểm thử mới chặn hai chức năng trùng tên và thử nút nghe ở từng câu nghe chép.
- **Trang Grammar** trước là một danh sách chữ. Nay 48 chủ điểm được xếp theo việc cần nói (kể chuyện quá khứ, điều không có thật, nối hai ý…), mỗi chủ điểm một hình vẽ bằng SVG trong `data/gramart.js`, có bốn chấm cho biết đang ở đâu, và một thẻ “Next for you” nói rõ lý do (đang làm dở → điểm yếu nhất → vừa gặp trong chuyện).
- Hình cũng đứng đầu bước Grammar của mỗi bài đọc, ngay trên các câu của chính chuyện đó; quy tắc đứng sau.
- **The verb machine** (`data/verbs.js`): 35 động từ × 12 thì × khẳng định/phủ định/câu hỏi × chủ động/bị động. Không phải bài tập, không chấm điểm: đổi một thứ và nhìn câu đổi theo. Động từ chỉ một khoảnh khắc (open, lose…) không có thì tiếp diễn dài. Có trong bài ngữ pháp về thì và một trang riêng. `tools/test-verbs.js` kiểm 33 câu mẫu.
- Câu của máy dùng giọng trình duyệt (1.854 dạng câu nhân 8 chủ ngữ, không thu sẵn).

## 131. v0.51: thời Trung cổ kỳ lạ (2026-12-26)

- Chín chuyện mới ở Pass 2 (a2-p2-64 … 68, b1-p2-48 … 51), không có từ mới, dùng các từ A2 và B1 chưa làm từ mục tiêu ở Pass 2. Mạch chuyện thứ 29, **The Strange Middle Ages**, hỏi: người thời đó có khác ta nhiều không?
- Chọn chuyện theo hai tiêu chí: có thật (hoặc được ghi lại thật), và người học khó đoán trước kết thúc. Ba chuyện nổi tiếng được kể rồi kiểm tra lại: cái xô không gây ra chiến tranh; vụ luật sư của lũ chuột không có hồ sơ; người phát minh mắt kính trên tấm bia là do người đời sau dựng lên.
- Giấc ngủ hai lần được kể cùng lời phản bác năm 2023 của giới sử học. Không đưa lời khuyên y tế.
- b1-p2-51 dựa trên phần trích của các nguồn, không mở trọn trang; ghi rõ trong phần nguồn của bài.
- Từ “fart” là từ suồng sã, có ghi chú khi nào dùng.
- Câu hỏi ngữ pháp trong Practice của từng bài khớp với chủ điểm chính mà ứng dụng chọn cho bài đó.

## 132. v0.52: động từ trong câu thật (2026-12-26)

- `data/lens.js` nhận ra động từ và thì của nó trong một câu bất kỳ. Nguyên tắc: chỉ gọi tên khi các từ xung quanh không cho cách hiểu khác (“a man called William” bị bỏ qua), nên có câu máy im lặng. Đọc mắt 110 câu ngẫu nhiên: một chỗ sai (tính từ “convincing”), đã sửa. Kiểm thử: `tools/test-lens.js`.
- Dùng ở bốn chỗ: nút **Verbs** trong bảng câu khi đọc; **The verbs of this story** ở bước Grammar (bao nhiêu động từ mỗi thì, mở ra xem câu); thêm câu thật vào bài ngữ pháp về thì; và một dòng đếm thì sau Check my text, để người học tự nhìn lại, không tính là lỗi.
- **Three forms:** 138 động từ bất quy tắc xếp theo cách biến đổi (sing, sang, sung…), nghĩa tiếng Việt viết riêng cho động từ, kèm câu trong chuyện đã đọc. Không có bài kiểm tra ở trang này.
- Bảng động từ bất quy tắc chuyển sang `data/irregular.js`, dùng chung cho Check my text, lens và trang này.

## 133. v0.53: các chuyện theo dòng thời gian (2026-12-26)

- **Reading → Time:** mọi chuyện xếp theo năm, chia thành 17 thời kỳ; cột nào có nhiều chuyện, cột nào đã đọc nhìn thấy ngay. Hai chuyện cùng năm đứng cạnh nhau, vì vậy thấy được những việc xảy ra cùng lúc ở hai nơi.
- **The story in time:** cuối bài đọc nào có từ bốn mốc năm trở lên thì các mốc hiện trên một trục, kèm đúng câu trong bài. Tự tạo từ văn bản, không viết thêm nội dung. Dùng để kể lại chuyện theo thứ tự.

## 134. v0.53: khung câu (2026-12-26)

- **Sentence frames** (`data/frames.js`): 52 khung câu (There is no…, It took… to…, The next time you…) xếp theo việc cần nói. Mỗi khung có nghĩa, lúc dùng, một câu đời thường, và câu thật tự tìm trong các chuyện (chuyện đã đọc đứng trước). Người học viết một câu của mình, kiểm tra bằng Check my text rồi lưu vào My sentences. Không phải bài kiểm tra.
- Chỗ dùng chính là cuối bài đọc: **Borrow a sentence from the story** đưa ra tối đa bốn khung có trong chính chuyện vừa đọc, khung ít gặp đứng trước; bấm Use it thì khung vào bài viết, con trỏ đứng ở chỗ trống.
- `check-content.js` kiểm tra mỗi khung có ít nhất năm câu thật và câu mẫu khớp với khung.
- Trả lời sai câu ngữ pháp thì hình của chủ điểm hiện ngay dưới lời giải thích.

## 135. v0.54: nghĩa của từ khớp với bài, và cuốn sách của tôi (2026-12-26)

- **Lỗi nội dung đã sửa:** 35 từ được dạy trước bài với một nghĩa, còn bài dùng nghĩa khác (check dạy là “hóa đơn” mà bài viết “check it”; fish dạy là “câu cá” mà bài nói về con cá). Nguyên nhân: danh sách từ tham chiếu chỉ ghi một từ loại cho mỗi mục. Cách tìm: so nghĩa tiếng Việt của mục từ với bản dịch của từng câu có từ đó, rồi đọc mắt 294 trường hợp lệch. Nghĩa bổ sung nằm ở `data/senses.js`; mục từ gốc giữ nguyên.
- Năm chuyện A2 mới của v0.51 cũng có năm từ đánh dấu sai nghĩa (heat, document, lead, check, human); đã viết lại câu hoặc bỏ đánh dấu.
- **My book** (Progress → Collection hoặc Writing): các chuyện đã đọc thành một cuốn sách dàn trang sẵn: bìa, mục lục, mỗi chuyện một chương có hình, bản kể nửa phút, bài người học tự viết (hoặc dòng kẻ để viết tay) và từ mới. In ra giấy hoặc lưu PDF. Tên trên bìa chỉ nằm trong máy người học.


## 136. v0.55: trả lời bằng giọng nói (2026-12-26)

- Tin nhắn trong Practice và **Practice a call** có thêm nút **Say your answer**: người học nói một trong các câu trả lời, trình duyệt đổi thành chữ, ứng dụng chọn câu khớp nhất. Trắc nghiệm vì vậy thành bài nói. Vẫn bấm được như cũ.
- So khớp theo số từ chung tính từ hai phía; nếu hai câu quá giống nhau hoặc máy nghe không rõ thì không chọn bừa mà báo lại điều máy nghe được. Kiểm thử: cả 2.299 câu trả lời của mọi tin nhắn và cuộc gọi đều phân biệt được với nhau.
- Trên điện thoại, tên chuyện trong bài học nhỏ lại một chút để nội dung lên cao hơn.

## 137. v0.56: Half-minute reads (2026-12-26)

- Một dòng thẻ chuyện để lướt: hình, tên, sáu câu tiếng Anh dễ (bản kể nửa phút đã có sẵn), bấm câu để nghe. Dùng khi chỉ có hai phút, hoặc để chọn chuyện muốn đọc. Chuyện chưa xem và chưa đọc đứng trước; hai chuyện liền nhau khác chủ đề.
- Không tính là đã đọc, không cộng từ, không có câu hỏi. Thẻ đã xem được nhớ trên máy này để lần sau không lặp lại (không đồng bộ).

## 138. v0.57: bài học gọn hơn, Listen and compare phải nghe mới làm được (2026-12-26)

- **Listen and compare**: trước đây từ bị đổi là một từ mục tiêu khác của bài (“climbed the moon”), nên chỉ đọc cũng đoán ra. Giờ đổi một từ nhỏ mà câu vẫn đúng ngữ pháp và vẫn hợp lý: before/after, can/cannot, years/months, but/so, first/last, số đếm… (bảng `SWAP` trong `js/core.js`). Đủ ba câu cho cả 433 bài (trước đây 53 bài thiếu câu).
- **Bước Grammar**: chỉ mở điểm ngữ pháp chính, nút Start practice nằm ngay sau đó; các điểm khác và The verbs of this story đóng lại, cần thì mở. Trên điện thoại trang ngắn đi khoảng một phần ba.
- **Bước viết**: chọn một trong hai, Write it hoặc Say it; trước đây năm nút thu giọng và nói nằm chung một trang. Bài nói cũng được lưu vào My sentences khi xong bài.
- Trang Sentence frames mở nhanh hơn nhiều trên điện thoại (trước đây chờ hơn 2 giây ở máy chậm).

## 139. v0.58: mười bài A2 đầu lộ trình được kể lại (2026-12-26)

- Đọc lại từng bài A2 Pass 1 như người học: các bài viết ngày 13 tháng 12 đúng sự thật nhưng kể như mục từ bách khoa (định nghĩa, danh sách, câu tóm ý). Mười bài được viết lại phần chữ: a2-p1-11, 14, 15, 16, 17, 19, 21, 23, 25, 26. Mở bằng một cảnh, một câu hỏi hoặc một điều lạ; câu ngắn; bỏ câu chỉ để nhét từ mục tiêu.
- Chỉ dùng chi tiết đã ghi nguồn trong `note` của từng bài, không thêm chi tiết mới; giữ nguyên từ mục tiêu, câu hỏi, nhiệm vụ và nguồn. Lời giải thích trích câu cũ được sửa theo câu mới.

## 140. v0.59: thêm mười bài A2 Pass 1 được kể lại (2026-12-26)

- a2-p1-18, 24, 33, 37, 38, 39, 43, 47, 51, 53, theo cùng cách ở mục 139. Bài 33 trước đây nhắc bác sĩ Takaki trước khi giới thiệu ông; bài 47 và 38 chỉ là danh sách sự kiện.
- Đổi nhãn sai trong nhiệm vụ Numbers and names của bài hai anh em sinh đôi (“before he became shorter” là nói về DNA, không phải chiều cao).

## 141. v0.60: thêm bảy bài A2 Pass 1 được kể lại (2026-12-26)

- a2-p1-20, 22, 30, 31, 32, 34, 35. Với các bài đã viết dạng chuyện từ trước (01–10, 27, 28, 36, 41, 42, 44–46, 48, 50, 52, 54), gần như toàn bộ A2 Pass 1 giờ cùng một giọng kể. Còn 12, 13, 29, 40, 49 giữ nguyên vì đã là chuyện có mở đầu, diễn biến, kết.

## 142. v0.61: mười bài A2 Pass 2 được kể lại (2026-12-26)

- Chọn bằng một phép đo đơn giản (tỷ lệ câu có năm, “for example”, “today”, so với câu hỏi và câu ngắn): a2-p2-02, 03, 05, 09, 13, 15, 17, 24, 25, 27. Các bài này có đoạn cuối chỉ gồm câu nhét từ ôn (ví dụ “A male or a female player can also get hurt in the ankle…”); nay từ ôn nằm trong chính câu chuyện.
- Cách làm như mục 139: chỉ dùng chi tiết đã có nguồn trong `note`, giữ câu hỏi và nhiệm vụ.

## 143. v0.62: mười A2 và ba B1 nữa được kể lại (2026-12-26)

- A2: a2-p1-13, a2-p2-06, 07, 08, 10, 14, 16, 22, 23, 26. B1: b1-p1-35, 38, 45. Chọn theo một phép đo mới: đoạn nào có hơn một phần tám số chữ là từ mục tiêu thì thường là đoạn viết ra chỉ để nhét từ (hay gặp nhất ở đoạn cuối bài).
- Dữ kiện chỉ lấy từ bản cũ và ghi chú nguồn của bài. Câu hỏi nào hỏi điều không còn trong bài thì sửa câu hỏi theo bài mới (a2-p1-13, a2-p2-08).
- Sửa câu kể lại của a2-p1-04: vụ kiện kết thúc bằng thỏa thuận, không phải bằng phán quyết của tòa.

## 144. v0.63: sửa lỗi mất tiến độ của các bài được kể lại (2026-12-26)

- **Lỗi của v0.58–v0.62:** công cụ kể lại đánh dấu 50 bài bằng `rev: 2`, nghĩa là “đã thay chuyện khác”, nên ứng dụng coi bài đã học là chưa học (mất dấu “done”, điểm và thẻ sự kiện; từ và lịch ôn không mất). Kể lại cùng một chuyện không được làm mất tiến độ.
- Nay dùng trường riêng `told`. Bài đã học giữ nguyên trạng thái và có lời mời “Read the new telling” ở trang cuối bài.
- Bài Pass 1 lỡ bị xóa được khôi phục một lần: từ chỉ vào lịch ôn khi học xong bài, nên nếu mọi từ của bài đã có trong lịch và phần lớn vào cùng một ngày thì bài được đánh dấu xong vào ngày đó. Điểm Practice của bài đó không khôi phục được.

## 145. v0.64: hết các bài A2 viết theo lối bách khoa (2026-12-26)

- Kể lại a2-p2-01, 04, 11, 12, 18, 19, 20, 21 và b1-p1-20. Đọc lại đoạn cuối của mọi bài A2 · Pass 2 còn lại (28–68): các bài này đã viết dạng chuyện từ đầu, để nguyên.
- Bài thử trang thật (`tools/live-test.py`) không còn báo lỗi khi câu đầu bài vừa đổi và giọng đọc của câu đó đang được làm; nó thử câu đầu tiên đã có giọng.

## 146. v0.65: ba bài B1 · Pass 1 giống bách khoa nhất được kể lại (2026-12-26)

- b1-p1-12 (Photo 51), 24 (quyền bầu cử ở New Zealand), 39 (sáu người lập trình ENIAC). Các bài B1 · Pass 1 khác đã có diễn biến; chưa cần viết lại.

## 147. v0.66: web vẫn nhanh sau một hai năm học (2026-12-26)

- Thử với tiến độ giả lập của người đã học hết 433 chuyện (3.368 từ trong lịch ôn, 700 ngày, 2,3 triệu ký tự): mỗi lần bấm phải ghi lại toàn bộ tiến độ, mất khoảng 0,19 giây trên máy yếu. Nay một lần bấm chỉ đánh dấu “có thay đổi”; tiến độ được ghi sau 0,4 giây, và ghi ngay khi trang bị ẩn hoặc đóng. Today từ 250 ms còn 52 ms, Review từ 709 ms còn 214 ms (máy yếu giả lập, chậm 4 lần).
- **Hai lỗi chỉ lộ ra sau nhiều lần ôn:** (1) lịch sử của một từ đầy 40 mục thì kiểu câu hỏi của từ đó đứng yên, không đổi nữa; (2) khi đồng bộ, hai máy cùng đầy thì máy này không nhận kết quả mới của máy kia. Nay mỗi từ có bộ đếm riêng, và khi bằng nhau thì bản mới hơn thắng.
- Câu trả lời của bài Practice đã xong từ hôm trước được bỏ khỏi bộ nhớ (điểm giữ riêng); mỗi từ giữ 24 lần ôn gần nhất. Tiến độ sau khi dọn nhỏ hơn khoảng một phần tư (iPhone chỉ cho khoảng 2,5 triệu ký tự).
- Nếu trình duyệt không cho ghi (đầy hoặc bị chặn), web báo ra thay vì im lặng.

## 148. v0.67: việc làm trong bài học được tính vào lịch ôn (2026-12-26)

- Mô phỏng một người học mỗi ngày một chuyện và ôn 30 từ: cách cũ dồn 267 từ “đến hạn” sau hai tuần và 561 từ sau bốn tháng, vì mọi từ mới đều đến hạn ngay hôm đó và lần gặp lại trong chuyện khác không được tính. Con số lớn chỉ làm nản, mà phần lớn từ đó người học vừa mới viết đúng trong bài.
- Nay: từ viết đúng ngay lần đầu ở Learn words quay lại sau một đến ba ngày; từ sai mới được hỏi lại ngay hôm đó. Ở Pass 2, viết đúng một từ cũ trong bài được tính là một lần ôn. Chỉ đọc gặp thì lùi ngày ôn (giữ nguyên bậc); từ phải bấm tra nghĩa thì quay lại sớm. Gặp quá sớm so với ngày hẹn thì không tăng bậc. Từ của bốn chuyện sắp tới được nhường chỗ vì chuyện sẽ nhắc lại.
- Cũng mô phỏng đó: sau bốn tháng còn 182 từ đến hạn (trước 561); với nhịp hai ngày một chuyện, lịch ôn sạch sau tám tháng. Thẻ ở Today nói “15 từ nên gặp lại hôm nay” thay cho tổng số từ đến hạn. Số ngày ôn chuẩn (1, 3, 7, 14, 30, 60, 120) không đổi.

## 149. v0.68: chọn cấp của chuyện mỗi ngày, để bài đang dở sang bên (2026-12-26)

- Trước đây Today đi hết 142 chuyện A2 rồi mới tới B1, không có cách nào đổi. Nay Settings → Study có **Stories on Today**: cả lộ trình, chỉ một cấp, hoặc hai cấp xen kẽ (A2 và B1, B1 và B2). Mặc định không đổi.
- Khi đã xong từ 12 chuyện của một cấp và tám chuyện gần nhất đạt trung bình từ 85%, Today mời thử một chuyện ngắn của cấp trên. Đây là lời mời, không phải bài thi xếp lớp; “Not now” thì tám chuyện sau mới hỏi lại.
- Bài mở ra rồi bỏ dở từng nằm mãi ở đầu Today. Nút **Để sau** đưa bài đó sang bên; mở lại thì tiếp tục từ chỗ dừng.

## 150. v0.69: hai máy học chung một bài dở; bài viết ngày đầu và bây giờ (2026-12-26)

- **Đồng bộ bài đang học dở:** trước đây máy nào có bản riêng của bài thì giữ bản đó, nên học nửa bài trên điện thoại rồi mở máy tính sẽ không thấy chỗ đã tới. Nay mỗi bài ghi giờ thay đổi cuối; bản mới hơn thắng, bài đã xong luôn thắng bài dở.
- **Then and now** (Progress → My writing, khi có từ sáu bài viết dài từ 15 từ): ba bài đầu cạnh ba bài mới nhất, đếm số từ mỗi bài, số từ mỗi câu, số từ khác nhau, số chỗ Check my text gạch dưới trên 100 từ, và mở đọc hai bài cạnh nhau. Nói rõ đây là số đếm, không phải điểm.

## 151. v0.70: Check my text đọc câu theo loại từ (2026-12-26)

- Trước đây phần lớn luật dựa vào danh sách từ cố định, nên “A doctor send letters”, “Two thief”, “all doctor” không được gạch dưới dù cùng loại lỗi với “My brother work”. Nay có một lớp luật chung chạy trên cả bộ từ của web: chủ ngữ số ít + động từ (kể cả “A volcano in Indonesia explode”, “The man who make it”, “Everyone angry”), số nhiều sau số từ, many, all, a lot of, some of; danh từ chỉ người và con vật đứng trơ ở số ít (“about spider”, “hire woman”); like drink, than learn, stop smoke, for buy; should not afraid; was look at; a story call.
- Câu có mốc thời gian đã qua (last week, in 1951, years ago) được gợi ý quá khứ thay vì thêm s.
- Đo trên tám đoạn mới viết sau khi đã xong luật (không dùng để chỉnh luật): 22 trên 30 lỗi, khoảng 73%. Đoạn văn do quản lý tự viết theo lỗi người Việt hay mắc, chưa phải bài viết thật của người học. Báo sai trên 30.018 câu đúng của web: 26 câu (0,09%), như trước. Bộ câu mẫu tăng từ 1.376 lên 1.416 câu.
- Chưa bắt được: lỗi cần hiểu nghĩa cả đoạn (thì của câu không có mốc thời gian), thiếu mạo từ trước danh từ chỉ vật, và câu thiếu động từ dài.

## 152. v0.71: dọn dẹp sau loạt bản lớn (2026-12-26)

- Mở thử bảy bước của cả 433 chuyện (3.031 trang) trên màn hình điện thoại: không lỗi, không chữ “undefined”; một chuyện (Comet) có dòng ghi tên ảnh dài làm tràn ngang, đã sửa.
- Đọc lại lời kể mẫu của 60 chuyện đã kể lại: sửa hai chỗ không có trong nguồn (người ta “nghĩ Ferris điên”; đội của Scott là đội Anh quốc).
- Trang Info mô tả đúng lịch ôn mới và thứ tự các dạng ôn hiện nay.
- Check my text: “ask me explain” → “to explain”, “thirteen year later” → “years”.

## 153. v0.72: đáp án không tự lộ (2026-12-26)

- Đo toàn bộ câu trắc nghiệm. Hai chỗ lệch: B2 Pass 1 có 66/71 câu True or false là False (đoán “False” mà không đọc vẫn đúng 93%); câu đoán trước khi đọc có đáp án đúng là dòng dài nhất ở 69% (A2), 74% (B1), 84% (B2) số chuyện (ngẫu nhiên là 33%).
- 48 câu True or false được viết lại thành câu đúng, diễn đạt khác câu trong bài để vẫn phải hiểu; nay mỗi nhóm khoảng một nửa True. 243 phương án sai của câu đoán được viết lại dài hơn và có lý hơn; nay 34%, 31% và 43%.
- Công cụ kiểm tra cảnh báo khi một cấp lệch trở lại (True ngoài khoảng 35–65%, hoặc đáp án đoán dài nhất quá 50%).

## 154. v0.73: bốn chuyện B1 kể lại (2026-12-26)

- b1-p1-29 (cỗ máy đánh cờ), b1-p1-37 (Thomas Cook), b1-p1-43 (gia đình von Trapp), b1-p1-49 (Nhà hát Opera Sydney): trước đây viết theo kiểu bách khoa (năm sinh, danh sách sự kiện). Nay mở bằng một cảnh, giữ bí mật tới đúng chỗ, dùng lại đúng các chi tiết đã có nguồn, đủ từ mục tiêu và câu mẫu ngữ pháp. Đánh dấu `told`, tiến độ cũ được giữ.
- Tổng số chuyện đã kể lại: 61.

## 155. v0.74: từ cùng nghĩa không bị tính là quên (2026-12-26)

- 1.190 cặp từ trong bộ từ có chung một nghĩa tiếng Việt (huge/enormous/massive, goal/target/aim…), chưa kể các từ cơ bản như big, large, begin. Trước đây gõ “large” cho chỗ cần “huge” bị chấm sai, từ quay về mốc 1 ngày và có thể bị đánh dấu là từ khó, dù người học hiểu đúng.
- `EI.close(từ, chữ đã gõ)`: `syn` (từ khác cùng nghĩa) và `fam` (cùng gốc, khác từ loại: success cho succeed) được báo và cho thử lại một lần, không trừ gì; nếu vẫn chưa ra thì tính nửa điểm. `form` (đúng từ, sai dạng) tính nửa điểm. Câu nghe – gõ không áp dụng, vì ở đó phải viết đúng từ nghe được.
- Áp dụng ở trang ôn, câu điền từ của Practice và Learn words (chỉ sai dạng).

## 156. v0.75: chính tả Anh và số viết bằng chữ được chấm đúng (2026-12-26)

- Người học ở Việt Nam thường học chính tả Anh. Gõ “neighbourhood”, “centre”, “travelled”, “mould” nay được chấm đúng, kèm một dòng cho biết trang viết kiểu Mỹ. `EI.us` đưa cả hai phía về chính tả Mỹ trước khi so.
- Câu nghe chép: “twenty-seven” và “27”, “21st” và “21” là như nhau (`EI.num`).
- Rà bài đọc: 24 file còn lẫn chính tả Anh (travelled, cancelled, grey, ploughs) đã chuyển sang chính tả Mỹ. Giữ nguyên trong lời trích, tên riêng và hai chuyện nói về khác biệt Anh – Mỹ (a2-p1-27, b2-p1-55).

## 157. v0.76: Check my text, đo trên đoạn mới (2026-12-26)

- Viết bảy đoạn văn kiểu người Việt trình độ A2 (ngày làm việc, thư cho khách, kể phim, kể nhà mới, bạn thân; khoảng 240 lỗi) mà bộ luật chưa từng thấy. Trước khi sửa, công cụ bắt được khoảng 70–75% số lỗi. Sau đó thêm khoảng 60 luật cho các lỗi bị bỏ sót.
- Sửa ba nhận xét sai: “I hope you enjoyed the party last night” bị đòi đổi thành hoped; “I very miss” bị đòi thành “I am very miss”; “for improve” sau “What should I do” nay thành “to improve”.
- Báo nhầm giữ ở 26 trên 30.034 câu đúng (0,09%); 1.483 cặp câu mẫu đều đạt.

## 158. v0.77: kể chuyện đã qua thì động từ nào cũng phải ở quá khứ (2026-12-26)

- Lỗi nhiều nhất trong hai đoạn thử cuối (chuyến đi Nha Trang, một ngày tệ) là quên chia quá khứ ở giữa đoạn: “Yesterday was a bad day. I wake up late …”. Công cụ trước đó chỉ xét từng câu nên bỏ qua.
- Nay cả đoạn được đọc trước: nếu một trong hai câu đầu có mốc quá khứ, đoạn có I / we / my, và đủ nhiều động từ đã ở quá khứ, thì các động từ hiện tại sau đó được nhắc. Dừng lại khi gặp câu bắt đầu bằng now / today, và bỏ qua câu nói thói quen, sở thích, sự thật chung.
- Trong hai đoạn thử, số lỗi bắt được tăng từ khoảng 13/30 lên 24/30 và từ 14/26 lên 21/26. Trên 5.036 đoạn của các chuyện và bài mẫu (đều đúng), không thêm báo nhầm nào.

## 159. v0.78: giọng đọc năm, giờ, tỉ số cho đúng (2026-12-26)

- Soát phần đổi chữ thành âm của giọng Kokoro trên cả 38.011 câu (chạy đúng chương trình mà máy làm giọng dùng). Lỗi lớn: mọi năm viết bằng số được đọc kiểu số đếm: 1966 thành “nineteen hundred sixty six”, 1066 thành “one thousand sixty six”, “the 1930s” thành “nineteen hundred thirty z”. Có 3.044 câu chứa năm. Tỉ số “6–1” đọc thành “six minus one”; “10:30” bị ngắt giữa chừng; “World War I” đọc là “war eye”; Louis XVI đọc là “Louis roman sixteen”.
- `numbers()` trong tools/make-audio.py đổi các số này thành chữ trước khi làm giọng: nineteen sixty-six, ten sixty-six, nineteen oh five, two thousand eight, twenty nineteen, nineteen thirties, six to one, World War One, Louis the Sixteenth.
- Từ một chữ hai âm: sửa khoảng 40 câu (read thì quá khứ, lead là chì hay dẫn đầu, live, lives, close, wind, suspect…). “used to”, “have to”, “has to”, “supposed to” đọc theo lối nói thật /juːstə/, /hæftə/, /hæstə/, /səˈpoʊstə/ như bài ngữ pháp đã dạy.
- Khoảng 240 tên riêng và từ dễ đọc sai có âm viết sẵn trong `names` của tools/audio-lexicon.json (Pepys /piːps/, Likert /ˈlɪkərt/, da Vinci, Lyon, Chamonix, Kyoto, Kipchoge, Eyam…); trước đó máy đoán theo chữ viết. Vài tên hiếm chỉ là phỏng đoán hợp lý, chưa có nguồn âm thanh để đối chiếu.
- Ngày tháng đọc bằng số thứ tự như trang Numbers đã dạy: “July 4” là July fourth, “5 July 1854” là the fifth of July.
- Đối chiếu trọng âm và nguyên âm của 11.803 từ với từ điển phát âm CMU: sửa các từ máy đọc sai như fifteenth, distribute, interrupt, southeast, và tên như Sagan, Levi, Linus, Picasso.
- Khoảng 4.100 câu được làm lại giọng. Chữ trên màn hình không đổi.

## 160. v0.79: trang ôn không bắt đầu bằng một câu lẻ (2026-12-26)

- Khi một từ (thí dụ “king”) có mặt trong hầu hết câu của các từ khác, nó phải đứng riêng một trang vì câu khác sẽ lộ đáp án. Trước đây trang lẻ đó có thể đứng đầu; nay các trang đủ câu đứng trước. Lỗi này cũng làm bài kiểm tra tự động trên GitHub thỉnh thoảng báo đỏ.

## 161. v0.80: 62 chuyện có đoạn mở đầu mới (2026-12-26)

- Nhiều bài chưa kể lại mở đầu bằng ngày sinh, bối cảnh hay số dân. Thay vì viết lại cả bài, thêm một đoạn mở đầu 2–5 câu đặt người đọc vào giữa chuyện (một cảnh, một câu hỏi, một điều trái ngược), rồi bài cũ tiếp tục nguyên vẹn: 10 bài A2, 28 bài B1, 24 bài B2. Câu hỏi, ngữ pháp, từ mục tiêu không đổi. Tiến độ giữ nguyên (`told: 1`).
- Đoạn mở đầu chỉ dùng chi tiết đã có trong bài, trong ghi chú nguồn hoặc kiến thức phổ thông (vài chiến hạm Anh chìm năm 1707, hơn một nghìn người chết). Cảnh tưởng tượng luôn xưng “you”/“imagine”, không gán suy nghĩ hay lời nói cho người thật.
- Giới hạn độ dài nới nhẹ cho đoạn này: A2 820, B1 1.050, B2 1.340 từ.
- Hai số trong bài tập “con số” không có trong bài (40 giây ở b1-p1-06, năm 1934 ở b1-p2-35) đã thay bằng số có trong bài.
- Kiểm thử “Half-minute reads” chờ nội dung thẻ tải xong (trước đó chờ cứng 100 ms, lỗi trên máy chậm).

## 162. v0.81: “Check my text” bắt thêm khoảng 90 loại lỗi (2026-12-26)

- Viết năm đoạn thử mới theo kiểu lỗi người Việt hay mắc: thư gửi khách hàng, bước đo trong MSOP, giới thiệu công ty, nhật ký, cảm nghĩ sau khi đọc chuyện. Khoảng hai phần năm số lỗi chưa bị bắt; nay hầu hết đã có lời nhắc đúng (check whether the drawing has…, prepare to ship, there is no need to…, at the beginning of March, have doubts about, does not affect, two kilograms of oranges, my wife and I…).
- Sửa hai lời nhắc sai: “they work hard” sau “and” bị đổi thành “their”; “if we will not receive” được sửa thành “if we not”.
- 1.598 cặp câu thử đều đúng; báo nhầm vẫn 26 trên 30.241 câu đúng, và không thêm báo nhầm nào trên 5.098 đoạn văn đúng.

## 163. v0.82: “Check my text”, đợt hai (2026-12-26)

- Thêm năm đoạn thử nữa (mẫu T2, thuyết trình kết quả FAI, gọi điện, giới thiệu bản thân khi xin việc, cảm nghĩ sau khi đọc). Mỗi đoạn mới vẫn lộ ra 40–60% lỗi chưa bắt được trước khi thêm quy tắc, nên công cụ này không bao giờ là “đã kiểm tra hết lỗi”; trang Check my text giữ nguyên lời báo đó.
- Khoảng 100 loại lỗi mới: I am calling to confirm, have 5 years of experience in measuring, know how to read drawings, apply for this position, difficult to control, the problem will be solved, a coffee shop that has a very nice view, I like measuring, my duty is to handle, the first part is…
- 1.706 cặp câu thử đều đúng, báo nhầm vẫn 26 trên 30.241 câu đúng.

## 164. v0.83: “Check my text”, đợt ba; bấm ngẫu nhiên 2.800 lần không lỗi (2026-12-26)

- Thêm khoảng 60 loại lỗi, chủ yếu trong thư trả lời OOS, GR&R, mẫu T3 và nhật ký: did not put the part into the fixture correctly, note 5 of the drawing says, all radii are, has increased by 0.03 mm, in charge of, contact me directly, so that we can, not good enough, older and older.
- Đo trên đoạn thư hoàn toàn mới viết trước khi thêm quy tắc: bắt được 21 trên 33 lỗi (sáng nay khoảng một nửa). Lời báo “máy thường chỉ tìm ra khoảng một nửa” giữ nguyên vì đoạn thử do chính người viết quy tắc soạn.
- Đã thử sửa lần lượt mọi gợi ý rồi kiểm tra lại (tới bốn lượt) trên mười đoạn thử: câu cuối cùng đúng, không có gợi ý đi vòng. Động từ sau suggest / recommend that giữ dạng nguyên mẫu.
- Kiểm thử bấm ngẫu nhiên (điện thoại và máy tính, có và không có bài đã học, gõ chữ lạ, tải lại trang): 2.800 thao tác, không có lỗi JavaScript. Mở thẳng trang Review khi chưa có danh sách từ nay cũng chạy.
- Giọng đọc: đối chiếu độ dài 38.011 tệp với độ dài câu, không có tệp nào hụt hay hỏng.
- Bấm vào từ: trên 355.552 chữ của mọi bài chỉ còn ba từ thiếu nghĩa (pastor, whisky, e-mail), đã thêm.

## 165. v0.84: ôn lại đúng câu mình từng viết sai (2026-12-26)

- Mỗi gợi ý của “Check my text” có nút **Practice it later**. Câu được giữ là câu đã sửa hết lỗi máy thấy; hôm sau nó quay lại trong Review, chỗ từng sai để trống, kèm “You wrote: …” và lý do. Đúng năm lần cách quãng (lần cuối cách hơn một tháng) thì câu tự rời danh sách. Tối đa 60 câu.
- Không phải flashcard hay bài kiểm tra rời: câu là của chính người học và gắn với chủ điểm ngữ pháp của lỗi đó.
- Riêng tư: chữ trong Writing desk vẫn không lưu. Chỉ câu người học bấm mới được giữ, trong máy; nếu bật đồng bộ thì đi cùng tiến độ tới máy chủ đồng bộ của chính chủ. Danh sách và nút remove ở Progress → My writing.

## 166. v0.85: câu để nói ở chỗ làm; tìm câu gần nhất (2026-12-26)

- **Lines for talking at work** (Practice a call, cuối trang): 14 nhóm, 108 câu ngắn song ngữ do Claude soạn cho đúng việc của Kai: họp, dời lịch, tăng ca và nghỉ phép, chưa hiểu, nhờ đồng nghiệp, bên máy đo, thử khuôn, giao mẫu, báo giá, khách và đánh giá, đồng ý và không đồng ý, xin lỗi, xã giao, cảm ơn. Không phải bài Career mới; chỉ là câu để nghe và nói theo.
- **How do people say it?** Trước đây gõ “xin lỗi vì trả lời trễ” hay “dời lịch họp” thì không ra câu nào. Nay khi không có câu khớp hẳn, trang đưa ra tối đa 12 câu gần nhất (chung nhiều từ và cặp từ nhất, từ hiếm tính nặng hơn), gõ không dấu cũng được. Khi đang gõ chỉ tìm câu khớp hẳn, nửa giây sau mới tìm câu gần nhất, để máy yếu không khựng.

## 167. v0.86: thêm 10 cuộc gọi để tập nói (2026-12-26)

- **Practice a call** từ 18 lên 28 cuộc. Bảy cuộc ở chỗ làm: so chuẩn đo với khách, đo nhầm bản vẽ cũ, GR&R 32%, khách đòi kiểm tra từng chi tiết, xin nghỉ một ngày, hỏi giá chốt đo, đồng nghiệp mới. Ba cuộc ngoài đời: đi taxi, sửa điện thoại, đặt bàn. Người, công ty và con số đều là tưởng tượng.

## 168. v0.87: “Check my text”, đợt bốn (2026-12-26)

- Hai đoạn thử mới (kể về công việc, cảm nghĩ sau khi đọc): thêm khoảng 30 loại lỗi: wait for it to warm up, forgive me if I am wrong, every day there is something new to learn, told me that I had to, traveling by plane is very common, many times cheaper than before, like A more than B.
- Sửa một báo nhầm có từ lâu: câu đúng “This is the first time I have worked with it” bị đề nghị đổi.
- Lần kiểm tra đầu tiên phải chuẩn bị khoảng hai nghìn quy tắc (khoảng 0,7 giây trên máy thử, lâu hơn trên điện thoại yếu), nên nút hiện “Checking…”; các lần sau chạy ngay.
- Tổng số trong ngày: 1.483 → 1.790 cặp câu thử, đều đúng; báo nhầm vẫn 26 trên hơn 30.000 câu đúng.

## 169. v0.88: thử “Check my text” trên tiếng Anh công việc đúng (2026-12-26)

- Bộ câu đúng trước đây chủ yếu là chuyện kể. Nay chạy thêm trên 3.389 đoạn tiếng Anh đúng kiểu công việc và trò chuyện (28 cuộc gọi, email mẫu, câu soạn sẵn, 25 đoạn thư viết riêng để thử): 10 báo nhầm, sửa còn 4 (đều do câu trong bài kể gọn). Đã bỏ các đề nghị sai như “its copies → copy”, “if it will still be → if it stills”, “more light → lighter”, “half past five possible → possibles”.
- Bài kiểm thử trang ôn thỉnh thoảng đỏ trên máy của GitHub vì khi chỉ còn hai từ phải ôn mà cả hai nằm trong cùng một câu (king và war), mỗi từ phải đứng một trang để không lộ đáp án. Trang chạy đúng; bài kiểm thử nay chấp nhận trường hợp này.

## 170. v0.89: “Read an email” nhận ra thêm kiểu nhờ việc (2026-12-26)

- Thử với ba email theo lối viết của khách hàng Mỹ: trang bỏ sót “I'm going to need the CPK data by EOD Wednesday”, “I'd hold off on changing the gate”, “Bring the latest gauge R&R”, “it needs to go on the VMM”, “all FAI submissions must include photos”. Nay các câu này nằm trong mục “What they want from you”. Thứ viết tắt (Mon, Tue, Thurs) được nhận là ngày.

## 171. v0.90: “Read an email”: ngày viết tắt dễ nhầm (2026-12-26)

- Ngày kiểu 1/8 được giải thích ngay dưới câu: người Mỹ hiểu là 8 tháng 1, người Anh và châu Âu hiểu là 1 tháng 8, kèm câu hỏi lại “Do you mean January 8?”. Chỉ hiện khi cả hai số đều dưới 13 và khác nhau.
- Thêm các kiểu nhờ việc: It'd be great if…, I was hoping to…, We're looking for…, Any chance…, dim 22 has to come down. “I need to check this with my boss” không còn bị coi là lời nhờ.

## 172. v0.91: “Check my text”: thêm khoảng 85 loại lỗi, và thử ngược bằng câu đúng tự viết (2026-12-26)

- Viết năm đoạn mới (hỏi đáp với đồng nghiệp, kể lại chuyện đã đọc, đời thường, email lỗi khuôn, phỏng vấn), xem lỗi nào máy bỏ sót rồi thêm quy tắc: can't send by email → send it by email, the most thing I like → what I like most, nobody hurt → nobody was hurt, have a habit is…, not brave as, cooperate long time, have you ever go, how do you call this…
- Dòng bắt đầu bằng “A:” hoặc “B:” (hội thoại) nay được đọc như đầu câu.
- Viết thêm khoảng 170 dòng tiếng Anh đúng, câu ngắn thông dụng, để tìm báo nhầm. Tìm ra và bỏ: “75 bar → bars”, “Do you need help? → need to help”, “She likes work → likes working”, “dimension 12 correct → 12 corrects”, “as if it will rain → as if it rains”. Các dòng này nay nằm trong bài kiểm thử, phải không có nhận xét nào.

## 173. v0.92: “Check my text”: thư xin việc, báo sự cố máy; hiểu thì theo vế trước (2026-12-26)

- Vế trước có was / were mà vế sau (and, but, so, because) thiếu chia động từ thì đề nghị quá khứ: “it was old and it have a hole → had”, trước đây đề nghị “has”.
- Thêm các lỗi hay gặp khi viết thư xin việc và báo sự cố: with major mechanical, use fluently Excel, My weak point is I…, help to your company, during the machine was stopped, avoid this problem happen.
- Thử thêm 59 dòng đúng có từ nhiều nghĩa (can, will, set, left, lead, present): bỏ báo nhầm “The can is empty → can be”. Các dòng này nằm trong bài kiểm thử.

## 174. v0.93: “Read an email” kèm câu trước; “Check my text” thêm lỗi khi viết cảm nghĩ (2026-12-26)

- Lời nhờ rất ngắn (“Mind resending?”) hiện cùng câu đứng trước nó, vì đứng một mình thì không biết gửi lại cái gì.
- Thêm các lỗi: than human, why cats afraid, the museum open at 9, the ticket is cost, without bored, it very useful.
- Bộ kiểm thử nay có 2.134 câu, trong đó khoảng 280 dòng là tiếng Anh đúng phải được để yên.

## 175. v0.94: “Check my text”: một lượt thử nữa (2026-12-26)

- Đoạn mới viết để thử (đồ gá, chuyến đi chơi, nhận xét chuyện): trước khi thêm quy tắc, máy bắt được 11 trong khoảng 26 lỗi. Con số này đúng với điều trang vẫn nói với người học: máy chỉ tìm được khoảng một nửa.

## 176. v0.95: thiết kế lại giao diện (2026-12-26)

- Chủ dự án: “hãy thiết kế lại site cho đẹp mắt”. Chỉ đổi hình thức; nội dung, tiến độ và cách học giữ nguyên.
- **Ý chính:** một kệ chuyện có thật, đọc với cây bút dạ quang. Màu vàng chỉ có hai nghĩa: chỗ bạn đang ở (menu, bước, thẻ đang mở) và thứ cần nhớ (từ mục tiêu, ngày đã học). Không dùng vàng để trang trí. Xanh dương là bút ngữ pháp.
- **Màu:** gáy sách chàm #262262, trang trắng, khung nhạt #f2f3fc cho chỗ cần làm gì đó, vàng #ffdd33. Mỗi cấp một màu: A2 xanh lá, B1 xanh dương, B2 tím, Career nâu vàng. Giao diện tối và giấy vàng có bảng màu riêng.
- **Chữ:** Literata (font làm cho sách điện tử) cho tựa và bài đọc, Be Vietnam Pro cho giao diện vì dấu tiếng Việt rõ. Font nằm trong `css/fonts` (khoảng 0,4 MB), không gọi Google Fonts nữa, nên không có mạng vẫn đúng chữ.
- **Today** là bìa sách: ảnh một bên, tựa lớn trên nền chàm. Lịch ba tuần và phần lưu offline chuyển sang lề phải (trên điện thoại nằm dưới), vì trước đây lịch chiếm cả một cột gần như trống.
- Bốn bước của bài được đánh số vì là một trình tự thật. Bỏ chữ in hoa giãn cách, bớt khung viền, bỏ hiệu ứng phóng ảnh khi rê chuột.
- Kiểm tra: 23 màn hình × 3 giao diện, chữ đều đạt tương phản 4,5:1 (3:1 với chữ lớn); không tràn ngang ở 320 px.

## 177. v0.96: bố cục cho màn hình máy tính (2026-12-26)

- Chủ dự án (kèm ảnh trang Settings trên màn hình rộng khoảng 2.500 px): “web dường như chỉ đổi màu. các phần như thế này nhìn như dành cho điện thoại”. Đúng: 26 trên 36 màn hình dùng chung một cột rộng 46rem, và bản trước chủ yếu được xem ở 1.280 px. Từ nay mọi thay đổi giao diện phải xem ở 390, 1.440, 1.920 và 2.500 px.
- **Chữ lớn theo màn hình:** 16 px tới 1.280, 18 px ở 1.920, khoảng 20 px ở 2.500. Cỡ chữ trong Settings nhân thêm vào đó.
- **Hai việc cạnh nhau** (`duo`): Writing desk (soạn | câu mẫu), Read an email (thư | họ nhờ gì), MSOP và FAI (nhập | kết quả), cuộc gọi (hội thoại | lượt của bạn), trang từ (nghĩa | chuyện có từ đó), bài ngữ pháp (cách dùng | ví dụ và lỗi), trước khi đọc (ảnh | câu đoán), Practice (câu hỏi | ảnh), mạch chuyện (câu hỏi lớn | các chuyện), bản đồ (bản đồ | chuyện ở nơi đó), The verb machine (máy | 12 thì).
- **Nhiều cột:** Settings, Progress, Info, Learn words, Numbers, Sentence frames, tìm câu, dòng thời gian, trang cuối bài.
- Settings bỏ cột mục lục, chọn giao diện và cỡ chữ bằng hình thay vì danh sách thả. Vocabulary mở ra là tám công cụ, mỗi ô có một mẩu nội dung thật; cột trái chỉ còn tìm và danh sách từ.
- Cột bài đọc vẫn khoảng 800 px ở giữa như chủ dự án đã yêu cầu (§23), vì dòng dài hơn thì khó đọc.
- Trên điện thoại thứ tự và nội dung giữ như cũ.

## 178. v0.97: nền giấy (Paper) là mặc định (2026-12-27)

- Chủ dự án: “hãy để display paper làm mặc định”. Máy mới mở web ra là nền giấy; ô chọn trong Settings và nút Aa xếp Paper đứng đầu. Màu thanh trình duyệt đổi theo nền đang dùng.
- Máy đang để “Follow the device” (mặc định cũ) được chuyển sang Paper một lần. Máy đã tự chọn Light hoặc Dark thì giữ nguyên.

## 179. v0.98: từ đã bấm Known vẫn xem lại được (2026-12-27)

- Chủ dự án: “các từ tôi nhấn known khi đọc thì nó biến mất luôn muốn xem lại cũng không được”. Trước đây thẻ từ biến mất ngay, chỗ hoàn tác nằm trong một mục đóng ở cuối trang.
- Learn words: thẻ từ đứng nguyên chỗ, thu gọn, có nút **See it again** và **Undo: learn this word**. Dưới nhóm từ có danh sách các từ đã Known của chuyện đó. Khung từ khi đọc và khung xem từ có nút **Undo Known**. Vocabulary và Progress → Words có mục **Known** liệt kê các từ đã đánh dấu.
- Hoàn tác một từ chưa từng ôn thì từ đó trở về New (trước đây thành Learning và bị hỏi ngay hôm đó). Từ đang có lịch ôn thì quay lại lịch.
- **Lỗi có từ trước:** khi bật đồng bộ, từ chưa có lần ôn nào mà hoàn tác Known sẽ bị bản trên mạng đổi lại thành Known. Nay mỗi lần bấm có ghi giờ, giữa hai máy thì lần bấm sau cùng thắng.

## 180. v0.99: tốc độ đọc 0,8 và 0,9 (2026-12-27)

- Theo yêu cầu của chủ dự án: bỏ 0,5×, thêm 0,8× và 0,9×. Các mức: 0,75 · 0,8 · 0,9 · 1 · 1,25 · 1,5 · 2, giống nhau ở bài đọc và khi nghe mạch chuyện. Máy đang để 0,5× chuyển sang 0,75×.

## 181. v1.00: phim vẽ trong trang, bài thử đầu tiên (2026-12-27)

- Chủ dự án hỏi về việc làm clip cho bài đọc, xem một clip mp4 thử của bài a2-p1-02 rồi yêu cầu: “hãy thử 1 bài vẽ trong trang như cách bạn nói”.
- Phim **Watch the story** nằm cuối phần đọc của “One Man Inside a Wooden Egg”: 1 phút 44 giây, 19 câu lấy nguyên từ bài, dùng giọng đọc có sẵn. Đặt sau bài đọc vì phim cho biết phần kết. Không có câu hỏi, không tính vào tiến độ.
- Vẽ bằng mã thay vì file video: khoảng 42 KB so với 9–38 MB, bấm được vào từng từ, tắt bật được tiếng Anh, tiếng Việt và tiếng nền, theo đúng tốc độ đọc đang chọn, xem được khi không có mạng.
- Hình chờ giọng đọc, không phải ngược lại: mạng chậm thì hình đợi. Khi thứ khác trên trang phát tiếng thì phim dừng.
- Đây là bài thử. Chưa làm thêm phim khi chủ dự án chưa chọn.

## 182. v1.01: thêm năm phim vẽ (2026-12-27)

- Chủ dự án: “hãy bắt đầu từ bài the red face you can not hide đổ đi chọn 5 bài liên tục. nếu bài nào không phù hợp thì hãy skip”.
- Đã làm: a2-p1-05 (The Red Face You Cannot Hide), a2-p1-06 (The Golden City Made of Mud), a2-p1-07 (The Button That Nobody Pressed), a2-p1-09 (The Palace Made of Plywood), a2-p1-10 (The Machine That Said the Boy Was Awake). Mỗi phim gần 2 phút, 18–21 câu của bài, khoảng 20 KB.
- **Bỏ qua a2-p1-08** (The Man on the Can Was Real): chuyện xoay quanh khuôn mặt in trên lon, là hình nhãn hiệu, không vẽ lại.
- `js/film.js` có thêm nhân vật dùng chung (`person`, `bust`) và cách canh hình theo từng từ đang đọc (`sl.w`), nên phim sau làm nhanh hơn.
- Không vẽ mặt Don Eyles (người thật); hai phi hành gia không xuất hiện mặt. Darwin, Caillié, Aserinsky, Henry Cobb chỉ là hình người minh họa, ghi rõ trong ghi chú dưới phim.
- Bài kế tiếp nếu làm tiếp: từ a2-p1-11 (The Lost Hammer).

## 183. v1.02: thêm năm phim vẽ nữa (2026-12-27)

- Chủ dự án: “làm tiếp 5 bài”. Đi tiếp từ a2-p1-11, bài nào không hợp thì bỏ qua.
- Đã làm: a2-p1-11 (The Lost Hammer), a2-p1-13 (The Olympic Race With a Car, a Dog and Some Apples), a2-p1-14 (The Year February Had 30 Days), a2-p1-15 (A Hall Named After an Insect), a2-p1-16 (The Dog Walk That Gave Us Velcro).
- **Bỏ qua a2-p1-12** (The Doctor Who Asked Doctors to Wash Their Hands): chuyện xoay quanh các bà mẹ tử vong và việc mổ tử thi, trái với quy định không vẽ cảnh thương vong (`CONTENT_GUIDE.md` mục 4e).
- Cuộc đua năm 1904 vẽ không có máu hay vết thương; phần William Garcia bị thương nặng không đưa vào phim.
- Bài kế tiếp nếu làm tiếp: từ a2-p1-17 (The City in the Green Forest).

## 184. v1.03: thêm mười phim vẽ (2026-12-27)

- Chủ dự án: “tiếp tục 10 bài”. Đi tiếp từ a2-p1-17; cả mười bài đều vẽ được, không bỏ bài nào.
- Đã làm: a2-p1-17 (The City in the Green Forest), a2-p1-18 (The Viking Village and the Storm on the Sun), a2-p1-19 (The Slowest Drop in the World), a2-p1-20 (The Elephants Who Call Each Other by Name), a2-p1-21 (The Tapestry That Is Not a Tapestry), a2-p1-22 (The First Webcam Watched a Coffee Pot), a2-p1-23 (Two Peach Baskets and Thirteen Rules), a2-p1-24 (One Twin in Space, One Twin on Earth), a2-p1-25 (The Alphabet Called “I Say”), a2-p1-26 (A Hello in Vietnamese, Far Out in Space).
- Người thật đang sống không có mặt trong phim: hai anh em phi hành gia chỉ là dáng người màu, hai nhà khoa học của chiếc webcam chỉ thấy từ sau lưng. Người đọc lời chào tiếng Việt được thay bằng micro và sóng âm.
- Tấm thêu Bayeux: cảnh trên vải vẽ mới theo kiểu đồ thêu cổ, không chép hình thật; câu về Himmler không đưa vào phim. Đĩa Vàng: mặt đĩa vẽ riêng, không chép hình của NASA.
- Chữ N’Ko trong phim là chữ thật, lấy đường nét từ phông Noto Sans NKo (SIL Open Font License 1.1), vì nhiều máy không có phông này.
- `js/film.js` có thêm hàm dùng chung `at`, `fade`, `pop`, `pill`, `think`, `seq`, `times`.
- Bài kế tiếp nếu làm tiếp: từ a2-p1-27 (The Little Book in Every Soldier’s Pocket).

## 185. v1.04: phim vẽ đợt 1 trong 50 bài (2026-12-27)

- Chủ dự án: “tiếp tục 50 bài”. Làm năm đợt, mỗi đợt mười phim, đi tiếp từ a2-p1-27.
- Đã làm: a2-p1-27 … a2-p1-36, không bỏ bài nào.
- Cách viết phim gọn hơn: phim khai báo `rows` (câu, số giây nghỉ, vài từ đầu, hình của câu); `EI.filmRows` trong `js/core.js` đổi thành dạng cũ, dùng chung cho trang và công cụ kiểm tra. `js/film.js` có thêm bộ đồ vật dùng chung (nhà, cây, xe, tàu, máy bay, đám đông từ phía sau, tờ báo, lịch, đồng hồ, điện thoại, TV…).
- Bài về người băng Ötzi không vẽ xác ướp và bỏ phần vết thương; bài Live Aid chỉ vẽ bóng dáng nghệ sĩ; bài về con gấu của Roosevelt bỏ đoạn con gấu bị trói và bị giết.

## 186. v1.05: phim vẽ đợt 2 trong 50 bài (2026-12-27)

- Đã làm: a2-p1-37 … a2-p1-42, a2-p1-44 … a2-p1-47.
- **Bỏ qua a2-p1-43** (The Little Man Who Made the World Laugh): chuyện xoay quanh nhân vật và gương mặt của một diễn viên có thật, vẽ lại là chép hình một nhân vật nổi tiếng.
- `person` có thêm `back: 1` (nhìn từ phía sau) cho người thật còn sống hoặc người chỉ xuất hiện thoáng qua: Afroz Shah, viên cảnh sát Richard Griffin, hai người bạn trong chuyện vé số, bạn học sinh người Ai Cập.
- Bài về tàu điện ngầm dùng một bản đồ tự nghĩ ra, không vẽ bản đồ hay biểu tượng thật; bỏ đoạn vụ cháy năm 1987.

## 187. v1.06: phim vẽ đợt 3 trong 50 bài (2026-12-27)

- Đã làm: a2-p1-48 … a2-p1-54 (hết A2 · Pass 1) và a2-p2-01 … a2-p2-03. Không bỏ bài nào.
- Người thật còn sống trong bài về buổi hòa nhạc ở Cologne chỉ hiện từ phía sau. Bài về vỏ hộp trơn chỉ vẽ một chiếc hộp xanh không nhãn, không vẽ điếu thuốc. Bài về tàu siêu tốc vẽ đoàn tàu đơn giản, không có biểu tượng của hãng.

## 188. v1.07: phim vẽ đợt 4 trong 50 bài (2026-12-27)

- Đã làm: a2-p2-04 … a2-p2-13. Không bỏ bài nào.
- Người còn sống chỉ vẽ từ phía sau: Muhammad Yunus, Michael Bates. Hai nhà khoa học trong bài về nhện chỉ hiện bàn tay.
- Bài về chữ Cherokee dùng nét chữ thật (85 ký hiệu của bảng Unicode, vẽ thành đường nét từ Noto Sans Cherokee, giấy phép SIL OFL). Trên các tờ giấy, ký hiệu xếp ngẫu nhiên và phim có ghi chú điều này.
- Bài về chín thợ mỏ: cả chín người được cứu; phim bỏ đoạn viết thư cho gia đình và buộc dây vào nhau.

## 189. v1.08: phim vẽ đợt 5, đủ 50 bài (2026-12-27)

- Đã làm: a2-p2-14 … a2-p2-23. Không bỏ bài nào. Tổng cộng 71 bài có phim (21 bài trước đó và 50 bài lần này).
- Người còn sống chỉ vẽ từ phía sau: Martin Cooper, Evelyn Glennie (có cảnh chỉ vẽ bàn tay, bàn chân).
- Bài về Frankenstein: “sinh vật” là một cái bóng tự nghĩ ra, không dùng tạo hình của phim điện ảnh; bỏ câu nói về số người chết. Bài về Nam Cực dừng ở lúc đoàn Amundsen tới nơi, không kể đoạn cuối của đoàn Scott và chuyện những con chó.
- Bài về vụ trộm ở bảo tàng: không vẽ lại bức tranh nào, chỉ có khung và mảng màu trơn; kẻ trộm chỉ là bóng người.
- Bài về thư gửi bác sĩ: các cột và đường biểu diễn chỉ minh họa xu hướng, phim có ghi chú điều này.
- Tiếp theo nếu làm nữa: từ a2-p2-24. Bỏ a2-p2-35 (chuyện gắn với gương mặt của một diễn viên có thật).

## 190. v1.09: ký hiệu phim ở ngoài bài; học từ A2 từng bước, chưa phải gõ (2026-12-27)

Chủ dự án: “bài đọc nào có video thì có ký hiệu màn hình nhỏ ở ngoài”; “việc học từ vựng và bắt nhập lại từ tôi cảm thấy khá khó … tham khảo các nghiên cứu … làm phần A2 trước để tôi xem”.

**Ký hiệu phim.** Màn hình nhỏ ở góc ảnh bìa (Today, Reading), trong danh sách bên trái, Trails và Time. Reading có thêm bộ lọc “With a film”.

**Nghiên cứu đã đọc (phần lớn ở mức tóm tắt)**
- Barcroft 2007: người mới học 24 danh từ Tây Ban Nha; nhóm không phải viết nhớ tốt nhất. Bắt tạo ra dạng chữ quá sớm chiếm phần sức chú ý dành cho việc ghi dạng từ mới.
- Kết quả ngược: một nghiên cứu làm lại (38 người, kho của UWE Bristol) không thấy viết có hại khi thời gian bằng nhau, và thấy có lợi khi người học được dùng thời gian tùy ý (lâu gấp khoảng ba lần). Vì vậy gõ được **lùi lại**, không bỏ.
- Fiechter & Benjamin 2018, 2019: tự nhớ lại với gợi ý bớt dần có ích cả khi kiểm tra thông thường không có tác dụng vì lần học đầu còn yếu.
- Nakata & Webb 2016: khi khoảng cách lặp như nhau thì học nhóm to hay nhỏ ít khác nhau; điều quan trọng là khoảng cách. Vì vậy từ của nhóm trước được gọi lại ở nhóm sau.
- van den Broek và cộng sự 2018: ngữ cảnh cho sẵn nghĩa giúp hiểu câu; phải tự nhớ nghĩa thì giúp nhớ lâu. Vì vậy câu ôn vẫn hỏi trước, cho nghĩa sau.

**Learn words, A2** (`learnTap` trong `js/ui.js`)
1. “Which words do you know?”: bấm các từ đã biết. Các từ đó chỉ được kiểm tra nhanh bằng tai; đúng thì vào lịch ôn ở bước 2 (3–5 ngày sau), sai thì được dạy như từ mới.
2. Mỗi nhóm năm từ: Look (nghĩa và bản dịch hiện sẵn) → Hear → Fill (bấm từ trong khung vào câu, khung có hai từ thừa; sai một lần hiện nghĩa, sai lần nữa hiện đáp án) → Build (từ nhóm thứ hai: ghép các từ của nhóm **trước** từ các mảnh theo âm tiết, có một hai mảnh sai).
3. Practice chỉ hỏi lại từ đã sai, bằng khung từ, không gõ.

**Ôn từ A2:** nghĩa của từ trong câu → chọn từ cho câu → nghe câu rồi chọn → ghép từ → gõ, có sẵn chữ cái đầu và nghĩa. Mỗi lần ôn đúng tiến một bước, nên khoảng hai tuần sau mới gõ. Từ bước 5 (30 ngày) trở đi như cũ.

**Không đổi:** B1, B2, Career; lịch giãn cách; cách tính Known. Settings → Study → “Practicing A2 words” cho phép quay lại cách gõ từ đầu (`settings.wtap = 0`). Chờ chủ dự án xem A2 rồi mới quyết định có làm cho B1, B2 không.

## 191. v1.10: đọc xong là từ vào lịch ôn; ôn ngay trong Reading (2026-12-27)

Chủ dự án thường không làm hết các bước, chủ yếu đọc bài và xem phim. Trước đây từ chỉ vào lịch khi bấm Finish the lesson, nên phần lớn từ của người học này không bao giờ được ôn. Kế hoạch và nguồn: `PLAN-NHO-LAU.md` trong Project.

**Đọc tới cuối là đủ** (`EI.readDone`, trường `L.rd`). Tính là đã đọc khi: nghe tới câu cuối; phim chạy tới cuối; bấm “I have read it”; hoặc cuối bài đã hiện trên màn hình và đã ở trang đủ lâu (300 từ một phút). Từ của bài được hỏi từ ngày hôm sau, chuyện tính là đã đọc, Today chuyển sang chuyện mới. Áp dụng cho mọi cấp. Làm tiếp Practice sau đó thì không bị tính hai lần (`L.rf`).

**Ôn trong Reading.** Đầu bài: tối đa năm từ A2 cũ đến hạn có trong chuyện, câu hỏi lấy từ chuyện khác (`EI.warm`, `EI.warmX`). Trong bài: từ cũ còn đang ôn có gạch chấm. Cuối bài: ôn tiếp các từ cũ, hoặc sang chuyện sau.

**Từ đã mở nghĩa** (`EI.lookedUp`, trường `lk`): vào danh sách Vocabulary → Looked up và được hỏi từ ngày mai. Không cho vào Known, vì Known nghĩa là không bao giờ hỏi lại; chủ dự án viết “bỏ vào known và cũng nên được sắp xếp vào ôn lại”, hai việc này trái nhau nên làm thành một danh sách riêng.

**Khung nghĩa của từ.** Trước đây từ trong bộ từ của bài thì ẩn nghĩa tiếng Việt, từ ngoài bộ từ thì hiện sẵn. Đây là thiết kế cũ, không phải lỗi, nhưng khó hiểu. Nay mọi từ đều ẩn, và nút hiện/ẩn nằm cố định ngay dưới từ.

**Nghe rồi chọn hình.** Mỗi câu có bốn nghĩa được chọn lại từ đầu; từ đã tìm được không nằm lại, nên câu cuối không còn đoán được bằng loại trừ. Khung điền từ có ba từ thừa.

**Easy** (`EI.easy`): từ nhớ chắc thì khoảng một tháng nữa mới hỏi lại một lần. Không chuyển thẳng sang Known: người học tự thấy nhớ không dự đoán được việc còn nhớ về sau (Karpicke & Roediger 2008). Bấm lại thì hủy.

**Lịch ôn**
- Từ sai quay lại cuối buổi tới khi đúng một lần (`['again', …]`), ngày mai vẫn hỏi.
- Từ nhớ đúng chưa đủ ba ngày khác nhau được hỏi trước; từ trễ hơn mười ngày đi trước nữa để không từ nào bị bỏ quên.
- Chỉ đọc gặp thì đếm (`enc`), không lùi ngày ôn.
- Từ lần gặp thứ hai, khung từ đóng lúc đầu: tự nhớ rồi mới mở.
- `EI.memory`, `EI.fit`: đo tỉ lệ nhớ sau mỗi khoảng nghỉ; từ 40 câu trả lời thì khoảng đó dài ra 1,3 lần (nhớ từ 95%), ngắn còn 0,8 (dưới 80%) hoặc 0,6 (dưới 65%). Các ngưỡng này là lựa chọn của người làm, chưa có nghiên cứu nào cho đúng con số đó. Bảng ở Progress → Words.
- Mô phỏng bằng mã thật (120 ngày, ôn 15 từ mỗi ngày, đúng 85%, chỉ đọc, hai ngày một chuyện): 86% số từ được nhớ lại ở ít nhất ba ngày; mọi từ đều được ôn.

**Cảnh phim trong Review.** Trả lời xong, nếu câu có trong phim thì có nút “See the scene” phát đúng cảnh đó. Danh sách câu của từng phim: `EI.FSAY`, tạo bằng `tools/film-index.js`.

## 192. v1.11: mục Career nhập vào A2 và B1; bảng My words và Known words (2026-12-28)

**Career.** Chủ dự án yêu cầu bỏ mục riêng, chia 20 bài vào A2 và B1, từ đi theo bài. Cách chia: tỉ lệ từ khó và độ dài câu đo được (20–28% từ trên cấp A2, 16–21 từ mỗi câu; bài A2 thường: 19,6% và 12,3; bài B1 thường: 25,4% và 16,3), cộng với việc bài nói về giao tiếp hằng ngày hay về kỹ thuật.
- A2 (7 bài): car-01 giới thiệu bản thân, 09 phỏng vấn, 10 khách hàng và người vận hành, 11 elevator pitch, 12 ngày đầu với nhóm mới, 13 họp khởi động, 14 email giới thiệu.
- B1 (13 bài): car-02 đến 08 và 15 đến 20.
- Các bài này vẫn dài và khó hơn bài cùng cấp, nên xếp cuối Pass 1, có `job: 1` và nhãn “At work”; lọc được trong Reading. Bài có `job` được miễn giới hạn độ dài câu và tỉ lệ từ vượt cấp. Mỗi bài có thêm bản kể trong một phút (`data/tells-job.js`) và vị trí trên bản đồ.
- Từ: `EI.words('A2+job' | 'B1+job', …)`, trường `job` của mục từ.

**Bỏ** Build an MSOP step và Write up FAI results (`data/msop.js`, `data/fai.js`). Giữ các câu mẫu cho báo cáo đo trong Writing desk, vì đó là câu tiếng Anh, không phải công cụ. **Email và cuộc gọi** nằm ở Today; Practice a call vẫn có trong Vocabulary.

**My words**: mọi từ trong lịch ôn, không gồm Known. Met = số lần được hỏi + số chuyện đã đọc có từ đó; Right = tỉ lệ đúng; Days recalled = số ngày khác nhau nhớ đúng (đủ ba là bắt đầu chắc); Next review = ngày ôn sau. **Known words**: bảng riêng, có Ask me again.

**Mã số riêng để đồng bộ.** Ô nhập mã nhận thêm dãy 8–12 chữ số. Máy kéo dãy đó thành mã 16 ký tự bằng PBKDF2-SHA256 (400.000 vòng), nên máy chủ và mã của người khác không đổi gì. Mã số ngắn đoán được; trang nói rõ điều đó trước khi bắt đầu dùng. Không ghi mã của bất kỳ ai vào repo, kể cả dạng băm.

**Trí nhớ**
- Ôn bằng cách bấm từ đầu, gõ sau, nay áp dụng cho cả B1, B2 và các từ người học tự mở nghĩa. Lý do: từ vào lịch chỉ nhờ đọc, nên câu hỏi đầu tiên không nên bắt nhớ chính tả.
- Từ tự mở nghĩa mà trả lời sai cũng quay lại cuối buổi.
- Đã thử cho từ đúng ngay lần đầu tiến hai bậc: mô phỏng không cho lợi ích (26/60/100% so với 27/60/100% khi không có), nên bỏ.
- Mô phỏng 120 ngày, mỗi ngày một chuyện, đúng 85%, có ôn trước bài: 15 từ mỗi ngày thì 60% số từ được nhớ lại ở ít nhất ba ngày; 20 từ thì 100%. Hai ngày một chuyện: 85% và 100%. Vì vậy mặc định đổi từ 15 thành 20 (thêm khoảng một phút). Đây là mô phỏng với giả định cố định, không phải số đo trên người học thật.

## 193. v1.12: phim cho ba bài đầu còn thiếu (2026-12-28)

Chủ dự án yêu cầu phim cho năm bài đầu. a2-p1-02 và 05 đã có; làm thêm a2-p1-01, 03, 04 (tổng 74 phim).
- **01**: đồng hồ nhiệt có số cụ thể nhưng hình dạng lò và đồng hồ là tưởng tượng; hoa xanh trên đĩa là hoa tự vẽ, không theo mẫu của hãng.
- **03**: không vẽ cá voi chết; câu nói chín con cá voi chết chỉ có hình đàn cá mờ dần dưới băng. Người của viện bảo tàng còn sống nên chỉ vẽ từ phía sau.
- **04**: huy chương vẽ trơn, không theo mẫu thật. Phim giữ câu về thỏa thuận năm 1950 công nhận hai người tìm ra thuốc, để phần giải Nobel không gây hiểu sai; ghi chú của phim nhắc tới Elizabeth Bugie, người không có trong phim.

## 194. v1.13: hai mươi phim nữa (2026-12-28)

Chủ dự án: “Làm thêm 20 phim nữa”. Đi tiếp từ a2-p2-24, theo thứ tự: 24, 26–34, 36–45 (tổng 94 phim).
- **Bỏ qua** a2-p2-25 (Jackie Robinson: nội dung chính là phân biệt chủng tộc, vẽ hoạt hình dễ thành xem nhẹ) và a2-p2-35 (Shirley Temple: cả chuyện xoay quanh khuôn mặt và mái tóc của một đứa trẻ có thật).
- **Người còn sống hoặc là người bình thường** chỉ được vẽ từ phía sau hoặc bằng bàn tay: hai gia đình tìm thấy nhẫn (30), Alfredo Moser (40), người mang túi ổ cứng ở Havana (42), Abel Cruz (44), Dixon Chibanda (45).
- **Không vẽ** vết thương (32, 37), số người chết vì cúm (27), nhãn hiệu xe, đội bóng, công ty mạng (31, 32, 36, 41). Các cảnh phim của anh em Lumière (26) là hình vẽ mới theo lời kể. Con mèo Kaspar (34) là một con mèo gỗ đen bình thường. Hải đồ que (43) vẽ theo ý tưởng, không chép tấm thật.
- **Lỗi tìm thấy khi đo:** `X.filter` làm khung hình của phim 26 mất tới 159 ms và không chạy trên Safari; đã thay bằng phép phủ màu, còn dưới 10 ms.

## 195. v1.14: phim cho The Number Everyone Wears (2026-12-28)

Mục §194 đã bỏ qua a2-p2-25 vì nội dung chính là phân biệt chủng tộc. Chủ dự án trả lời là không sao, nên bài này có phim (tổng 95 phim).
- Phim giữ đúng các câu của bài về luật tách chỗ ngồi, những lời la hét và những lá thư: thư chỉ là phong bì, không có chữ; không viết hay vẽ lời xúc phạm nào.
- Bản đầu dài 173 giây, quá giới hạn 60–150 giây của kiểm thử. Đã bỏ các câu 17, 21, 22, 29, 44 (sĩ quan, phiên tòa, nắm đấm, luật về số 42) thay vì nới giới hạn; phiên tòa vẫn có trong bài đọc.
- Robinson, Mack và Rickey có khuôn mặt tưởng tượng; không vẽ tên đội, huy hiệu đội hay biểu tượng của Thế vận hội 1936. Quả bóng ném vào đầu không trúng người. Cầu thủ ngày nay chỉ vẽ từ phía sau.
- a2-p2-35 (Shirley Temple) vẫn chưa có phim, với lý do đã ghi ở §194.

## 196. v1.15: phim kể đủ cả bài, đợt 1 (2026-12-28)

Chủ dự án hỏi phim ngắn có đủ ý không. Đo cả 95 phim: phim chỉ có 30–49% số câu của bài, nên chỉ đủ mạch chuyện, thiếu lý do và chi tiết. Chủ dự án chọn: “làm đầy đủ tất cả các bài… chia theo lộ trình 20 bài 1 lần”.
- **Đợt 1:** a2-p1-01 đến 07, 09, 10, 11, 13 đến 22 (20 phim). Tất cả câu của bài đều có trong phim, thêm 650 cảnh; phim dài 4 phút 24 giây đến gần 6 phút.
- **Các đợt sau** theo thứ tự trong `EI.FILMS`: đợt 2 a2-p1-23 đến 42; đợt 3 a2-p1-44 đến a2-p2-09; đợt 4 a2-p2-10 đến 29; đợt 5 a2-p2-30 đến 45 (15 phim).
- **Từ vựng khi chỉ xem phim:** phim đủ thì mọi từ của bài vào lịch ôn. Phim bản ngắn chỉ đưa vào những từ có trong câu phim đọc (`L.rp`); các từ còn lại vào khi đọc hoặc nghe hết bài.
- Dòng dưới “Watch the story” nói phim đủ cả bài hay bản ngắn. Nhận biết bằng dãy số câu trong `EI.FSAY` (0, 1, 2… không đứt), không dùng `r.S`: trang Today hỏi điều này trước khi chữ của bài tải về, và v1.15 đã đứng ở bước đó khi mạng chậm (sửa ở v1.15.1).
- Người còn sống (Jacqueline Miller, Don Eyles, Margot Kuitems, Michael Dee, Andrew White, Joyce Poole, Mickey Pardo, Quentin Stafford-Fraser, Paul Jardetzky) chỉ được vẽ từ phía sau trong các cảnh mới.

## 197. v1.16: đăng nhập bằng ID, và ai học tới đâu ở Today (2026-12-28)

Chủ dự án yêu cầu: vào web phải đăng nhập bằng tài khoản được cấp (ID 001, 002, 003), và Today cho biết ai học tới đâu. Quyết định này thay cho “không tài khoản” trước đây.
- **Worker riêng `ei-login` + D1**, không sửa `ei-sync`. D1 thay cho KV vì cần đếm số lần nhập sai và đổi mật khẩu có hiệu lực ngay. Chi tiết và cách thêm người: `login/README.md`.
- **Không có mật khẩu hay mã băm trong repo**: repo công khai và mật khẩu ngắn.
- Dấu chấm và dấu cách ở cuối mật khẩu được bỏ qua, vì bàn phím điện thoại tự thêm khi bấm cách hai lần. ID `1` được hiểu là `001`.
- Mỗi máy đăng nhập một lần; sau đó mở được cả khi mất mạng. Mã đồng bộ của tài khoản lấy từ mã trình duyệt đang dùng (nếu người học nhận tiến độ đó là của mình), nên tiến độ cũ không mất.
- Bảng “Who is learning” đặt ngay dưới chuyện của hôm nay: chuyện đang đọc, số chuyện của cấp, số từ đang ôn, số ngày học trong 7 ngày, lần học gần nhất. Xếp theo ID, không xếp hạng, không thi đua. Người chưa đặt tên thì chỉ hiện ID.
- Settings: đặt tên hiển thị, đổi mật khẩu (ít nhất 6 ký tự, các máy khác phải đăng nhập lại), đăng xuất. Thẻ mã đồng bộ ẩn khi đã đăng nhập.
- “Erase all progress” khi đã đăng nhập xóa cả tiến độ trên mạng: tài khoản nhận mã đồng bộ mới.

## §198 · v1.17 · Gốc từ (Word roots), 2026-12-31

Chủ dự án gửi một bài kiểu TikTok về gốc *spect*, hỏi có chính xác không, xem lộ trình thử rồi yêu cầu làm cả năm đợt một lần.

- **31 gốc Latin, 295 từ**, tất cả đã có trong bộ từ và đứng trong bài đọc; không thêm từ mới. Dữ liệu `data/roots.js`, hình `data/rootpics.js` (31 hình vẽ riêng cho web). Mở từ Vocabulary → Word roots; không nằm trên Today.
- **Thứ tự năm phần**: gốc dễ hình dung → làm và chuyển động → việc của bàn tay → vị trí, hướng → các gốc viết giống nhau (cid cắt / cid rơi, cur chạy / cur chăm lo) để cuối.
- **Câu trước, tách từ sau**: mỗi từ hiện trong một câu của chuyện (ưu tiên chuyện đã đọc, đúng nghĩa trong bộ từ); bấm “Take it apart” mới thấy tiền tố + gốc, nghĩa đen → nghĩa nay. Không câu hỏi, không chấm điểm.
- Từ B2 gập lại tới khi người học đã xong một bài B2.
- Bảng nghĩa khi đọc, trang của từ và ô xem nhanh có dòng “Word root”, kèm các từ cùng gốc đã mở (`S.roots`, gộp được giữa các máy).
- **Từ chỉ giống mặt chữ bị loại và được giải thích** ở “Not this root” (perform, opportunity, captain, divide…). Từ không chắc nguồn gốc thì không đưa vào. Đối chiếu với Etymonline các từ dễ sai: resign, entertain, maintain, educate, compose/propose/purpose, inventory, opportunity, deserve, captain, provide, advise, interview, succeed, expect, suspect, commit, decide, perform.
- Hình chuyển động một lần từ lúc bắt đầu tới lúc xong động tác, bấm vào thì chạy lại; máy đặt “giảm chuyển động” thì đứng yên.
- `tools/check-content.js` kiểm: từ có trong bộ từ và trong chuyện, không từ nào hai lần, các mảnh ghép lại đúng thành từ, gốc nào cũng có hình.

## §199 · v1.18 · Viết lại Word roots, 2026-12-31

Chủ dự án xem v1.17 và nêu năm lỗi: không giải thích vì sao *sup-* là “từ dưới lên”, *ex-* là “ra”; *port* cũng là “cảng”; mỗi gốc chỉ có một hình, từng từ không có; thiếu nhiều từ (ví dụ *pressing*); giải thích tối nghĩa (*pro-* + *duc* sao lại thành “sản xuất”). Cả năm đều đúng.

- **Mỗi từ được giải thích theo bốn bước**: Ghép lại (nghĩa đen) → Hình dung (một tình huống cụ thể nối nghĩa đen với nghĩa nay) → Nên nghĩa là → Trong từ điển. Mũi tên “nghĩa đen → nghĩa nay” của v1.17 bỏ mất bước giữa, nên đọc không hiểu.
- **Tiền tố được giải thích ngay dưới từ**: dạng gốc (*sup-* chính là *sub-*), vì sao viết khác, nghĩa, một từ quen làm bằng chứng (*subway*). Có trang Prefixes gom 33 tiền tố với mọi từ dùng nó.
- **Mỗi gốc có phần “Vì sao … là …?”** và câu trả lời cho điều dễ thắc mắc: *port* cảng (portus) / mang (portare), *vent*, *captain*, *perform*, *cid*, *cur*, *serve*.
- **258 từ chính đều có cảnh riêng** (dòng `%` trong `data/roots.js`, ghép từ `img/w` bằng `EI.rootScene`), mũi tên cam là hướng của tiền tố hoặc của gốc; 216 từ phái sinh có hình nhỏ.
- **Từ 295 lên 474 từ.** Quét từ điển Webster 1913 (GCIDE) trên toàn bộ từ của web để tìm từ bị sót (promote, tent, component, unexpected, occupy…). Thêm cả từ ngoài bộ từ (pressing, compress, inspect, portable, scissors…): các từ này có phiên âm, nghĩa, câu và tiếng riêng, nhưng không vào lịch ôn. Bỏ quy tắc “chỉ dùng từ trong bài đọc” của §198.
- **Nguồn gốc**: mọi từ chính đã đối chiếu với GCIDE hoặc Etymonline; từ phái sinh theo từ chính của nó. *face*, *fashion*, *necessary* không đưa vào vì nguồn gốc hoặc nghĩa chưa rõ.
- Từ ngoài bộ từ đọc bằng câu trong chuyện nếu có, không thì câu tự viết, ưu tiên cảnh ở xưởng.

## §200 · v1.19 · Word roots: đối chiếu nguồn, học từng từ một, 2026-12-31

Chủ dự án yêu cầu: bảo đảm nghĩa đúng, không phải tự nghĩ ra; dễ tiếp cận, dễ hiểu, dễ nhớ hơn; lập kế hoạch phủ hết từ ghép được trong bộ từ.

- **Đối chiếu lại cả 258 từ chính** với phần nguồn gốc trong Webster 1913 (GCIDE); 9 từ dễ sai mở thêm trên Etymonline (conversation, resign, commit, occupy, sufficient, education, addiction, deceive, attend). Câu “mọi từ chính đã đối chiếu” ở §199 là nói quá: lúc đó chưa so nghĩa ghép của từng từ. Các chỗ sửa:
  - *conversation*: không phải “quay về phía nhau” mà là “sống, qua lại thường xuyên với ai” (conversari).
  - *resign*: đánh dấu ngược lại để hủy, không phải “rút lại chữ ký”.
  - *commit*: giao hẳn vào tay ai. *decide*: chỉ là “cắt đứt”, phần “các lựa chọn khác” là cách nhớ. *deceive*: bắt được bằng bẫy.
  - *education*: nuôi dạy (educare). *differ*: mang ra hai phía. *specific*: làm thành một loại riêng. *efficient*: làm ra được kết quả. *occupy*: oc- là “trùm lên”. *attendance*: sự có mặt, số người dự.
- **Mỗi từ chính có dòng nguồn** (dòng `~`) hiện trên trang, kèm link Etymonline để tự kiểm. Công cụ kiểm tra báo lỗi nếu thiếu. *television, video, motivation, pesticide* mới hơn từ điển 1913 nên tra theo từng phần và ghi rõ như vậy.
- **“Hình dung” đổi tên thành “Cách nhớ”**, và trang đầu nói rõ: cách nhớ và hình do web soạn, không phải lịch sử của từ.
- **Mỗi lần một từ**: bên trên là mọi hình của gốc, từ đã mở thì hiện nghĩa; bên dưới là một từ, với nút Previous/Next. Bỏ “Take it apart” và “Open all”: chủ dự án thấy khó tiếp cận, nên không bắt bấm mới thấy.
- **Nghĩa ngắn lấy nghĩa hay gặp trước** (report: báo cáo; provide: cung cấp).
- **Bảng Prefix + root**: 14 tiền tố × 30 gốc, 174 từ. Không phải trò chơi hay bài kiểm tra.
- Trang của từ và bảng nghĩa khi đọc hiện hình của từ và phần ghép.
- **Kế hoạch phủ bộ từ** nằm trong file dự án `PLAN-GOC-TU.md`: 346 → khoảng 1.880 trên 3.212 từ (58%), 6 đợt, từ ghép và đuôi tiếng Anh trước. Khoảng 1.200 từ là từ đơn, 133 từ có họ Latin nhưng nhìn không ra: không ép vào. Chưa làm, chờ chủ dự án đồng ý.

## §201 · v1.20 · Word roots: đợt 1 và đợt 2 của kế hoạch phủ bộ từ, 2026-12-31

Chủ dự án duyệt đợt 1 và 2 của `PLAN-GOC-TU.md`.

- **Trang Word roots có hai lối**: *English parts* (mở mặc định) và *Latin roots*. Từ ghép và đuôi tiếng Anh dùng toàn từ đã biết nên đi trước.
- **Đợt 1: 536 từ trong 46 nhóm** (`data/parts.js`, hàm `EI.wordParts`): từ ghép xếp theo từ chung (*work*, *line*, *time*…), phần đứng trước, đuôi. Mỗi từ: các phần kèm nghĩa → nghĩa ghép → nghĩa ngày nay; lời giải thích chỉ viết khi hai phần chưa nói đủ. Hình, câu, tiếng lấy từ bộ từ. Quy tắc chính tả (bỏ e, y thành i, viết đôi) do ứng dụng tự nói.
- **Bỏ 6 từ của đợt 1**: *lazy, worry, enhance* (nguồn gốc không chắc hoặc không phải từ ghép), *necessary, necessity* (gốc không còn thấy), *cloth* (từ đơn). *Understand* có trong *understanding* nhưng nói rõ là đừng cố ghép.
- **Đợt 2: 24 gốc mới, và bù từ cho 19 gốc cũ**; Latin roots từ 474 lên 799 từ, 419 từ chính. Mỗi từ chính có hình riêng, cách nhớ và dòng nguồn. 24 hình gốc mới vẽ riêng cho web.
- **Không đưa vào**: *industry, industrial* (từ điển ghi nguồn gốc không chắc); *recover, recovery* không phải *re-* + *cover* mà từ *recuperare*, ghi ở “Not this root” của *cover*.
- *deadline*, *downtown*, *dashboard*, *undertake*, *undergo*, *outfit*, *workshop*, *abroad*, *responsible*, *finance*, *histogram*, *apology* tra thêm ở Etymonline. Liên hệ giữa *deadline* và trại tù thời Nội chiến chỉ là “có thể”, nên viết như vậy.
- Trang đã gọi tên `EI.parts` cho các file phần của chuyện, nên hàm mới tên là `EI.wordParts`.
- Phủ bộ từ: từ 346 lên khoảng 1.200 trên 3.212 từ (37%). Đợt 3–6 chờ chủ dự án đồng ý.

## §202 · v1.21 · Word roots: đợt 3 đến đợt 6, xong kế hoạch phủ bộ từ, 2027-01-01

Chủ dự án duyệt “làm tất cả các đợt còn lại” của `PLAN-GOC-TU.md`.

- **Đợt 3–5: 128 gốc mới có trang riêng**, 335 từ chính. Mỗi từ chính có hình, phần ghép, nghĩa ghép, nghĩa ngày nay, cách nhớ, câu, bản dịch và dòng nguồn. Latin roots giờ có 183 gốc có trang riêng.
- **Đợt 6: 118 từ có gốc chỉ xuất hiện một, hai lần**, gom vào sáu trang theo chủ đề (`data/smallroots.js`, hàm `EI.smallRoots`). Gốc mang nghĩa ngay trong từng từ. Hình lấy từ bộ từ, không vẽ hình riêng.
- **Phủ bộ từ: 1.861 trên 3.212 từ (58%)**, đúng mức kế hoạch dự tính. Phần còn lại là từ đơn hoặc từ có gốc đã đổi chữ không còn nhìn ra; không tách.
- **Không đưa vào**: *note, notebook* (từ điển cũ nối với *noscere*, nghiên cứu mới nói không đúng), *attach, attachment* (nguồn gốc không chắc). *Circle* không cùng nguồn với *cycle*, ghi ở “Not this root”.
- **Sửa cách xếp của kế hoạch sau khi tra**: *sympathy* (Hy Lạp *pathos*) tách khỏi *patient, passion* (Latin *pati*); *theory* (nhìn ngắm) tách khỏi *thesis, theme* (đặt xuống); *effectively* về gốc *fact*.
- **Nguồn**: Webster 1913 (GCIDE). Mười ba từ lấy theo Etymonline, giao diện ghi đúng nguồn đó: *thesis, theory, analysis, parallel, parallax, symmetric, orientation, vitamin, minutes, sophisticated, integrate, escalate, mystery*.
- **Hình của gốc mới** ghép từ biểu tượng và nét vẽ của ô thứ tám dòng `#`, không vẽ tay như 55 gốc đầu.
- **Danh sách gốc xếp thành từng phần đóng mở**: chỉ mở phần đang học, để trang gần 190 mục không dài lê thê.
- Tiền tố trùng cách viết (*an-* của *announce* và của *ancestor*) được chọn theo nghĩa ghi trong từ.

## §203 · v1.22 · Phim đủ cả bài, đợt 2: a2-p1-23 … 42, 2027-01-01

Chủ dự án yêu cầu “làm phần 2 và 3” của lộ trình phim. Đợt 2 gồm 20 phim; đợt 3 làm tiếp ngay sau, đăng riêng thành v1.23.

- **40 trên 95 phim giờ đọc và vẽ đủ mọi câu của bài**. 20 phim mới dài 263–352 giây.
- **Người còn sống chỉ vẽ từ phía sau hoặc bằng bóng đen**: Afroz Shah, Sunita Williams, Amr Mohamed, các nghệ sĩ và người tổ chức Live Aid. Nữ hoàng Elizabeth II cũng vẽ từ phía sau.
- **Không vẽ cảnh thương vong**: vụ cháy King’s Cross chỉ có que diêm, bậc gỗ và hàng nến; con gấu trong chuyến săn của Roosevelt chỉ có cái cây và sợi dây; vết thương của Ötzi vẽ bằng ảnh X quang và sơ đồ mạch máu.
- **Không vẽ lại tác phẩm thật**: Mona Lisa chỉ là hình khối đơn giản đã dùng ở bản ngắn; bức tranh của Berryman, bản đồ của Beck và lâu đài trong phim Cinderella là hình vẽ riêng, không chép.
- Đồ vật theo đúng thời của chuyện: điện thoại bàn cho năm 1985, tủ đá có khối đá cho đầu thế kỷ 20.
- Công cụ ghép phim báo lỗi ngay khi gọi tên một hình không có trong bộ đồ dùng chung.
- Kiểm thử chặn: 40 phim đầu phải đủ mọi câu.

## §204 · v1.23 · Phim đủ cả bài, đợt 3: a2-p1-44 … 54 và a2-p2-01 … 09, 2027-01-01

Phần sau của yêu cầu “làm phần 2 và 3” (§203).

- **60 trên 95 phim giờ đọc và vẽ đủ mọi câu của bài**: xong toàn bộ phim của A2 · Pass 1, và chín phim đầu của Pass 2. 20 phim mới dài 261–329 giây.
- **Người còn sống chỉ vẽ từ phía sau**: Keith Jarrett, Vera Brandes, Muhammad Yunus, Art Fry (sửa cả các cảnh cũ), Erica Morley, Daniel Robert, Ellen Cushman, và hai nhân vật của tờ vé số.
- **Chuyện buồn vẽ trung tính**: nạn đói 1974 là cái bát không và ruộng khô, cái chết của nhân vật là bia mộ hoặc ngày trên lịch.
- **Không vẽ bản đồ Việt Nam** ở câu về chuyến bay Hà Nội – TP. Hồ Chí Minh: chỉ hai thành phố và đường bay.
- Biểu đồ trong phim chỉ dùng số có trong bài. Chỗ bài không có số thì dùng thanh dài, thanh ngắn, không ghi số.
- Tạp chí, nhãn hàng, quảng cáo trong phim là tên chung (*Fashion*, *BUY COLA!*).
- Kiểm thử chặn: 60 phim đầu phải đủ mọi câu. Còn đợt 4 (`a2-p2-10` … `29`) và đợt 5 (`a2-p2-30` … `45`), chờ chủ dự án yêu cầu.

## §205 · v1.24 · Mỗi chuyện một người kể, 2027-01-01

Chủ dự án: “Việc nghe mãi 1 giọng khá chán”, rồi “random bằng các giọng được đánh giá cao (2 nam - 2 nữ) cho tất cả các bài hiện tại”. Thay quyết định 2026-11-14 (mọi bài giọng Heart).

- **Bốn giọng**: Heart, Bella (nữ), Michael, Fenrir (nam), đều là giọng Mỹ. Nhóm làm Kokoro chấm A, A-, C+, C+; C+ là điểm cao nhất của giọng nam Mỹ (Puck cũng C+).
- **Chia**: 433 chuyện, mỗi giọng 107–110 chuyện. Ngẫu nhiên nhưng cố định theo mã bài: cứ bốn bài liền nhau đủ bốn giọng, hai bài liền số không trùng giọng. Thêm bài mới không làm đổi giọng bài cũ. Phần kể lại và phim dùng đúng giọng của bài.
- **Vẫn là Heart**: từ, câu ví dụ, câu hỏi, email, cuộc gọi, gốc từ.
- **Cân độ to**: đo trên 14 câu, Fenrir to hơn Heart 3,7 dB và méo đỉnh, Bella to hơn 1,1 dB, Michael nhỏ hơn 0,5 dB. Mỗi giọng nhân một hệ số cố định (`GAIN`). Michael đọc chậm hơn Heart khoảng 9%.
- **Chạy song song**: “Make audio” chia việc cho tối đa 20 máy (`--shard`), một máy ghép lại (`--merge`) và commit. 22.505 file phải làm lại.
- Chuyện đã lưu offline: khi có mạng thì tải giọng mới; không mạng thì vẫn phát file cũ. File cũ chỉ bị xóa khi file mới đã lưu.
- Sau khi đăng phải chạy “Fill the voice store (R2)”, đợi ít nhất mười phút vì Worker giữ danh sách cũ mười phút.
- Kết quả: 20 máy làm xong 22.505 file trong khoảng một giờ. Độ to trung bình bốn giọng lệch nhau không quá 0,5 dB. Michael đọc chậm hơn nên phim ngắn `a2-p2-25` dài 158 giây; mức chặn của phim ngắn nới từ 150 lên 170 giây.
- Kokoro không có điều khiển cảm xúc. Giọng diễn cảm (Gemini-TTS, có phí) chưa làm, chờ chủ dự án.

## §206 · v1.25 · Rà soát thao tác trên điện thoại, 2027-01-01

Chủ dự án: “phần từ vựng khi nhấn vào không thấy các khu vực function như máy tính. Bài đọc out ra thì lại lên trang đầu. Hãy rà soát lại.” Chụp 31 màn hình ở 390 px, đối chiếu từng nút với bản 1.440 px, thử cả điện thoại xoay ngang (844 × 340).

- **Bài đọc về đầu trang, hai nguyên nhân**: (1) `go()` cuộn về 0 sau khi vẽ, và sự kiện cuộn đó ghi 0 đè lên chỗ đang đọc; (2) mở lại trang thì `keep()` trả về 0 của màn “Loading…”. Giờ chỗ đọc được lưu theo **câu** (`L.rp`), không theo pixel, và giữ nguyên câu đó cho tới khi người đọc chạm vào trang, vì ảnh và chữ tải muộn đẩy bài xuống. Lưu cả khi chuyển ứng dụng hoặc đóng trang. Chỗ đọc không tính là thay đổi khi đồng bộ (`EI.stamp`), để máy chỉ mở xem không thắng máy vừa học.
- Mở lại bài đang dở hiện nút “↑ Start of the story” trong bảy giây. Bài đã đọc tới cuối thì mở từ đầu. Bấm Play lần đầu thì đọc từ câu đầu tiên trên màn hình.
- **Các trang khác cũng nhớ chỗ** khi bấm Back hoặc List (danh sách từ trước đây về đầu).
- **Vocabulary**: cột công cụ của máy tính bị ẩn trên điện thoại, chỉ còn một hàng nút vuốt ngang. Giờ có hai thẻ Tools và Word list; gõ ở ô tìm thì sang danh sách; từ không có ở cấp đang chọn thì tìm ở cấp khác. Trang của từ có thanh dưới: từ trước, Review, Known, từ sau.
- **Bảng nghĩa khi bấm từ**: từ, phiên âm, loa, nút đóng trên một hàng; nút ôn từ luôn nhìn thấy; “This sentence ↓” tới phần câu. Cử chỉ quay lại đóng bảng trước, không thoát bài. Back từ “full entry” về đúng bài đọc.
- **Điện thoại xoay ngang** dùng giao diện điện thoại (trước đây nhảy sang giao diện máy tính). Điều kiện: rộng tối đa 820 px, hoặc tối đa 960 px và cao tối đa 500 px; một chỗ trong `js/ui.js` (`PHQ`) và các `@media` trong `css/app.css` phải giống nhau.
- **Phim**: thanh phát của bài ẩn đi khi phim đang ở trước mắt; iPhone không có toàn màn hình cho trang web nên nút Full screen cho phim phủ cả cửa sổ.
- Nút bấm cao ít nhất 40 px; ô nhập chữ 16 px (nhỏ hơn thì iPhone tự phóng to); thanh phát gọn lại, bước lùi/tiến chọn trong Aa; tiêu đề thu gọn ở Learn words và Practice; Info có mục lục và gói danh sách nguồn (70 màn hình còn khoảng 10).
- Chưa thử trên iPhone thật; kiểm thử chạy bằng Chromium giả lập điện thoại.

## §207 · v1.26 · Màu theo phần mềm Siemens NX, nút lệnh bằng biểu tượng, 2027-01-01

Chủ dự án: “Tôi muốn website phối màu như phần mềm NX của Siemens. Và thay 1 số thành icon.”

- **Màu đo từ ảnh chụp NX** (repo công khai lumberjack1970/EasyWeightforNX, giao diện tối): nền `#323232`, hộp thoại `#464646`, thanh tiêu đề `#3296b9`, dòng đang chọn `#004d73`, ô đang làm việc `#fcaf05` chữ đen. Giao diện **Dark** dùng đúng các màu này. Giao diện **Light** suy ra từ cùng bộ màu, chưa đo được từ ảnh NX nền sáng.
- Màu cam giữ hai nghĩa như vàng trước đây: đang ở đâu, và từ cần nhớ. Xanh cho tiêu đề mục và liên kết. Góc gần vuông. Một số màu làm đậm hoặc nhạt hơn để chữ đạt độ tương phản 4,5:1 (đã kiểm 31 trang, cả hai giao diện).
- **Light là mặc định mới**, thay Paper. Ai đang ở Paper (mặc định cũ) được chuyển sang Light một lần (`settings.paper = 2`); Dark và Follow the device giữ nguyên; Paper vẫn chọn lại được.
- **Nút kiểu ribbon** (`rib()` trong `js/ui.js`): biểu tượng ở trên, nhãn ngắn ở dưới, hai nét mang màu cam. Không bỏ nhãn, vì chủ dự án vừa nói không tìm thấy chức năng trên điện thoại. Dùng cho hàng công cụ của bài đọc và hàng công cụ của câu. Chỉ dùng biểu tượng không nhãn khi nghĩa đã quen: danh sách, quay lại, lùi/tiến n giây, đọc lại câu. Bốn bước của bài có biểu tượng thay số. Review, Known, More sentences có thêm biểu tượng.
- Không dùng logo, tên hay biểu tượng của NX trong giao diện; mọi biểu tượng tự vẽ.
