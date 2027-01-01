# CONTENT_GUIDE — viết lô nội dung mới cho English Improve

Tài liệu này đủ để một phiên làm việc khác viết lô sau đúng chuẩn mà không cần đọc mã nguồn. Thêm nội dung **không phải sửa mã**: tạo file dữ liệu, thêm đường dẫn vào `data/manifest.js`, chạy `node tools/check-content.js` cho đến khi 0 error.

## 0. Ràng buộc cứng

1. Nội dung bài đọc là sự thật. Không bịa chuyện, chi tiết, số liệu, lời thoại, cảm xúc của nhân vật, hay nguồn. (Từ 13/11/2026, theo yêu cầu của chủ dự án, việc kiểm soát nguồn được nới: không bắt buộc hai nguồn cho mỗi chi tiết, xem mục 1 bước 2.)
2. Không ghi “đã xác minh” cho thứ chưa xác minh (cấp độ từ, quyền âm thanh, nguồn).
3. Không flashcard, không bài kiểm tra rời, không bảng xếp hạng, không đồng hồ đếm ngược. Mọi câu hỏi gắn với một bài đọc hoặc một chủ điểm ngữ pháp; mọi lần ôn từ nằm trong một câu. **Từ 12/11/2026, theo yêu cầu của chủ dự án, phần Practice của bài đọc có chấm điểm** và điểm hiện cạnh tên bài; ôn cách quãng, ngữ pháp, bài viết và nói theo vẫn không chấm điểm.
4. Mỗi bài học xong trong một lần ngồi. Không có giới hạn số phút học mỗi ngày (bỏ ngày 12/11/2026 theo yêu cầu của chủ dự án), nhưng một bài đọc — Learn words → Read & listen → Grammar → Practice — phải làm hết được trong một buổi: bài A2 ước tính 25–32 phút kể cả Practice đầy đủ (cột `lesson` của công cụ kiểm tra). Vượt khoảng đó thì rút bớt bài hoặc bớt câu luyện, không chia bài thành nhiều buổi. Vị trí vẫn được lưu ở mọi bước phòng khi bị gián đoạn.

## 1. Quy trình cho một bài đọc

0. **Xem từ còn lại trước khi chọn chuyện.** Chạy `node tools/unused-words.js A2 --content` để biết những từ A2 chưa dùng. Càng về cuối một lượt, từ còn lại càng thiên về đời sống hằng ngày (nhà cửa, đồ ăn, công việc, đi lại, giải trí, sức khỏe, công nghệ). Chọn chuyện có thật thuộc những mảng đó thì đạt được 23–26 từ mục tiêu; chuyện lịch sử hay khoa học lúc này thường chỉ dùng được 7–15 từ.
1. **Chọn chuyện.** Tự hỏi: một người không học tiếng Anh có muốn đọc chuyện này không? Nếu không, đổi chuyện. Lịch sử (`topic: 'history'`) là chủ đề nhiều nhất nhưng chỉ **nhỉnh hơn** các chủ đề khác một chút: trong mỗi lô, lịch sử là chủ đề nhiều nhất nhưng không quá một phần ba (lô 9 bài: tối đa 3 bài lịch sử, mỗi chủ đề khác 1–2 bài). Còn lại xen `science`, `engineering`, `nature`, `body`, `space`, `life`, và (từ bài 27) `work` (công việc, tiền bạc), `travel` (nơi chốn, du lịch), `food` (ẩm thực), `culture` (nghệ thuật, phim, nhạc, báo chí), `sport` (thể thao), `language` (từ ngữ, tiếng Anh Anh–Mỹ…). Từ bài 27, thể loại cũng mở rộng: ngoài chuyện kể còn có **bài giải thích có thật** (một món ăn, một phong tục, một nghề, một cuộc thử nghiệm, tin thời sự có nguồn) — miễn là sự thật và không có nhân vật bịa. Khi chọn chuyện lịch sử, **ưu tiên châu Âu thời Trung cổ** (khoảng thế kỷ 5–15) — chủ dự án thích mảng này; khoảng một nửa số bài lịch sử của mỗi lô, phần còn lại cho các vùng và thời kỳ khác. (Quy định từ 12/11/2026, áp dụng từ bài 18; 17 bài đầu giữ nguyên.) Phủ nhiều thời kỳ và vùng, có châu Á và Việt Nam. Không để ba bài liên tiếp (theo `n`) cùng thời kỳ hoặc cùng `region`.
2. **Tra nguồn trước khi viết.** Từ bài 27 (13/11/2026): mỗi bài dựa trên ít nhất **một** nguồn đáng tin đã đọc trong phiên (bảo tàng, cơ quan nhà nước hoặc khoa học, báo hoặc tạp chí có biên tập, bách khoa, trang chính thức); có nguồn thứ hai thì tốt, không bắt buộc. Kiến thức phổ thông được dùng mà không cần nguồn riêng. Điều không đổi: **không bịa** — không có nguồn và không phải kiến thức phổ thông thì không viết. Giai thoại nói rõ là giai thoại. Trang nào không mở được thì bỏ qua, dùng nguồn khác. `note` ghi ngắn nguồn nào cho phần nào và chỗ nào là kiến thức phổ thông.
3. **Gom từ.** 23–26 từ mục tiêu chưa dùng trong lượt (pass) đó, lấy từ danh sách Oxford 3000/5000 đúng cấp và **đúng từ loại**. Chọn từ theo chuyện, không ép chuyện theo từ; nếu một nhóm khó viết tự nhiên thì đổi cách gom.
4. **Viết.** A2 600–820 từ (B1 800–1.050, B2 1.000–1.340, kể cả đoạn mở đầu). Bài Pass 2 viết từ v0.46 ngắn hơn: B1 từ 650, B2 từ 700 từ, để học xong trong một lần ngồi. Mở bằng câu hỏi, kết quả khó đoán hoặc chi tiết cụ thể. Mỗi từ mục tiêu xuất hiện ở ít nhất hai câu khác nhau. **Một câu A2 không quá 24 từ, B1 không quá 33 từ** (công cụ kiểm tra cảnh báo). Ngoài từ mục tiêu, từ vựng và cấu trúc ở đúng cấp hoặc thấp hơn; từ chủ đề vượt cấp (octopus, penicillin…) phải có trong `gloss`. Chính tả Mỹ. Mở đầu bằng một cảnh, một câu hỏi hay một điều trái ngược; không mở bằng ngày sinh, số dân hay bối cảnh chung.
5. **Đánh dấu.** Bọc từ mục tiêu bằng `{…}` **chỉ khi dùng đúng nghĩa mục tiêu**. Từ của bài khác xuất hiện lại đúng nghĩa cũng bọc `{…}` (được tính là một lần gặp lại nhẹ và cho phần ôn thêm ngữ cảnh). `node tools/tag-targets.js data/readings/<file>.js` liệt kê chỗ còn sót; thêm `--write` để tự bọc, rồi **đọc lại từng chỗ**.
6. **Dịch từng câu** sang tiếng Việt tự nhiên.
7. **Viết luyện tập** (mục 4), `predict`, `write`, `fact`, `sources`, `note`, `practiceNote`.
8. **Chạy** `node tools/check-content.js <id>`; sửa đến khi 0 error và đã xem hết warning.
9. **Cập nhật** `data/manifest.js` (bỏ `//` ở dòng đã đặt sẵn cho bài, xem mục 2), mục “Not available yet” tự cập nhật theo dữ liệu.
10. **Làm việc qua GitHub:** một bài = một nhánh = một PR, theo `AGENTS.md`. Không sửa `DECISIONS.md` (quản lý ghi khi merge); quyết định và chỗ lệch nguồn ghi trong mô tả PR.

## 1b. Pass 2 (lượt thứ hai của một cấp; A2 · Pass 2 = v0.2)

Pass 2 cho người học gặp lại từ của cấp đó trong **chuyện mới**. Khác Pass 1 ở các điểm sau, còn lại giữ nguyên mục 1, 3, 4, 7:

1. **Không có từ mới.** Từ mục tiêu là từ đã có trong `data/words-<cấp>*.js`, do quản lý phân sẵn trong file việc (`tasks/a2-p2-NN.md`). File bài **không** có phần `EI.words(…)` ở đầu và **không** sửa mục từ nào. Dùng từ đúng nghĩa và từ loại của mục từ; nếu câu chuyện cần nghĩa khác thì không đánh dấu `{…}` và ghi vào `gloss` như mọi từ khác nghĩa.
2. **Chuyện mới.** Không kể lại một chuyện đã có ở Pass 1 (xem `grep -h "title:" data/readings/*.js` và trường `fact`). Cùng một chủ đề rộng (ví dụ thể thao) thì được.
3. **Mã bài** `a2-p2-NN`, `pass: 2`, `n: NN`. Dòng trong `data/manifest.js` đã đặt sẵn, chỉ bỏ `//` ở dòng của bài mình.
4. **Từ mục tiêu không trùng** giữa các bài Pass 2 (công cụ kiểm tra báo lỗi). Từ đã là mục tiêu của bài Pass 2 khác mà xuất hiện lại đúng nghĩa thì vẫn bọc `{…}` như một lần gặp lại nhẹ.
5. Các quy định về độ dài, mật độ từ, Practice, nguồn và thời lượng 25–32 phút **giống Pass 1**. Phần Practice có thể dựa vào việc người học đã gặp từ một lần: câu hỏi từ vựng nên hỏi từ trong ngữ cảnh mới, không lặp lại câu ví dụ của mục từ.
6. Không tạo file âm thanh. Khi bài vào `main`, workflow “Make audio” (`.github/workflows/audio.yml`) tự tạo giọng đọc (Kokoro; mỗi chuyện một người kể trong bốn giọng Heart, Bella, Michael, Fenrir, tự chọn theo mã bài; từ và câu ví dụ giọng Heart), commit vào `main` rồi đăng lại web.

## 2. File từ vựng — `data/words-<level>.js`

```js
EI.words('A2', `
word | pos | /IPA Mỹ/ | định nghĩa English–English | ví dụ có {word} | cụm từ; cách nhau; bằng ; | nghĩa tiếng Việt | độ khó 1–3 | ghi chú (vi) | họ từ
`, { note: 'ghi rõ cấp độ đã đối chiếu với nguồn nào, ngày nào, và CHƯA đối chiếu với gì' });
```

Một cấp có thể có nhiều file từ (`data/words-a2.js` cho bài 1–8, `data/words-a2-02.js` cho bài 9–17). **Từ bài 18 trở đi**, từ mục tiêu mới của một bài được khai báo **ngay đầu file bài đọc của bài đó** bằng một lệnh ``EI.words('A2', `…`)`` (cùng định dạng), để nhiều người/AI viết song song không sửa chung một file. Không tạo lại mục cho từ đã có ở file khác — từ đó dùng lại bằng `{…}`.

`data/manifest.js`: khi mở một lô, quản lý thêm sẵn mỗi bài một dòng bị chú thích (`// 'data/readings/a2-p1-18.js',`), cách nhau một dòng trống. Người viết bài nào chỉ bỏ dấu `//` ở dòng của bài đó, nên các PR song song không xung đột.

- Một từ một dòng, 10 trường cách nhau bằng `|` (không dùng `|` trong nội dung). Dòng bắt đầu bằng `#` là ghi chú.
- **Định nghĩa** viết bằng từ dễ hơn chính từ đó, không dùng lại từ đó (công cụ cảnh báo cả hai).
- **Ví dụ** tự nhiên, khác câu trong bài đọc, ưu tiên ngữ cảnh đời sống và nhà máy/đo lường; bọc từ bằng `{…}` (dạng biến đổi được: `{discovered}`).
- **Dịch câu ví dụ (từ v0.18.1)**: mỗi mục từ phải có bản dịch tiếng Việt của câu ví dụ trong `data/ex-vi-<cấp>.js` (`a2`, `b1`, `b2`, `career`), một dòng `"khóa từ": "câu dịch"` (khóa nghĩa `board~v` giữ nguyên). Dịch sát nghĩa, tự nhiên, giữ số liệu và đơn vị như câu gốc. Thiếu bản dịch, hoặc có bản dịch cho từ không tồn tại, thì `check-content.js` báo lỗi. Câu dịch hiện cùng nghĩa của từ khi người học bấm “Show meaning”.
- **Hình của từ (từ v0.18.3)**: mỗi mục từ phải có một dòng trong `data/pics.js`: các mảnh hình cách nhau bằng `|`, mỗi mảnh là tên file trong `img/w/` (mã Unicode của emoji, ví dụ `1f525` là 🔥; `t-…` hình kỹ thuật vẽ riêng; `o-…` đồ vật; `n-1` … số) hoặc chữ ngắn bắt đầu bằng `"`. Thêm `+` trước mảnh để phóng to, `-` để thu nhỏ, `~` để làm mờ. Ghép 1–4 mảnh thành cảnh đúng **nghĩa đang dạy**, không viết chính từ đó vào hình. Từ nhạy cảm dùng hình trung tính. Cần emoji chưa có file: lấy SVG Fluent Emoji Flat và đổi số phiên bản ở đầu `data/pics.js`.
- **Độ khó** (ước tính, không ghi là đã kiểm chứng): 1 = cụ thể, dễ đoán; 2 = trung bình; 3 = trừu tượng, nhiều nghĩa, dễ nhầm với người Việt. Độ khó quyết định khoảng cách ôn và lượng luyện tập.
- **Ghi chú**: chỉ khi từ dễ nhầm (discover/invent, raise/rise), không đếm được (evidence, equipment, research), hoặc người Việt hay đọc sai (recipe, purpose, height).
- `pos` nhiều loại viết `n, v`. Dạng bất quy tắc trong bài viết `{rose=rise}`, `{discoveries=discovery}`.
- **Khóa nghĩa (từ v0.5).** Khi một từ đã có mục từ ở cấp thấp hơn (hoặc là từ A1 không nằm trong bộ từ) mà cần thêm một nghĩa hay từ loại ở cấp này, dùng khóa `từ~loại` ở trường đầu: `award~v`, `that~adv`, `once~conj`, `it~n`, `water~v`.
  - Trong bài: `{awarded=award~v}`, `{Once=once~conj}`; trong `targets` và khóa câu hỏi: `'award~v'`, `k: 'w:award~v'`.
  - Người học chỉ thấy phần trước dấu `~`; nghe, liên kết Cambridge và ô gõ đáp án đều dùng từ gốc.
  - Chữ không đánh dấu ở bài khác vẫn tra như cũ, nên nghĩa mới không “chiếm” chữ ở bài khác. Vì vậy dùng khóa nghĩa cho mọi từ còn có nghĩa thấp hơn hay gặp (water danh từ, age danh từ, key danh từ, covered động từ, used động từ, killing động từ, tire động từ…).
  - Định nghĩa không được dùng lại từ gốc (công cụ so với phần trước `~`).
- **Cách viết Anh trong bảng tham chiếu** (analyse, centre, coloured, favour, neighbourhood, tyre): viết chính tả Mỹ (analyze, center, colored, favor, neighborhood, tire); `unused-words.js` và `check-content.js` hiểu hai cách viết.

## 3. File bài đọc — `data/readings/<level>-p<pass>-<nn>.js`

```js
EI.reading({
  id: 'a2-p1-09', level: 'A2', pass: 1, n: 9,
  title: 'Tiêu đề gây tò mò',
  topic: 'history',            // history | science | engineering | nature | body | space | life
  era: '1869',                 // chữ hiển thị
  year: 1869,                  // số, để xếp dòng thời gian; null nếu không phải sự kiện lịch sử
  region: 'Egypt',
  predict: { q: 'Câu đoán nhanh (tiếng Việt), không tính đúng sai', o: ['…', '…', '…'] },
  targets: ['word1', 'word2'],
  text: [                      // mảng đoạn; mỗi đoạn là mảng [câu tiếng Anh, bản dịch tiếng Việt]
    [ ["An {engineer} named …", "Một kỹ sư tên …"], ["…", "…"] ],
  ],
  gloss: { octopus: 'con bạch tuộc' },   // từ vượt cấp không phải từ mục tiêu: chữ thường → nghĩa ngắn tiếng Việt
                                          // cũng dùng cho từ CÓ trong bộ từ nhưng ở nghĩa khác (World’s Fair ≠ fair “công bằng”; he waved ≠ wave “sóng”): khi bấm, nghĩa trong gloss hiện trước, mục từ điển hiện sau kèm lời nhắc
  grammar: [['past-continuous', 'was testing']],   // [id bài ngữ pháp, cụm từ đúng như trong bài]
  practiceNote: 'Vì sao bài này có N câu (hiện trong Info)',
  practice: [ … ],             // mục 4
  extra: [ … ],                // thêm câu hỏi; được hỏi cùng với practice
  write: { vi: 'Yêu cầu viết ngắn', use: ['5 từ nên dùng'], model: 'Câu mẫu để tự so' },
  fact: { card: 'Sự thật chính (tiếng Việt) cho bộ sưu tập', bonus: 'Một chi tiết có thật CHƯA nói trong bài (tiếng Anh, đúng cấp)', bonusSrc: 'nguồn của chi tiết đó' },
  sources: [{ t: 'Tên nguồn', u: 'https://…' }, { t: '…', u: '…' }],
  note: 'Chỗ các nguồn lệch nhau; giai thoại; chi tiết chỉ có một nguồn; kiến thức phổ thông không lấy từ nguồn',
  verified: 'YYYY-MM-DD'
});
```

**Thay chuyện của một bài đã đăng** (giữ mã bài và từ mục tiêu): thêm `rev: 2` (lần sau `3`…) ngay sau `id`. Ứng dụng coi bài đó là chưa học: xóa tiến độ, điểm và thẻ sự kiện của chuyện cũ, giữ nguyên từ, câu và lịch ôn. Không có `rev` thì người đã học chuyện cũ sẽ thấy chuyện mới là “đã xong”. Nhớ thay các câu ví dụ trong `data/grammar-*.js` gắn với mã bài đó.

**Kể lại cùng một chuyện bằng câu mới** (cùng dữ kiện, cùng từ mục tiêu): thêm `told: 1` (lần sau `2`…), **không** đụng tới `rev`. Tiến độ, điểm và lịch ôn giữ nguyên; người đã học bản cũ thấy lời mời đọc bản mới ở trang cuối bài.

### Ảnh của bài đọc (trường `image`, từ v0.10.1)

- Mỗi bài tối đa một ảnh, lấy từ **Wikimedia Commons**, chỉ ảnh phạm vi công cộng, CC0, CC BY hoặc CC BY-SA (không NC, ND). Ưu tiên ảnh tài liệu thật của chính sự kiện (ảnh chụp thời đó, trang sách gốc) hơn ảnh minh họa. Không dùng ảnh do AI tạo cho chuyện có thật.
- Bước 1, tìm: thêm `image: { q: 'từ khóa tìm' }` vào bài rồi đẩy lên `main`. Workflow “Fetch images” tạo `tools/img-review/<id>.jpg` (12 ảnh đánh số) và `<id>.json` (tên file, tác giả, giấy phép).
- Bước 2, chọn: xem bảng ảnh, thay bằng `image: { file: '<tên file trên Commons>', cap: '…', alt: '…' }`. Workflow tải ảnh về `img/<id>.webp` (rộng tối đa 960 px, dưới khoảng 250 KB), ghi tác giả và giấy phép mà Commons báo vào `img/index.js`, rồi xóa bảng ảnh của bài đó.
- `cap`: một câu tiếng Anh ngắn, đúng sự thật, ở trình độ của bài; chỉ nói điều bài hoặc trang ảnh trên Commons nói (không đoán ngày, không đoán người trong ảnh). `alt`: tả ảnh cho người không nhìn thấy.
- **Cách nhanh (từ v0.10.3, dùng cho phần lớn bài):** `image: { q: 'từ khóa tìm', auto: true }`. Workflow lấy luôn kết quả đầu tiên có giấy phép mở và rộng từ 500 px, không qua bảng ảnh, không có chú thích (alt là tên bài). Nếu ảnh không hợp, đổi `q` rồi đẩy lại. Muốn ảnh chính xác hơn thì dùng hai bước ở trên.
- Không sửa `img/` bằng tay. Shell của phiên Claude không vào được Commons, nên mọi việc tải ảnh chạy trên GitHub.

## 4. Practice: bài kiểm tra ba phần, có chấm điểm

> **Từ v0.10.5 (2026-11-29), app tự rút gọn bài kiểm tra từ dữ liệu có sẵn** (không cần sửa bài):
> - Mọi từ mục tiêu của bài đều được học, hỏi và đưa vào lịch ôn (v0.10.6 bỏ cơ chế 10–12 từ trọng tâm của v0.10.5).
> - **Từ v1.10 (`DECISIONS.md` §191): đọc tới cuối bài là đủ.** Đọc, nghe hoặc xem hết phim thì từ của bài vào lịch ôn; Grammar và Practice là phần làm thêm. Vì vậy chuyện phải tự đứng được: từ mục tiêu phải hiểu được ngay trong câu có nó, không chờ Learn words hay Practice giải thích.
> - **Cấp A2 (từ v1.09, `DECISIONS.md` §190): không bắt gõ từ mới.** Learn words: chọn từ đã biết → kiểm tra nhanh bằng tai → từng nhóm năm từ: Look, Hear, Fill (bấm từ trong khung vào câu ví dụ), Build (ghép từ của nhóm trước từ các mảnh, `EI.bits`). Practice dùng khung từ thay cho ô gõ. Ôn: nghĩa → chọn từ → nghe rồi chọn → ghép → gõ có chữ cái đầu. Vì câu ví dụ được dùng để điền từ, nó phải chỉ hợp với một từ trong nhóm. Hai gạch đầu dòng dưới đây là cách của B1, B2 và của A2 khi chọn “Type from the start” trong Settings.
> - **Bài ở chỗ làm (từ v1.11, `DECISIONS.md` §192):** 20 bài `car-…` thuộc A2 hoặc B1 với `job: 1`, từ khai báo bằng `EI.words('A2+job', …)` / `'B1+job'`. Bài có `job` được miễn giới hạn độ dài câu và tỉ lệ từ vượt cấp của cấp đó.
> - Learn words chia từ của bài thành nhóm 5–6 từ (không chấm điểm): nhìn (hình, nghĩa, câu ví dụ), nghe rồi chọn đúng nghĩa, viết từ vào câu ví dụ; từ viết sai quay lại ở nhóm sau. Vì câu ví dụ của từ (`ex`) nay là bài viết, câu phải đủ rõ để đoán được từ khi biết nghĩa tiếng Việt và chữ cái đầu.
> - Practice 11–18 câu: 4 câu hiểu bài (bỏ bớt câu đúng/sai trước) + 1 câu nghe chép; “The story with gaps” chỉ gồm các câu có chỗ trống, khoảng 4 chỗ mỗi câu hỏi, **gõ từ nhớ** (có chữ cái đầu, không có khung từ; đúng từ sai dạng được nửa điểm); tối đa 2 câu từ vựng; 4 câu về **chủ điểm ngữ pháp chính** của bài (`EI.mainGram`), ưu tiên câu phải gõ (gap, error, order) từ bài ngữ pháp đó.
> - **Không để lộ đáp án bằng hình thức**: câu trả lời đúng không được dài hơn hẳn các câu sai (công cụ cảnh báo từ 1,4 lần); câu sai có một chi tiết cụ thể, nghe hợp lý, và sai theo bài. Trong các câu True or false của một cấp, khoảng một nửa phải là True. Câu đoán trước khi đọc cũng vậy: đáp án đúng không được thường xuyên là dòng dài nhất, các dòng sai phải nghe có lý. Công cụ cảnh báo khi cả cấp bị lệch.
> - Khi trả lời chưa đúng, phần giải thích hiện thêm bản dịch câu trong bài, thẻ từ (nghĩa, phát âm, cụm từ, ghi chú) và công thức của chủ điểm ngữ pháp kèm một lỗi người Việt hay mắc.
> Người viết bài mới vẫn viết `practice` đầy đủ như dưới đây; app chọn câu.

Ứng dụng tự ghép bài kiểm tra của mỗi bài đọc từ `practice` **và** `extra` (cả hai đều được hỏi), theo ba phần:

1. **Understanding the story** — mọi câu có `k: 'c:…'`; câu nghe chép (`dict`) đứng cuối phần. Nên có từ 6 câu: ý chính, chi tiết, trình tự, suy luận, đúng/sai.
2. **Vocabulary of this story** — trước tiên là “The story with gaps”: ứng dụng **tự tạo** từ chính bài đọc, che mỗi từ mục tiêu đúng một lần, chia theo đoạn, kèm khung từ. Người viết không phải làm gì, miễn là mọi từ mục tiêu đã được đánh dấu `{…}`. Sau đó là các câu `k: 'w:…'` do người viết soạn cho từ dễ nhầm.
3. **Grammar of this story** — các câu `k: 'g:<id>'`; nếu cấu trúc được tô nhiều nhất trong `grammar` chưa có câu nào, ứng dụng mượn thêm tối đa 2 câu từ bài ngữ pháp tương ứng. Nên có từ 4 câu.

Chấm điểm: mỗi câu 1 điểm (cần gợi ý: nửa điểm), mỗi chỗ trống trong “story with gaps” 1 điểm. Khi sai một từ hoặc một cấu trúc, ứng dụng chèn một câu luyện thêm **không tính điểm** (từ: một câu mới lấy từ ví dụ của mục từ; ngữ pháp: một câu khác của bài ngữ pháp đó). Bước **Grammar** trước Practice tự dựng từ `grammar` của bài (cách dùng, công thức, câu trong bài) — cũng không cần viết thêm.

Số câu vẫn không cố định:

Quyết định riêng cho từng bài và ghi lý do vào `practiceNote`:

- Từ **trừu tượng, nhiều nghĩa, dễ nhầm, khó phát âm** → một câu riêng (thường là `mc` phân biệt cặp dễ nhầm hoặc `gap`). Từ **cụ thể, dễ đoán** → gộp 4–5 từ vào một câu `match`, hoặc để phần ôn cách quãng lo.
- Cấu trúc ngữ pháp **mới hoặc người Việt hay sai** → 2 câu; cấu trúc đã luyện ở bài trước → 1 câu hoặc không.
- Bài giải thích, nhiều suy luận → nhiều câu hiểu nội dung hơn bài kể chuyện.
- Mỗi câu có một mục đích. Không thêm cho đủ số, không bỏ khi kiến thức chưa được luyện. Trong lô đầu: 25–34 mục mỗi bài (gồm 7–8 đoạn “story with gaps”).

Mỗi câu có `k` (điểm kiến thức), và chữ đầu của `k` quyết định câu thuộc phần nào: `c:<tên>` hiểu nội dung, `w:<từ>` từ vựng (`w:set…` cho câu nối), `g:<id ngữ pháp>`. `extra` chỉ còn là nơi để thêm câu; không còn vai trò “câu dự phòng”.

| `t` | Trường | Ghi chú |
|---|---|---|
| `mc` | `q`, `o` (mảng `[chữ, giải thích]`), `a` (chỉ số đáp án) | **Mọi** câu `mc` (bài đọc và ngữ pháp) giải thích từng phương án — xem “Giải thích phương án” bên dưới |
| `gap` | `q` có `______`, `a` (chữ hoặc mảng; phần tử đầu là dạng đúng trong câu) | gõ từ còn thiếu |
| `match` | `q`, `pairs: [[từ, nghĩa], …]` | 4–5 cặp |
| `order` | `a` (câu đúng) | sắp xếp câu; ≤ 12 từ |
| `error` | `q`, `wrong` (từ sai, xuất hiện đúng một lần), `fix` | tìm lỗi |
| `dict` | `a` (một câu hoặc một vế **lấy từ bài**) | nghe chép; tự bỏ qua nếu máy không có giọng đọc |
| `write` | `q`, `model` | viết lại/viết câu, tự so với mẫu |

Thêm `why` (giải thích tiếng Việt) và `ref` (một đoạn chữ có trong bài; ứng dụng hiện nguyên câu đó) cho mọi câu.

### Giải thích phương án (`mc`)

Mục đích: người học đọc xong biết **vì sao** phương án đó sai để lần sau không mắc lại — không phải chỉ biết là nó sai. Ứng dụng hiện giải thích ngay dưới từng phương án sau khi trả lời.

- Phương án đúng bắt đầu bằng **“Đúng:”** rồi dẫn câu trong bài (trong ngoặc kép “…”) hoặc nêu quy tắc. Câu hỏi NOT: “Đúng (đây là điều KHÔNG …): …”.
- Phương án sai bắt đầu bằng nhãn cho biết loại lỗi: “Sai:”, “Sai nghĩa:”, “Sai từ loại:”, “Sai thì:”, “Sai trật tự:”, “Sai vị trí:”, “Sai giới từ:”, “Sai dạng:”, “Sai ngược:” (ngược với bài), “Sai vì chỉ đúng một phần:” (nửa đúng), “Chưa đúng ở đây:” (đúng ngữ pháp nhưng không hợp ngữ cảnh này).
- Giải thích nói **chỗ dễ nhầm cụ thể**: chi tiết đó thật ra thuộc phần nào của bài (con số khác, người khác, năm khác), điều bài nói ngược lại, nghĩa thật của từ gần nghĩa hoặc gần chữ (attention/intention, site/sight), từ cùng họ đứng sai chỗ (valuable/value), hay lỗi người Việt hay mắc (for + V, “mention about”, thiếu was trong was born, less/fewer, -ed/-ing).
- **Không** viết kiểu “Sai: không đúng”, “Sai: bài không nói vậy.” đứng một mình. Nếu phương án là điều bài không nhắc, phải nói bài thật ra nói gì; tốt hơn là thay bằng một phương án dựng từ chi tiết khác của bài.
- Phương án sai phải **hợp lý** — người đọc lướt có thể chọn nhầm. Bỏ phương án vô lý (“The shields are made of food”) và phương án sai chính tả hiển nhiên. Câu đúng/sai (`c:tf`) nên là bẫy thật: đổi tên, đổi số, đổi năm, “only”, “both”, “always”, một vế đúng một vế sai; có `ref` là một câu trong bài.
- **Không** để hai phương án cùng chấp nhận được. Nếu một phương án sai cũng dùng được (ví dụ “recently” bên cạnh “previously”, “less” với danh từ đếm được, “who” cho con vật), đổi phương án hoặc đổi câu hỏi.
- `node tools/check-content.js` báo lỗi khi một phương án thiếu giải thích, khi giải thích của đáp án không bắt đầu bằng “Đúng”, khi một phương án sai lại bắt đầu bằng “Đúng”, hoặc khi hai phương án trùng chữ. `node tools/mc-review.js` (status, dump, apply) giúp rà và sửa hàng loạt.
- Câu ôn “Meaning in context” (ứng dụng tự tạo) lấy nghĩa sai từ những từ dễ nhầm — cùng từ loại, cùng bài đọc, cùng cấp — và mỗi phương án ghi rõ đó là nghĩa của từ nào.

## 4b. Nhiệm vụ trong Practice — `data/missions-<cấp>.js`, `data/emails*.js` (từ v0.18.4)

Bước Practice là 3–4 nhiệm vụ ngắn, không phải bài kiểm tra dài: (1) xếp năm sự kiện theo thứ tự, hoặc nghe câu rồi tìm từ bị đổi (tự tạo từ bài); (2) nhiệm vụ của bài: trả lời tin nhắn của một người bạn, hoặc tìm chỗ kể sai; (3) các từ sai ở Check yourself (đúng hết thì bỏ phần này); (4) sửa email công việc có lỗi thuộc chủ điểm ngữ pháp chính. Bài kiểm tra dài ở mục 4 còn ở nút “Long test”, nên vẫn phải viết `practice` và `extra`.

Mỗi bài một khối trong `EI.missions(`…`)`, luân phiên hai kiểu để các bài liền nhau không giống nhau:

```
# a2-p1-01                      kiểu 1: ev + chat
ev: việc 1 / việc 2 / việc 3 / việc 4 / việc 5
chat: Minh
> tin nhắn của bạn
+ câu trả lời đúng | vì sao đúng (tiếng Việt)
- câu trả lời sai | vì sao sai
- câu trả lời sai | vì sao sai
> …                             2–3 lượt
= tin nhắn cuối
# a2-p1-02                      kiểu 2: fix
fix: Đoạn kể lại 60–100 từ, có 3–4 chỗ sai viết [chữ sai|chữ đúng|phương án khác|phương án khác|vì sao].
Đoạn thứ hai (nếu cần) viết ở dòng mới.
```

**Chữ sai đứng trước, chữ đúng đứng thứ hai.** Viết ngược thì ứng dụng chấm câu trả lời đúng là sai. `check-content.js` báo lỗi khi một bài có từ bốn chỗ trông như viết ngược.

**Ba kiểu nữa, ở `data/tasks-<cấp>.js`** (từ v0.42; một bài có thể có khối ở cả hai file):

```
# a2-p1-01
ask: The guide at a glass museum                         người trả lời: một hướng dẫn viên, KHÔNG phải nhân vật thật
q: How hot did the oven get? | 900 degrees. … | was      câu hỏi | câu trả lời | một hoặc hai từ thừa
num: 600 = the heat it should have | 900 = … | …         4–6 số hoặc tên, mỗi cái là gì trong chuyện
note: Tình huống viết, một hoặc hai câu tiếng Anh dễ
n: 1776 · David Bushnell · build · small boat = In 1776, David Bushnell built a small boat. = câu mẫu khác nếu có
```

- Ứng dụng chọn kiểu mà người học **lâu chưa gặp nhất** (`EI.pickKind`), nên hai bài liền nhau không hỏi giống nhau, và làm lại Practice thì gặp nhiệm vụ khác.
- `q`: 4–12 từ, chỉ có **một** cách xếp đúng. Từ thừa là lỗi hay gặp (did/was/does, dạng quá khứ sau did, much/many) và không được xếp thành một câu đúng khác.
- `num`: số phải có trong bài. Nghĩa ngắn, không để hai số có thể đổi chỗ cho nhau.
- `n`: động từ để nguyên thể, bỏ mạo từ và phần lớn giới từ. Câu mẫu phải chứa đủ ý trong ghi chú và không bị Check my text bắt lỗi (công cụ kiểm tra).
- Không để người thật tự nói. Người trả lời là hướng dẫn viên, thầy giáo, đồng nghiệp.

- Mọi chi tiết đúng phải lấy từ bài; ngoài các chỗ trong ngoặc vuông, đoạn kể **không được có lỗi nào khác**. Chỗ sai phải là chi tiết rõ ràng trong bài, không phải chuyện chữ nghĩa.
- Các phương án khác cũng phải sai. Với email: đọc lại câu với từng phương án, không để phương án nào cũng đúng ngữ pháp.
- Mỗi bài đều phải có khối nhiệm vụ (từ v0.18.8, thiếu là lỗi).
- `ev`: bốn hoặc năm câu ngắn, thứ tự không thể cãi (theo thời gian thật, không theo thứ tự đoạn văn).
- Bạn trong `chat` nói chuyện đời thường, câu trả lời dùng từ dễ của cấp đó. Tên bạn là tên Việt hoặc tên thường gặp, không phải người thật.
- Câu trả lời đúng **không được luôn là câu dài nhất** (người học sẽ đoán theo độ dài). Trong ba lượt, ít nhất một lượt có câu sai dài bằng hoặc dài hơn câu đúng. Câu sai phải nghe hợp lý, thường lấy một chi tiết của bài rồi nói ngược; hạn chế câu vô lý.
- `EI.emails`: `# <mã chủ điểm>`, dòng `@ người gửi | tiêu đề`, rồi nội dung. Mỗi chủ điểm có 3 email, các bài có cùng chủ điểm chính dùng lần lượt.

### Kể lại trong một phút — `data/tells-<cấp>.js` (từ v0.47)

```
# a2-p1-36
~ A man went to the post office and bought a hundred stamps. | Một người ra bưu điện mua một trăm con tem.
~ …
```

- Bắt buộc với mọi bài: 4–8 câu, 40–95 từ, mỗi câu tối đa 24 từ, có dịch.
- Là lời **kể miệng** cho một người bạn, không phải tóm tắt: câu ngắn, từ dễ (cả với bài B2), giữ một thì từ đầu tới cuối, kết bằng điều đáng nhớ. Chỉ dùng chi tiết có trong bài.
- Dùng ở ba chỗ: lời kể mẫu sau Practice, bản dễ trước bài B1/B2, và One-minute stories.

## 4c. Mạch chuyện (`data/trails.js`)

- Một mạch = một câu hỏi mà nhiều chuyện trả lời khác nhau, 6–9 chuyện, xếp A2 → B1 → B2. Mỗi chuyện chỉ thuộc một mạch. Bài mới hợp mạch nào thì thêm vào mạch đó (không bắt buộc).
- Dòng tiếng Việt của mỗi chuyện (tối đa 95 ký tự) nói vì sao nó nằm trong mạch, gợi tò mò, **không kể kết quả**.
- Câu trả lời mẫu 45–95 từ, tiếng Anh dễ, so sánh ít nhất hai chuyện, chỉ dùng chi tiết có trong bài.

## 4d. Bản đồ chuyện (`data/places.js`)

- Mỗi bài có tên trong **đúng một dòng**: `Tên nơi | vĩ độ | kinh độ | các mã bài`. Bài mới xảy ra ở nơi đã có thì thêm mã vào dòng đó. `check-content.js` báo lỗi khi thiếu hoặc trùng.
- Chọn nơi phần chính của chuyện xảy ra, theo nội dung bài. Chuyện ngoài Trái Đất để ở dòng `space`, chuyện không gắn với nơi nào ở `everywhere` (hai dòng này không có tọa độ).
- `data/map.js` là đường viền đất liền (Natural Earth, phạm vi công cộng), do `tools/make-map.mjs` tạo; không sửa tay.

## 4e. Phim vẽ trong trang (`js/film.js`, `data/films/<mã bài>.js`, từ v1.00)

Chỉ làm khi chủ dự án yêu cầu. Hợp với bài có máy móc, địa điểm hoặc hành động khó hình dung bằng chữ.

- Phim **chỉ nói câu có sẵn trong bài** (khoảng 15–20 câu, đủ mở, giữa, kết), nên dùng luôn giọng đọc và bản dịch đã có. `say` liệt kê: số thứ tự câu, số giây nghỉ sau câu, vài từ đầu của câu. Công cụ kiểm tra so các từ đầu này với bài, nên sửa bài mà quên sửa phim là báo lỗi.
- Hình vẽ phải đúng với câu đang đọc và với nguồn. Thứ gì tưởng tượng (khuôn mặt, quần áo, khoảng cách) thì ghi trong `note`. Không vẽ chân dung người thật đang sống, không vẽ cảnh thương vong.
- `draw.<cảnh>(t, sl)` vẽ một thời điểm: cùng `t` thì cùng hình, để dừng và tua được. `sl(k)` là lúc câu thứ k của cảnh bắt đầu, `sl.w(k, 'word')` là lúc từ đó được đọc: cho hình xuất hiện đúng từ. Người dùng `person` (cả người) và `bust` (khuôn mặt gần). Chữ bật ra dùng `pop(t, lúc, x, y, cỡ, vẽ)` với `pill` (nhãn có nền) hoặc `mid` (chữ căn giữa); bóng suy nghĩ dùng `think`; tiếng lặp dùng `times(n, f)`, tiếng nền theo cảnh dùng `seq`. Chữ của hệ chữ hiếm (ví dụ N’Ko) phải vẽ bằng đường nét lấy từ một phông nguồn mở, vì nhiều máy không có phông đó.
- Cách viết gọn (từ v1.04): thay `say`, `scenes`, `draw` bằng `rows: [[số câu, giây nghỉ, 'vài từ đầu', (t, w, s) => …], …]`. Mỗi câu có hình là một cảnh; câu không có hình đi tiếp cảnh trước. `t` là số giây trong cảnh, `w('từ')` là ngay trước lúc từ đó được đọc. Đồ vật dùng chung (nhà, cây, xe, tàu, đám đông, tờ báo, lịch…) nằm trong `js/film.js`.
- Người thật trong chuyện không được nói câu nào không có trong bài, kể cả trong khung lời thoại: dùng dấu “?” hoặc một từ của câu đang đọc. Không vẽ mặt người còn sống, không vẽ nhãn hiệu, logo.
- Khung hình 1920 × 864, đồ dùng chung nằm trong `kit` của `js/film.js`.
- Tiếng nền làm bằng mã, nhỏ hơn giọng đọc ít nhất 10 dB. Không dùng nhạc hay hình có bản quyền.
- **Phim đủ cả bài (từ v1.15):** mọi câu của bài đều được đọc và có hình đúng với câu đó; dài 180–480 giây (thường 4 phút rưỡi – 6 phút). Phim bản ngắn còn lại dài 60–170 giây và sẽ được làm đủ theo từng đợt 20 bài. Kiểm thử chặn ngoài hai khoảng này.
- Phim cũ được làm đủ bằng `more: [[số câu, giây nghỉ, 'vài từ đầu', (t, w, s) => …], …]` đặt trước `note`; không sửa cảnh cũ. Một cảnh thêm có thể chen vào giữa một cảnh cũ: cảnh cũ đứng yên rồi chạy tiếp khi tới câu của nó, và tiếng nền của nó nhỏ lại. Câu không có hình thì đi tiếp hình đang có.
- Có sẵn từ v1.15: `day`, `night` (trời và đất), `room` (phòng; `win`, `pic`), `water`, `stage`, `split` (hai cảnh cạnh nhau), `bldg`, `temple`, `globe`, `shelf`, `sick` (người nằm trên giường), `boat`, `flame`, `jar`, `hand`, `lens` (kính lúp), `qm` (dấu hỏi), `zz`, `line` và `axes` (đường vẽ dần, trục). Phim đã có tên trùng thì gọi `K.room`…
- Mỗi hình trả lời một câu hỏi: người chưa hiểu câu đó nhìn vào có đoán được nghĩa không? Chỉ có một dấu hỏi trên nền trống là chưa đạt.
- Từ v1.13 bộ đồ dùng chung có thêm: `horse`, `cat`, `cart`, `door`, `folk` (một hàng người khác nhau), `inC` (hình trong vòng tròn), `bg` (nền chuyển màu), `big` và `num` (chữ lớn, số lớn), `NT` (kiểu chữ số cho `tag`).
- **Không dùng `X.filter`**: Safari không hỗ trợ, và máy khác vẽ chậm gấp nhiều lần. Muốn thành đen trắng thì phủ màu xám với `globalCompositeOperation = 'saturation'`.
- Vẽ kín cả khung hình ở mọi cảnh; chỗ không tô sẽ lộ hình của cảnh trước. Nhãn chữ không che mặt người.
- Đồ vật theo đúng thời của chuyện (chuyện năm 1985 không có điện thoại thông minh). Người ngồi hoặc đứng sau bàn: đặt chân ở khoảng y = 870, mặt bàn ở y = 660, để không giống đứng trên bàn.
- Biểu đồ chỉ ghi số có trong bài. Bài không có số thì chỉ vẽ dài hơn, ngắn hơn.
- Địa chỉ web, biển hiệu trong phim phải là chữ chung (`www. • • • •`), không phải một trang hay công ty có thật.
- Thêm mã bài vào `EI.FILMS` (`js/core.js`). Xem thử ở 390 và 2.500 px. Sau đó chạy `node tools/film-index.js`.

## 4f. Gốc từ (`data/roots.js`, `data/smallroots.js`, `data/rootpics.js`, từ v1.17, viết lại ở v1.18, thêm nguồn ở v1.19, đủ bộ từ ở v1.21)

- Cách viết từng loại dòng ghi ở đầu `data/roots.js`. Mỗi từ chính cần đủ: mảnh ghép, nghĩa đen → nghĩa nay, dòng `=`, dòng `~` và dòng `%`.
- **Dòng `~` (nguồn) viết trước tiên**: chép ngắn điều từ điển nói về nguồn gốc (Webster 1913, bản GCIDE). Nghĩa đen phải khớp dòng này. Điều chỉ để dễ nhớ thì đặt ở dòng `=`. Từ mới hơn từ điển đó: bắt đầu bằng `parts:` và tra từng phần. Dòng lấy từ Etymonline: bắt đầu bằng `ety:`.
- Nghĩa nay: nghĩa hay gặp nhất đứng trước, vì ô hình và bảng Prefix + root chỉ hiện nghĩa đầu tiên.
- **Dòng `=` là phần quan trọng nhất**: một tình huống cụ thể, người đọc nhìn thấy được, dẫn từ nghĩa đen tới nghĩa nay. Đọc xong mà còn hỏi “sao lại thành nghĩa đó” thì viết lại. Không viết “X + Y = Z” rồi thôi.
- Mảnh có dấu hai chấm là tiền tố hoặc hậu tố kèm nghĩa **trong chính từ đó**; tiền tố phải có trong bảng tiền tố, kèm một từ quen. Mảnh không có dấu hai chấm và không có gạch nối là gốc, mỗi từ đúng một.
- Hình (`%`) phải vẽ đúng tình huống của dòng `=`; mũi tên cam chỉ hướng. Kiểm bằng mắt trước khi đăng.
- Tra từ điển từ nguyên trước khi thêm (GCIDE, Etymonline); không chắc thì bỏ. Không bịa mẹo nhớ rồi gọi là gốc từ.
- Từ không có trong bộ từ của web dùng dòng `@` (từ chính) hoặc `*` (từ phái sinh), tự có phiên âm kiểu Mỹ, nghĩa, câu, bản dịch và hình.
- **Từ ghép và đuôi tiếng Anh** ở `data/parts.js` (từ v1.20), cách viết ghi ở đầu file. Mọi từ phải có trong bộ từ. Mỗi phần có nghĩa tiếng Việt; phần của nhóm thì để trống nghĩa. Chỉ viết lời giải thích khi hai phần chưa nói đủ. Từ mà hai phần không dẫn tới nghĩa (*understand*) thì nói thẳng.
- **Gốc chỉ có một, hai từ** ở `data/smallroots.js` (từ v1.21): nhiều gốc chung một trang, xếp theo chủ đề. Mỗi từ một dòng, có dòng nguồn; dấu `*` đánh dấu phần là gốc và gốc có nghĩa riêng ngay trong dòng. Hình và câu lấy từ bộ từ. Khi một gốc có từ ba từ trở lên thì đưa sang `data/roots.js`.
- Hình của gốc: ô thứ tám của dòng `#`, dùng cùng ký hiệu với dòng `%`; các gốc làm trước v1.21 có hình vẽ riêng trong `data/rootpics.js`.
- Hai gốc trông giống nhau mà khác nguồn (*pati* / *pathos*, *fundus* “đáy” / *fundere* “rót”, *par* “ngang” / *par* “chuẩn bị”, *thesis* / *theory*) phải tách thành hai gốc và nói rõ ở dòng `!` hoặc `?`.

## 5. File ngữ pháp — `data/grammar-<level>.js`

```js
EI.grammar({ id: 'past-simple', n: 1, level: 'A2', title: 'Past simple', vi: 'Thì quá khứ đơn', mins: 9,
  use: ['cách dùng 1 (tiếng Việt)', '…'],
  forms: [['Affirmative', 'công thức', 'ví dụ', 'ghi chú tiếng Việt'], ['Negative', …], ['Yes/No question', …], ['Wh- question', …]],
  ex: [['Câu ví dụ', 'bản dịch', 'a2-p1-01']],     // phần tử thứ ba: id bài đọc nếu câu lấy từ bài đó (phải là một câu hoặc một vế có thật trong bài)
  errors: [['câu sai', 'câu đúng', 'vì sao người Việt hay sai']],
  note: 'Vì sao bài này có N câu',
  q: [ … ]                                          // cùng dạng với mục 4; mc phải giải thích TỪNG phương án
});
```

- Các thì: luôn tách **khẳng định, phủ định, Yes/No, Wh-**. Cấu trúc dễ nhầm có bài so sánh riêng (`…-vs-…`).
- Chủ điểm lớn thì tách thành nhiều bài nhỏ độc lập.
- Số câu theo độ rộng chủ điểm và mức người Việt hay sai (lô đầu: 4–7 câu). Câu làm sai tự vào hàng ôn cách quãng.

## 6. Công cụ kiểm tra báo gì

`node tools/check-content.js` in bảng cho từng bài:

- **words**: số từ của bài (cảnh báo nếu ngoài khung của cấp).
- **new/words**: số từ mục tiêu ÷ số từ — đây là chỉ số “từ mới chiếm 4–5% văn bản” (giữ 3,5–5%).
- **target-tokens**: tỷ lệ lượt xuất hiện của từ mục tiêu (cao hơn, vì mỗi từ lặp lại ≥ 2 lần).
- **in≥2 sent.**: số từ mục tiêu có mặt ở ít nhất hai câu.
- **test items (c/w/g)**: tổng số mục của bài kiểm tra và số mục từng phần (hiểu bài / từ vựng / ngữ pháp).
- **above-level / incidental**: tỷ lệ lượt từ vượt cấp; cột sau đã trừ “từ chủ đề” (từ có trong `gloss` và dùng ≥ 3 lần). Giữ cột sau dưới 5%.
  - Mọi từ có trong `gloss` đều bị tính là vượt cấp, kể cả từ A1–B1. Chỉ gloss từ B2 trở lên, từ không có trong bảng tham chiếu, hoặc từ dùng khác nghĩa mục từ (ví dụ draw = “ván hòa” trong cờ vua).
  - Từ có dấu nháy trong lời trích (don’t, couldn’t, wasn’t) không có trong bảng tham chiếu: thêm gloss ngắn kiểu `'don’t': '= do not'`.
  - Thêm từ B1 là dạng -ed/-ing của từ thấp hơn (expected, involved, retired…) có thể “chiếm” thẻ trần `{expected}` ở bài cũ: sau mỗi bài, chạy kiểm tra toàn bộ và đổi thẻ cũ thành `{expected=expect}` nếu cần.
  - Chỉ đánh dấu `{…}` từ mục tiêu của chính bài đó (và từ cấp thấp hơn để ôn). Từ mục tiêu của một bài khác cùng cấp thì viết thường, không đánh dấu; mọi chỗ dùng từ mục tiêu có khóa thường (không có `~`) của chính bài thì phải đánh dấu hết, nếu không công cụ sẽ cảnh báo.
- **ERROR**: từ mục tiêu không xuất hiện (đã đánh dấu), từ dùng lại trong cùng lượt, thiếu nguồn, `ref`/`grammar`/`dict` không khớp bài, câu thiếu bản dịch, ví dụ ngữ pháp không có trong bài…
- **warn**: từ mục tiêu xuất hiện mà chưa đánh dấu (kiểm tra nghĩa!), từ chỉ ở một câu, từ lạ chưa chú thích, định nghĩa dùng từ vượt cấp, cấp độ lệch với bảng tham chiếu.

`tools/cefr-reference.json` là bảng tham chiếu cấp độ lấy từ một bản sao bên thứ ba của Oxford 3000/5000. Nó phục vụ công cụ kiểm tra, **không** phải bằng chứng xác minh chính thức.

## 7. Giọng văn

- Câu ngắn, một ý một câu. Thì quá khứ đơn làm nền cho chuyện kể; hiện tại đơn cho sự thật khoa học.
- Không kể cảm xúc hay lời nói mà nguồn không ghi. Muốn bình luận thì viết rõ là nhận xét chung (“Anyone would be nervous…”).
- Kết bài bằng một ý đáng nhớ, không tóm tắt lại.
- Tiêu đề gợi tò mò nhưng không nói sai sự thật.
