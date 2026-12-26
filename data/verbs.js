/* The verb machine: one short sentence in twelve tenses, positive, negative or question, active or passive.
   EI.VB, one line per verb:  base past participle -ing | object or place | Vietnamese | passive subject (Vietnamese) or - | p = one short moment, no long tenses
   EI.vbSay({ v, s, t, f, p }) → { en, short, vi, parts } ; tests: tools/test-verbs.js */
(() => {
  const V = `measure measured measured measuring | the part | đo chi tiết | the part = chi tiết
check checked checked checking | the drawing | kiểm tra bản vẽ | the drawing = bản vẽ
write wrote written writing | the report | viết báo cáo | the report = báo cáo
send sent sent sending | the email | gửi email | the email = email | p
open opened opened opening | the box | mở hộp | the box = cái hộp | p
build built built building | the castle | xây lâu đài | the castle = lâu đài
break broke broken breaking | the glass | làm vỡ cái ly | the glass = cái ly | p
find found found finding | the mistake | tìm ra lỗi | the mistake = lỗi | p
lose lost lost losing | the key | làm mất chìa khóa | the key = chìa khóa | p
fix fixed fixed fixing | the machine | sửa máy | the machine = cái máy
clean cleaned cleaned cleaning | the lens | lau ống kính | the lens = ống kính
move moved moved moving | the tables | dời mấy cái bàn | the tables = mấy cái bàn
draw drew drawn drawing | the map | vẽ bản đồ | the map = bản đồ
steal stole stolen stealing | the painting | lấy trộm bức tranh | the painting = bức tranh | p
choose chose chosen choosing | the color | chọn màu | the color = màu | p
read read read reading | the story | đọc câu chuyện | the story = câu chuyện
tell told told telling | the story | kể câu chuyện | the story = câu chuyện
sing sang sung singing | the song | hát bài hát đó | the song = bài hát
cook cooked cooked cooking | dinner | nấu bữa tối | dinner = bữa tối
eat ate eaten eating | lunch | ăn trưa | lunch = bữa trưa
pay paid paid paying | the bill | trả hóa đơn | the bill = hóa đơn | p
wash washed washed washing | the cars | rửa mấy chiếc xe | the cars = mấy chiếc xe
call called called calling | the customer | gọi cho khách | the customer = khách
learn learned learned learning | English | học tiếng Anh | -
drive drove driven driving | to work | lái xe đi làm | -
go went gone going | to the museum | đi bảo tàng | - | p
come came come coming | home | về nhà | - | p
sleep slept slept sleeping | in the office | ngủ ở văn phòng | -
swim swam swum swimming | in the river | bơi ở sông | -
run ran run running | in the park | chạy bộ trong công viên | -
wait waited waited waiting | for the bus | đợi xe buýt | -
work worked worked working | at night | làm việc ban đêm | -
speak spoke spoken speaking | to the boss | nói chuyện với sếp | -
climb climbed climbed climbing | the mountain | leo ngọn núi đó | the mountain = ngọn núi
wear wore worn wearing | a helmet | đội mũ bảo hộ | -
fly flew flown flying | to Japan | bay sang Nhật | -`;
  EI.VB = V.split('\n').map(l => { const [f, obj, vi, pas, k] = l.split('|').map(x => x.trim()), [b, past, pp, ing] = f.split(' '), [ps, pvi] = pas === '-' ? [] : pas.split('=').map(x => x.trim()); return { b, past, pp, ing, obj, vi, ps, pvi, short: k === 'p' }; });
  // subject: [English, Vietnamese, number]   1 = I, 3 = he / she / it, 0 = you / we / they
  EI.VS = [['I', 'tôi', 1], ['you', 'bạn', 0], ['he', 'anh ấy', 3], ['she', 'cô ấy', 3], ['we', 'chúng tôi', 0], ['they', 'họ', 0], ['my boss', 'sếp tôi', 3], ['two engineers', 'hai kỹ sư', 0]];
  // tense: id, name, Vietnamese name, time words [English, Vietnamese], long (no short verbs), passive possible, group
  EI.VT = [
    ['ps', 'Present simple', 'hiện tại đơn', 'every day', 'mỗi ngày', 0, 1, 'now'],
    ['pc', 'Present continuous', 'hiện tại tiếp diễn', 'right now', 'ngay lúc này', 0, 1, 'now'],
    ['pp', 'Present perfect', 'hiện tại hoàn thành', '', '', 0, 1, 'now'],
    ['ppc', 'Present perfect continuous', 'hiện tại hoàn thành tiếp diễn', 'for two hours', 'được hai tiếng rồi', 1, 0, 'now'],
    ['s', 'Past simple', 'quá khứ đơn', 'yesterday', 'hôm qua', 0, 1, 'past'],
    ['c', 'Past continuous', 'quá khứ tiếp diễn', 'when the phone rang', 'lúc điện thoại reo', 0, 1, 'past'],
    ['pf', 'Past perfect', 'quá khứ hoàn thành', 'before the meeting started', 'trước khi cuộc họp bắt đầu', 0, 1, 'past'],
    ['pfc', 'Past perfect continuous', 'quá khứ hoàn thành tiếp diễn', 'for two hours when I arrived', 'được hai tiếng khi tôi tới', 1, 0, 'past'],
    ['w', 'Will', 'tương lai với will', 'tomorrow', 'ngày mai', 0, 1, 'next'],
    ['g', 'Be going to', 'tương lai với be going to', 'this evening', 'tối nay', 0, 1, 'next'],
    ['fc', 'Future continuous', 'tương lai tiếp diễn', 'at ten tomorrow', 'lúc mười giờ sáng mai', 1, 0, 'next'],
    ['fp', 'Future perfect', 'tương lai hoàn thành', 'by Friday', 'trước thứ Sáu', 0, 1, 'next']
  ].map(a => ({ id: a[0], en: a[1], vi: a[2], time: a[3], tvi: a[4], long: a[5], pass: a[6], g: a[7] }));
  const be = n => n === 1 ? 'am' : n === 3 ? 'is' : 'are', was = n => n === 0 ? 'were' : 'was', has = n => n === 3 ? 'has' : 'have';
  const third = b => b === 'go' ? 'goes' : /(s|x|z|ch|sh|o)$/.test(b) ? b + 'es' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ies' : b + 's';
  const NT = { am: null, is: 'isn’t', are: 'aren’t', was: 'wasn’t', were: 'weren’t', has: 'hasn’t', have: 'haven’t', had: 'hadn’t', do: 'don’t', does: 'doesn’t', did: 'didn’t', will: 'won’t' };
  const LL = { am: '’m', is: '’s', are: '’re', has: '’s', have: '’ve', had: '’d', will: '’ll' };
  // the helping words and the form of the main verb
  const form = (t, v, n, p) => { const x = p ? v.pp : null; switch (t) {
    case 'ps': return p ? [[be(n)], x] : [[], null];
    case 'pc': return p ? [[be(n), 'being'], x] : [[be(n)], v.ing];
    case 'pp': return p ? [[has(n), 'been'], x] : [[has(n)], v.pp];
    case 'ppc': return [[has(n), 'been'], v.ing];
    case 's': return p ? [[was(n)], x] : [[], null];
    case 'c': return p ? [[was(n), 'being'], x] : [[was(n)], v.ing];
    case 'pf': return p ? [['had', 'been'], x] : [['had'], v.pp];
    case 'pfc': return [['had', 'been'], v.ing];
    case 'w': return p ? [['will', 'be'], x] : [['will'], v.b];
    case 'g': return p ? [[be(n), 'going', 'to', 'be'], x] : [[be(n), 'going', 'to'], v.b];
    case 'fc': return [['will', 'be'], v.ing];
    default: return p ? [['will', 'have', 'been'], x] : [['will', 'have'], v.pp]; } };
  EI.vbCan = (v, t, p) => !(t.long && (v.short || p)) && !(p && (!v.ps || !t.pass));
  EI.vbSay = o => {
    const v = o.v, t = o.t, p = !!o.p, q = o.f === '?', neg = o.f === '-';
    const plural = p && /s$/.test(v.ps) && !/(lens|glass)$/.test(v.ps), S = p ? [v.ps, v.pvi, plural ? 0 : 3] : o.s, n = S[2];
    let [aux, main] = form(t.id, v, n, p);
    if (!main) { const past = t.id === 's'; if (q || neg) { aux = [past ? 'did' : n === 3 ? 'does' : 'do']; main = v.b; } else main = past ? v.past : n === 3 ? third(v.b) : v.b; }
    const cap = x => x[0].toUpperCase() + x.slice(1), rest = p ? '' : v.obj, isPP = t.id === 'pp', time = isPP ? (q || neg ? 'yet' : '') : t.time;
    const mid = isPP && !q && !neg ? 'already' : '';
    const seq = q ? [[cap(aux[0]), 'a'], [S[0], 's'], ...aux.slice(1).map(x => [x, 'a']), [main, 'v'], [rest, ''], [time, 't']]
      : [[cap(S[0]), 's'], ...(aux.length ? [[aux[0], 'a']] : []), ...(neg ? [['not', 'n']] : []), ...(mid ? [[mid, 't']] : []), ...aux.slice(1).map(x => [x, 'a']), [main, 'v'], [rest, ''], [time, 't']];
    const parts = seq.filter(x => x[0]), end = q ? '?' : '.', en = parts.map(x => x[0]).join(' ') + end;
    // the way people say it
    let short = en; const a0 = aux[0];
    if (neg) short = NT[a0] ? en.replace(a0 + ' not', NT[a0]) : en.replace('I am not', 'I’m not');
    else if (!q && a0 && LL[a0] && /^(I|you|he|she|we|they)$/.test(S[0])) short = en.replace(' ' + a0 + ' ', LL[a0] + ' ');
    // Vietnamese
    const vv = p ? (/^(lấy trộm|làm)/.test(v.vi) ? 'bị ' : 'được ') + v.vi.replace(new RegExp('\\s*(' + (v.pvi || '-') + '|cho khách|hộp|bài hát đó|ngọn núi đó|trưa|bữa tối|vỡ cái ly|mất chìa khóa|máy)$'), m => /vỡ/.test(m) ? ' vỡ' : /mất/.test(m) ? ' mất' : '').replace(/ cho$/, '') : v.vi;
    const T = t.tvi, s = S[1], id = t.id, no = neg ? 'không ' : '';
    let vi = { ps: `${s} ${no}${vv} ${T}`, pc: `${T} ${s} ${no}đang ${vv}`.replace('không đang', 'không'), pp: neg ? `${s} chưa ${vv}` : `${s} đã ${vv} rồi`, ppc: neg ? `${s} chưa ${vv} được hai tiếng` : `${s} đã ${vv} ${T}`,
      s: `${T} ${s} ${neg ? 'không' : 'đã'} ${vv}`, c: `${T}, ${s} ${neg ? 'không' : 'đang'} ${vv}`, pf: neg ? `${T}, ${s} vẫn chưa ${vv}` : `${T}, ${s} đã ${vv} rồi`, pfc: neg ? `khi tôi tới, ${s} chưa ${vv} được hai tiếng` : `${s} đã ${vv} ${T}`,
      w: `${T} ${s} sẽ ${no}${vv}`, g: `${T} ${s} ${neg ? 'không định' : 'định'} ${vv}`, fc: `${T}, ${s} sẽ ${no}đang ${vv}`.replace('không đang', 'không'), fp: neg ? `tới thứ Sáu thì ${s} vẫn chưa ${vv}` : `tới thứ Sáu thì ${s} đã ${vv} rồi` }[id];
    if (p && id === 'g') vi = `${T} ${s} ${neg ? 'sẽ không' : 'sắp'} ${vv}`;
    if (q) vi = id === 'pp' ? `${s} đã ${vv} chưa` : id === 'pf' || id === 'fp' ? vi.replace(/ rồi$/, '') + ' chưa' : vi + (id === 'ps' ? ' không' : ' phải không');
    return { en, short, vi: cap(vi) + (q ? '?' : '.'), parts, end, aux, main };
  };
})();
