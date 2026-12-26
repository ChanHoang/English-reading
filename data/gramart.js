/* One small picture for every grammar point. EI.gArt(id) → [{ svg, cap }], EI.tenseArt(tense) → svg (the tenses of data/verbs.js).
   Drawn on 320 × 96 with the colors of the page (classes ga-… in css/app.css). Words inside are hidden in the small version. */
(() => {
  const E = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const tx = (x, y, t, c, a) => '<text x="' + x + '" y="' + y + '" class="ga-t ' + (c || '') + '" text-anchor="' + (a || 'middle') + '">' + E(t) + '</text>';
  const ln = (x1, y1, x2, y2, c) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="ga-l ' + (c || '') + '"/>';
  const ar = (x1, y1, x2, y2, c) => { const a = Math.atan2(y2 - y1, x2 - x1), p = d => (x2 - 7 * Math.cos(a + d)).toFixed(1) + ' ' + (y2 - 7 * Math.sin(a + d)).toFixed(1); return ln(x1, y1, x2, y2, c) + '<path d="M' + p(.5) + 'L' + x2 + ' ' + y2 + 'L' + p(-.5) + '" class="ga-l ' + (c || '').replace('ga-d', '') + '"/>'; };
  const cv = (x1, y1, cx, cy, x2, y2, c) => { const a = Math.atan2(y2 - cy, x2 - cx), p = d => (x2 - 7 * Math.cos(a + d)).toFixed(1) + ' ' + (y2 - 7 * Math.sin(a + d)).toFixed(1); return '<path d="M' + x1 + ' ' + y1 + 'Q' + cx + ' ' + cy + ' ' + x2 + ' ' + y2 + 'M' + p(.45) + 'L' + x2 + ' ' + y2 + 'L' + p(-.45) + '" class="ga-l ' + (c || '') + '"/>'; };
  const dt = (x, y, c, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 6) + '" class="ga-o ' + (c || '') + '"/>';
  const br = (x1, x2, y, c) => '<rect x="' + x1 + '" y="' + (y - 5) + '" width="' + (x2 - x1) + '" height="10" rx="5" class="ga-b ' + (c || '') + '"/>';
  const bx = (x, y, w, t, c, h) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (h || 26) + '" rx="6" class="ga-x ' + (c || '') + '"/>' + tx(x + w / 2, y + (h || 26) / 2 + 4.5, t, /ga-f/.test(c || '') ? 'ga-i' : 'ga-k');
  const svg = b => '<svg viewBox="0 0 320 96" class="gart" aria-hidden="true" focusable="false">' + b + '</svg>';

  /* time line: past on the left, NOW at 190, future on the right */
  const N = 190, Y = 58, line = ln(8, Y, 308, Y, 'ga-m') + '<path d="M302 53L309 58L302 63" class="ga-l ga-m"/>' + ln(N, 40, N, 72, 'ga-n') + tx(N, 88, 'now', 'ga-n') + tx(34, 88, 'past', 'ga-m') + tx(286, 88, 'future', 'ga-m');
  const TL = {
    ps: [25, 58, 91, 124, 157, 223, 256, 289].map(x => dt(x, Y, '', 5)).join('') + dt(N, Y, '', 5) + tx(150, 26, 'again and again'),
    pc: br(150, 232, Y) + tx(N, 26, 'in progress now'),
    pp: dt(100, Y) + cv(100, 48, 145, 12, 184, 44, 'ga-g') + tx(72, 38, 'some time') + tx(200, 30, 'the result', '', 'start'),
    ppc: br(80, N, Y) + '<path d="M' + (N - 1) + ' 50l9 8l-9 8" class="ga-l ga-g"/>' + tx(134, 38, 'two hours') + tx(134, 22, 'until now'),
    s: dt(90, Y) + tx(90, 38, 'yesterday') + tx(90, 22, 'finished'),
    c: br(50, 150, Y) + ln(104, 34, 104, 70, 'ga-w') + tx(104, 26, 'the phone rang', 'ga-w'),
    pf: dt(60, Y) + dt(130, Y, 'ga-h') + cv(130, 46, 95, 16, 66, 46, 'ga-g') + tx(46, 46, '1') + tx(146, 46, '2') + tx(95, 22, 'earlier'),
    pfc: br(40, 128, Y) + dt(132, Y, 'ga-h') + tx(84, 38, 'two hours') + tx(134, 82, 'I arrived', 'ga-w'),
    w: dt(262, Y) + cv(N, 44, 228, 10, 258, 46, 'ga-g ga-d') + tx(184, 34, '“I will!”', '', 'end'),
    g: dt(262, Y) + '<rect x="126" y="50" width="14" height="16" rx="2" class="ga-x ga-f"/>' + cv(134, 46, 200, 2, 257, 46, 'ga-g ga-d') + tx(122, 44, 'the plan', '', 'end'),
    fc: br(222, 296, Y) + ln(258, 38, 258, 70, 'ga-w') + tx(256, 30, 'ten o’clock', 'ga-w'),
    fp: ln(282, 34, 282, 70, 'ga-w') + tx(276, 26, 'Friday', 'ga-w') + dt(240, Y) + '<path d="M236 58l3 4l6 -8" class="ga-l ga-c"/>' + tx(240, 40, 'done'),
    fip: dt(60, Y, 'ga-h') + cv(60, 46, 95, 12, 128, 48, 'ga-g ga-d') + dt(132, Y) + tx(44, 44, 'then') + tx(152, 44, 'later'),
    used: [22, 44, 66, 88, 110].map(x => dt(x, Y, '', 5)).join('') + ln(140, 48, 156, 68, 'ga-r') + ln(156, 48, 140, 68, 'ga-r') + tx(66, 36, 'every summer') + tx(230, 36, 'not now')
  };
  EI.tenseArt = t => svg(line + TL[t]);
  const T = (t, cap) => ({ svg: EI.tenseArt(t), cap }), P = (b, cap) => ({ svg: svg(b), cap });

  /* if: a condition and its result; solid = possible, dashed = only imagined */
  const iff = (a, b, d1, d2, w1, w2) => bx(8, 34, 132, a, d1 ? 'ga-d' : 'ga-f') + ar(146, 47, 172, 47, d2 ? 'ga-g ga-d' : 'ga-g') + bx(178, 34, 134, b, d2 ? 'ga-d' : 'ga-f') + tx(74, 80, w1, 'ga-m') + tx(245, 80, w2, 'ga-m');
  const real = (r, w) => tx(12, 30, 'real', 'ga-m', 'start') + bx(66, 12, 240, r, 'ga-f') + tx(12, 74, 'wish', 'ga-m', 'start') + bx(66, 56, 240, w, 'ga-d') + ar(186, 40, 186, 54, 'ga-g');
  const swap = (a, b, v1, v2) => bx(8, 8, 92, a) + ar(106, 21, 206, 21, 'ga-g') + tx(156, 15, v1) + bx(212, 8, 100, b, 'ga-f') + bx(8, 60, 100, b, 'ga-f') + ar(214, 73, 114, 73, 'ga-g') + tx(164, 67, v2) + bx(220, 60, 92, 'by ' + a, 'ga-d');
  const say = (a, b) => '<path d="M10 10h118a8 8 0 0 1 8 8v24a8 8 0 0 1 -8 8h-88l-12 12v-12h-18a8 8 0 0 1 -8 -8v-24a8 8 0 0 1 8 -8z" class="ga-x"/>' + tx(69, 35, a, 'ga-k') + cv(146, 30, 166, 14, 186, 30, 'ga-g') + bx(176, 40, 138, b, 'ga-f') + tx(69, 88, 'at that moment', 'ga-m') + tx(245, 88, 'you tell it later', 'ga-m');
  const scale = xs => ln(16, 52, 304, 52, 'ga-m') + xs.map(([x, t, u, c]) => dt(x, 52, c || '', 7) + tx(x, 34, t, 'ga-k') + tx(x, 78, u, 'ga-m')).join('');
  const tag = (one, note, pick) => (pick ? [20, 46, 72, 98].map((x, i) => dt(x, 48, i === 2 ? '' : 'ga-h', 9)).join('') + '<circle cx="72" cy="48" r="15" class="ga-l ga-g" fill="none"/>' : dt(60, 48, '', 13)) + ar(pick ? 90 : 78, pick ? 36 : 48, 146, pick ? 30 : 48, 'ga-g') + bx(150, pick ? 16 : 34, 162, note, pick ? 'ga-f' : 'ga-d') + tx(59, 84, one, 'ga-m') + (pick ? '' : tx(231, 84, 'extra information', 'ga-m')) + (pick ? tx(231, 62, 'which one?', 'ga-m') : '');
  const two = (v, a, b, x, y) => bx(8, 34, 84, v) + ar(96, 42, 122, 26, 'ga-g') + ar(96, 54, 122, 70, 'ga-g') + bx(126, 10, 80, a, 'ga-f') + bx(126, 60, 80, b, 'ga-f') + tx(214, 28, x, 'ga-m', 'start') + tx(214, 78, y, 'ga-m', 'start');
  const bar = (x, h, t) => '<rect x="' + x + '" y="' + (74 - h) + '" width="34" height="' + h + '" rx="4" class="ga-o"/>' + tx(x + 17, 90, t);

  const ART = {
    'present-simple-vs-continuous': () => [T('ps', 'Hiện tại đơn: lặp lại hoặc luôn đúng.'), T('pc', 'Hiện tại tiếp diễn: đang diễn ra ngay lúc này.')],
    'past-simple': () => [T('s', 'Một điểm đã xong trong quá khứ, không dính tới bây giờ.')],
    'past-continuous': () => [T('c', 'Việc dài đang diễn ra thì một việc ngắn cắt ngang.')],
    'past-simple-vs-continuous': () => [T('s', 'Quá khứ đơn: việc ngắn, đã xong.'), T('c', 'Quá khứ tiếp diễn: khung nền đang diễn ra.')],
    'comparatives': () => [P(bar(60, 26, 'tall') + bar(142, 44, 'taller') + bar(224, 64, 'the tallest'), 'Một → hai cái so với nhau (-er) → đứng đầu cả nhóm (the -est).')],
    'modals-obligation': () => [P(scale([[40, 'can', 'you may', 'ga-h'], [146, 'don’t have to', 'no need', 'ga-h'], [262, 'must / have to', 'no choice']]), 'Từ được phép, tới không cần, tới bắt buộc. Quá khứ: could, didn’t have to, had to.')],
    'passive': () => [P(swap('the man', 'the bridge', 'built', 'was built'), 'Đưa vật bị tác động lên đầu câu. Người làm có thể bỏ.')],
    'relative-clauses': () => [P(tag('people', 'who found the plate', 1), 'who / which / that chỉ ra đúng người, đúng vật nào trong nhiều cái.')],
    'purpose-and-patterns': () => [P(bx(8, 34, 118, 'He went back') + ar(132, 47, 176, 47, 'ga-g') + bx(182, 34, 130, 'to get his hat', 'ga-f') + tx(67, 82, 'what?', 'ga-m') + tx(247, 82, 'why?', 'ga-m'), 'to + động từ trả lời câu hỏi “để làm gì?”.')],
    'linking': () => [P(bx(8, 8, 104, 'it was cold') + ar(118, 21, 200, 21, 'ga-g') + tx(158, 15, 'so') + bx(206, 8, 106, 'he went in', 'ga-f') + bx(8, 60, 104, 'he went in', 'ga-f') + ar(200, 73, 118, 73, 'ga-g') + tx(158, 67, 'because') + bx(206, 60, 106, 'it was cold'), 'so đi tới kết quả; because quay về nguyên nhân. but, although: kết quả trái với chờ đợi.')],
    'present-perfect': () => [T('pp', 'Xảy ra lúc nào không quan trọng; kết quả còn tới bây giờ.')],
    'present-perfect-vs-past-simple': () => [T('pp', 'Hiện tại hoàn thành: không nói lúc nào, còn dính tới bây giờ.'), T('s', 'Quá khứ đơn: có thời điểm (yesterday, in 1945), đã xong.')],
    'will-vs-going-to': () => [T('w', 'will: quyết định ngay lúc nói, hoặc dự đoán.'), T('g', 'be going to: đã có kế hoạch từ trước.')],
    'first-conditional': () => [P(iff('if it rains', 'we will stay in', 0, 0, 'possible', 'then this happens'), 'Có thể xảy ra thật: if + hiện tại, will.')],
    'articles': () => [P([24, 48, 72].map((x, i) => dt(x, 40, i === 1 ? '' : 'ga-h', 9)).join('') + tx(48, 78, 'a box', 'ga-k') + [136, 160, 184].map((x, i) => dt(x, 40, i === 1 ? '' : 'ga-h', 9)).join('') + '<circle cx="160" cy="40" r="15" class="ga-l ga-g" fill="none"/>' + tx(160, 78, 'the box', 'ga-k') + [248, 272, 296].map(x => dt(x, 40, '', 9)).join('') + tx(272, 78, 'boxes', 'ga-k'), 'a: một cái bất kỳ · the: đúng cái cả hai cùng biết · không mạo từ: mọi cái nói chung.')],
    'quantifiers': () => [P([20, 44, 68, 92, 32, 56, 80].map((x, i) => dt(x, i < 4 ? 24 : 46, '', 8)).join('') + tx(56, 82, 'many parts', 'ga-k') + '<path d="M206 12v50h84v-50" class="ga-l ga-m"/><path d="M206 32h84v30h-84z" class="ga-o"/>' + tx(248, 82, 'much water', 'ga-k'), 'Đếm được từng cái: many, a few. Không đếm được: much, a little.')],
    'past-perfect': () => [T('pf', 'Hai việc trong quá khứ: việc 1 xong trước (had + V3), rồi mới tới việc 2.')],
    'used-to': () => [T('used', 'Trước kia lặp đi lặp lại, bây giờ không còn.')],
    'present-perfect-continuous': () => [T('ppc', 'Bắt đầu trong quá khứ, kéo dài tới tận bây giờ.')],
    'second-conditional': () => [P(iff('if I had a car', 'I would drive', 1, 1, 'not true now', 'only imagined'), 'Không có thật ở hiện tại: if + quá khứ, would.')],
    'reported-speech': () => [P(say('“I am tired.”', 'he said he was tired'), 'Kể lại sau thì lùi thì một bước: am → was, will → would.')],
    'gerund-infinitive': () => [P(two('enjoy / want', 'enjoy -ing', 'want to', 'enjoy, avoid', 'want, decide'), 'Động từ đứng trước quyết định dạng của động từ đứng sau.')],
    'modals-deduction': () => [P(scale([[44, 'can’t be', '0%', 'ga-h'], [160, 'might be', '50%', 'ga-h'], [272, 'must be', '95%']]), 'Bạn chắc tới đâu? can’t → might → must.')],
    'passive-tenses': () => [P(bx(8, 8, 90, 'is made') + bx(115, 8, 90, 'was made') + bx(222, 8, 90, 'will be made') + [53, 160, 267].map(x => ar(x, 38, x, 54, 'ga-g')).join('') + bx(40, 58, 240, 'be (đổi theo thì) + V3', 'ga-f'), 'Chỉ “be” đổi theo thì; động từ chính luôn là V3.')],
    'third-conditional': () => [P(iff('if he had come', 'he would have won', 1, 1, 'it did not happen', 'imagined past'), 'Chuyện đã rồi, tưởng tượng lại: if + had V3, would have V3.')],
    'relative-non-defining': () => [P(tag('my boss', ', who is 60, '), 'Đã biết là ai; phần giữa hai dấu phẩy chỉ là thông tin thêm.')],
    'wish': () => [P(real('I don’t have a car.', 'I wish I had a car.'), 'Ước khác với sự thật: lùi thì một bước.')],
    'future-continuous-perfect': () => [T('fc', 'will be + V-ing: đang diễn ra vào lúc đó.'), T('fp', 'will have + V3: xong trước mốc đó.')],
    'so-such': () => [P(bx(8, 10, 54, 'so', 'ga-f') + bx(68, 10, 74, 'cold') + bx(8, 58, 54, 'such', 'ga-f') + bx(68, 58, 118, 'a cold day') + ar(192, 24, 228, 40, 'ga-g') + ar(192, 70, 228, 54, 'ga-g') + bx(232, 34, 80, 'that …'), 'so + tính từ · such + (a) + tính từ + danh từ.')],
    'question-tags': () => [P(bx(16, 10, 150, 'It is cold,') + ar(172, 23, 206, 23, 'ga-g') + bx(212, 10, 92, 'isn’t it?', 'ga-f') + bx(16, 58, 150, 'It isn’t cold,') + ar(172, 71, 206, 71, 'ga-g') + bx(212, 58, 92, 'is it?', 'ga-f'), 'Câu khẳng định → đuôi phủ định, và ngược lại.')],
    'too-enough': () => [P(ln(20, 46, 300, 46, 'ga-w ga-d') + tx(20, 40, 'the limit', 'ga-w', 'start') + bar(84, 18, 'not enough') + bar(162, 28, 'enough') + bar(240, 62, 'too much'), 'too: quá mức · enough: đủ, đứng sau tính từ.')],
    'causative-have': () => [P(bx(8, 34, 60, 'I') + ar(74, 47, 116, 47, 'ga-g ga-d') + tx(95, 38, 'ask') + bx(122, 34, 84, 'the shop') + ar(212, 47, 240, 47, 'ga-g') + bx(244, 34, 68, 'my car', 'ga-f') + tx(160, 84, 'I had my car fixed.', 'ga-k'), 'Người khác làm giúp mình: have + vật + V3.')],
    'mixed-conditionals': () => [P(iff('if I had slept', 'I would be fine', 1, 1, 'yesterday', 'now'), 'Nguyên nhân ở quá khứ, kết quả ở hiện tại.')],
    'past-perfect-continuous': () => [T('pfc', 'Kéo dài tới một mốc trong quá khứ.')],
    'past-modals': () => [P(dt(30, 48) + ar(40, 44, 108, 24, 'ga-g ga-d') + ar(40, 52, 108, 74, 'ga-g') + bx(114, 10, 198, 'you should have checked', 'ga-d') + bx(114, 60, 198, 'you did not check', 'ga-f'), 'Con đường đã không đi: should have, could have + V3.')],
    'passive-reporting': () => [P(dt(24, 34, 'ga-h', 8) + dt(46, 26, 'ga-h', 8) + dt(68, 34, 'ga-h', 8) + ar(86, 34, 122, 34, 'ga-g') + bx(128, 20, 184, 'It is said that he …', 'ga-f') + bx(128, 58, 184, 'He is said to …', 'ga-f') + tx(46, 62, 'people say', 'ga-m'), 'Không cần nói ai kể: It is said that… / He is said to…')],
    'participle-clauses': () => [P(bx(8, 8, 142, 'He opened the box.') + bx(170, 8, 142, 'He saw a letter.') + ar(80, 38, 120, 54, 'ga-g') + ar(240, 38, 200, 54, 'ga-g') + bx(24, 58, 272, 'Opening the box, he saw a letter.', 'ga-f'), 'Hai câu cùng chủ ngữ gộp thành một.')],
    'cleft-sentences': () => [P('<path d="M118 2L70 62h112z" class="ga-s"/>' + bx(8, 58, 56, 'It was') + bx(70, 58, 112, 'a cleaner', 'ga-f') + bx(188, 58, 124, 'who found it'), 'Rọi đèn vào một phần của câu: It was … who / that …')],
    'contrast-linkers': () => [P(bx(8, 34, 120, 'it was raining') + ar(134, 47, 196, 47, 'ga-m ga-d') + cv(134, 42, 176, 4, 204, 18, 'ga-g') + bx(208, 8, 104, 'they played', 'ga-f') + bx(208, 58, 104, 'they stopped', 'ga-d') + tx(66, 82, 'although', 'ga-k'), 'Kết quả rẽ khác với điều người ta chờ.')],
    'verb-patterns-meaning': () => [P(two('remember', '+ -ing', '+ to', '← it happened', 'do it next →'), '-ing nhìn về việc đã làm; to nhìn tới việc sẽ làm.')],
    'inversion': () => [P(bx(40, 8, 100, 'I have') + tx(170, 26, 'never seen …', 'ga-m', 'start') + ar(70, 36, 160, 57, 'ga-g') + ar(112, 36, 126, 57, 'ga-g') + bx(8, 60, 84, 'Never', 'ga-f') + bx(98, 60, 100, 'have I', 'ga-f') + tx(206, 78, 'seen …', 'ga-m', 'start'), 'Từ phủ định lên đầu → trợ động từ đứng trước chủ ngữ, như câu hỏi.')],
    'reporting-verbs': () => [P(two('He …', 'admitted', 'promised', '+ -ing', '+ to'), 'Một động từ nói luôn ý định: admit doing, promise to do.')],
    'future-in-the-past': () => [T('fip', 'Đứng ở quá khứ nhìn về sau: was going to, would.')],
    'unreal-past': () => [P(real('We are still here.', 'It’s time we went.'), 'Dùng quá khứ nhưng nói về hiện tại không có thật.')],
    'relative-prepositions': () => [P(bx(8, 12, 118, 'the house') + ar(132, 25, 160, 25, 'ga-g') + bx(166, 12, 146, 'in which he lived', 'ga-f') + bx(8, 58, 118, 'the house') + ar(132, 71, 160, 71, 'ga-g') + bx(166, 58, 146, 'he lived in', 'ga-f'), 'Giới từ đứng trước which / whom (trang trọng) hoặc ở cuối (hằng ngày).')],
    'purpose-clauses': () => [P(bx(8, 34, 118, 'He wrote it down') + ar(132, 47, 158, 47, 'ga-g') + bx(164, 34, 148, 'so that he could …', 'ga-f') + tx(67, 82, 'what?', 'ga-m') + tx(238, 82, 'for what?', 'ga-m'), 'so that + câu · in order to + động từ · in case: phòng khi.')],
    'quantifiers-b2': () => [P([[36, '', '', 'both'], [122, '', 'ga-h', 'either'], [208, 'ga-h', 'ga-h', 'neither']].map(([x, a, b, t]) => dt(x, 40, a, 11) + dt(x + 30, 40, b, 11) + tx(x + 15, 78, t, 'ga-k')).join('') + tx(292, 44, '2', 'ga-m'), 'Hai cái: cả hai · một trong hai · không cái nào. Từ ba cái: all, any, none.')],
    'passive-advanced': () => [P(bx(8, 12, 128, 'it needs') + ar(142, 25, 170, 25, 'ga-g') + bx(176, 12, 136, 'to be cleaned', 'ga-f') + bx(8, 58, 128, 'she hates') + ar(142, 71, 170, 71, 'ga-g') + bx(176, 58, 136, 'being told', 'ga-f'), 'Bị động sau to: to be + V3; sau động từ cần -ing: being + V3.')]
  };
  const memo = {};
  EI.gArt = id => memo[id] || (memo[id] = ART[id] ? ART[id]() : []);
  /* tenses that the verb machine opens with on the page of a grammar point: [first tense, second tense, passive] */
  EI.gVerb = { 'present-simple-vs-continuous': ['ps', 'pc'], 'past-simple': ['s', 'ps'], 'past-continuous': ['c', 's'], 'past-simple-vs-continuous': ['s', 'c'], passive: ['s', 'ps', 1], 'present-perfect': ['pp', 's'], 'present-perfect-vs-past-simple': ['pp', 's'], 'will-vs-going-to': ['w', 'g'],
    'past-perfect': ['pf', 's'], 'present-perfect-continuous': ['ppc', 'pp'], 'passive-tenses': ['pp', 'w', 1], 'future-continuous-perfect': ['fc', 'fp'], 'past-perfect-continuous': ['pfc', 'pf'], 'passive-advanced': ['g', 'fp', 1] };
})();
