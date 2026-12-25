/* English Improve — interface. Labels in English, learning explanations in Vietnamese. */
(function () {
'use strict';
const EI = window.EI, A = {}, $ = s => document.querySelector(s);
let runs = new Map();   // story practice: every item of the current part is open at once (sig -> item state)
let S, run = null, sh = null, viOpen = false, openVi = new Set(), toastT = 0, lp = { t: 0, fired: false };
let vmOpen = new Set(), lastLv = null;   // word list: words whose Vietnamese meaning is open (this visit only); the level last shown
/* one button that stays in the same place: the meaning opens beside it, the same button closes it */
const viT = (open, vi, a, w) => '<div class="vit"><button class="btn small' + (open ? ' on' : '') + '" data-a="' + a + '"' + (w ? ' data-w="' + esc(w) + '"' : '') + ' aria-pressed="' + open + '">' + ic(open ? 'eyeoff' : 'eye') + (open ? 'Hide meaning' : 'Show meaning') + '</button>' + (open ? '<b class="vim">' + esc(vi) + '</b>' : '') + '</div>';
// a word's example sentence with a listen button; its Vietnamese translation shows together with the word's meaning (Show meaning)
const exQ = (e, open) => '<p class="exq">' + mark(e.exPlain, e.exSurf) + ' <button class="btn icon ghost" data-a="say" data-t="' + esc(e.exPlain) + '" aria-label="Hear the example">' + ic('phones') + '</button></p>' + (open && e.exVi ? '<p class="viline exvi">' + esc(e.exVi) + '</p>' : '');
// a word's picture (data/pics.js): a row of small drawings from img/w/, on a light tile in both themes; decorative for screen readers, the definition says the same
const picH = e => {
  const s = !EI.inlined && EI.PIC[e.w]; if (!s) return '';
  return '<p class="pic" aria-hidden="true">' + s.split('|').map(t => {
    if (t[0] === '"') return '<b>' + esc(t.slice(1)) + '</b>';
    const m = { '+': 'big', '-': 'sm', '~': 'fade' }[t[0]] || (t.startsWith('t-') ? 'tech' : ''), f = /^[+~-]/.test(t) ? t.slice(1) : t;
    return '<img' + (m ? ' class="' + m + '"' : '') + ' src="img/w/' + f + '.svg?v=' + EI.picV + '" alt="" loading="lazy" decoding="async">';
  }).join('') + '</p>';
};
const P = { on: false, i: 0, seq: 0, rid: null };                 // reading player
const rec = { mr: null, chunks: [], url: null, on: false, err: '' }; // speak-along recorder (memory only)
const LV = ['A2', 'B1', 'B2', 'C1'];
const CAR = 'CAREER';   // Career: readings and metrology words for work and job interviews (v0.13), outside the A2–C1 levels
const lvName = l => l === CAR ? 'Career' : l;
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ICON = {
  phones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  play: '<path d="M8 5l11 7-11 7z"/>', pause: '<path d="M8 5v14M16 5v14"/>',
  prev: '<path d="M18 6l-8 6 8 6zM7 6v12"/>', next: '<path d="M6 6l8 6-8 6zM17 6v12"/>',
  again: '<path d="M4 4v6h6"/><path d="M4.5 10a8 8 0 1 1-.5 4"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A9.7 9.7 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.3 6.3C3.6 8.1 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 5.7-1.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 12l5 5 9-10"/>', back: '<path d="M15 5l-7 7 7 7"/>', fwd: '<path d="M9 5l7 7-7 7"/>',
  gear: '<path d="M4 6h8M18 6h2M4 12h2M12 12h8M4 18h10M20 18h0"/><circle cx="15" cy="6" r="2.2"/><circle cx="9" cy="12" r="2.2"/><circle cx="17" cy="18" r="2.2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  today: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>',
  vocab: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
  grammar: '<path d="M4 6h16M4 12h10M4 18h7"/><path d="M16 16l2 2 4-5"/>',
  reading: '<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>',
  progress: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  career: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>'
};
const ic = n => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICON[n] + '</svg>';
const NAV = [['today', 'Today'], ['vocab', 'Vocabulary'], ['grammar', 'Grammar'], ['reading', 'Reading'], ['career', 'Career'], ['progress', 'Progress']];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s).toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
const toast = m => { clearTimeout(toastT); let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); } t.textContent = m; toastT = setTimeout(() => t.remove(), 2600); };
const mark = (plain, surf) => { const i = plain.indexOf(surf); return i < 0 ? esc(plain) : esc(plain.slice(0, i)) + '<b>' + esc(surf) + '</b>' + esc(plain.slice(i + surf.length)); };
const camb = w => 'https://dictionary.cambridge.org/dictionary/english/' + encodeURIComponent(EI.hw(w).toLowerCase().replace(/ /g, '-'));
/* Cambridge does not allow its pages inside another site, so it opens in a small separate window (a normal tab on phones) */
const cambA = (w, t) => '<a href="' + camb(w) + '" target="_blank" rel="noopener" data-a="camPop" data-w="' + esc(w) + '">' + (t || 'Cambridge Dictionary') + '</a>';

/* ================= back / forward (browser history: the arrows, the browser buttons and the phone’s back gesture all work) ================= */
let NAVI = 0, NAVMAX = 0;
function snap() { const c = S.cur, L = c.v === 'reading' && c.rid && S.lessons[c.rid]; return { cur: JSON.parse(JSON.stringify(c)), stage: L ? L.stage : null }; }
function pushNav() { try { NAVI++; NAVMAX = NAVI; history.pushState({ ei: snap(), i: NAVI }, ''); } catch (e) {} paintNav(); }
function paintNav() { document.querySelectorAll('[data-a="navBack"]').forEach(b => { b.disabled = NAVI <= 0; }); document.querySelectorAll('[data-a="navFwd"]').forEach(b => { b.disabled = NAVI >= NAVMAX; }); }
const navHTML = () => '<span class="navarrows"><button class="btn icon ghost" data-a="navBack" aria-label="Go back"' + (NAVI <= 0 ? ' disabled' : '') + '>' + ic('back') + '</button><button class="btn icon ghost" data-a="navFwd" aria-label="Go forward"' + (NAVI >= NAVMAX ? ' disabled' : '') + '>' + ic('fwd') + '</button></span>';
window.addEventListener('popstate', e => {
  const st = e.state && e.state.ei; if (!st || !S) return;
  NAVI = e.state.i || 0; NAVMAX = Math.max(NAVMAX, NAVI);
  EI.audio.stop(); P.on = false; closeSheet(); run = null; runs.clear(); viOpen = false; openVi = new Set();
  const same = S.cur.v === st.cur.v, l0 = $('.list'), lt = l0 ? l0.scrollTop : 0;
  S.cur = st.cur; const L = S.cur.v === 'reading' && S.cur.rid && S.lessons[S.cur.rid];
  if (L && st.stage) { let g = st.stage; if (['practice', 'write', 'done'].includes(g)) g = L.pst || g; if (g === 'predict' && L.guess != null) g = 'learn'; L.stage = g; }
  EI.save(); render(); const m = $('#main'); if (m && !(L && L.stage === 'read' && L.scroll)) m.scrollTop = 0;
  const l2 = $('.list'); if (same && l2) l2.scrollTop = lt;
});

/* ================= shell ================= */
function applyTheme() {
  const st = S.settings, root = document.documentElement;
  if (st.theme === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', st.theme);
  root.style.setProperty('--fs', st.fs);
}
function go(cur) {   // same section (a word, a lesson or a story picked from the list): the list stays where it was
  const same = S.cur && S.cur.v === cur.v, l0 = $('.list'), lt = l0 ? l0.scrollTop : 0;
  EI.audio.stop(); P.on = false; closeSheet(); keyCap = null; S.cur = cur; run = null; runs.clear(); viOpen = false; openVi = new Set();
  EI.save(); render(); const m = $('#main'); if (m) m.scrollTop = 0; const l2 = $('.list'); if (same && l2) l2.scrollTop = lt; pushNav();
}
function keep() { /* re-render without losing the scroll position (show/hide meaning, Known…) */
  const m = $('#main'), l = $('.list'), mt = m ? m.scrollTop : 0, lt = l ? l.scrollTop : 0;
  render(); const m2 = $('#main'), l2 = $('.list'); if (m2) m2.scrollTop = mt; if (l2) l2.scrollTop = lt;
}
function render() {
  document.querySelectorAll('.qcard[data-q] [data-ans]').forEach(x => { const r = runs.get(x.closest('.qcard').dataset.q); if (r && !r.done && !x.disabled) r.val = x.value; });
  document.querySelectorAll('.qcard[data-q] [data-cz]').forEach(x => { const r = runs.get(x.closest('.qcard').dataset.q); if (r && !r.done) r.fill[+x.dataset.cz] = x.value; });
  const c = S.cur, v = c.v;
  applyTheme();
  const sec = v === 'reading' && c.level === CAR ? 'career' : { review: 'today', scan: 'vocab', listen: 'reading' }[v] || v;
  const noList = v === 'review' || v === 'scan' || v === 'listen';
  const detail = !((v === 'vocab' && !c.w) || (v === 'grammar' && !c.gid) || (v === 'reading' && !c.rid && !c.tid));
  const focus = v === 'reading' && c.rid && c.focus;
  const canBack = (v === 'vocab' && c.w) || (v === 'grammar' && c.gid) || (v === 'reading' && (c.rid || c.tid)) || v === 'listen' || v === 'scan' || v === 'settings' || v === 'info';
  $('#app').innerHTML =
    '<div class="shell s-' + sec + (noList ? ' no-list' : '') + (detail ? ' detail' : '') + (focus ? ' focus' : '') + '">' +
    '<header class="topbar">' + (canBack ? '<button class="btn ghost small" data-a="back" aria-label="Up to the list">List</button>' : '') +
      '<div class="brand">English <span>Improve</span></div>' + navHTML() +
      '<button class="btn icon ghost" data-a="go" data-v="settings" aria-label="Settings">' + ic('gear') + '</button>' +
      '<button class="btn icon ghost" data-a="go" data-v="info" aria-label="Info">' + ic('info') + '</button><span class="ver" title="Version of the app">' + EI.VERSION + '</span></header>' +
    '<nav class="rail" aria-label="Main menu"><div class="brand">English <span>Improve</span></div>' +
      NAV.map(([k, t]) => '<button class="nav' + (sec === k ? ' on' : '') + '" data-a="go" data-v="' + k + '">' + ic(k) + t + '</button>').join('') +
      '<div class="grow"></div>' +
      '<button class="nav' + (v === 'settings' ? ' on' : '') + '" data-a="go" data-v="settings">' + ic('gear') + 'Settings</button>' +
      '<button class="nav' + (v === 'info' ? ' on' : '') + '" data-a="go" data-v="info">' + ic('info') + 'Info<span class="ver">' + EI.VERSION + '</span></button></nav>' +
    '<aside class="list" aria-label="List">' + (noList ? '' : '<div class="lbar desk-only">' + navHTML() + '</div>' + listHTML()) + '</aside>' +
    '<main class="main" id="main">' + (noList ? '<div class="lbar mbar desk-only">' + navHTML() + '</div>' : '') + mainHTML() + '</main>' +
    '<nav class="tabs" aria-label="Main menu">' + NAV.map(([k, t]) => '<button class="tab' + (sec === k ? ' on' : '') + '" data-a="go" data-v="' + k + '">' + ic(k) + t + '</button>').join('') + '</nav></div>';
  const L = v === 'reading' && c.rid && S.lessons[c.rid];
  if (L && L.stage === 'read') { const m = $('#main'); if (L.scroll) m.scrollTop = L.scroll; m.onscroll = () => { L.scroll = m.scrollTop; }; paintPlayer(); if (sh) drawSheet(); }
  if (v === 'listen') paintListen();
  const inp = $('#ans'); if (inp && !inp.disabled && !matchMedia('(max-width:820px)').matches) inp.focus();
}
function listHTML() {
  const v = S.cur.v;
  if (v === 'vocab') return lVocab();
  if (v === 'grammar') return lGrammar();
  if (v === 'reading') return lReading();
  const jump = (id, t) => '<button class="li" data-a="jump" data-id="' + id + '"><span class="t">' + t + '</span></button>';
  if (v === 'today') {
    return '<p class="eyebrow">Last three weeks</p>' + calHTML(21); }
  if (v === 'progress') return [['p-week', 'This week'], ['p-score', 'Practice scores'], ['p-cover', 'Coverage'], ['p-mem', 'Memory'], ['p-cal', 'Study days'], ['p-err', 'Mistakes'], ['p-facts', 'Fact collection'], ['p-mine', 'My words'], ['p-sent', 'My sentences']].map(x => jump(x[0], x[1])).join('');
  if (v === 'settings') return [['s-look', 'Display'], ['s-study', 'Study'], ['s-audio', 'Audio'], ['s-topics', 'Topic mix'], ...(EI.sync.available() ? [['s-sync', 'Sync']] : []), ['s-data', 'Backup']].map(x => jump(x[0], x[1])).join('');
  if (v === 'info') return [['i-how', 'How to use'], ['i-srs', 'How review works'], ['i-data', 'Data sources'], ['i-src', 'Sources for each story'], ['i-audio', 'Audio'], ['i-missing', 'Not available yet']].map(x => jump(x[0], x[1])).join('');
  return '';
}
function mainHTML() {
  const c = S.cur;
  switch (c.v) {
    case 'today': return vToday();
    case 'review': return vReview();
    case 'vocab': return c.w && EI.W[c.w] ? vWord(EI.W[c.w]) : page('<div class="ph"><h1>Vocabulary</h1></div><p class="vi">Chọn một từ ở cột bên trái để xem chi tiết.</p>');
    case 'scan': return vScan();
    case 'listen': return vListen();
    case 'grammar': return c.gid && EI.gById(c.gid) ? vGram(EI.gById(c.gid)) : page('<div class="ph"><h1>Grammar</h1></div><p class="vi">Chọn một chủ điểm ở cột bên trái. Mỗi bài xong trong một lần ngồi.</p>');
    case 'reading': return c.rid && EI.rById(c.rid) ? vLesson(EI.rById(c.rid)) : c.level === TRAIL ? (EI.tById(c.tid) ? vTrail(EI.tById(c.tid)) : page('<div class="ph"><h1>Story trails</h1></div><p class="vi">' + TRAILVI + ' Chọn một mạch ở cột bên trái.</p>' + (t => t ? '<div><button class="btn primary" data-a="trail" data-id="' + t.id + '">' + (EI.trailDone(t) ? 'Continue: ' : 'An easy one to start: ') + esc(t.title) + '</button></div>' : '')(EI.curTrail() || EI.tById('animals')))) : c.level === CAR ? page('<div class="ph"><h1>Career</h1></div><p class="vi">Bài đọc cho công việc đo lường và phỏng vấn: giới thiệu bản thân, chương trình CMM, GD&amp;T, FAI, Gage R&amp;R, Cp/Cpk/SPC, đo 2D và quang học, phỏng vấn, giao tiếp với khách hàng. Mỗi bài có từ vựng đo lường mới. Chọn một bài ở cột bên trái.</p>') : page('<div class="ph"><h1>Reading</h1></div><p class="vi">Chọn cấp độ, rồi chọn một câu chuyện. Không khóa thứ tự — đọc bài nào bạn thấy tò mò.</p>');
    case 'progress': return vProgress();
    case 'settings': return vSettings();
    case 'info': return vInfo();
  }
  return '';
}
const page = h => '<div class="page">' + h + '</div>';

/* ================= Today ================= */
function calHTML(n) {
  const t = EI.today(), D = S.days, first = t - n + 1, pad = (EI.dayDate(first).getDay() + 6) % 7; let h = '<div class="cal" aria-label="Study days">';
  for (let i = 0; i < pad; i++) h += '<span></span>';
  for (let d = first; d <= t; d++) { const a = D[d] && (D[d].r || D[d].l || D[d].t > 60); h += '<i class="' + (a ? 's' : '') + (d === t ? ' t' : '') + '">' + EI.dayDate(d).getDate() + '</i>'; }
  return h + '</div>';
}
function vToday() {
  const p = EI.plan(), st = EI.streak(), ls = p.lesson, t = EI.today();
  const inMem = Object.values(S.words).filter(r => r.s === 'srs').length;
  const lastX = S.lastExport == null ? S.created : S.lastExport, needBackup = Object.keys(S.lessons).length && t - lastX >= 14 && !EI.sync.on();   // with sync on, the online copy covers this; the file stays optional
  const sc = Object.values(S.scores), avg = sc.length ? Math.round(sc.reduce((a, x) => a + x.last, 0) / sc.length) : null;
  let h = '<div class="ph"><h1>' + new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + '</h1></div>';
  h += '<section class="card"><h2>' + (ls ? (ls.kind === 'reading' ? (ls.again ? 'Read again' : ls.resume ? 'Continue your story' : 'Today’s story') : 'Today’s grammar') : 'Nothing new to study') + '</h2>';
  if (ls) h += '<p class="def">' + esc(ls.title) + '</p>' + (ls.kind === 'reading' ? '<p class="vi">Learn words → Read &amp; listen → Grammar in this story → Practice (có chấm điểm). ' + (ls.again ? 'Đây là bài có điểm thấp nhất của bạn; đọc lại và làm lại phần Practice.' : 'Thoát giữa chừng vẫn được lưu đúng bước.') + '</p>' : '');
  else h += '<p class="vi">Bạn đã học hết nội dung hiện có. Lô bài mới sẽ được thêm sau — xem Info.</p>';
  h += '<p class="vi">' + (p.dueAll ? '<b>' + p.dueAll + ' từ đến hạn ôn.</b> Chúng được hỏi ở cuối bài đọc (Quick recall), hoặc bấm Review now để ôn ngay (' + p.rev.length + ' mục).' : 'Hôm nay không có từ nào đến hạn ôn.') + '</p>';
  h += '<div class="rowg">' + (ls ? '<button class="btn primary" data-a="start">' + ic('play') + 'Start</button>' : '') + (p.rev.length ? '<button class="btn" data-a="review">Review now (' + p.rev.length + ')</button>' : '') +
    '<button class="btn" data-a="go" data-v="reading">Choose another story</button></div></section>';
  const ct = EI.curTrail(), cn = ct && EI.trailNext(ct);
  if (ct && !(ls && ls.resume)) h += '<section class="card"><p class="eyebrow">Your story trail · ' + EI.trailDone(ct) + ' of ' + ct.S.length + ' read</p><h3>' + esc(ct.title) + ': ' + esc(ct.q) + '</h3><div class="rowg"><button class="btn" data-a="openR" data-id="' + cn.id + '" data-tr="' + ct.id + '">Next: ' + esc(cn.title) + '</button><button class="btn ghost" data-a="trail" data-id="' + ct.id + '">See the trail</button></div></section>';
  if (ls && ls.kind === 'reading' && !ls.resume && !ls.again) {   // two more stories to choose from, on other topics when there are any
    const rs = EI.nextReadings(), a = rs[0], b = rs.find(r => r.topic !== a.topic) || rs[1], c = rs.find(r => r !== a && r !== b && (!b || r.topic !== b.topic) && r.topic !== a.topic) || rs.find(r => r !== a && r !== b);
    const row = r => '<div class="pick"><button class="li" data-a="openR" data-id="' + r.id + '"><span class="t">' + esc(r.title) + '</span><span class="m"><span>' + EI.TOPICS[r.topic] + '</span><span>' + esc(r.era) + '</span></span><span class="vi small">' + esc(r.predict.q) + '</span></button><button class="btn ghost small" data-a="known" data-id="' + r.id + '">Biết rồi</button></div>';
    h += '<section class="card"><h3>Or choose another one</h3><p class="vi">Chuyện nào bạn đã biết thì bấm “Biết rồi” để bỏ khỏi danh sách gợi ý.</p>' + [b, c].filter(Boolean).map(row).join('') + '<div><button class="btn ghost small" data-a="known" data-id="' + a.id + '">Tôi cũng biết “' + esc(a.title) + '” rồi</button></div></section>';
  }
  h += '<section class="stats"><div class="stat"><b>' + st.n + '</b><span>days in a row</span></div><div class="stat"><b>' + Object.keys(S.lessons).filter(EI.lessonDone).length + ' / ' + EI.R.length + '</b><span>stories finished</span></div><div class="stat"><b>' + (avg == null ? '–' : avg + '%') + '</b><span>average practice score</span></div><div class="stat"><b>' + inMem + '</b><span>words in your memory plan</span></div></section>';
  if (!st.today && st.total) h += '<p class="vi">Nghỉ một vài ngày không sao cả: không có gì bị trừ. Các từ đến hạn chỉ chờ bạn và được chia nhỏ ra mỗi ngày.</p>';
  if (needBackup) h += '<section class="card"><h3>Back up your progress</h3><p class="vi">Đã ' + (t - lastX) + ' ngày bạn chưa xuất file sao lưu. Tiến độ chỉ nằm trong trình duyệt này.</p><div class="rowg"><button class="btn" data-a="export">Export progress</button></div></section>';
  return page(h);
}
A.start = () => { const ls = EI.plan().lesson; if (ls) openLesson(ls); };
A.startLesson = A.start;
A.review = () => { const p = EI.plan(); if (p.rev.length) go({ v: 'review', q: p.rev, i: 0 }); };
function openLesson(ls) { if (ls.kind === 'reading') { const r = EI.rById(ls.id), L = S.lessons[r.id]; if (ls.again && L) { L.stage = 'read'; L.scroll = 0; } go({ v: 'reading', level: r.level, rid: r.id }); } else go({ v: 'grammar', gid: ls.id }); }

/* ================= item runner (shared by story practice, grammar, review) ================= */
function startItem(it, ctx, sig) {
  run = { it, ctx, sig, done: false, res: null, hint: 0, val: '' };
  if (it.t === 'mc') run.ord = it.fixed || it.o[0] === 'True' ? it.o.map((_, i) => i) : shuffle(it.o.map((_, i) => i));
  if (it.t === 'cloze') run.fill = {};   // from v0.10.5 the gaps are typed from memory (first letter given), no word box
  if (it.t === 'order') { run.words = it.a.replace(/[.?!]$/, '').split(' '); run.end = (it.a.match(/[.?!]$/) || [''])[0]; do { run.pool = shuffle(run.words.map((_, i) => i)); } while (run.words.length > 2 && run.pool.every((x, i) => x === i)); run.sel = []; }
  if (it.t === 'fix') { run.fx = {}; run.wt = 0; run.at = -1; }
  if (it.t === 'chat') { run.cv = it.turns.map(t => shuffle(t.o.map((_, i) => i))); run.cp = it.turns.map(() => []); run.ct = 0; }
  if (it.t === 'seq') { run.so = shuffle(it.ev.map((_, i) => i)); if (run.so.every((x, i) => x === i)) run.so.reverse(); run.sq = 0; run.bad = 0; run.sw = -1; }
  if (it.t === 'match') { run.right = shuffle(it.pairs.map((_, i) => i)); run.pick = {}; }
  return run;
}
const ctxAll = () => run.ctx.kind === 'gram';   // grammar lessons explain every option; elsewhere only the right one and the one you chose
function itemHTML() {
  const it = run.it, dis = run.done ? ' disabled' : '';
  const A1 = run.multi ? ' data-ans' : ' id="ans" data-ans';
  let h = '<div class="qcard" data-q="' + esc(run.sig || '') + '">' + (it.head ? '<p class="eyebrow">' + esc(it.head) + '</p>' : '');
  if (it.vi) h += '<p class="vi">' + esc(it.vi) + '</p>';
  const listen = it.audio || it.t === 'dict' ? '<div class="rowg"><button class="btn icon" data-a="hear" aria-label="Play the sentence">' + ic('phones') + '</button></div>' : '';
  if (it.t === 'mc') {
    h += '<p class="qtext">' + (it.mark ? mark(it.q, it.mark) : esc(it.q)) + '</p>' + (it.sub ? '<p>' + esc(it.sub) + '</p>' : '') + '<div class="opts">' +
      run.ord.map(i => { const o = it.o[i], txt = Array.isArray(o) ? o[0] : o, why = Array.isArray(o) ? o[1] : '';
        return '<button class="btn opt' + (run.done ? (i === it.a ? ' right' : i === run.pick ? ' wrong' : '') : '') + '" data-a="pick" data-i="' + i + '"><span>' + esc(txt) + (run.done && why && (i === it.a || i === run.pick || ctxAll()) ? '<small>' + esc(why) + '</small>' : '') + '</span></button>'; }).join('') + '</div>';
  } else if (it.t === 'gap') {
    h += listen + '<p class="qtext">' + esc(it.q) + '</p>' + (run.hint ? '<p class="small muted">Hint: ' + esc(hintOf(it)) + '</p>' : '') +
      '<div class="rowg"><input type="text"' + A1 + ' style="flex:1;min-width:9rem" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(run.val) + '"' + dis + '>' +
      (run.done ? '' : '<button class="btn primary" data-a="check">Check</button>' + (run.hint ? '' : '<button class="btn" data-a="hint">Hint</button>')) + '</div>';
  } else if (it.t === 'dict') {
    h += (EI.audio.ok ? listen + '<p>Listen and type the sentence.</p><textarea' + A1 + dis + '>' + esc(run.val) + '</textarea>' + (run.done ? '' : '<div class="rowg"><button class="btn primary" data-a="check">Check</button></div>')
      : '<p class="vi">Thiết bị này không có giọng đọc, nên câu nghe chép được bỏ qua.</p>' + (run.done ? '' : '<button class="btn" data-a="skipItem">Continue</button>'));
  } else if (it.t === 'order') {
    h += '<p>' + esc(it.q || 'Put the words in the right order.') + '</p><div class="chips ans">' + run.sel.map((i, k) => '<button class="wchip" data-a="unsel" data-k="' + k + '">' + esc(run.words[i]) + '</button>').join('') + '</div>' +
      '<div class="chips">' + run.pool.filter(i => !run.sel.includes(i)).map(i => '<button class="wchip" data-a="sel" data-i="' + i + '">' + esc(run.words[i]) + '</button>').join('') + '</div>' +
      (run.done ? '' : '<div class="rowg"><button class="btn primary" data-a="check">Check</button></div>');
  } else if (it.t === 'error') {
    h += (it.audio ? listen : '') + '<p>' + esc(it.head2 || 'One word in this sentence is wrong. Tap it.') + '</p><p>' + it.q.split(' ').map((w, i) => {
      const hit = norm(w) === norm(it.wrong); return '<button class="etok' + (run.done ? (hit ? ' right' : i === run.pick ? ' wrong' : '') : '') + '" data-a="tapErr" data-i="' + i + '">' + esc(w) + '</button>'; }).join(' ') + '</p>';
  } else if (it.t === 'match') {
    h += '<p>' + esc(it.q || 'Match each word with its meaning.') + '</p>' + it.pairs.map((p, i) => '<div class="mrow"><b>' + esc(p[0]) + '</b><select data-m="' + i + '"' + dis + '><option value="">choose…</option>' +
      run.right.map(j => '<option value="' + j + '"' + (run.pick[i] === j ? ' selected' : '') + '>' + esc(it.pairs[j][1]) + '</option>').join('') + '</select></div>').join('') +
      (run.done ? '' : '<div class="rowg"><button class="btn primary" data-a="check">Check</button></div>');
  } else if (it.t === 'cloze') {
    const bl = it.chunk.blanks;
    h += '<p>Type the missing words. <span class="vi">Đã cho chữ cái đầu. Đúng từ nhưng sai dạng (chia động từ, số nhiều…) được nửa điểm.</span></p><p class="qtext cz">' + it.chunk.sents.map(si => run.ctx.r.S[si].tk.map((t, j) => {
      const k = bl.findIndex(b => b.si === si && b.j === j); if (k < 0) return esc(t.t);
      if (run.done) { const g = run.grade[k]; return '<span class="blank ' + (g === 1 ? 'right' : g ? 'half' : 'wrong') + '">' + esc(bl[k].surf) + '</span>' + (g === 1 ? '' : ' <s class="small">' + esc(run.fill[k] || '—') + '</s>'); }
      const sz = Math.max(4, bl[k].surf.length + 1);
      return '<input class="czin" data-cz="' + k + '" size="' + sz + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap ' + (k + 1) + ', starts with ' + esc(bl[k].surf[0]) + '" placeholder="' + esc(bl[k].surf[0]) + '…" value="' + esc(run.fill[k] || '') + '">'; }).join('')).join(' ') + '</p>';
    if (!run.done) h += '<div class="rowg"><button class="btn primary" data-a="check">Check</button></div>';
  } else if (it.t === 'fix') h += fixHTML(it);
  else if (it.t === 'chat') h += chatHTML(it);
  else if (it.t === 'seq') {
    h += '<ol class="seq">' + it.ev.map((x, i) => i < run.sq || run.done ? '<li>' + esc(x) + '</li>' : '').join('') + '</ol>' +
      (run.done ? '' : '<div class="opts">' + run.so.filter(i => i >= run.sq).map(i => '<button class="btn opt' + (run.sw === i ? ' wrong' : '') + '" data-a="seqTap" data-i="' + i + '">' + esc(it.ev[i]) + '</button>').join('') + '</div>');
  } else if (it.t === 'write') {
    h += '<p class="qtext">' + esc(it.q) + '</p><textarea' + A1 + (run.shown ? ' disabled' : '') + '>' + esc(run.val) + '</textarea>';
    if (!run.shown) h += '<div class="rowg"><button class="btn primary" data-a="showModel">Compare with a model</button></div>';
    else if (!run.done) h += '<div class="fb"><p class="small muted">Model</p><blockquote>' + esc(it.model) + '</blockquote>' + (it.why ? '<p class="vi">' + esc(it.why) + '</p>' : '') +
      '<p class="vi">Tự so với câu mẫu (không chấm điểm):</p><div class="rowg"><button class="btn primary" data-a="self" data-r="ok">' + esc(it.okLabel || 'I used it correctly') + '</button><button class="btn" data-a="self" data-r="' + (it.self ? 'hint' : 'bad') + '">' + esc(it.badLabel || 'I was not sure') + '</button></div></div>';
  }
  if (run.done) h += fbHTML();
  return h + '</div>';
}
/* find-and-fix: a text whose words can all be tapped; a mistake opens three choices for the right word */
function fixHTML(it) {
  const n = it.bad.length, got = Object.keys(run.fx).length; let k = -1;
  const words = s => s.split(/(\s+)/).map(w => /\S/.test(w) ? (run.done ? esc(w) : '<span class="fxw" data-a="fxTap">' + esc(w) + '</span>') : w).join('');
  const body = it.ps.map(ps => '<p>' + ps.map(x => {
    if (typeof x === 'string') return words(x);
    const i = ++k, f = run.fx[i];
    return f ? '<span class="fxd ' + (f.ok ? 'ok' : f.shown ? 'sh' : 'bad') + '"><s>' + esc(x.w) + '</s> <b>' + esc(x.r) + '</b></span>'
      : run.at === i ? '<mark class="fxo">' + esc(x.w) + '</mark>' : x.w.split(' ').map(w => '<span class="fxw" data-a="fxTap" data-m="' + i + '">' + esc(w) + '</span>').join(' ');
  }).join('') + '</p>').join('');
  const cur = run.at >= 0 ? it.bad[run.at] : null, last = run.last != null ? it.bad[run.last] : null;
  return (it.subj ? '<div class="mail"><p class="small muted">From: <b>' + esc(it.who) + '</b><br>Subject: <b>' + esc(it.subj) + '</b></p>' : '<div class="mail plain">') + '<div class="fxt">' + body + '</div></div>' +
    (run.done ? '' : '<p class="small muted" role="status"><b>' + got + ' / ' + n + '</b> found' + (run.wt ? ' · ' + run.wt + ' tap' + (run.wt > 1 ? 's' : '') + ' on correct words' : '') + '</p>') +
    (cur && !run.done ? '<div class="fxq"><p>“' + esc(cur.w) + '” is wrong. Which one is right?</p><div class="rowg">' + run.fo.map(o => '<button class="btn" data-a="fxPick" data-o="' + esc(o) + '">' + esc(o) + '</button>').join('') + '</div></div>'
      : last && !run.done ? '<p class="vi fxy">' + esc(last.w) + ' → <b>' + esc(last.r) + '</b>: ' + esc(last.y) + '</p>' : '') +
    (run.done || cur ? '' : '<div><button class="btn small" data-a="fxShow">Show me one</button></div>') +
    (run.done ? '<ul class="fxl">' + it.bad.map((x, i) => '<li><span class="' + (run.fx[i].ok ? 'ok' : 'bad') + '">' + (run.fx[i].ok ? '✓' : '✗') + '</span> <s>' + esc(x.w) + '</s> → <b>' + esc(x.r) + '</b><br><span class="small vi">' + esc(x.y) + '</span></li>').join('') + '</ul>' : '');
}
A.fxTap = d => {
  if (run.done || run.at >= 0) return;
  if (d.m == null) { run.wt++; run.last = null; toast('This word is correct. Look again.'); render(); return; }
  run.at = +d.m; const x = run.it.bad[run.at]; run.fo = shuffle([x.r, ...x.d]); render();
};
const fxEnd = () => { run.last = run.at >= 0 ? run.at : run.last; run.at = -1; const it = run.it, n = it.bad.length; EI.save();
  if (Object.keys(run.fx).length < n) { render(); return; }
  const ok = it.bad.filter((_, i) => run.fx[i].ok).length; run.pts = [Math.max(0, ok - Math.max(0, run.wt - 3) * 0.25), n]; run.title = ok + ' of ' + n + ' fixed'; finish(ok === n ? 'ok' : ok * 2 >= n ? 'hint' : 'bad'); };
A.fxPick = d => { const x = run.it.bad[run.at]; run.fx[run.at] = { ok: d.o === x.r ? 1 : 0 }; fxEnd(); };
A.fxShow = () => { const i = run.it.bad.findIndex((_, k) => !run.fx[k]); run.fx[i] = { shown: 1 }; run.last = i; fxEnd(); };
/* a short chat: the first choice of each turn is scored, a weak reply is explained and can be changed */
function chatHTML(it) {
  const me = t => '<div class="bub me">' + esc(t) + '</div>', you = t => '<div class="bub">' + esc(t) + '</div>'; let h = '<div class="chat"><p class="small muted">' + esc(it.who) + '</p>';
  it.turns.forEach((t, i) => {
    if (i > run.ct && !run.done) return;
    h += you(t.m); if (i < run.ct || run.done) { h += me(t.o[t.a][0]); return; }
    const p = run.cp[i];
    h += '</div>' + (p.length ? '<p class="vi">' + esc(t.o[p[p.length - 1]][1]) + '</p>' : '<p class="small muted">Choose your reply:</p>') +
      '<div class="opts">' + run.cv[i].map(j => '<button class="btn opt' + (p.includes(j) ? ' wrong' : '') + '" data-a="chatPick" data-j="' + j + '"' + (p.includes(j) ? ' disabled' : '') + '>' + esc(t.o[j][0]) + '</button>').join('') + '</div><div>';
  });
  if (run.done && it.end) h += you(it.end);
  return h + '</div>';
}
A.chatPick = d => {
  if (run.done) return; const it = run.it, i = run.ct, t = it.turns[i], j = +d.j;
  if (j !== t.a) { run.cp[i].push(j); render(); return; }
  run.ct++; if (run.ct < it.turns.length) { render(); return; }
  const ok = run.cp.filter(p => !p.length).length, n = it.turns.length; run.pts = [ok, n]; run.title = ok + ' of ' + n + ' right the first time';
  finish(ok === n ? 'ok' : ok ? 'hint' : 'bad');
};
A.seqTap = d => {
  if (run.done) return; const i = +d.i, n = run.it.ev.length;
  if (i !== run.sq) { run.bad++; run.sw = i; toast('Not yet: something else happened before this.'); render(); return; }
  run.sq++; run.sw = -1; if (run.sq === n - 1) run.sq = n;   // the last one places itself
  if (run.sq < n) { render(); return; }
  run.pts = [Math.max(0, 2 - run.bad * 0.5), 2]; run.title = run.bad ? 'In order, after ' + run.bad + ' wrong tap' + (run.bad > 1 ? 's' : '') : 'In order, first time'; finish(run.bad ? (run.bad < 3 ? 'hint' : 'bad') : 'ok');
};
const ansEl = () => document.querySelector('.qcard[data-q="' + CSS.escape(run.sig || '') + '"] [data-ans]') || $('#ans');
const hintOf = it => { const a = [].concat(it.a)[0]; return a[0] + ' ' + '_ '.repeat(a.length - 1) + '(' + a.length + ' letters)'; };
function fbHTML() {
  const it = run.it, r = run.res, ctx = run.ctx;
  let h = '<div class="fb ' + (r || '') + '"><p class="ttl">' + ic(r === 'bad' ? 'x' : 'check') + (run.title || (r === 'ok' ? 'Correct' : r === 'hint' ? 'Correct, with a little help' : r === 'bad' ? 'Not this time' : 'Done')) + '</p>';
  if (run.ansText) h += '<p><b>' + esc(run.ansText) + '</b></p>';
  if (run.noteText) h += '<p class="small">' + esc(run.noteText) + '</p>';
  if (it.why) h += '<p class="vi">' + esc(it.why) + '</p>';
  if (it.ref && ctx.r) { const s = ctx.r.S.find(o => o.plain.includes(it.ref)); if (s) h += '<p class="small muted">In the story:</p><blockquote>' + esc(s.plain) + '<br><span class="vi">' + esc(s.vi) + '</span></blockquote>'; }
  if (it.t === 'cloze' && run.grade) {   // every gap that was not fully right: the word, its meaning and the sentence in Vietnamese
    const bad = it.chunk.blanks.map((b, k) => [b, k]).filter(x => run.grade[x[1]] !== 1);
    if (bad.length) h += '<div class="note">' + bad.map(([b, k]) => { const e = EI.W[b.lem], o = ctx.r.S[b.si];
      return '<p><b>' + (k + 1) + '. ' + esc(b.surf) + '</b>' + (e ? ' (' + esc(e.hw) + ', ' + esc(e.pos) + ') = ' + esc(e.vi) : '') + (run.grade[k] ? ' <span class="small muted">— ' + (norm(run.fill[k] || '') === norm(e ? e.hw : '') && norm(b.surf) !== norm(e ? e.hw : '') ? 'đúng từ, sai dạng: câu này cần “' + esc(b.surf) + '”' : 'sai chính tả một chữ') + '</span>' : '') +
        '<br><span class="small">' + esc(o.plain) + '</span><br><span class="small vi">' + esc(o.vi) + '</span></p>'; }).join('') + '</div>';
  }
  if (it.k && it.k.startsWith('g:') && r !== 'ok') {   // grammar: the rule again, with the mistake Vietnamese learners often make
    const g = EI.gById(it.k.slice(2));
    if (g) h += '<details class="note"><summary>The rule: ' + esc(g.title) + '</summary><b>' + esc(g.title) + '</b> · <span class="vi">' + esc(g.vi) + '</span><br>' + g.forms.slice(0, 3).map(f => '<span class="small muted">' + esc(f[0]) + ':</span> <span class="formula">' + esc(f[1]) + '</span>').join('<br>') +
      (g.errors && g.errors[0] ? '<br><span class="small">Hay sai: <s>' + esc(g.errors[0][0]) + '</s> → <b>' + esc(g.errors[0][1]) + '</b></span><br><span class="small vi">' + esc(g.errors[0][2]) + '</span>' : '') + '</details>';
  }
  const w = EI.W[(it.rv && it.rv.w) || it.w || (it.k && it.k.startsWith('w:') ? it.k.slice(2) : '')];
  if (w && (it.hard || r !== 'ok')) h += '<div class="note"><b>' + esc(w.hw) + '</b> ' + esc(w.ipa) + ' <button class="btn icon ghost" data-a="say" data-t="' + esc(w.hw) + '" aria-label="Hear the word">' + ic('phones') + '</button> — ' + esc(w.def) + '<br><span class="vi">' + esc(w.vi) + '</span>' + (w.col.length ? '<br><span class="muted">Often with:</span> ' + esc(w.col.join(' · ')) : '') + (w.note ? '<br><span class="vi">' + esc(w.note) + '</span>' : '') + (it.hard && it.rv ? '<br><span class="vi">Từ khó: lần tới sẽ dùng cách hỏi khác và câu khác.</span>' : '') + '</div>';
  return h + (run.multi ? '' : '<button class="btn primary" data-a="next">Continue</button>') + '</div>';
}
function finish(res) {
  if (run.done) return;
  run.done = true; run.res = res;
  const it = run.it, ctx = run.ctx, t = EI.today();
  const logErr = (kind, id) => { S.errors.push({ d: t, kind, k: it.k || '', id, q: (it.q || it.a || '').toString().slice(0, 140) }); if (S.errors.length > 300) S.errors.shift(); };
  if (ctx.kind === 'lesson') {
    const L = S.lessons[ctx.r.id], addFu = ref => { if (ref && !L.added[ref]) { L.added[ref] = 1; L.q.splice(partEnd(ctx.r, L), 0, 'F' + ref); } };
    const wordFu = w => EI.W[w] && EI.sentsOf(w).some(x => x.kind === 'x') ? 'w:' + w : null;
    if (run.idx != null) L.res[run.idx] = res || 'skip';
    if (it.k && it.k.startsWith('g:') && res) EI.gNote(it.k.slice(2), res);
    if (!it.fu && res) { const sc = L.sc[EI.sec(it)], pts = run.pts ? run.pts : [res === 'ok' ? 1 : res === 'hint' ? 0.5 : 0, 1]; sc[0] += pts[0]; sc[1] += pts[1]; }   // follow-up items are practice only, never scored
    if (it.t === 'cloze') {
      const wrong = it.chunk.blanks.filter((b, k) => run.grade[k] !== 1).map(b => b.lem);
      wrong.forEach(w => { L.miss[w] = 1; S.errors.push({ d: t, kind: 'reading', k: 'w:' + w, id: ctx.r.id, q: 'story with gaps' }); });
      wrong.slice(0, 2).forEach(w => addFu(wordFu(w)));
    } else if (res === 'bad') {
      logErr('reading', ctx.r.id);
      if (it.k && it.k.startsWith('w:') && EI.W[it.k.slice(2)]) { L.miss[it.k.slice(2)] = 1; addFu(wordFu(it.k.slice(2))); }
      if (it.k && it.k.startsWith('g:') && !it.fu) { const g = EI.gById(it.k.slice(2)); if (g) { const i = g.q.findIndex((x, i) => x.t !== 'write' && !L.q.includes('g|' + g.id + '|' + i) && !L.q.includes('Fg|' + g.id + '|' + i)); if (i >= 0) addFu('g|' + g.id + '|' + i); } }
    }
  } else if (ctx.kind === 'drill') {   // "Check yourself" after Learn words: not scored; a miss comes back once at the end
    const L = S.lessons[ctx.r.id], D = L.dr, key = D.q[D.i];
    if (!(key in D.first)) D.first[key] = res;
    if (res !== 'ok') { L.miss = L.miss || {}; L.miss[it.w] = 1; if (!D.again[key]) { D.again[key] = 1; D.q.push(key); } }
  } else if (ctx.kind === 'gram') {   // the lesson counts as started once a question is answered, and done when every question is
    const st = S.gram[ctx.g.id] || (S.gram[ctx.g.id] = { i: 0 }), key = 'g|' + ctx.g.id + '|' + ctx.i;
    (st.a || (st.a = {}))[ctx.i] = snapRun(run); st.i = Object.keys(st.a).length;
    if (st.i >= ctx.g.q.length && !st.done) { st.done = EI.today(); S.lastKind = 'grammar'; EI.log('l', 1); }
    if (res) EI.gNote(ctx.g.id, res);
    if (res === 'bad') { logErr('grammar', ctx.g.id); if (!S.gq[key]) S.gq[key] = { step: 1, due: t + 1, m: 1, lap: 1, h: [[t, 'G', 'bad']] }; }
  } else if (ctx.kind === 'review' && it.rv) { EI.answer(it.rv.key, res || 'hint', it.rv.ty, it.rv.si); if (it.rv.key[0] === 'g') EI.gNote(it.rv.key.split('|')[1], res || 'hint'); }
  EI.save(); render();
}
A.pick = d => { if (run.done) return; run.pick = +d.i; const ok = run.pick === run.it.a; const o = run.it.o[run.it.a]; if (!ok) run.ansText = 'Answer: ' + (Array.isArray(o) ? o[0] : o); finish(ok ? 'ok' : 'bad'); };
A.hint = () => { run.val = ansEl().value; run.hint = 1; render(); };
A.hear = () => EI.audio.say(run.it.audio || run.it.a);
A.sel = d => { if (!run.done) { run.sel.push(+d.i); render(); } };
A.unsel = d => { if (!run.done) { run.sel.splice(+d.k, 1); render(); } };
A.tapErr = d => { if (run.done) return; run.pick = +d.i; const it = run.it, ok = norm(it.q.split(' ')[run.pick]) === norm(it.wrong); run.ansText = it.wrong + ' → ' + it.fix; finish(ok ? 'ok' : 'bad'); };
A.skipItem = () => finish(null);
A.czBlank = d => { if (run.done) return; const k = +d.b; if (run.fill[k]) delete run.fill[k]; run.act = k; render(); };
A.czPick = d => { if (run.done) return; const n = run.it.chunk.blanks.length; let k = run.fill[run.act] ? -1 : run.act; if (k < 0) k = [...Array(n).keys()].find(i => !run.fill[i]); if (k == null) return; run.fill[k] = d.w; const nx = [...Array(n).keys()].find(i => !run.fill[i]); run.act = nx == null ? -1 : nx; render(); };
A.showModel = () => { run.val = ansEl().value; run.shown = true; if (run.val.trim()) S.sentences.push({ en: run.val.trim(), kind: 'written', d: EI.today(), src: run.it.rv ? run.it.rv.w : (run.ctx.g ? run.ctx.g.title : '') }); render(); };
A.self = d => finish(d.r);
A.check = () => {
  const it = run.it; if (run.done) return;
  if (it.t === 'cloze') {
    const bl = it.chunk.blanks, card = document.querySelector('.qcard[data-q="' + CSS.escape(run.sig || '') + '"]');
    if (card) card.querySelectorAll('[data-cz]').forEach(x => { run.fill[+x.dataset.cz] = x.value; });
    if (bl.some((b, k) => !norm(run.fill[k] || ''))) { toast('Fill every gap first.'); return; }
    // full point for the form in the sentence; half for the right word in another form or one wrong letter
    run.grade = bl.map((b, k) => { const v = norm(run.fill[k]), s0 = norm(b.surf), e = EI.W[b.lem], base = norm(e ? e.hw : b.lem);
      return v === s0 ? 1 : (v === base || (s0.length >= 5 && lev(s0, v) === 1)) ? 0.5 : 0; });
    const got = run.grade.reduce((a, b) => a + b, 0);
    run.pts = [got, bl.length]; run.title = got + ' of ' + bl.length + ' points'; finish(got === bl.length ? 'ok' : 'bad'); return;
  }
  if (it.t === 'gap') {
    const v = norm(ansEl().value); run.val = ansEl().value; if (!v) return;
    const as = [].concat(it.a).map(norm), main = [].concat(it.a)[0];
    if (as.includes(v)) { if (v !== as[0]) run.noteText = 'In this sentence the form is “' + main + '”.'; finish(run.hint ? 'hint' : 'ok'); }
    else if (as.some(a => a.length >= 5 && lev(a, v) === 1)) { run.ansText = 'Spelling: ' + main; finish('hint'); }
    else { run.ansText = 'Answer: ' + main; finish('bad'); }
  } else if (it.t === 'dict') {
    run.val = ansEl().value; const a = norm(it.a).split(' '), b = norm(run.val).split(' '); if (!norm(run.val)) return;
    const diff = Math.abs(a.length - b.length) + a.filter((w, i) => b[i] !== w).length;
    run.ansText = it.a; finish(diff === 0 ? 'ok' : diff <= 2 ? 'hint' : 'bad');
  } else if (it.t === 'order') {
    if (run.sel.length < run.words.length) { toast('Use all the words first.'); return; }
    const ok = norm(run.sel.map(i => run.words[i]).join(' ')) === norm(it.a); if (!ok) run.ansText = it.a; finish(ok ? 'ok' : 'bad');
  } else if (it.t === 'match') {
    if (Object.keys(run.pick).length < it.pairs.length) { toast('Choose a meaning for every word.'); return; }
    const ok = it.pairs.every((_, i) => run.pick[i] === i); if (!ok) run.ansText = it.pairs.map(p => p[0] + ' = ' + p[1]).join(' · '); finish(ok ? 'ok' : 'bad');
  }
};
A.nextPart = () => {
  const r = EI.rById(S.cur.rid), L = S.lessons[r.id], end = partEnd(r, L);
  for (let i = L.pi; i < end; i++) if (!L.res[i]) return;
  runs.clear(); L.pi = end - 1; run = { ctx: { kind: 'lesson', r } }; A.next();
};
A.next = () => {
  const ctx = run.ctx; run = null;
  if (ctx.kind === 'lesson') {
    const L = S.lessons[ctx.r.id]; L.pi++;
    if (L.pi >= L.q.length) {   // the test is finished: record the score
      const got = L.sc.c[0] + L.sc.w[0] + L.sc.g[0], of = L.sc.c[1] + L.sc.w[1] + L.sc.g[1], pct = of ? Math.round(got / of * 100) : 0, old = S.scores[ctx.r.id];
      S.scores[ctx.r.id] = { last: pct, best: Math.max(pct, old ? old.best : 0), n: (old ? old.n : 0) + 1, parts: JSON.parse(JSON.stringify(L.sc)), d: EI.today() };
      L.stage = L.pst = L.doneDay ? 'done' : 'write';
    }
  }
  else if (ctx.kind === 'review') S.cur.i++;
  else if (ctx.kind === 'drill') S.lessons[ctx.r.id].dr.i++;
  EI.save(); render(); const m = $('#main'); if (m) m.scrollTop = 0;
};
const dots = (n, i) => '<div class="dots" aria-label="Question ' + (i + 1) + ' of ' + n + '">' + Array.from({ length: n }, (_, k) => '<i class="' + (k < i ? 'd' : k === i ? 'c' : '') + '"></i>').join('') + '</div>';

/* ================= Review ================= */
function vReview() {
  const c = S.cur; let it = null;
  while (c.i < c.q.length && !(it = EI.reviewItem(c.q[c.i]))) c.i++;
  const title = c.tag === 'end' ? 'Quick recall' : 'Review';
  if (!it) {
    const then = c.then;
    return page('<div class="ph"><p class="eyebrow">' + title + '</p><h1>Review complete</h1></div><p class="vi">Mỗi từ đã được xếp lịch ôn kế tiếp theo kết quả vừa rồi. Xem lịch từng từ trong Vocabulary.</p><div class="rowg">' +
      (then ? '<button class="btn primary" data-a="thenLesson">' + (then.kind === 'reading' ? 'Go on to the story' : then.kind === 'grammar' ? 'Go on to grammar' : 'Back to the lesson') + '</button>' : '') + '<button class="btn" data-a="go" data-v="today">Back to Today</button></div>');
  }
  const sig = 'rv|' + c.q[c.i] + '|' + c.i;
  if (!run || run.sig !== sig) startItem(it, { kind: 'review' }, sig);
  return page('<div class="ph"><p class="eyebrow">' + title + '</p>' + dots(c.q.length, c.i) + '</div>' + itemHTML() + '<div class="rowg"><button class="btn ghost" data-a="go" data-v="today">Stop for now</button></div>');
}
A.thenLesson = () => { const t = S.cur.then; if (t.kind === 'done') go({ v: 'reading', level: EI.rById(t.id).level, rid: t.id }); else openLesson(t); };

/* ================= Vocabulary ================= */
const fold = x => String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').trim();
function vFilter() {
  const c = S.cur, q = fold(c.q || ''), lv = c.lv || 'A2', st = c.st || 'all', vi = c.sl === 'vi';
  return Object.values(EI.W).filter(e => e.level === lv && (!q || (vi ? fold(e.vi).includes(q) : e.w.includes(q))) && (st === 'all' || EI.status(e.w) === st)).sort((a, b) => a.w.localeCompare(b.w));
}
function lVocab() {
  const c = S.cur, vi = c.sl === 'vi'; lastLv = c.lv || 'A2';
  return '<div class="rowg" style="flex-wrap:nowrap"><input type="search" id="vq" style="flex:1;min-width:0" placeholder="' + (vi ? 'Gõ nghĩa tiếng Việt, vd: ky su' : 'Search a word') + '" aria-label="Search" value="' + esc(c.q || '') + '">' +
    '<select id="vsl" style="width:auto" aria-label="Search language"><option value="en"' + (vi ? '' : ' selected') + '>English</option><option value="vi"' + (vi ? ' selected' : '') + '>Tiếng Việt</option></select></div>' +
    '<div class="rowg">' + LV.filter(l => EI.R.some(r => r.level === l)).concat([CAR]).map(l => '<button class="chip' + ((c.lv || 'A2') === l ? ' on' : '') + '" data-a="vlevel" data-l="' + l + '">' + lvName(l) + '</button>').join('') + '</div>' +
    '<select id="vst" aria-label="Filter by memory state">' + ['all', 'New', 'Learning', 'Familiar', 'Strong', 'Mastered', 'Known'].map(s => '<option value="' + s + '"' + ((c.st || 'all') === s ? ' selected' : '') + '>' + (s === 'all' ? 'All states' : s) + '</option>').join('') + '</select>' +
    '<button class="btn" data-a="go" data-v="scan">Quick scan</button><div id="vrows">' + vRows() + '</div>';
}
function vRows() {
  const c = S.cur, all = vFilter(), per = c.per || 20, pages = Math.max(1, Math.ceil(all.length / per)), pg = Math.min(pages, Math.max(1, c.pg || 1));
  if (!Object.values(EI.W).some(e => e.level === (c.lv || 'A2'))) return '<p class="vi">Chưa có bộ từ ' + (c.lv) + '. Xem Info → Not available yet.</p>';
  const viQ = c.sl === 'vi' && (c.q || '').trim();   // searching by Vietnamese: the meaning is what matched, so it shows on every row
  return '<div class="vtools"><span class="small muted">' + all.length + ' words</span></div>' +
    all.slice((pg - 1) * per, pg * per).map(e => { const op = viQ || vmOpen.has(e.w);   // the eye on each row opens that word’s meaning on the same line
      return '<div class="wrow' + (c.w === e.w ? ' on' : '') + '"><button class="wmain" data-a="word" data-w="' + esc(e.w) + '"><i class="st ' + EI.status(e.w) + '"></i><b class="ww">' + esc(e.hw) + '</b>' + (op ? '<span class="wm"><i>' + esc(e.pos) + '</i> ' + esc(e.vi) + '</span>' : '') + '</button>' +
        (viQ ? '' : '<button class="btn icon ghost wsay weye' + (op ? ' on' : '') + '" data-a="vEye" data-w="' + esc(e.w) + '" aria-pressed="' + op + '" aria-label="' + (op ? 'Hide' : 'Show') + ' the meaning of ' + esc(e.hw) + '">' + ic(op ? 'eyeoff' : 'eye') + '</button>') +
        '<button class="btn icon ghost wsay" data-a="say" data-t="' + esc(e.hw) + '" aria-label="Hear ' + esc(e.hw) + '">' + ic('phones') + '</button></div>'; }).join('') +
    '<div class="pager">Page <input type="number" id="vpg" min="1" max="' + pages + '" value="' + pg + '" aria-label="Page number"> of ' + pages + ' · <select id="vper" aria-label="Words per page">' + [20, 50, 100].map(n => '<option' + (per === n ? ' selected' : '') + '>' + n + '</option>').join('') + '</select> per page</div>';
}
A.vlevel = d => { S.cur.lv = lastLv = d.l; S.cur.pg = 1; EI.save(); render(); };
A.vEye = d => { if (vmOpen.has(d.w)) vmOpen.delete(d.w); else vmOpen.add(d.w); $('#vrows').innerHTML = vRows(); };
A.word = d => go(Object.assign({}, S.cur, { v: 'vocab', w: d.w }));
// the word in sentences of stories the learner has finished: one per story, the latest story first
function metIn(e, not) {
  const out = [], seen = new Set();
  e.sents.forEach(x => { if (x.rid === not || seen.has(x.rid) || !EI.lessonDone(x.rid)) return; seen.add(x.rid); const r = EI.rById(x.rid); out.push({ r, o: r.S[x.si], surf: x.surf }); });
  return out.sort((a, b) => S.lessons[b.r.id].doneDay - S.lessons[a.r.id].doneDay);
}
const metQ = (m, vi) => '<p class="exq">' + mark(m.o.plain, m.surf) + ' <button class="btn icon ghost" data-a="say" data-t="' + esc(m.o.plain) + '" aria-label="Hear the sentence">' + ic('phones') + '</button></p>' + (vi ? '<p class="viline">' + esc(m.o.vi) + '</p>' : '');
function vWord(e) {
  const r = S.words[e.w], st = EI.status(e.w);
  let h = '<div class="ph"><p class="eyebrow">' + lvName(e.level) + ' · ' + esc(e.pos) + '</p><div class="word-h"><h1>' + esc(e.hw) + '</h1><span class="ipa">' + esc(e.ipa) + '</span>' +
    '<button class="btn icon" data-a="say" data-t="' + esc(e.hw) + '" aria-label="Hear the word">' + ic('phones') + '</button><span class="chip"><i class="st ' + st + '"></i>' + st + '</span><span class="small">' + cambA(e.w, 'Cambridge Dictionary') + '</span></div></div>';
  h += picH(e) + '<p class="def">' + esc(e.def) + '</p>' + viT(viOpen, e.vi, 'showVi') + exQ(e, viOpen);
  if (e.col.length || e.fam) h += '<dl class="kv">' + (e.col.length ? '<dt>Often with</dt><dd>' + esc(e.col.join(' · ')) + '</dd>' : '') + (e.fam ? '<dt>Word family</dt><dd>' + esc(e.fam) + '</dd>' : '') + '</dl>';
  if (e.note) h += '<p class="note vi">' + esc(e.note) + '</p>';
  h += '<div class="rowg"><button class="btn" data-a="wReview" data-w="' + esc(e.w) + '">Review</button><button class="btn' + (st === 'Known' ? ' on' : '') + '" data-a="wKnown" data-w="' + esc(e.w) + '">' + (st === 'Known' ? 'Known ✓ (tap to undo)' : 'Known') + '</button></div>' +
    '<p class="vi">Review: đưa từ vào hàng ôn ngay hôm nay. Known: bỏ từ khỏi hàng ôn.</p>';
  const met = metIn(e), rest = e.rids.filter(id => !EI.lessonDone(id));
  h += '<section class="card"><h3>In stories</h3>' + (met.length ? '<p class="vi">Bạn đã gặp từ này trong ' + met.length + ' chuyện:</p>' + met.slice(0, 6).map(m => '<div class="met"><a href="#" class="small" data-a="openR" data-id="' + m.r.id + '">' + esc(m.r.title) + '</a>' + metQ(m, viOpen) + '</div>').join('') : e.rids.length ? '' : '<p class="vi">Chưa có bài đọc nào dùng từ này.</p>') +
    (rest.length ? '<details' + (met.length ? '' : ' open') + '><summary class="small">' + (met.length ? 'You can meet it again in ' : 'You can meet it in ') + rest.length + (rest.length > 1 ? ' stories' : ' story') + '</summary>' + rest.slice(0, 12).map(id => '<button class="li" data-a="openR" data-id="' + id + '"><span class="t">' + esc(EI.rById(id).title) + '</span><span class="m">' + lvName(EI.rById(id).level) + '</span></button>').join('') + '</details>' : '') + '</section>';
  h += '<section class="card"><h3>Memory</h3>';
  if (r && r.s === 'srs') h += '<dl class="kv"><dt>State</dt><dd>' + st + (r.lap >= 3 ? ' · <b>hard word</b>' : '') + '</dd><dt>Next review</dt><dd>' + (r.due <= EI.today() ? 'due now' : EI.fmtDay(r.due) + ' (in ' + (r.due - EI.today()) + ' days)') + '</dd><dt>Misses</dt><dd>' + r.lap + '</dd><dt>Met again in other stories</dt><dd>' + (r.enc || 0) + '</dd></dl>' +
    (r.h.length ? '<p class="small muted">History</p>' + r.h.slice().reverse().map(x => '<p class="small num">' + EI.fmtDay(x[0]) + ' · ' + ({ A: 'story sentence', B: 'new sentence', C: 'listening', D: 'meaning in context', E: 'own sentence', seen: 'met in a story' }[x[1]] || x[1]) + ' · ' + ({ ok: 'remembered', hint: 'with help', bad: 'missed' }[x[2]]) + '</p>').join('') : '<p class="vi">Chưa ôn lần nào.</p>');
  else h += '<p class="vi">' + (st === 'Known' ? 'Bạn đã đánh dấu Known, từ này không nằm trong hàng ôn.' : 'Từ này chưa vào hàng ôn. Nó sẽ vào khi bạn học xong một bài đọc có nó, hoặc khi bạn bấm Review.') + '</p>';
  return page(h + '</section>');
}
A.showVi = () => { viOpen = !viOpen; keep(); };
A.say = d => EI.audio.say(d.t);
A.wReview = d => { const r = EI.enroll(d.w); r.due = EI.today(); EI.save(); render(); toast('Added to today’s review.'); };
A.wKnown = d => { EI.setKnown(d.w, EI.status(d.w) !== 'Known'); EI.save(); keep(); };
A.openR = d => { const r = EI.rById(d.id), c = { v: 'reading', level: r.level, rid: r.id }; if (d.tr) c.tr = d.tr; go(c); };
function vScan() {
  const lv = S.cur.lv || lastLv || 'A2', ws = Object.values(EI.W).filter(e => e.level === lv).sort((a, b) => a.w.localeCompare(b.w));
  return page('<div class="ph"><p class="eyebrow">Vocabulary · ' + lvName(lv) + '</p><h1>Quick scan</h1></div><p class="vi">Đánh dấu những từ bạn đã biết chắc (hiểu nghĩa và dùng được). Chúng sẽ được lướt qua trong bài đọc và không vào hàng ôn. Có thể bỏ đánh dấu bất cứ lúc nào.</p>' +
    '<div class="scan">' + ws.map(e => '<label><input type="checkbox" data-scan="' + esc(e.w) + '"' + (EI.status(e.w) === 'Known' ? ' checked' : '') + '> ' + esc(e.hw) + '</label>').join('') + '</div>' +
    '<div class="rowg"><button class="btn primary" data-a="back">Done</button></div>');
}

/* ================= Grammar ================= */
function lGrammar() {
  let h = '';
  for (const lv of LV) {
    const gs = EI.G.filter(g => g.level === lv);
    h += '<p class="eyebrow">' + lv + ' path</p>' + (gs.length ? gs.map(g => { const st = S.gram[g.id];
      return '<button class="li' + (S.cur.gid === g.id ? ' on' : '') + '" data-a="gram" data-id="' + g.id + '"><span class="t">' + esc(g.title) + '</span><span class="m"><span>' + esc(g.vi) + '</span>' + (st ? '<span class="chip">' + (st.done ? 'done ✓' : 'in progress') + '</span>' : '') + '</span></button>'; }).join('') : '<p class="vi">Chưa có.</p>');
  }
  return h;
}
A.gram = d => go({ v: 'grammar', gid: d.id });
function vGram(g) {
  const st = S.gram[g.id] || { i: 0 };
  let h = '<div class="ph"><p class="eyebrow">Grammar · ' + g.level + '</p><h1>' + esc(g.title) + '</h1><p class="muted">' + esc(g.vi) + '</p></div>';
  h += '<section class="plain"><h2>When to use it</h2><ul class="steps">' + g.use.map(u => '<li class="vi">' + esc(u) + '</li>').join('') + '</ul></section>';
  h += '<section class="plain"><h2>Form</h2><div class="scrollx"><table class="gtable">' + g.forms.map(f => '<tr><th>' + esc(f[0]) + '</th><td><span class="formula">' + esc(f[1]) + '</span><br>' + esc(f[2]) + '<br><span class="vi">' + esc(f[3]) + '</span></td></tr>').join('') + '</table></div></section>';
  h += '<section class="plain"><h2>Examples</h2><ul class="exl">' + g.ex.map(x => '<li>' + esc(x[0]) + '<span>' + esc(x[1]) + (x[2] && EI.rById(x[2]) ? ' · from “' + esc(EI.rById(x[2]).title) + '”' : '') + '</span></li>').join('') + '</ul></section>';
  h += '<section class="plain"><h2>Common mistakes</h2><p class="vi">Lỗi người Việt hay mắc:</p>' + g.errors.map(e => '<div class="err"><s>' + esc(e[0]) + '</s><b>' + esc(e[1]) + '</b><span class="vi">' + esc(e[2]) + '</span></div>').join('') + '</section>';
  h += '<section class="plain" id="gprac"><h2>Practice</h2>';
  /* every question is on the page at once; an answered one stays where it is, with its feedback, so it can be read again later */
  const n = g.q.length, ans = st.a || {}, got = Object.keys(ans).length, all = got >= n;
  h += '<p class="eyebrow">' + n + ' questions · ' + (all ? 'all answered' : (n - got) + ' left') + '</p><div class="meter"><i style="width:' + Math.round(got / n * 100) + '%"></i></div>' +
    (got ? '' : '<p class="vi">Làm theo thứ tự nào cũng được. Câu đã làm vẫn nằm nguyên chỗ, kèm giải thích, để xem lại.</p>');
  for (let i = 0; i < n; i++) {
    const sig = 'g|' + g.id + '|' + i;
    if (!runs.has(sig)) { const x = startItem(Object.assign({}, g.q[i], { head: 'Question ' + (i + 1) + ' of ' + n }), { kind: 'gram', g, i }, sig); x.multi = true; if (ans[i]) Object.assign(x, ans[i], { done: true }); runs.set(sig, x); }
    run = runs.get(sig); h += itemHTML();
  }
  run = null;
  if (all || (st.done && !st.a)) { const ng = EI.nextGrammar();
    h += '<div class="fb ok"><p class="ttl">' + ic('check') + 'Lesson complete</p><p class="vi">Những câu bạn làm sai sẽ quay lại trong phần Review theo lịch cách quãng.</p><div class="rowg"><button class="btn primary" data-a="go" data-v="today">Back to Today</button>' + (ng ? '<button class="btn" data-a="gram" data-id="' + ng.id + '">Next: ' + esc(ng.title) + '</button>' : '') + '<button class="btn ghost" data-a="gAgain" data-id="' + g.id + '">Practice again</button></div></div>'; }
  return page(h + '</section>');
}
A.gAgain = d => { const o = S.gram[d.id] || {}; S.gram[d.id] = o.done ? { i: 0, done: o.done } : { i: 0 }; runs.clear(); EI.save(); render(); const e = document.getElementById('gprac'); if (e) e.scrollIntoView({ block: 'start' }); };
/* what an answered question needs to be shown again exactly as it was (the choice, the order, the feedback) */
const SNAP = ['res', 'pick', 'val', 'sel', 'pool', 'ord', 'right', 'fill', 'title', 'ansText', 'noteText', 'shown', 'hint'];
const snapRun = r => { const o = {}; SNAP.forEach(k => { if (r[k] != null && r[k] !== '') o[k] = r[k]; }); return JSON.parse(JSON.stringify(o)); };

/* ================= Reading ================= */
function lReading() {
  const c = S.cur;
  if (c.level === CAR) {
    const rs = EI.R.filter(r => r.level === CAR);
    return '<p class="eyebrow">Career · Metrology</p>' + (rs.length ? rs.map(r => '<button class="li' + (c.rid === r.id ? ' on' : '') + '" data-a="openR" data-id="' + r.id + '"><span class="t">' + r.n + '. ' + esc(r.title) + '</span><span class="m"><span>' + EI.TOPICS[r.topic] + '</span>' + (S.scores[r.id] ? '<span class="chip score">' + S.scores[r.id].last + '%</span>' : '') + (S.lessons[r.id] && S.lessons[r.id].doneDay ? '<span class="chip">done ✓</span>' : '') + '</span></button>').join('') : '<p class="vi">Chưa có bài Career.</p>');
  }
  const inTr = c.level === TRAIL || !!(c.tr && EI.tById(c.tr));
  let h = '<div class="rowg">' + LV.filter(l => EI.R.some(r => r.level === l)).map(l => '<button class="chip' + (!inTr && c.level === l ? ' on' : '') + '" data-a="level" data-l="' + l + '">' + l + '</button>').join('') + '<button class="chip' + (inTr ? ' on' : '') + '" data-a="level" data-l="' + TRAIL + '">Trails</button></div>';
  if (c.tr && c.rid && inTr) { const t = EI.tById(c.tr); return h + '<button class="btn ghost small" style="align-self:flex-start" data-a="trail" data-id="' + t.id + '">' + ic('back') + esc(t.title) + '</button>' + t.S.map(x => trailRow(t, x, c.rid)).join(''); }
  if (inTr) return h + '<p class="vi mobile-only">' + TRAILVI + '</p>' + EI.T.map(t => { const n = EI.trailDone(t);
    return '<button class="li' + (c.tid === t.id ? ' on' : '') + '" data-a="trail" data-id="' + t.id + '"><span class="t">' + esc(t.title) + '</span><span class="vi small">' + esc(t.qvi) + '</span><span class="m"><span class="num">' + n + ' / ' + t.S.length + '</span><span>' + [...new Set(t.S.map(x => EI.rById(x[0]).level))].join(' · ') + '</span>' + ((S.trail || {})[t.id] ? '<span class="chip">answered ✓</span>' : n >= EI.TRAIL_OPEN ? '<span class="chip">question open</span>' : '') + '</span></button>'; }).join('');
  if (!c.level) return h + '<p class="vi">Chọn một cấp độ để xem các lượt (pass) và danh sách bài.</p>';
  const cr = c.rid && EI.rById(c.rid), pass = c.pass || (cr && cr.level === c.level ? cr.pass : 1);
  h += '<div class="rowg">' + [1, 2, 3].filter(n => n < 3 || EI.R.some(r => r.level === c.level && r.pass === 3)).map(n => '<button class="chip' + (pass === n ? ' on' : '') + '" data-a="pass" data-n="' + n + '">Pass ' + n + ' <span class="muted small num">' + EI.R.filter(r => r.level === c.level && r.pass === n).length + '</span></button>').join('') + '</div>';
  {
    const rs = EI.R.filter(r => r.level === c.level && r.pass === pass);
    h += '<p class="eyebrow">' + c.level + ' · Pass ' + pass + '</p>';
    h += rs.length ? rs.map(r => { const L = S.lessons[r.id];
      return '<button class="li' + (c.rid === r.id ? ' on' : '') + '" data-a="openR" data-id="' + r.id + '"><span class="t">' + esc(r.title) + '</span><span class="m"><span>' + EI.TOPICS[r.topic] + '</span><span>' + esc(r.era) + '</span>' + (S.scores[r.id] ? '<span class="chip score">' + S.scores[r.id].last + '%</span>' : '') + (L && (L.doneDay || L.stage !== 'predict') ? '<span class="chip">' + (L.doneDay ? 'done ✓' : 'in progress') + '</span>' : EI.skipped(r.id) ? '<span class="chip">known story</span>' : '') + '</span></button>'; }).join('')
      : '<p class="vi">Chưa có bài cho lượt này.</p>';
  }
  return h;
}
A.level = d => go({ v: 'reading', level: d.l });
/* ================= Story trails: one question, stories from different levels and centuries ================= */
const TRAIL = 'TRAIL', TRAILVI = 'Mỗi mạch chuyện đi quanh một câu hỏi, qua nhiều thế kỷ, từ bài dễ tới bài khó. Đọc xong ba chuyện bất kỳ trong mạch thì câu hỏi lớn mở ra để bạn trả lời bằng tiếng Anh.';
const trailState = r => EI.lessonDone(r.id) ? 'done' : EI.skipped(r.id) ? 'known' : S.lessons[r.id] && S.lessons[r.id].stage !== 'predict' ? 'now' : '';
function trailRow(t, x, rid) {
  const r = EI.rById(x[0]), st = trailState(r);
  return '<button class="li' + (rid === r.id ? ' on' : '') + '" data-a="openR" data-id="' + r.id + '" data-tr="' + t.id + '"><span class="t">' + esc(r.title) + '</span><span class="m"><span>' + r.level + '</span><span>' + esc(r.era) + '</span>' + (st ? '<span class="chip">' + { done: 'done ✓', known: 'known story', now: 'in progress' }[st] + '</span>' : '') + '</span></button>';
}
function vTrail(t) {
  const n = EI.trailDone(t), left = EI.TRAIL_OPEN - n, nx = EI.trailNext(t), ans = (S.trail || {})[t.id], rd = t.S.filter(x => EI.lessonDone(x[0])).map(x => EI.rById(x[0]));
  let h = '<div class="ph"><p class="eyebrow">Story trail · ' + n + ' of ' + t.S.length + ' stories read</p><h1>' + esc(t.title) + '</h1></div><blockquote class="bigq">' + esc(t.q) + '<small>' + esc(t.qvi) + '</small></blockquote><p class="vi">' + esc(t.intro) + '</p>';
  h += '<div class="rowg">' + (nx ? '<button class="btn primary" data-a="openR" data-id="' + nx.id + '" data-tr="' + t.id + '">' + (n || trailState(nx) ? 'Continue' : 'Start') + ': ' + esc(nx.title) + '</button>' : '') + (rd.length && rd.every(EI.radio.can) ? '<button class="btn" data-a="listen" data-tr="' + t.id + '">' + ic('phones') + 'Listen (' + rd.length + ')</button>' : '') + '</div>';
  h += '<ol class="trail">' + t.S.map(x => { const r = EI.rById(x[0]), st = trailState(r);
    return '<li class="' + st + (nx === r ? ' next' : '') + '"><button class="li" data-a="openR" data-id="' + r.id + '" data-tr="' + t.id + '"><span class="m"><span>' + r.level + '</span><span>' + esc(r.era) + '</span>' + (st === 'known' ? '<span>known story</span>' : st === 'now' ? '<span>in progress</span>' : '') + '</span><span class="t">' + esc(r.title) + '</span><span class="vi">' + esc(x[1]) + '</span></button></li>'; }).join('') + '</ol>';
  h += '<section class="card" id="bigq"><h2>Your answer to the big question</h2>';
  if (left > 0 && !ans) h += '<p class="vi">Đọc thêm ' + left + ' chuyện trong mạch này để mở câu hỏi. Khi đó bạn sẽ có đủ ví dụ để so sánh, thay vì chỉ nêu ý kiến.</p>';
  else {
    const d = trDraft[t.id] || {}, text = d.text != null ? d.text : ans ? ans.t : '';
    h += '<p>' + esc(t.q) + '</p><p class="vi">Viết 4–6 câu tiếng Anh, dùng ít nhất hai chuyện bạn đã đọc làm ví dụ. Không chấm điểm, sửa lại lúc nào cũng được.</p><p class="small muted">Stories you can use:</p><div class="rowg">' + rd.map(r => '<span class="chip">' + esc(r.title) + '</span>').join('') + '</div>' +
      '<p class="small muted">Tap a beginning to use it:</p><div class="rowg">' + t.start.map((x, i) => '<button class="btn small startb" data-a="trStart" data-i="' + i + '">' + esc(x) + '</button>').join('') + '</div>' +
      '<textarea id="trw" rows="7" aria-label="Your answer" placeholder="I think that …">' + esc(text) + '</textarea>' +
      '<div class="rowg"><button class="btn primary" data-a="trSave">Save my answer</button><button class="btn" data-a="trCopy">Copy for correction</button><button class="btn ghost" data-a="trModel">' + (d.model ? 'Hide' : 'Compare with') + ' a model</button></div>' + (ans ? '<p class="small muted">Saved ' + EI.fmtDay(ans.d) + '</p>' : '') +
      (d.model ? '<div class="fb"><p class="small muted">One possible answer (not graded)</p><blockquote>' + esc(t.model) + '</blockquote><div><button class="btn small" data-a="say" data-t="' + esc(t.model) + '">' + ic('phones') + 'Hear it</button></div></div>' : '');
  }
  return page(h + '</section>');
}
const trDraft = {};   // text typed but not saved yet, while the page is open
const trKeep = () => { const id = S.cur.tid, x = $('#trw'); if (id && x) (trDraft[id] = trDraft[id] || {}).text = x.value; return EI.tById(id); };
A.trail = d => go({ v: 'reading', level: TRAIL, tid: d.id });
A.trStart = d => { const t = trKeep(), x = $('#trw'), add = t.start[+d.i].replace(/\s*…\s*$/, ' '); x.value = (x.value.trim() ? x.value.trim() + ' ' : '') + add; trKeep(); x.focus(); x.setSelectionRange(x.value.length, x.value.length); };
A.trModel = () => { const t = trKeep(), d = trDraft[t.id]; d.model = !d.model; keep(); };
A.trSave = () => { const t = trKeep(), x = trDraft[t.id].text.trim(); if (!x) { toast('Write a few sentences first.'); return; } (S.trail || (S.trail = {}))[t.id] = { t: x, d: EI.today(), at: Date.now() }; delete trDraft[t.id].text; EI.save(); keep(); toast('Saved.'); };
A.trCopy = () => { const t = trKeep(), x = trDraft[t.id].text.trim(); if (!x) { toast('Write a few sentences first.'); return; }
  copyFix('Tôi vừa đọc một nhóm chuyện và trả lời câu hỏi “' + t.q + '” bằng đoạn dưới đây.', 'A2–B1', x); };

/* ================= Listen to a trail: its finished stories, one after another, also with the screen locked ================= */
function vListen() {
  const X = EI.radio, q = X.q, t = EI.tById(S.cur.tr);
  let h = '<div class="ph"><p class="eyebrow">Listen to the trail</p><h1>' + esc(t.title) + '</h1></div>';
  if (!q.length) return page(h + '<p class="vi">Cần giọng đọc thu sẵn (Settings → Audio). Danh sách giọng có thể đang tải, thử lại sau vài giây.</p><div><button class="btn" data-a="listen" data-tr="' + t.id + '">Try again</button></div>');
  const r = EI.rById(q[X.i]), im = EI.imgIndex && EI.imgIndex[r.id], tx = S.settings.ltext == null ? 1 : S.settings.ltext;
  h += '<p class="vi">Các chuyện bạn đã đọc trong mạch này, tự chuyển bài.</p>';
  h += '<section class="card lnow">' + (im && im.f ? '<img src="img/' + esc(im.f) + '?v=' + esc(im.v) + '" alt="" decoding="async">' : '') + '<div class="nowt"><p class="eyebrow">' + lvName(r.level) + ' · ' + (X.i + 1) + ' of ' + q.length + '</p><h2>' + esc(r.title) + '</h2><p class="small muted num" id="ltime"></p></div>' +
    '<div class="meter" id="lbar"><i></i></div><div id="lline"></div>' +
    '<div class="lctl"><button class="btn icon" data-a="lGo" data-d="-1" aria-label="Previous story">' + ic('prev') + '</button><button class="btn" data-a="lStep" data-d="-1">− sentence</button><button class="btn primary" id="lplay" data-a="lPlay" aria-label="Play or pause"></button><button class="btn" data-a="lStep" data-d="1">+ sentence</button><button class="btn icon" data-a="lGo" data-d="1" aria-label="Next story"' + (X.i + 1 >= q.length ? ' disabled' : '') + '>' + ic('next') + '</button></div>' +
    '<div class="rowg"><button class="chip' + (tx > 0 ? ' on' : '') + '" data-a="lText" data-n="' + (tx > 0 ? 0 : 1) + '">Text</button><button class="chip' + (tx > 1 ? ' on' : '') + '" data-a="lText" data-n="' + (tx > 1 ? 1 : 2) + '">Tiếng Việt</button><select id="lrate" aria-label="Speed">' + [0.75, 1, 1.25, 1.5].map(x => '<option value="' + x + '"' + (S.settings.rate === x ? ' selected' : '') + '>' + x + '×</option>').join('') + '</select></div></section>';
  h += '<section class="plain">' + q.map((id, i) => { const y = EI.rById(id);
    return '<button class="li' + (i === X.i ? ' on' : '') + '" data-a="lAt" data-i="' + i + '"><span class="t">' + esc(y.title) + '</span><span class="m"><span>' + lvName(y.level) + '</span><span>' + esc(y.era) + '</span></span></button>'; }).join('') + '</section>';
  return page(h);
}
function paintListen() {
  const X = EI.radio, b = $('#lplay'); if (!b || !X.q.length) return;
  b.innerHTML = X.load ? '…' : ic(X.on ? 'pause' : 'play') + (X.on ? 'Pause' : 'Play');
  const r = EI.rById(X.q[X.i]), T = X.T, tx = S.settings.ltext == null ? 1 : S.settings.ltext, x = X.pos(), rate = S.settings.rate || 1, o = r.S[T ? X.si() : 0];
  $('#ltime').textContent = X.err || (T ? mmss(x / rate) + ' / ' + mmss(T.total / rate) : X.load ? 'Loading…' : r.wc + ' words');
  $('#lbar').firstElementChild.style.width = (T ? x / T.total * 100 : 0) + '%';
  const h = tx > 0 ? '<p class="reader">' + esc(o.plain) + '</p>' + (tx > 1 ? '<p class="vi">' + esc(o.vi) + '</p>' : '') : '<p class="vi">Chữ đang ẩn: chỉ nghe thôi.</p>', L = $('#lline');
  if (L.dataset.k !== h) { L.dataset.k = h; L.innerHTML = h; }
}
setInterval(() => { if (EI.radio.on && !document.hidden) paintListen(); }, 300);
EI.radio.onchange = () => { if (S.cur.v !== 'listen') return; const i = EI.radio.i; if (lShown !== i) { lShown = i; keep(); } else paintListen(); };
let lShown = 0;
A.listen = d => { const t = EI.tById(d.tr), X = EI.radio; X.set(t.S.map(x => x[0]).filter(id => EI.lessonDone(id) && X.can(EI.rById(id)))); X.name = t.title; lShown = 0; go({ v: 'listen', tr: t.id }); };
A.lPlay = () => { const X = EI.radio; if (X.on) X.pause(); else X.play(); };
A.lStep = d => EI.radio.step(+d.d);
A.lGo = d => EI.radio.go(+d.d);
A.lAt = d => EI.radio.start(+d.i, 0);
A.lText = d => { S.settings.ltext = +d.n; EI.save(); keep(); };
A.pass = d => { S.cur.pass = +d.n; EI.save(); keep(); };
// Picture for a reading: img/<id>.webp, credit from img/index.js (tools/fetch-images.py). Nothing shows until the file exists.
function heroHTML(r) {
  const m = !EI.inlined && EI.imgIndex && EI.imgIndex[r.id], im = r.image || {};
  if (!m || !m.f) return '';
  const who = m.by && !/^unknown/i.test(m.by) ? esc(m.by) + ' · ' : '';
  return '<figure class="hero"><img src="img/' + esc(m.f) + '?v=' + esc(m.v) + '" width="' + m.w + '" height="' + m.h + '" alt="' + esc(im.alt || im.cap || 'Picture for the story: ' + r.title) + '" decoding="async"><figcaption>' + (im.cap ? '<span>' + esc(im.cap) + '</span>' : '') +
    '<small>Image: ' + who + (m.lu ? '<a href="' + esc(m.lu) + '" target="_blank" rel="noopener">' + esc(m.lic) + '</a>' : esc(m.lic)) + ' · <a href="' + esc(m.src) + '" target="_blank" rel="noopener">Wikimedia Commons</a></small></figcaption></figure>';
}
// "Before you read" stays available after the first guess: the question, the options and the learner's guess.
// No right answer is stored (it is a quick guess, not scored); the learner checks it against the story.
function predictRev(r, L, open) {
  const g = L.guess, has = g != null && r.predict.o[g] != null;
  return '<details class="card prev"' + (open ? ' open' : '') + '><summary><b>Before you read</b> <span class="small muted">· ' + (has ? 'your guess: ' + esc(r.predict.o[g]) : 'no guess yet') + '</span></summary><p>' + esc(r.predict.q) + '</p><div class="opts">' +
    r.predict.o.map((o, i) => '<button class="btn opt' + (i === g ? ' picked' : '') + '" aria-pressed="' + (i === g) + '" data-a="reguess" data-i="' + i + '">' + esc(o) + (i === g ? '<small>Your guess</small>' : '') + '</button>').join('') +
    '</div><p class="vi">Đây là câu đoán trước khi đọc, không tính điểm. Đọc xong, xem lại dự đoán của mình có đúng không; muốn đổi lựa chọn thì bấm vào phương án khác.</p></details>';
}
const STAGES = [['learn', 'Learn words'], ['read', 'Read & listen'], ['gram', 'Grammar'], ['practice', 'Practice']];
const SEC = { c: 'Understanding the story', w: 'Vocabulary of this story', g: 'Grammar of this story' };
const PARTVI = {
  seq: 'Năm việc này xảy ra theo thứ tự nào? Bấm việc xảy ra trước nhất, rồi đến việc tiếp theo.',
  story: 'Nghe câu trong bài rồi so với chữ trên màn hình: có một từ đã bị đổi.',
  chat: 'Một người bạn hỏi bạn về câu chuyện. Chọn câu trả lời đúng với bài và hợp lý nhất.',
  fix: 'Có người kể lại câu chuyện nhưng nhớ nhầm vài chi tiết. Bấm vào chỗ sai rồi chọn từ đúng.',
  ask: 'Vài câu hỏi ngắn về câu chuyện.',
  words: 'Các từ bạn sai hoặc chưa làm ở Check yourself. Từ nào đã đúng thì không hỏi lại.',
  email: 'Email công việc này có vài lỗi ngữ pháp thuộc chủ điểm của bài. Bấm vào chỗ sai rồi chọn từ đúng.' };
const freshSc = () => ({ c: [0, 0], w: [0, 0], g: [0, 0] });
function newTest(r, L, long) { L.long = long ? 1 : 0; L.q = long ? EI.practiceQueue(r) : EI.missionQueue(r, L, EI.audio.ok); L.qv = 3; L.pi = 0; L.sc = freshSc(); L.added = {}; L.miss = {}; L.res = {}; runs.clear(); }
/* the practice comes in parts (understanding, vocabulary, grammar); L.pi is the first item of the current part,
   a follow-up item ('F…') belongs to the part it was added to */
// the short practice is grouped by task (story, mission, words, email), the long test by section
const secOf = (r, ref) => { const L = S.lessons[r.id]; if (L.long) return EI.sec(resolveQ(r, ref)); const c = ref[0]; return c === 'S' || c === 't' ? 'story' : c === 'm' || c === 'p' || c === 'x' ? 'mission' : c === 'k' || c === 'w' ? 'words' : 'email'; };
const partName = (r, s) => { const M = EI.MS[r.id] || {}; return SEC[s] || { story: M.ev ? 'What happened?' : 'Listen and compare', mission: M.chat ? 'Answer ' + M.chat.who : M.fix ? 'Find the mistakes' : 'About the story', words: 'Your words', email: 'Fix the email' }[s]; };
function partEnd(r, L) { const s0 = secOf(r, L.q[L.pi]); let j = L.pi + 1; while (j < L.q.length && (L.q[j][0] === 'F' || secOf(r, L.q[j]) === s0)) j++; return j; }
function partsOf(r, L) { const out = []; L.q.forEach((ref, i) => { if (ref[0] === 'F') return; const s = secOf(r, ref); if (!out.length || out[out.length - 1].s !== s) out.push({ s, at: i }); }); return out; }
const markCI = (plain, ph) => { const i = plain.toLowerCase().indexOf(ph.toLowerCase()); return i < 0 ? esc(plain) : esc(plain.slice(0, i)) + '<b>' + esc(plain.slice(i, i + ph.length)) + '</b>' + esc(plain.slice(i + ph.length)); };
function scoreCard(r) {
  const sc = S.scores[r.id]; if (!sc) return '';
  const row = k => { const [a, b] = sc.parts[k]; if (!b) return ''; return '<div><div class="rowg" style="justify-content:space-between"><span>' + SEC[k] + '</span><span class="num small muted">' + (Math.round(a * 10) / 10) + ' / ' + b + '</span></div><div class="meter"><i style="width:' + (b ? Math.round(a / b * 100) : 0) + '%"></i></div></div>'; };
  return '<section class="card" id="scorecard"><div class="rowg" style="justify-content:space-between"><h2>Practice score</h2><b class="bigscore num">' + sc.last + '%</b></div>' + row('c') + row('w') + row('g') +
    '<p class="small muted">' + (sc.n > 1 ? 'Attempt ' + sc.n + ' · best ' + sc.best + '%' : 'First attempt') + ' · a hint counts as half a point · extra practice items are not scored</p></section>';
}
function vLesson(r) {
  const L = S.lessons[r.id] || (S.lessons[r.id] = { stage: 'predict', pi: 0, q: null, added: {}, miss: {}, start: EI.today(), rev: r.rev });
  if (S.cur.tr && !L.tr) L.tr = S.cur.tr;   // the learner follows this trail: Today shows its next story
  if (L.q && (!L.sc || !L.res || L.qv !== 3 || L.q.some(x => typeof x === 'number'))) { newTest(r, L); if (L.stage === 'practice') L.pi = 0; }   // older test formats (before v0.10.5) start again in the new, shorter form   // progress saved by an older version (one question per page)
  const sKey = { predict: 'learn', learn: 'learn', drill: 'learn', read: 'read', gram: 'gram', practice: 'practice', write: 'practice', done: 'practice' }[L.stage];
  let h = '<div class="ph"><p class="eyebrow">' + (r.level === CAR ? 'Career · ' + r.n : r.level + ' · Pass ' + r.pass) + ' · ' + EI.TOPICS[r.topic] + ' · ' + esc(r.era) + '</p><h1>' + esc(r.title) + '</h1>' +
    '<div class="stages" role="tablist" aria-label="Lesson steps">' + STAGES.map(s => '<button role="tab" aria-selected="' + (s[0] === sKey) + '" class="' + (s[0] === sKey ? 'on' : '') + '" data-a="stage" data-s="' + s[0] + '">' + s[1] + '</button>').join('') + '</div></div>';
  if (L.stage === 'predict') {
    h += heroHTML(r) + '<section class="card"><h2>Before you read</h2><p>' + esc(r.predict.q) + '</p><div class="opts">' + r.predict.o.map((o, i) => '<button class="btn opt" data-a="guess" data-i="' + i + '">' + esc(o) + '</button>').join('') + '</div><p class="vi">Đoán nhanh thôi, không tính đúng sai. Đoán trước giúp bạn đọc có mục đích. Bạn có thể dừng ở bất kỳ bước nào và quay lại sau.</p>' + (r.level === CAR || L.doneDay ? '' : '<div class="rowg"><button class="btn ghost small" data-a="known" data-id="' + r.id + '">' + (EI.skipped(r.id) ? 'Marked as known · undo' : 'Tôi biết chuyện này rồi') + '</button></div>') + '</section>';
  } else if (L.stage === 'drill') {
    const D = L.dr;
    if (D.i >= D.q.length) {
      const ks = Object.keys(D.first), right = ks.filter(k => D.first[k] === 'ok').length, missW = [...new Set(ks.filter(k => D.first[k] !== 'ok').map(k => k.slice(2)))];
      h += '<section class="card"><h2>Check yourself: done</h2><p class="vi">Đúng ngay lần đầu ' + right + ' / ' + ks.length + ' câu. Phần này không tính điểm; từ sai được hỏi lại một lần ở cuối lượt và được ưu tiên trong Quick recall.</p>' +
        (missW.length ? '<p class="small muted">Words to watch in the story:</p><div class="rowg">' + missW.map(w => '<span class="chip">' + esc(EI.hw(w)) + '</span>').join('') + '</div>' : '') +
        '<div class="rowg"><button class="btn primary" data-a="stage" data-s="read">Start reading</button><button class="btn" data-a="drillStart" data-again="1">Do it again</button></div></section>';
    } else {
      const key = D.q[D.i], it = EI.drillItem(r, key), sig = 'D|' + r.id + '|' + D.i + '|' + key;
      if (!run || run.sig !== sig) startItem(it, { kind: 'drill', r }, sig);
      h += '<p class="eyebrow">Check yourself · ' + (D.i + 1) + ' / ' + D.q.length + '</p>' + dots(D.q.length, D.i) + itemHTML() + '<div class="rowg"><button class="btn ghost" data-a="stage" data-s="read">Skip to the story</button></div>';
    }
  } else if (L.stage === 'learn') {
    const fo = EI.focus(r), also = [], todo = EI.focus(r).filter(w => EI.status(w) !== 'Known').length;
    h += predictRev(r, L, !!L.prevOpen) + '<p class="vi">' + (r.pass === 3 ? 'Bài đọc dài, không có từ mới: ' + fo.length + ' từ ' + r.level + ' lấy ngẫu nhiên trong cả cấp. Bạn đã học ' + fo.filter(w => EI.status(w) !== 'New').length + ' / ' + fo.length + ' từ này; từ chưa học thì xem nghĩa ở đây trước khi đọc.' : r.pass === 2 ? 'Ôn lại ' + fo.length + ' từ bạn đã gặp ở Pass 1, lần này trong một chuyện mới.' : fo.length + ' từ mục tiêu của bài. Xem hình, đọc nghĩa, nghe, xem câu ví dụ; sau đó làm lượt “Check yourself” để tự nhớ lại từng từ.') + ' Từ nào biết chắc rồi thì bấm Known.</p><section class="card">' + fo.map(w => {
      const e = EI.W[w]; if (!e) return '';
      if (EI.status(w) === 'Known') return '<div class="lw known"><div class="rowg"><b>' + esc(e.hw) + '</b><span class="chip">Known</span><button class="btn ghost" data-a="lKnown" data-w="' + esc(w) + '">undo</button></div></div>';
      return '<div class="lw"><div class="rowg"><b class="def">' + esc(e.hw) + '</b><span class="small muted">' + esc(e.pos) + '</span><span class="ipa">' + esc(e.ipa) + '</span><button class="btn icon ghost" data-a="say" data-t="' + esc(e.hw) + '" aria-label="Hear the word">' + ic('phones') + '</button><span class="small">' + cambA(w, 'Cambridge') + '</span><button class="btn ghost" style="margin-left:auto" data-a="lKnown" data-w="' + esc(w) + '">Known</button></div>' +
        picH(e) + '<p>' + esc(e.def) + '</p>' + viT(openVi.has(w), e.vi, 'lVi', w) + exQ(e, openVi.has(w)) + '</div>'; }).join('') + '</section>' +
      (also.length ? '<details class="card also"><summary><b>Also in this story</b> <span class="small muted">· ' + also.length + ' words, met only</span></summary><p class="vi">Các từ này có trong bài nhưng không phải từ trọng tâm: không cần học trước và không bị hỏi trong Practice. Bấm vào từ trong bài để xem nghĩa; muốn ôn thì bấm “Add to my review”.</p><div class="alsol">' +
        also.map(w => { const e = EI.W[w]; return '<div><b>' + esc(e.hw) + '</b> <span class="small muted">' + esc(e.pos) + '</span> — <span class="vi">' + esc(e.vi) + '</span></div>'; }).join('') + '</div></details>' : '') +
      '<div class="rowg">' + (todo ? '<button class="btn primary" data-a="drillStart">Check yourself (' + todo + ' words)</button><button class="btn" data-a="stage" data-s="read">Skip to the story</button>' : '<button class="btn primary" data-a="stage" data-s="read">Start reading</button>') + '</div>';
  } else if (L.stage === 'read') {
    const c = S.cur;
    h += '<div class="tools"><button class="chip' + (S.settings.hl ? ' on' : '') + '" data-a="tHl">Target words</button><button class="chip' + (c.gr ? ' on' : '') + '" data-a="tGr">Grammar</button><button class="chip' + (c.veil ? ' on' : '') + '" data-a="tVeil">' + ic('phones') + ' first, text after</button><button class="chip' + (c.focus ? ' on' : '') + '" data-a="tFocus">Focus</button></div>' +
      '<p class="vi">Bấm vào một từ để xem nghĩa và nghe; bấm vào một câu để nghe và xem bản dịch. Khi đang phát, bấm vào câu nào thì đọc ngay từ câu đó. Bấm giữ một câu để hiện bản dịch ngay dưới câu.</p>' +
      heroHTML(r) + '<article class="reader' + (S.settings.hl ? ' hl' : '') + (c.gr ? ' gr' : '') + (c.veil ? ' veil' : '') + '" id="reader">' + readerHTML(r) + '</article>' + predictRev(r, L, L.prevOpen !== false) +
      '<div class="rowg"><button class="btn primary" data-a="stage" data-s="gram">Next: grammar in this story</button><button class="btn" data-a="stage" data-s="practice">Go to practice</button></div>';
    // wide screen: the picture sits in the free column on the left of the story (above the word / sentence panel), so the story stays short
    return '<div class="rdgrid"><aside class="side" aria-label="Picture, word and sentence">' + (heroHTML(r) ? '<div class="sidepic">' + heroHTML(r) + '</div>' : '') + '<div class="sidebox" id="side">' + SIDE0 + '</div></aside>' + page(h) + '</div>' + playerHTML();
  } else if (L.stage === 'gram') {
    const mg = EI.mainGram(r), ids = [...new Set((r.grammar || []).map(x => x[0]))].filter(id => EI.gById(id) && id !== mg), G0 = mg && EI.gById(mg);
    if (G0) {   // the main point of this story: the rule in full, its sentences in the story, and the usual mistakes
      const phs = r.grammar.filter(x => x[0] === mg).map(x => x[1]), ss = [];
      r.S.forEach(o => { const ph = phs.find(p => o.plain.toLowerCase().includes(p.toLowerCase())); if (ph && ss.length < 4) ss.push([o, ph]); });
      const lv = ['Not started', 'Practising', 'Solid'][EI.gLevel(mg)];
      h += '<section class="card main-g"><p class="eyebrow">Main grammar point of this story · ' + G0.level + ' · ' + lv + '</p><div class="rowg" style="justify-content:space-between"><h2>' + esc(G0.title) + '</h2><span class="small muted">' + esc(G0.vi) + '</span></div>' +
        '<ul class="vi">' + G0.use.map(u => '<li>' + esc(u) + '</li>').join('') + '</ul>' +
        '<div class="scrollx"><table class="gtable">' + G0.forms.map(f => '<tr><th>' + esc(f[0]) + '</th><td><span class="formula">' + esc(f[1]) + '</span><br>' + esc(f[2]) + (f[3] ? '<br><span class="small vi">' + esc(f[3]) + '</span>' : '') + '</td></tr>').join('') + '</table></div>' +
        (ss.length ? '<p class="small muted">In this story:</p><ul class="exl">' + ss.map(x => '<li>' + markCI(x[0].plain, x[1]) + '<span>' + esc(x[0].vi) + '</span></li>').join('') + '</ul>' : '') +
        ((G0.errors || []).length ? '<p class="small muted">Mistakes Vietnamese learners often make:</p><ul class="errl">' + G0.errors.map(e => '<li><s>' + esc(e[0]) + '</s> → <b>' + esc(e[1]) + '</b><br><span class="small vi">' + esc(e[2]) + '</span></li>').join('') + '</ul>' : '') +
        '<p class="vi">Phần Grammar của Practice chỉ hỏi chủ điểm này, phần lớn là câu phải tự gõ.</p><div><button class="btn ghost" data-a="gram" data-id="' + mg + '">Open the full lesson: ' + esc(G0.title) + '</button></div></section>' +
        (ids.length ? '<h3>Also in this story</h3>' : '');
    }
    h += (G0 ? '' : '<p class="vi">Các cấu trúc chính của bài, giải thích bằng chính câu trong bài.</p>') + ids.map(id => {
      const g = EI.gById(id), phs = r.grammar.filter(x => x[0] === id).map(x => x[1]), ss = [];
      r.S.forEach(o => { const ph = phs.find(p => o.plain.toLowerCase().includes(p.toLowerCase())); if (ph && ss.length < 3) ss.push([o, ph]); });
      return '<section class="card"><div class="rowg" style="justify-content:space-between"><h2>' + esc(g.title) + '</h2><span class="small muted">' + esc(g.vi) + '</span></div><p class="vi">' + esc(g.use[0]) + '</p>' +
        '<p>' + g.forms.slice(0, 2).map(f => '<span class="small muted">' + esc(f[0]) + ':</span> <span class="formula">' + esc(f[1]) + '</span>').join('<br>') + '</p>' +
        '<ul class="exl">' + ss.map(x => '<li>' + markCI(x[0].plain, x[1]) + '<span>' + esc(x[0].vi) + '</span></li>').join('') + '</ul>' +
        '<div><button class="btn ghost" data-a="gram" data-id="' + id + '">Open the full lesson: ' + esc(g.title) + '</button></div></section>'; }).join('') +
      '<div class="rowg"><button class="btn primary" data-a="stage" data-s="practice">Start practice</button></div>';
  } else if (L.stage === 'practice') {
    if (!L.q) newTest(r, L);
    const parts = partsOf(r, L), end = partEnd(r, L), cur = parts.findIndex(x => x.at === L.pi), sec = secOf(r, L.q[L.pi]);
    let open = 0, items = '';
    for (let i = L.pi; i < end; i++) {
      const ref = L.q[i], sig = 'L|' + r.id + '|' + i + '|' + ref, it = resolveQ(r, ref);
      if (L.res[i] && !runs.has(sig)) { items += '<div class="qcard old"><p class="eyebrow">' + esc(it.head || 'Question') + '</p><p class="small muted">' + ic(L.res[i] === 'bad' ? 'x' : 'check') + ' Answered earlier</p></div>'; continue; }
      if (!L.res[i]) open++;
      if (!runs.has(sig)) { const x = startItem(it, { kind: 'lesson', r }, sig); x.multi = true; x.idx = i; runs.set(sig, x); }
      run = runs.get(sig);
      items += (it.fu ? '<p class="eyebrow fu">Extra practice · not scored</p>' : '') + itemHTML();
    }
    run = null;
    h += '<div class="parts">' + parts.map((x, k) => '<span class="chip' + (k === cur ? ' on' : '') + '">' + (k < cur ? ic('check') : '') + (k + 1) + '. ' + esc(partName(r, x.s)) + '</span>').join('') + '</div>' +
      (L.long ? '<p class="eyebrow">Part ' + (cur + 1) + ' of ' + parts.length + ' · ' + SEC[sec] + ' · ' + (end - L.pi) + ' questions</p>' : '') +
      (end - L.pi < 2 ? '' : '<div class="meter"><i style="width:' + Math.round((end - L.pi - open) / (end - L.pi) * 100) + '%"></i></div>') +
      '<p class="vi">' + (L.long ? 'Trả lời hết các câu trong phần này, theo thứ tự nào cũng được, rồi sang phần sau.' : PARTVI[sec === 'mission' ? ((EI.MS[r.id] || {}).chat ? 'chat' : (EI.MS[r.id] || {}).fix ? 'fix' : 'ask') : sec === 'story' && (EI.MS[r.id] || {}).ev ? 'seq' : sec]) + '</p>' + items +
      '<div class="rowg partnext">' + (open ? (end - L.pi < 2 ? '' : '<span class="small muted">' + open + ' question' + (open > 1 ? 's' : '') + ' left in this part</span>') : '<button class="btn primary" data-a="nextPart">' + (end >= L.q.length ? 'See my score' : 'Next: ' + esc(partName(r, secOf(r, L.q[end])))) + '</button>') + '</div>' +
      (!L.long && L.pi === 0 && !Object.keys(L.res).length ? '<p class="small muted">Prefer a test? <button class="btn small ghost" data-a="longTest">Take the long test (about 20 questions)</button></p>' : '');
  } else if (L.stage === 'write') {
    h += scoreCard(r) + '<section class="card"><h2>Tell it in your own words</h2><p class="vi">' + esc(r.write.vi) + ' Phần này không chấm điểm.</p><div class="rowg">' + r.write.use.map(w => '<span class="chip">' + esc(w) + '</span>').join('') + '</div>' +
      '<textarea id="wr" placeholder="Write 2–4 sentences in English">' + esc(L.text || '') + '</textarea>' +
      '<div class="note" id="retell"><b>Or tell it out loud</b><p class="vi">Kể lại câu chuyện bằng lời của bạn trong 30–60 giây, rồi nghe lại chính mình và so với bài mẫu. Bản thu chỉ nằm trong bộ nhớ của trang, không lưu và không gửi đi đâu. Không chấm điểm.</p>' + (rec.err && !sh ? '<p class="small" style="color:var(--bad)">' + esc(rec.err) + '</p>' : '') +
      '<div class="rowg"><button class="btn" data-a="recToggle">' + ic('mic') + (rec.on ? 'Stop recording' : rec.url && rec.owner === 'retell' ? 'Record again' : 'Record') + '</button>' + (rec.on ? '<span class="small muted">Recording… speak for 30–60 seconds, then stop.</span>' : '') + (rec.url && rec.owner === 'retell' && !rec.on ? '<button class="btn" data-a="rtPlay">' + ic('play') + 'Hear myself</button>' : '') + '<button class="btn" data-a="rtModel">' + ic('phones') + 'Hear the model</button></div></div>' +
      (L.shown ? '<div class="fb"><p class="small muted">A model answer, to compare with yours (not graded)</p><blockquote>' + esc(r.write.model) + '</blockquote></div><div class="rowg"><button class="btn primary" data-a="finishLesson">Finish the lesson</button></div>'
        : '<div class="rowg"><button class="btn primary" data-a="wShow">Compare with a model</button></div>') + '<div class="note"><b>Muốn được sửa từng lỗi?</b><p class="vi">Nút này chép bài viết của bạn kèm lời nhờ sửa. Dán vào Claude để nhận bản sửa có giải thích.</p><div><button class="btn" data-a="wCopy">Copy my text for correction</button></div></div></section>';
  } else {
    const nr = EI.nextReading(), q = recallQ(r), miss = Object.keys(L.miss || {});
    h += scoreCard(r) + (miss.length ? '<section class="card"><h3>Words to look at again</h3><div class="rowg">' + miss.map(w => '<button class="chip" data-a="word" data-w="' + esc(w) + '">' + esc(EI.hw(w)) + '</button>').join('') + '</div></section>' : '') +
      '<section class="fact"><p class="eyebrow">Added to your fact collection</p><p>' + esc(r.fact.card) + '</p></section>' +
      '<section class="card"><h2>One more true detail</h2><p class="reader" style="font-size:1.05em">' + esc(r.fact.bonus) + '</p></section>';
    const t = EI.tById(S.cur.tr) || EI.trailOf(r.id);
    if (t) { const n = EI.trailDone(t), tn = EI.trailNext(t), ans = (S.trail || {})[t.id];
      h += '<section class="card"><p class="eyebrow">Story trail · ' + n + ' of ' + t.S.length + ' read</p><h2>' + esc(t.title) + '</h2><p>' + esc(t.q) + '</p><p class="vi">' + (n < EI.TRAIL_OPEN ? 'Chuyện này thuộc một mạch chuyện. Đọc thêm ' + (EI.TRAIL_OPEN - n) + ' chuyện nữa trong mạch để mở câu hỏi lớn.' : ans ? 'Bạn đã trả lời câu hỏi này; có thêm chuyện mới thì thử sửa lại câu trả lời.' : 'Bạn đã đọc đủ chuyện để trả lời câu hỏi này.') + '</p><div class="rowg">' + (n >= EI.TRAIL_OPEN && !ans ? '<button class="btn primary" data-a="trail" data-id="' + t.id + '">Answer the question</button>' : '') + (tn ? '<button class="btn" data-a="openR" data-id="' + tn.id + '" data-tr="' + t.id + '">Next on the trail: ' + esc(tn.title) + '</button>' : '') + '<button class="btn ghost" data-a="trail" data-id="' + t.id + '">See the trail</button></div></section>'; }
    if (q.length) h += '<section class="card"><h3>Quick recall before you go</h3><p class="vi">Ta quên nhanh nhất trong 24 giờ đầu. Lượt này gồm ' + q.length + ' mục: các từ khó nhất của bài này và những từ của bài trước đã đến hạn ôn.</p><div class="rowg"><button class="btn primary" data-a="recall" data-id="' + r.id + '">Start quick recall</button></div></section>';
    h += '<div class="rowg">' + (nr ? '<button class="btn" data-a="openR" data-id="' + nr.id + '">Next story: ' + esc(nr.title) + '</button>' : '') + '<button class="btn" data-a="retake">Take the practice again</button><button class="btn" data-a="longTest">Long test (about 20 questions)</button><button class="btn ghost" data-a="go" data-v="today">Back to Today</button></div>';
  }
  return page(h);
}
function recallQ(r) {   // hardest new words of this story first, then words of earlier stories that are due
  const L = S.lessons[r.id] || {}, miss = L.miss || {};
  const mine = EI.focus(r).filter(w => S.words[w] && S.words[w].s === 'srs' && S.words[w].step === 0).sort((a, b) => (miss[b] || 0) - (miss[a] || 0) || EI.W[b].diff - EI.W[a].diff).slice(0, 8).map(w => 'w|' + w);
  const old = EI.due().filter(k => !(k[0] === 'w' && EI.focus(r).includes(k.slice(2)))).slice(0, Math.max(0, S.settings.cap - mine.length));
  return [...mine, ...old];
}
function resolveQ(r, ref) {
  if (ref[0] === 'F') return Object.assign({}, resolveQ(r, ref.slice(1)), { fu: 1 });   // follow-up after a mistake: practice only
  const M = EI.MS[r.id] || {};
  if (ref === 'S') return { t: 'seq', k: 'c:seq', ev: M.ev, head: 'What happened first?' };
  if (ref[0] === 't') return EI.spots(r)[+ref.slice(1)];
  if (ref === 'm') return M.chat ? Object.assign({ t: 'chat', k: 'c:chat', head: 'A message from ' + M.chat.who }, M.chat) : { t: 'fix', k: 'c:fix', ps: M.fix, bad: M.fix.flat().filter(x => typeof x !== 'string'), head: 'Find the mistakes' };
  if (ref === 'k') { const kw = S.lessons[r.id].kw || [], bl = EI.cloze(r).flatMap(c => c.blanks).filter(b => kw.includes(b.lem)); return { t: 'cloze', k: 'w:cloze', head: 'Your words in the story', chunk: { sents: [...new Set(bl.map(b => b.si))], blanks: bl } }; }
  if (ref.startsWith('e|')) { const [, gid, i] = ref.split('|'), m = EI.EM[gid][+i], g = EI.gById(gid); return { t: 'fix', k: 'g:' + gid, who: m.who, subj: m.subj, ps: m.ps, bad: m.ps.flat().filter(x => typeof x !== 'string'), head: 'Fix the email · ' + g.title }; }
  if (ref[0] === 'p') return r.practice[+ref.slice(1)];
  if (ref[0] === 'x') return r.extra[+ref.slice(1)];
  if (ref[0] === 'z') return { t: 'cloze', k: 'w:cloze', chunk: EI.cloze(r)[+ref.slice(1)], head: 'The story with gaps' };
  if (ref[0] === 'g') { const x = EI.gItem(ref); return Object.assign({}, x.it, { k: 'g:' + x.g.id, head: 'Grammar · ' + x.g.title }); }
  const w = ref.slice(2), e = EI.W[w], s = EI.sentsOf(w).filter(x => x.kind === 'x')[0]; // 'w:word' -> a new sentence with this word
  return { t: 'gap', k: ref, head: 'One more with this word', q: s.cloze, a: [s.surf, e.hw], why: e.hw + ' — ' + e.def };
}
function readerHTML(r) {
  let p = -1, h = '';
  r.S.forEach(o => {
    if (o.p !== p) { h += (p >= 0 ? '</p>' : '') + '<p>'; p = o.p; }
    h += '<span class="sn" data-si="' + o.i + '">' + o.tk.map((t, j) => t.w ? '<span class="tk' + (t.tg && EI.isFocus(r, t.lem) ? ' tg' : '') + (t.g ? ' g' : '') + '" data-j="' + j + '">' + esc(t.t) + '</span>' : esc(t.t)).join('') + '</span> ';
  });
  return h + '</p>';
}
A.drillStart = d => { const r = EI.rById(S.cur.rid), L = S.lessons[r.id]; if (!L.dr || d.again) L.dr = { q: EI.drillQueue(r), i: 0, first: {}, again: {} }; L.stage = 'drill'; run = null; EI.save(); render(); $('#main').scrollTop = 0; pushNav(); };
A.reguess = d => { const L = S.lessons[S.cur.rid]; L.guess = +d.i; L.prevOpen = true; EI.save(); keep(); };
A.known = d => {   // a story the learner already knows leaves Today; it stays in the list and can be opened or put back at any time
  const on = !EI.skipped(d.id); EI.setSkip(d.id, on); EI.save();
  if (on) { toast('Bỏ khỏi Today: ' + EI.rById(d.id).title); if (S.cur.v === 'reading') { go({ v: 'today' }); return; } }
  keep();
};
A.guess = d => { if (EI.skipped(S.cur.rid)) EI.setSkip(S.cur.rid, false); const L = S.lessons[S.cur.rid]; L.guess = +d.i; L.stage = 'learn'; EI.save(); render(); $('#main').scrollTop = 0; };
A.lVi = d => { if (openVi.has(d.w)) openVi.delete(d.w); else openVi.add(d.w); keep(); };
A.lKnown = d => { EI.setKnown(d.w, EI.status(d.w) !== 'Known'); EI.save(); keep(); };
A.stage = d => {
  const r = EI.rById(S.cur.rid), L = S.lessons[r.id]; let s = d.s;
  EI.audio.stop(); P.on = false; S.cur.focus = false; closeSheet();
  if (s === 'practice') { s = L.pst || 'practice'; if (s === 'practice' && !L.q) newTest(r, L); }
  L.stage = s; if (s === 'practice' || s === 'write' || s === 'done') L.pst = s;
  run = null; EI.save(); render(); if (!(s === 'read' && L.scroll)) $('#main').scrollTop = 0; pushNav();
};
A.longTest = () => { const r = EI.rById(S.cur.rid), L = S.lessons[r.id]; newTest(r, L, true); L.stage = L.pst = 'practice'; run = null; EI.save(); render(); $('#main').scrollTop = 0; };
A.retake = () => { const r = EI.rById(S.cur.rid), L = S.lessons[r.id]; newTest(r, L); L.stage = L.pst = 'practice'; run = null; EI.save(); render(); $('#main').scrollTop = 0; };
A.tHl = (d, el) => { S.settings.hl = !S.settings.hl; EI.save(); $('#reader').classList.toggle('hl', S.settings.hl); el.classList.toggle('on', S.settings.hl); };
A.tGr = (d, el) => { S.cur.gr = !S.cur.gr; EI.save(); $('#reader').classList.toggle('gr', S.cur.gr); el.classList.toggle('on', S.cur.gr); if (S.cur.gr) toast('Blue underline = grammar of this story. Tap one to open the lesson.'); };
A.tVeil = (d, el) => { S.cur.veil = !S.cur.veil; EI.save(); $('#reader').classList.toggle('veil', S.cur.veil); el.classList.toggle('on', S.cur.veil); if (S.cur.veil) toast('Text is hidden until you hear each sentence.'); };
A.tFocus = () => { const m = $('#main').scrollTop; S.cur.focus = !S.cur.focus; EI.save(); render(); $('#main').scrollTop = m; };
const copyFix = (what, lv, t) => {
  const msg = 'Tôi đang học tiếng Anh, trình độ ' + lv + '. ' + what + '\nHãy: (1) chỉ ra từng lỗi, giải thích ngắn bằng tiếng Việt và đưa câu đúng; (2) viết lại cả đoạn cho tự nhiên nhưng vẫn dùng từ dễ; (3) nêu một lỗi tôi nên chú ý nhất.\n\nĐoạn của tôi:\n' + t;
  const done = () => toast('Copied. Paste it into Claude.'), fail = () => { const x = document.createElement('textarea'); x.value = msg; document.body.appendChild(x); x.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } x.remove(); if (ok) done(); else toast('Could not copy on this browser.'); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg).then(done, fail); else fail();
};
A.wCopy = () => {
  const r = EI.rById(S.cur.rid), L = S.lessons[r.id], t = ($('#wr') ? $('#wr').value : L.text || '').trim(); if (!t) { toast('Write a few sentences first.'); return; }
  L.text = t; EI.save();
  copyFix('Tôi vừa đọc bài “' + r.title + '” và viết đoạn dưới đây.', r.level === CAR ? 'B1' : r.level, t);
};
A.wShow = () => { const L = S.lessons[S.cur.rid]; L.text = $('#wr').value; L.shown = true; EI.save(); render(); };
A.finishLesson = () => {
  const r = EI.rById(S.cur.rid), L = S.lessons[r.id], t = EI.today();
  if ((L.text || '').trim()) S.sentences.push({ en: L.text.trim(), kind: 'written', d: t, src: r.title });
  L.stage = L.pst = 'done'; L.doneDay = t; S.lastKind = 'reading';
  EI.focus(r).forEach(w => { if (EI.status(w) === 'New') EI.enroll(w, t); });   // only focus words go into the review schedule
  const seen = new Set(); // words from earlier stories met again here, in the right sense: a light re-meeting
  r.S.forEach(o => o.tk.forEach(x => { if (x.tg && x.lem && !r.targets.includes(x.lem)) seen.add(x.lem); }));
  seen.forEach(w => { const rc = S.words[w]; if (rc && rc.s === 'srs') { rc.enc = (rc.enc || 0) + 1; rc.m = Math.min(1.6, rc.m * 1.03); rc.h.push([t, 'seen', 'ok']); } });
  if (!S.facts.includes(r.id)) S.facts.push(r.id);
  EI.log('l', 1); EI.log('w', r.wc); EI.save(); render(); $('#main').scrollTop = 0;
};
A.recall = d => { const r = EI.rById(d.id), q = recallQ(r); if (q.length) go({ v: 'review', q, i: 0, tag: 'end', then: { kind: 'done', id: r.id } }); };

/* ----- player: one compact row fixed at the bottom of the story ----- */
/* time bar: the reading as one track (sum of sentence lengths), shown at the chosen speed; drag to jump */
function track(r) {
  const k = r.id + '|' + (EI.audio.rec() ? 1 : 0);
  if (P.trk && P.trk.k === k) return P.trk;
  let t = 0, est = false; const at = r.S.map(o => { const d = EI.audio.dur(o.plain), a = t; t += d.s; est = est || d.est; return a; });
  return (P.trk = { k, at, total: t, est });
}
const mmss = x => { x = Math.max(0, Math.round(x)); return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); };
function heardAt(r) { const T = track(r), i = P.rid === r.id ? P.i : 0, p = P.on ? EI.audio.pos() : null; return Math.min(T.total, T.at[i] + (p != null ? p : (P.start || 0))); }
function paintTime() {
  const r = S.cur.rid && EI.rById(S.cur.rid), bar = $('#pseek'); if (!r || !bar) return;
  const T = track(r), rate = S.settings.rate || 1, now = P.drag != null ? P.drag : heardAt(r);
  if (P.drag == null) bar.value = now.toFixed(1);
  bar.max = T.total.toFixed(1);
  const lab = $('#ptime'); if (lab) lab.textContent = mmss(now / rate) + ' / ' + (T.est ? '~' : '') + mmss(T.total / rate);
}
setInterval(() => { if (P.on) paintTime(); }, 250);
function seekTo(sec) {
  const r = EI.rById(S.cur.rid); if (!r) return;
  const T = track(r); let i = 0; while (i + 1 < T.at.length && T.at[i + 1] <= sec) i++;
  P.rid = r.id; P.i = i; P.start = Math.max(0, sec - T.at[i]);
  if (T.est || !EI.audio.fileFor(r.S[i].plain)) P.start = 0;   // the browser voice can only start at a sentence
  if (P.on) speakIdx(true); else { P.touched = true; paintPlayer(); }
}
function playerHTML() {
  return '<div class="player" role="group" aria-label="Audio player">' +
    '<div class="ptrack"><input type="range" id="pseek" min="0" max="1" step="0.1" value="0" aria-label="Position in the story"><span id="ptime" class="ptime">0:00 / 0:00</span></div>' +
    '<div class="pctl">' + ic('phones') +
    '<button class="btn icon" data-a="pPrev" aria-label="Previous sentence">' + ic('prev') + '</button>' +
    '<button class="btn icon" id="pplay" data-a="pPlay" aria-label="Play or pause">' + ic('play') + '</button>' +
    '<button class="btn icon" data-a="pNext" aria-label="Next sentence">' + ic('next') + '</button>' +
    '<button class="btn icon" data-a="pAgain" aria-label="Hear this sentence again">' + ic('again') + '</button>' +
    '<span class="pseekg"><button class="btn small" data-a="pBack" aria-label="Go back ' + step() + ' seconds">−' + step() + 's</button>' +
    '<select id="pstep" aria-label="How far back or forward">' + STEPS.map(x => '<option value="' + x + '"' + (step() === x ? ' selected' : '') + '>' + x + ' s</option>').join('') + '</select>' +
    '<button class="btn small" data-a="pFwd" aria-label="Go forward ' + step() + ' seconds">+' + step() + 's</button></span>' +
    '<select id="prate" aria-label="Speed">' + [0.5, 0.75, 1, 1.25, 1.5, 2].map(x => '<option value="' + x + '"' + (S.settings.rate === x ? ' selected' : '') + '>' + x + '×</option>').join('') + '</select></div></div>';
}
function paintPlayer() {
  const b = $('#pplay'); if (!b) return;
  b.innerHTML = ic(P.on ? 'pause' : 'play');
  document.querySelectorAll('.sn.now').forEach(e => e.classList.remove('now'));
  const el = document.querySelector('.sn[data-si="' + P.i + '"]');
  if (el && (P.on || P.touched)) { el.classList.add('now', 'heard'); if (P.on) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  paintTime();
}
function speakIdx(auto) {
  const r = EI.rById(S.cur.rid); if (!r) return;
  if (P.rid !== r.id) { P.rid = r.id; P.i = 0; }
  P.i = Math.max(0, Math.min(r.S.length - 1, P.i)); P.touched = true;
  const seq = ++P.seq, start = P.start || 0; P.start = 0; paintPlayer();
  EI.audio.say(r.S[P.i].plain, { start, onend: ok => { if (seq !== P.seq) return; if (ok && auto && P.on) { if (P.i + 1 < r.S.length) { P.i++; speakIdx(true); } else { P.on = false; paintPlayer(); } } else if (!ok) { P.on = false; paintPlayer(); } } });
}
A.pPlay = () => { if (!EI.audio.ok) { toast('This device has no speech voice.'); return; } const r = EI.rById(S.cur.rid); if (P.rid !== r.id) { P.rid = r.id; P.i = 0; } P.on = !P.on; if (P.on) speakIdx(true); else { P.start = EI.audio.pos() || 0; P.seq++; EI.audio.stop(); paintPlayer(); EI.save(); } };
A.pPrev = () => { P.i--; P.start = 0; speakIdx(P.on); };
A.pNext = () => { P.i++; P.start = 0; speakIdx(P.on); };
A.pAgain = () => { P.start = 0; speakIdx(P.on); };
/* back / forward by a few seconds of the story (the length is chosen in the player); with the browser voice it lands on a sentence start */
const STEPS = [2, 3, 5, 10, 15, 30], step = () => (S && S.settings.seek) || 5;
function seekBy(d) { const r = EI.rById(S.cur.rid); if (!r) return; const T = track(r), x = heardAt(r) + d * (S.settings.rate || 1); seekTo(Math.max(0, Math.min(T.total - 0.05, x))); }
A.pBack = () => seekBy(-step());
A.pFwd = () => seekBy(step());
/* keyboard shortcuts: the learner presses the key they want for each action (Settings → Audio) */
const KEYACT = [['play', 'Play / pause'], ['back', 'Go back (seconds chosen in the player)'], ['fwd', 'Go forward (seconds chosen in the player)'], ['again', 'Hear the sentence again']];
let keyCap = null;   // the action waiting for a key press
const keyLabel = e => { const c = e.code, base = c === 'Space' ? 'Space' : /^Key[A-Z]$/.test(c) ? c.slice(3) : /^Digit\d$/.test(c) ? c.slice(5) : { ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓' }[c] || (e.key && e.key.length === 1 ? e.key.toUpperCase() : e.key || c);
  return (e.ctrlKey ? 'Ctrl+' : '') + (e.altKey ? 'Alt+' : '') + (e.shiftKey ? 'Shift+' : '') + (e.metaKey ? 'Cmd+' : '') + base; };
const keyHit = (k, e) => k && k.code === e.code && !!k.alt === e.altKey && !!k.ctrl === e.ctrlKey && !!k.shift === e.shiftKey && !!k.meta === e.metaKey;
A.keySet = d => { keyCap = d.k; keep(); };
A.keyClear = d => { delete S.settings.keys[d.k]; keyCap = null; EI.save(); keep(); };

/* ----- word / sentence sheet ----- */
function openSheet(si, j) {
  const r = EI.rById(S.cur.rid), o = r.S[si];
  sh = { r, o, j, t: j == null ? null : o.tk[j], vi: !!(sh && sh.vi), viW: false, shadow: false };
  if (rec.owner !== 'sheet') { rec.url = null; rec.owner = 'sheet'; }
  rec.err = '';
  const jump = P.on && (P.rid !== r.id || P.i !== si);   // playing: go straight to the sentence that was tapped
  P.i = si; P.rid = r.id; P.touched = true; P.start = 0;
  if (jump) speakIdx(true); else paintPlayer();
  drawSheet();
}
const SIDE0 = '<p class="small muted vi">Bấm vào một từ để xem nghĩa, nghe và tra từ điển; bấm vào một câu để nghe và xem bản dịch. Nội dung hiện ở khung này.</p>';
function closeSheet() { sh = null; const s = $('#sheet'); if (s) { s.hidden = true; s.innerHTML = ''; } const sd = $('#side'); if (sd) sd.innerHTML = SIDE0; if (rec.on && rec.mr) rec.mr.stop(); }
function glossOf(r, t) { const g = r.gloss || {}, k = t.toLowerCase(); return g[k] || g[k.replace(/(es|s|ed|d|ing)$/, '')] || g[k.replace(/(s|d)$/, '')] || null; }
// a target word in the word panel: the sentence where the learner met it before, in another story
function metSheet(e, r) {
  const ms = metIn(e, r.id); if (!ms.length) return '';
  const m = ms[(sh.mi || 0) % ms.length];
  return '<div class="met"><p class="small muted">You met it in “' + esc(m.r.title) + '”' + (ms.length > 1 ? ' <button class="btn small ghost" data-a="shMet">another (' + ms.length + ')</button>' : '') + '</p>' + metQ(m, sh.viW) + '</div>';
}
function drawSheet() {
  if (!sh) return;
  const { r, o, t } = sh; let h = '';
  const close = '<div class="rowg"><span class="grow" style="flex:1"></span><button class="btn icon ghost" data-a="closeSheet" aria-label="Close">' + ic('x') + '</button></div>';
  if (t) {
    const lem = t.lem || EI.lemma(t.t), e = lem && EI.W[lem], g0 = !t.tg && glossOf(r, t.t), gl = !e && g0, ctx = e && g0;   // ctx: untagged word whose meaning in this story differs from the list entry (World’s Fair vs fair = công bằng)
    h += '<div class="rowg"><span class="sw">' + esc(t.t) + '</span>' + (e ? '<span class="ipa">' + esc(e.ipa) + '</span>' : '') + '<button class="btn icon" data-a="say" data-t="' + esc(e ? e.hw : t.t) + '" aria-label="Hear the word">' + ic('phones') + '</button></div>';
    if (ctx) h += '<p class="small muted">Nghĩa trong câu này:</p><p class="vibox">' + esc(ctx) + '</p>';
    if (e) h += (e.hw !== t.t.toLowerCase() ? '<p class="small muted">form of <b>' + esc(e.hw) + '</b> · ' + esc(e.pos) + '</p>' : '<p class="small muted">' + esc(e.pos) + '</p>') + (ctx ? '' : picH(e)) + '<p class="def">' + esc(e.def) + '</p>' +
      viT(sh.viW, e.vi, 'shViW') + (t.tg ? metSheet(e, r) : '') +
      (t.tg ? '' : '<p class="small muted">' + (ctx ? 'Trên đây là nghĩa thường gặp của <b>' + esc(e.hw) + '</b>; trong câu này từ mang nghĩa khác (xem ô phía trên).' : 'Nghĩa trong từ điển của từ này; trong câu có thể khác đôi chút — xem bản dịch câu.') + '</p>');
    else h += gl ? '<p class="vibox">' + esc(gl) + '</p>' : '<p class="vi">Chưa có mục cho từ này. Xem bản dịch cả câu bên dưới, hoặc mở từ điển.</p>';
    h += '<p class="small">' + cambA(e ? e.w : t.t) + (e ? ' · <a href="#" data-a="word" data-w="' + esc(e.w) + '">full entry</a>' : '') + '</p>';
    const mk = t.t.toLowerCase(), stt = e ? EI.status(e.w) : null;   // any word can go into the review plan, with this sentence as its context
    if (e) h += stt === 'New' ? '<div><button class="btn" data-a="shAdd">' + ic('star') + 'Add to my review</button></div>' : '<p class="small muted"><i class="st ' + stt + '"></i> ' + (stt === 'Known' ? 'Marked as Known' : 'In your review plan · ' + stt) + '</p>';
    else h += S.mine[mk] ? '<div class="rowg"><span class="chip">In your review plan ✓</span><button class="btn ghost" data-a="shRm">remove</button></div>' : '<div><button class="btn" data-a="shAdd">' + ic('star') + 'Add to my review</button></div>';
    if (t.g && EI.gById(t.g)) h += '<div><button class="btn" data-a="gram" data-id="' + t.g + '">Grammar here: ' + esc(EI.gById(t.g).title) + '</button></div>';
  }
  const cut = h.length;
  h += '<p class="exq">' + esc(o.plain) + '</p>' + (sh.vi ? '<p class="viline">' + esc(o.vi) + '</p>' : '');
  const saved = S.sentences.some(x => x.kind === 'saved' && x.en === o.plain);
  h += '<div class="rowg"><button class="btn icon" data-a="shSay" aria-label="Hear this sentence">' + ic('phones') + '</button><button class="btn' + (sh.vi ? ' on' : '') + '" data-a="shVi">Tiếng Việt</button>' +
    '<button class="btn' + (saved ? ' on' : '') + '" data-a="shSave">' + ic('star') + (saved ? 'Saved' : 'Save') + '</button><button class="btn' + (sh.shadow ? ' on' : '') + '" data-a="shShadow">' + ic('mic') + 'Speak along</button></div>';
  if (sh.shadow) h += '<div class="note"><p class="vi">Nghe câu, tự thu giọng mình, rồi nghe hai bản liền nhau để so. Bản thu chỉ nằm trong bộ nhớ của trang này, không lưu và không gửi đi đâu. Không chấm điểm.</p>' +
    (rec.err ? '<p class="small" style="color:var(--bad)">' + esc(rec.err) + '</p>' : '') +
    '<div class="rowg"><button class="btn" data-a="recToggle">' + ic('mic') + (rec.on ? 'Stop recording' : rec.url ? 'Record again' : 'Record') + '</button>' + (rec.url && !rec.on ? '<button class="btn primary" data-a="recCompare">' + ic('play') + 'Model, then me</button>' : '') + '</div></div>';
  const side = $('#side'), s = $('#sheet');
  if (side && side.offsetParent) {   // wide screen: the empty space beside the story holds it (word on top, sentence below)
    side.innerHTML = (cut ? '<section class="card sidecard">' + close + h.slice(0, cut) + '</section><section class="card sidecard">' : '<section class="card sidecard">' + close) + h.slice(cut) + '</section>';
    s.hidden = true; s.innerHTML = ''; return;
  }
  s.innerHTML = '<div class="sheet" role="dialog" aria-label="Word and sentence">' + close + h + '</div>'; s.hidden = false;
}
A.camPop = d => { const u = camb(d.w), W = 520, H = Math.min(760, screen.availHeight - 60);
  const w = window.open(u, 'cambridge', 'popup=yes,width=' + W + ',height=' + H + ',left=' + Math.max(0, screen.availWidth - W - 40) + ',top=40');
  if (w) { try { w.opener = null; } catch (e) {} w.focus(); } else window.open(u, '_blank', 'noopener'); };
window.addEventListener('resize', () => { if (sh) drawSheet(); });   // side panel <-> pop-up when the window changes size
A.navBack = () => history.back();
A.navFwd = () => history.forward();
A.closeSheet = closeSheet;
A.shAdd = () => { const lem = sh.t.lem || EI.lemma(sh.t.t), e = lem && EI.W[lem]; if (e) EI.enroll(e.w, EI.today()); else EI.addMine(sh.r, sh.o.i, sh.j); EI.save(); drawSheet(); toast('Added. You will meet this word again in your reviews, inside this sentence.'); };
A.shRm = () => { delete S.mine[sh.t.t.toLowerCase()]; EI.save(); drawSheet(); };
A.mineRm = d => { delete S.mine[d.k]; EI.save(); render(); };
const recRedraw = () => { if (sh) drawSheet(); else render(); };
A.rtPlay = () => { if (rec.url) new Audio(rec.url).play().catch(() => {}); };
A.rtModel = () => { const r = EI.rById(S.cur.rid), L = S.lessons[r.id], w = $('#wr'); if (w) L.text = w.value; L.shown = true; EI.save(); render(); EI.audio.say(r.write.model); };
A.shMet = () => { sh.mi = (sh.mi || 0) + 1; drawSheet(); };
A.shViW = () => { sh.viW = !sh.viW; drawSheet(); };
A.shVi = () => { sh.vi = !sh.vi; drawSheet(); };
A.shSay = () => { P.seq++; P.on = false; paintPlayer(); EI.audio.say(sh.o.plain); };
A.shSave = () => { const en = sh.o.plain, i = S.sentences.findIndex(x => x.kind === 'saved' && x.en === en); if (i >= 0) S.sentences.splice(i, 1); else S.sentences.push({ en, vi: sh.o.vi, kind: 'saved', d: EI.today(), src: sh.r.title }); EI.save(); drawSheet(); };
A.shShadow = () => { sh.shadow = !sh.shadow; drawSheet(); };
A.recToggle = async () => {
  if (rec.on) { rec.mr.stop(); return; }
  const own = sh ? 'sheet' : 'retell'; if (rec.owner !== own) { rec.url = null; rec.owner = own; }
  try {
    if (!navigator.mediaDevices || typeof MediaRecorder === 'undefined') throw new Error('unsupported');
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    rec.chunks = []; rec.mr = new MediaRecorder(st); rec.err = '';
    rec.mr.ondataavailable = e => rec.chunks.push(e.data);
    rec.mr.onstop = () => { st.getTracks().forEach(x => x.stop()); if (rec.url) URL.revokeObjectURL(rec.url); rec.url = URL.createObjectURL(new Blob(rec.chunks, { type: rec.mr.mimeType })); rec.on = false; if (rec.owner === 'retell' && S.lessons[S.cur.rid]) { S.lessons[S.cur.rid].spoke = 1; EI.save(); } recRedraw(); };
    rec.mr.start(); rec.on = true; recRedraw();
  } catch (e) { rec.err = 'Không dùng được micro ở đây (trình duyệt chặn hoặc trang chưa chạy qua https). Bạn vẫn có thể nghe và nói theo.'; recRedraw(); }
};
A.recCompare = () => { const play = () => { const a = new Audio(rec.url); a.play().catch(() => {}); }; if (EI.audio.ok) EI.audio.say(sh.o.plain, { onend: play }); else play(); };
function toggleVi(el) {
  const nx = el.nextElementSibling;
  if (nx && nx.classList.contains('viline')) { nx.remove(); return; }
  const o = EI.rById(S.cur.rid).S[+el.dataset.si], d = document.createElement('span'); d.className = 'viline'; d.textContent = o.vi; el.after(d);
}

/* ================= Progress ================= */
function vProgress() {
  const t = EI.today(), D = S.days, cov = EI.cover(), fc = EI.forecast(), cnt = { New: 0, Learning: 0, Familiar: 0, Strong: 0, Mastered: 0, Known: 0 };
  Object.keys(EI.W).forEach(w => cnt[EI.status(w)]++);
  const wk = { days: 0, t: 0, r: 0, l: 0, w: 0, a: 0 }, all = { w: 0, a: 0, t: 0 };
  for (const d in D) { all.w += D[d].w; all.a += D[d].a; all.t += D[d].t; if (d > t - 7) { if (D[d].r || D[d].l || D[d].t > 60) wk.days++; for (const k of ['t', 'r', 'l', 'w', 'a']) wk[k] += D[d][k]; } }
  const newWk = Object.values(S.words).filter(r => r.s === 'srs' && r.first > t - 7).length, mins = s => Math.round(s / 60);
  let h = '<div class="ph"><h1>Progress</h1></div>';
  h += '<section class="plain" id="p-week"><h2>This week</h2><div class="stats"><div class="stat"><b>' + wk.days + '</b><span>days studied (last 7)</span></div><div class="stat"><b>' + mins(wk.t) + '</b><span>minutes</span></div><div class="stat"><b>' + wk.l + '</b><span>lessons finished</span></div><div class="stat"><b>' + wk.r + '</b><span>review answers</span></div><div class="stat"><b>' + newWk + '</b><span>new words in memory plan</span></div><div class="stat"><b>' + wk.w + '</b><span>words read</span></div></div></section>';
  const scored = EI.R.filter(r => S.scores[r.id]);
  h += '<section class="plain" id="p-score"><h2>Practice scores</h2>' + (scored.length ? '<div class="scrollx"><table class="gtable"><tr><th>Story</th><td class="small muted">Last · best · attempts · understanding / vocabulary / grammar</td></tr>' + scored.map(r => { const x = S.scores[r.id], pc = k => x.parts[k][1] ? Math.round(x.parts[k][0] / x.parts[k][1] * 100) + '%' : '–';
    return '<tr><th><a href="#" data-a="openR" data-id="' + r.id + '">' + esc(r.title) + '</a></th><td class="num"><b>' + x.last + '%</b> · ' + x.best + '% · ' + x.n + ' · ' + pc('c') + ' / ' + pc('w') + ' / ' + pc('g') + '</td></tr>'; }).join('') + '</table></div>' : '<p class="vi">Điểm phần Practice của từng bài đọc sẽ hiện ở đây và cạnh tên bài trong danh sách Reading.</p>') + '</section>';
  h += gramMap();
  h += '<section class="plain" id="p-cover"><h2>Coverage</h2><p class="vi">Mỗi cấp có hai lượt bài đọc (pass); mỗi lượt đi qua toàn bộ bộ từ của cấp đó. Số liệu tính trên bộ từ hiện có trong ứng dụng.</p>' +
    cov.map(c => '<div><div class="rowg" style="justify-content:space-between"><b>' + c.level + ' · Pass ' + c.pass + '</b><span class="small muted num">' + (c.total && c.readings ? c.covered + ' / ' + c.total + ' words · ' + c.done + ' / ' + c.readings + ' stories' : 'not available yet') + '</span></div><div class="meter"><i style="width:' + (c.total ? Math.round(c.covered / c.total * 100) : 0) + '%"></i></div></div>').join('') + '</section>';
  h += '<section class="plain" id="p-mem"><h2>Memory</h2><div class="stats">' + [...EI.STATES, 'Known'].map(s => '<div class="stat"><b>' + cnt[s] + '</b><span><i class="st ' + s + '"></i> ' + s + '</span></div>').join('') + '</div>' +
    '<h3>Reviews in the next 7 days</h3><div class="bars">' + fc.map((n, i) => '<div><span class="num">' + n + '</span><i style="height:' + Math.round(n / Math.max(1, ...fc) * 100) + '%"></i><span>' + (i === 0 ? 'today' : EI.dayDate(t + i).toLocaleDateString('en-US', { weekday: 'short' })) + '</span></div>').join('') + '</div><p class="vi">Mỗi ngày Today chỉ lấy tối đa ' + S.settings.cap + ' mục, ưu tiên từ sắp quên nhất; phần còn lại dời sang ngày sau.</p></section>';
  h += '<section class="plain" id="p-cal"><h2>Study days</h2>' + calHTML(35) + '<div class="stats"><div class="stat"><b>' + all.w + '</b><span>words read in total</span></div><div class="stat"><b>' + mins(all.a) + '</b><span>minutes of listening</span></div><div class="stat"><b>' + mins(all.t) + '</b><span>minutes in the app</span></div></div></section>';
  // mistakes by type
  const grp = {}; S.errors.forEach(e => { const k = e.kind === 'grammar' ? 'Grammar · ' + ((EI.gById(e.id) || {}).title || e.id) : e.k.startsWith('w:') ? 'Story · word in context' : e.k.startsWith('g:') ? 'Story · grammar · ' + ((EI.gById(e.k.slice(2)) || {}).title || e.k.slice(2)) : 'Story · understanding'; (grp[k] = grp[k] || []).push(e); });
  h += '<section class="plain" id="p-err"><h2>Mistakes</h2>' + (Object.keys(grp).length ? Object.keys(grp).sort((a, b) => grp[b].length - grp[a].length).map(k => '<details class="card"><summary><b>' + esc(k) + '</b> · ' + grp[k].length + '</summary>' + grp[k].slice(-8).reverse().map(e => '<p class="small">' + EI.fmtDay(e.d) + ' · ' + esc(e.k.startsWith('w:') ? e.k.slice(2) + ' — ' : '') + esc(e.q) + '</p>').join('') + '</details>').join('') : '<p class="vi">Chưa có lỗi nào được ghi. Lỗi được gom theo loại để bạn thấy mình hay sai ở đâu.</p>') + '</section>';
  // facts
  const facts = S.facts.map(id => EI.rById(id)).filter(Boolean), hist = facts.filter(r => r.year != null).sort((a, b) => a.year - b.year), rest = facts.filter(r => r.year == null);
  const fc2 = r => '<div class="fact">' + (r.year != null ? '<span class="y">' + esc(r.era) + ' · ' + esc(r.region) + '</span>' : '<span class="eyebrow">' + EI.TOPICS[r.topic] + '</span>') + '<p>' + esc(r.fact.card) + '</p><button class="btn ghost" style="align-self:flex-start" data-a="openR" data-id="' + r.id + '">' + esc(r.title) + '</button></div>';
  h += '<section class="plain" id="p-facts"><h2>Fact collection</h2>' + (facts.length ? (hist.length ? '<h3>Timeline</h3><div class="tl">' + hist.map(fc2).join('') + '</div>' : '') + (rest.length ? '<h3>Science, nature and more</h3>' + rest.map(fc2).join('') : '') : '<p class="vi">Mỗi bài học xong để lại một thẻ ghi sự thật chính. Các bài có mốc thời gian nằm trên một dòng thời gian.</p>') + '</section>';
  const mine = Object.keys(S.mine || {});
  h += '<section class="plain" id="p-mine"><h2>My words</h2>' + (mine.length ? mine.map(k => { const m = S.mine[k], x = EI.mineSent(m); return '<div class="sent"><b>' + esc(m.surf) + '</b>' + (m.vi ? ' — <span class="vi">' + esc(m.vi) + '</span>' : '') + (x ? '<small>' + esc(x.o.plain) + '</small>' : '') + '<small>from ' + esc(x ? x.r.title : m.rid) + ' · next review ' + (m.due <= t ? 'due now' : EI.fmtDay(m.due)) + ' · <a href="#" data-a="mineRm" data-k="' + esc(k) + '">remove</a></small></div>'; }).join('') : '<p class="vi">Khi đọc, bấm vào bất kỳ từ nào rồi chọn “Add to my review”. Từ đó sẽ được ôn cách quãng ngay trong chính câu của bài đọc.</p>') + '</section>';
  h += '<section class="plain" id="p-sent"><h2>My sentences</h2>' + (S.sentences.length ? S.sentences.slice().reverse().map((x, i) => '<div class="sent">' + esc(x.en) + (x.vi ? '<small>' + esc(x.vi) + '</small>' : '') + '<small>' + (x.kind === 'saved' ? 'saved from' : 'written for') + ' ' + esc(x.src || '') + ' · ' + EI.fmtDay(x.d) + ' · <a href="#" data-a="delSent" data-i="' + (S.sentences.length - 1 - i) + '">remove</a></small></div>').join('') : '<p class="vi">Câu bạn lưu khi đọc và câu bạn tự viết sẽ nằm ở đây.</p>') + '</section>';
  return page(h);
}
// Grammar map: every grammar lesson A2 → B2, how it is going (from story practice, grammar lessons and reviews)
function gramMap() {
  const st = S.gstat || {}, LBL = ['Not started', 'Practising', 'Solid'], lvl = ['A2', 'B1', 'B2'];
  const all = EI.G.filter(g => lvl.includes(g.level)), n = [0, 0, 0]; all.forEach(g => n[EI.gLevel(g.id)]++);
  let h = '<section class="plain" id="p-gram"><h2>Grammar map</h2><p class="vi">Mỗi chủ điểm ngữ pháp từ A2 đến B2. “Solid” khi 6 câu gần nhất về chủ điểm đó đúng từ 80% trở lên (tính cả Practice của bài đọc, bài ngữ pháp và lượt ôn). Mỗi bài đọc có một chủ điểm chính, đi dần từ A2 lên B2.</p>' +
    '<div class="stats">' + LBL.map((l, i) => '<div class="stat"><b>' + n[i] + '</b><span><i class="gs g' + i + '"></i> ' + l + '</span></div>').join('') + '</div>';
  lvl.forEach(L => {
    h += '<h3>' + L + '</h3><div class="gmap">' + all.filter(g => g.level === L).sort((a, b) => a.n - b.n).map(g => {
      const x = st[g.id], k = EI.gLevel(g.id), pc = x && x.n ? Math.round(x.ok / x.n * 100) : null;
      return '<button class="gm g' + k + '" data-a="gram" data-id="' + g.id + '"><span><b>' + esc(g.title) + '</b><small>' + esc(g.vi) + '</small></span><span class="small num">' + (pc == null ? LBL[0] : pc + '% · ' + x.n + ' answers') + '</span><i class="meter"><i style="width:' + (pc || 0) + '%"></i></i></button>'; }).join('') + '</div>';
  });
  return h + '</section>';
}
A.delSent = d => { S.sentences.splice(+d.i, 1); EI.save(); render(); };
A.jump = d => { const e = document.getElementById(d.id); if (e) e.scrollIntoView({ block: 'start', behavior: 'smooth' }); };

/* ================= Settings ================= */
function vSettings() {
  const st = S.settings, sel = (id, opts, cur) => '<select id="' + id + '">' + opts.map(o => '<option value="' + esc(o[0]) + '"' + (String(cur) === String(o[0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select>';
  let h = '<div class="ph"><h1>Settings</h1></div>';
  h += '<section class="card" id="s-look"><h2>Display</h2><label class="f">Theme' + sel('set-theme', [['system', 'Follow the device'], ['light', 'Light'], ['dark', 'Dark']], st.theme) + '</label><label class="f">Text size' + sel('set-fs', [[0.9, 'Small'], [1, 'Normal'], [1.15, 'Large'], [1.3, 'Extra large']], st.fs) + '</label><p class="vi">Chế độ đọc tập trung (Focus) bật ngay trong bài đọc.</p></section>';
  h += '<section class="card" id="s-study"><h2>Study</h2><label class="f">Reviews per day, at most' + sel('set-cap', [[8, '8 (about 2 min)'], [15, '15 (about 5 min)'], [25, '25 (about 8 min)'], [40, '40 (about 12 min)'], [9999, 'No limit']], st.cap) + '</label><p class="vi">Giới hạn này giữ cho lượt ôn không lấn bài học. Khi nghỉ lâu, lượng ôn dồn lại được chia ra nhiều ngày, ưu tiên từ sắp quên nhất.</p></section>';
  h += '<section class="card" id="s-audio"><h2>Audio</h2><p class="audiolabel">Current source: ' + esc(EI.audio.label()) + '</p>' + (EI.audioIndex && !EI.inlined ? '<label class="f">Voice source' + sel('set-vsrc', [['ai', 'AI voice: Kokoro Heart & Bella (recommended)'], ['browser', 'Browser voice of this device']], st.vsrc || 'ai') + '</label><p class="vi">Giọng AI là file âm thanh tạo sẵn bằng mô hình Kokoro-82M, giống nhau trên mọi máy và nghe được khi mất mạng sau lần nghe đầu. Đây là giọng máy, không phải người thật. Câu bạn tự viết vẫn dùng giọng của trình duyệt.</p>' : '') + '<label class="f">Browser voice (en-US voices on this device)' + sel('set-voice', [['', 'Automatic'], ...EI.audio.voices.map(v => [v.name, v.name])], st.voice) + '</label><h3>Keyboard shortcuts (while reading)</h3><p class="vi">Bấm “Set key” rồi nhấn phím bạn muốn (có thể kèm Ctrl, Alt, Shift). Esc để hủy. Phím chỉ có tác dụng ở bước Read &amp; listen, khi bạn không gõ chữ vào ô nào. Số giây lùi/tiến chọn ngay trên thanh phát.</p>' +
    KEYACT.map(([k, t]) => { const v = (st.keys || {})[k]; return '<div class="mrow keyrow"><span>' + esc(t) + '</span><span class="rowg"><span class="chip num">' + (keyCap === k ? 'Press a key…' : v ? esc(v.label) : 'none') + '</span><button class="btn small' + (keyCap === k ? ' on' : '') + '" data-a="keySet" data-k="' + k + '">Set key</button>' + (v ? '<button class="btn ghost small" data-a="keyClear" data-k="' + k + '">Clear</button>' : '') + '</span></div>'; }).join('') + '<div class="rowg"><button class="btn" data-a="say" data-t="This is the voice you will hear in English Improve.">' + ic('phones') + 'Test the voice</button></div></section>';
  h += '<section class="card" id="s-topics"><h2>Topic mix</h2><p class="vi">Số càng lớn, chủ đề đó càng được gợi ý nhiều. Mặc định: lịch sử 2, mỗi chủ đề khác 1 (lịch sử nhỉnh hơn một chút). Đặt 0 để tạm không gợi ý một chủ đề.</p>' + Object.keys(EI.TOPICS).map(k => '<div class="mrow"><span>' + EI.TOPICS[k] + '</span><input type="number" min="0" max="10" data-topic="' + k + '" value="' + st.topics[k] + '" aria-label="' + EI.TOPICS[k] + ' weight"></div>').join('') + '</section>';
  if (EI.sync.available()) h += syncCard();
  h += '<section class="card" id="s-data"><h2>Backup file</h2><p class="vi">' + (EI.sync.on() ? 'Đồng bộ đang bật nên tiến độ đã có bản trên mạng; file sao lưu không bắt buộc. Nên xuất một file trước khi làm việc lớn (xóa dữ liệu, dùng thử Replace): đồng bộ chép cả lỗi sang mọi máy, còn file thì không đổi.' : 'Tiến độ chỉ lưu trong trình duyệt này. Hãy bật Sync ở trên, hoặc xuất file định kỳ, nhất là trước khi đổi máy hoặc xóa dữ liệu trình duyệt.') + (S.lastExport != null ? ' Lần xuất gần nhất: ' + EI.fmtDay(S.lastExport) + '.' : ' Bạn chưa xuất lần nào.') + '</p><div class="rowg"><button class="btn primary" data-a="export">Export progress</button><button class="btn" data-a="importOpen">Import progress</button><button class="btn" data-a="resetAsk">Erase all progress</button></div>' +
    '<p class="vi">Cài lên màn hình chính: mở web bằng Chrome/Edge/Safari qua địa chỉ https, chọn “Add to Home screen / Install app”. Sau lần tải đầu, web mở được khi mất mạng.</p></section>';
  return page(h);
}
function modal(h) { const m = $('#modal'); m.innerHTML = '<div class="dialog" role="dialog">' + h + '</div>'; m.hidden = false; }
A.closeModal = () => { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; };

/* ---------- sync between devices ---------- */
const SYNC_ERR = { offline: 'Máy đang mất mạng. Sẽ đồng bộ khi có mạng lại.', network: 'Không kết nối được máy chủ đồng bộ. Sẽ thử lại sau.', not_found: 'Không tìm thấy mã này. Kiểm tra lại từng ký tự.', busy: 'Hai máy vừa đồng bộ cùng lúc. Bấm Sync now để thử lại.', error: 'Máy chủ đồng bộ báo lỗi.', deleted: 'Bản trực tuyến đã bị xóa từ một máy khác, nên máy này đã ngừng đồng bộ. Tiến độ trên máy này vẫn còn.' };
const syncWhen = ms => new Date(ms).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
function syncCard() {
  const c = EI.sync.cfg();
  let h = '<section class="card" id="s-sync"><h2>Sync between devices</h2>';
  if (!c.code) return h + '<p class="vi">Học trên nhiều máy (điện thoại, máy tính công ty, máy ở nhà) mà tiến độ vẫn là một. Không cần tài khoản hay email: máy đầu tiên tạo một <b>mã đồng bộ</b>, các máy khác nhập mã đó.</p><p class="vi">Ai có mã thì xem và sửa được tiến độ học của bạn, nên đừng gửi mã cho người khác. Mỗi người học dùng một mã riêng.</p><div class="rowg"><button class="btn primary" data-a="syncCreate">Create a sync code</button><button class="btn" data-a="syncJoinOpen">I have a code</button></div></section>';
  h += '<p>Sync code: <code class="num" id="sycode">' + esc(EI.sync.show(c.code)) + '</code> <button class="btn ghost" data-a="syncCopy">Copy</button></p>';
  h += '<p class="vi">' + (c.err ? '<span style="color:var(--bad)">' + esc(SYNC_ERR[c.err] || SYNC_ERR.error) + (c.errStatus ? ' (HTTP ' + c.errStatus + ')' : '') + '</span> ' : '') + (c.at ? 'Lần đồng bộ gần nhất: ' + syncWhen(c.at) + '.' : 'Chưa đồng bộ lần nào.') + ' Máy tự đồng bộ khi mở web, khi quay lại web và khoảng 5 phút một lần nếu có thay đổi. Nhập mã này ở máy khác để học tiếp ở đó.</p>';
  return h + '<div class="rowg"><button class="btn primary" data-a="syncNow">Sync now</button><button class="btn" data-a="syncStopAsk">Stop syncing on this device</button><button class="btn" data-a="syncDelAsk">Delete the online copy</button></div></section>';
}
const syncShow = (r, okMsg) => { if (S.cur.v === 'settings' || S.cur.v === 'today' || S.cur.v === 'progress') render(); if (r.ok) toast(okMsg); else if (r.why !== 'off') toast(r.why === 'deleted' ? 'The online copy was deleted.' : 'Sync failed — see Settings.'); };
A.syncCreate = d => { toast('Creating a sync code…'); EI.sync.create().then(r => syncShow(r, 'Sync code created. Enter it on your other devices.')); };
A.syncJoinOpen = () => modal('<h2>Use a sync code</h2><p class="vi">Nhập mã 16 ký tự đã tạo trên máy khác (không phân biệt hoa thường, có hay không có dấu gạch đều được). Tiến độ trên máy này sẽ được <b>gộp</b> với bản trực tuyến, không mất gì.</p><input id="sycin" autocomplete="off" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX" maxlength="24"><p id="syce" class="small" style="color:var(--bad)"></p><div class="rowg"><button class="btn primary" data-a="syncJoin">Connect</button><button class="btn" data-a="closeModal">Cancel</button></div>');
A.syncJoin = () => {
  const code = EI.sync.clean($('#sycin').value), e = $('#syce');
  if (!EI.sync.valid(code)) { e.textContent = 'Mã gồm 16 ký tự chữ và số (không có I, L, O, U). Kiểm tra lại.'; return; }
  e.textContent = 'Connecting…';
  EI.sync.join(code).then(r => { if (!r.ok) { e.textContent = SYNC_ERR[r.why] || SYNC_ERR.error; return; } A.closeModal(); syncShow(r, 'Connected. Progress from both devices is merged.'); });
};
A.syncNow = () => { toast('Syncing…'); EI.sync.run().then(r => syncShow(r, 'Synced.')); };
A.syncCopy = () => { const t = EI.sync.show(EI.sync.cfg().code); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Code copied.'), () => toast('Select the code and copy it by hand.')); };
A.syncStopAsk = () => modal('<h2>Stop syncing on this device?</h2><p class="vi">Máy này giữ nguyên tiến độ hiện có nhưng không gửi và nhận thay đổi nữa. Bản trực tuyến và các máy khác không bị ảnh hưởng. Muốn đồng bộ lại thì nhập lại mã.</p><div class="rowg"><button class="btn" data-a="syncStopDo">Stop syncing</button><button class="btn primary" data-a="closeModal">Keep syncing</button></div>');
A.syncStopDo = () => { EI.sync.stop(); A.closeModal(); render(); toast('Sync stopped on this device.'); };
A.syncDelAsk = () => modal('<h2>Delete the online copy?</h2><p class="vi">Xóa tiến độ đang lưu trên máy chủ đồng bộ. Tiến độ trong trình duyệt của từng máy vẫn còn. Các máy khác đang dùng mã này sẽ tự ngừng đồng bộ ở lần kết nối sau. Không hoàn tác được.</p><div class="rowg"><button class="btn" data-a="syncDelDo">Delete online copy</button><button class="btn primary" data-a="closeModal">Cancel</button></div>');
A.syncDelDo = () => EI.sync.remove().then(r => { A.closeModal(); render(); toast(r.ok ? 'Online copy deleted. This device no longer syncs.' : 'Could not reach the sync server. Nothing was deleted.'); });
A.export = () => {
  const txt = EI.exportText(); S.lastExport = EI.today(); EI.save();
  const name = 'english-improve-backup-' + new Date().toISOString().slice(0, 10) + '.json';
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { /* fall back to the text below */ }
  modal('<h2>Backup created</h2><p class="vi">File <b>' + name + '</b> đã được tải về (thư mục Downloads). Nếu không thấy file (một số trình xem chặn tải xuống), hãy sao chép toàn bộ đoạn chữ dưới đây và lưu vào một ghi chú — khi cần, dán lại ở Import.</p><textarea id="bk" readonly>' + esc(txt) + '</textarea><div class="rowg"><button class="btn" data-a="copyBk">Copy the text</button><button class="btn primary" data-a="closeModal">Done</button></div>');
  if (S.cur.v === 'today' || S.cur.v === 'settings') render();
};
A.copyBk = () => { const t = $('#bk'); t.select(); (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => toast('Copied.'), () => toast('Select the text and copy it by hand.')); };
A.importOpen = () => modal('<h2>Import progress</h2><p class="vi">Chọn file sao lưu (.json) hoặc dán đoạn chữ sao lưu vào ô bên dưới.</p><input type="file" id="imf" accept=".json,application/json"><textarea id="imt" placeholder="…or paste the backup text here"></textarea><p id="ime" class="small" style="color:var(--bad)"></p><div class="rowg"><button class="btn primary" data-a="importRead">Read the backup</button><button class="btn" data-a="closeModal">Cancel</button></div>');
let pending = null;
A.importRead = async () => {
  try {
    const f = $('#imf').files[0], txt = f ? await f.text() : $('#imt').value; if (!txt.trim()) throw new Error('Choose a file or paste the text first.');
    pending = EI.parseBackup(txt); const st = pending.state, n = Object.keys(st.words).length, l = Object.values(st.lessons || {}).filter(x => x.doneDay).length;
    modal('<h2>Import this backup?</h2><p>Saved on <b>' + esc(new Date(pending.at).toLocaleString()) + '</b> · ' + n + ' words with memory data · ' + l + ' stories finished.</p>' +
      '<div class="note"><b>Merge</b><p class="vi">Gộp với tiến độ đang có trên máy này. Với mỗi từ, mỗi bài, giữ bản có nhiều lịch sử học hơn. Không có gì bị xóa. Nên chọn khi bạn học trên hai máy.</p><button class="btn primary" data-a="importDo" data-m="merge">Merge</button></div>' +
      '<div class="note"><b>Replace</b><p class="vi">Xóa toàn bộ tiến độ đang có trên máy này và thay bằng nội dung file, kể cả lịch ôn và cài đặt. Không hoàn tác được. Nên chọn khi khôi phục sau khi mất dữ liệu.</p><button class="btn" data-a="importDo" data-m="replace">Replace</button></div><button class="btn ghost" data-a="closeModal">Cancel</button>');
  } catch (e) { const el = $('#ime'); if (el) el.textContent = e.message || 'This file could not be read.'; }
};
A.importDo = d => { EI.importState(pending, d.m); S = EI.S; pending = null; EI.save(); A.closeModal(); go({ v: 'progress' }); toast(d.m === 'merge' ? 'Backup merged.' : 'Progress replaced from the backup.'); };
A.resetAsk = () => modal('<h2>Erase all progress?</h2><p class="vi">Xóa toàn bộ tiến độ, lịch ôn, câu đã lưu và cài đặt trên trình duyệt này. Không hoàn tác được. Hãy Export trước nếu bạn còn muốn giữ.' + (EI.sync.on() ? ' Máy này cũng ngừng đồng bộ; bản trực tuyến và các máy khác không bị xóa.' : '') + '</p><div class="rowg"><button class="btn" data-a="resetDo">Erase everything</button><button class="btn primary" data-a="closeModal">Keep my progress</button></div>');
A.resetDo = () => { try { localStorage.removeItem('ei.v1'); } catch (e) { /* ignore */ } EI.sync.stop(); EI.load(); S = EI.S; A.closeModal(); go({ v: 'today' }); toast('All progress erased.'); };

/* ================= Info ================= */
function vInfo() {
  const lv = Object.keys(EI.meta);
  let h = '<div class="ph"><h1>Info</h1></div>';
  h += '<section class="plain" id="i-how"><h2>How to use</h2><ul class="steps vi"><li>Mở <b>Today</b> và bấm Start: vào thẳng bài đọc của hôm nay. Thời gian ước tính hiện trước khi bắt đầu. Từ đến hạn ôn được hỏi ở cuối bài, hoặc bấm Review now.</li><li>Một bài đọc gồm bốn bước: <b>Learn words → Read &amp; listen → Grammar → Practice</b>. Bấm vào tên bước để lùi hoặc tiến. Thoát giữa chừng vẫn được lưu đúng bước.</li><li><b>Trails</b> (trong Reading): ' + EI.T.length + ' mạch chuyện, mỗi mạch gom các chuyện khác cấp quanh một câu hỏi. Đọc xong ba chuyện thì câu hỏi mở ra để bạn viết câu trả lời; nút Listen phát liền các chuyện đã đọc trong mạch.</li><li><b>Practice có chấm điểm</b>, gồm ba phần: hiểu bài đọc, từ vựng của bài (chính câu chuyện với các từ mục tiêu bị che — kiểm tra đủ mọi từ), và ngữ pháp của bài. Điểm hiện cạnh tên bài trong Reading và trong Progress. Dùng gợi ý được nửa điểm; câu luyện thêm sau khi sai không tính điểm; làm lại được bao nhiêu lần tùy ý.</li><li>Khi đọc: bấm vào từ để xem nghĩa và nghe; bấm giữ một câu để xem bản dịch; lưu câu hay vào My sentences; “Speak along” để nói theo và so giọng.</li><li>Không có bảng xếp hạng, đồng hồ đếm ngược hay thẻ lật từ–nghĩa. Mọi câu hỏi đều gắn với một câu chuyện hoặc một chủ điểm ngữ pháp, và mọi lần ôn từ đều nằm trong một câu.</li><li>Số câu luyện tập khác nhau giữa các bài. Khi bạn sai một từ hoặc một cấu trúc, sẽ có thêm một câu về đúng điểm đó.</li><li><b>Từ của riêng bạn:</b> khi đọc, bấm vào bất kỳ từ nào rồi chọn “Add to my review”; từ đó được ôn cách quãng ngay trong câu của bài đọc (xem Progress → My words).</li><li><b>Kể lại bằng giọng nói:</b> sau Practice, thu 30–60 giây kể lại câu chuyện, nghe lại mình và so với bài mẫu. Không chấm điểm.</li><li>Tiến độ lưu trong trình duyệt. Xuất file sao lưu trong Settings.</li></ul></section>';
  h += '<section class="plain" id="i-srs"><h2>How review works</h2><p class="vi">Lịch ôn dựa trên năm kết quả nghiên cứu về trí nhớ:</p><ul class="steps vi"><li><b>Đường cong quên lãng</b> (Ebbinghaus, 1885): ta quên nhanh nhất trong khoảng một ngày đầu, nên lần ôn đầu đến ngay cuối buổi học và lần hai sau 1 ngày.</li><li><b>Hiệu ứng giãn cách</b> (Cepeda và cộng sự, 2006): ôn rải ra nhiều ngày nhớ lâu hơn ôn dồn một lúc.</li><li><b>Luyện truy xuất</b> (Roediger &amp; Karpicke, 2006): tự nhớ lại rồi mới xem đáp án hiệu quả hơn đọc lại, nên mọi lần ôn đều bắt bạn tự điền/tự viết trước.</li><li><b>Khó vừa phải</b> (Bjork, “desirable difficulties”): ôn đúng lúc sắp quên; dạng ôn khó dần.</li><li><b>Gặp lại trong nhiều ngữ cảnh</b> (nghiên cứu từ vựng của Nation, Webb): một từ cần được gặp nhiều lần ở các câu khác nhau, nên mỗi lần ôn dùng một câu khác.</li></ul>' +
    '<p class="vi"><b>Lịch:</b> cuối buổi học → 1 → 3 → 7 → 14 → 30 → 60 → 120 ngày. Nhớ đúng, không cần gợi ý: sang mốc kế. Đúng nhưng cần gợi ý: lặp lại mốc. Sai: về mốc 1 ngày và lần sau dùng câu khác. Khoảng cách được nhân hệ số riêng cho từng từ (từ khó ngắn hơn, từ dễ dài hơn và bỏ bớt hai mốc; mỗi lần sai rút ngắn 15%).</p>' +
    '<p class="vi"><b>Dạng ôn, khó dần:</b> câu gốc trong bài với từ bị che → câu mới, gõ từ còn thiếu → nghe câu, gõ từ → chọn đúng nghĩa của từ trong câu → tự viết một câu. Không lặp một dạng hai lần liên tiếp cho cùng một từ. Từ sai từ 3 lần trở lên được đánh dấu <b>từ khó</b> và đổi cách hỏi, kèm cụm từ đi kèm và ghi chú.</p>' +
    '<p class="vi"><b>Năm trạng thái:</b> New → Learning (mốc 0–1 ngày) → Familiar (3–7 ngày) → Strong (14–30 ngày) → Mastered (60–120 ngày). Gặp lại một từ đúng nghĩa trong bài đọc khác được ghi là một lần gặp lại nhẹ.</p></section>';
  h += '<section class="plain" id="i-data"><h2>Data sources</h2>' + lv.map(l => '<p class="vi"><b>' + l + ':</b> ' + esc(EI.meta[l].note) + '</p>').join('') + '<p class="vi">Định nghĩa, ví dụ, cụm từ, nghĩa tiếng Việt, ghi chú và mức độ khó do Claude (AI của Anthropic) soạn mới cho ứng dụng này; không sao chép từ từ điển nào. <b>Mức độ khó là ước tính, chưa được kiểm chứng.</b> Bản dịch tiếng Việt của các câu trong bài đọc cũng do AI soạn và chưa qua người hiệu đính.</p><p class="vi"><b>Ảnh của bài đọc:</b> lấy từ Wikimedia Commons, chỉ dùng ảnh phạm vi công cộng hoặc giấy phép CC0, CC BY, CC BY-SA. Dưới mỗi ảnh có tên tác giả (nếu Commons ghi), giấy phép và liên kết tới trang của ảnh. Ảnh được thu nhỏ và đổi sang định dạng WebP, ngoài ra không sửa.</p><p class="vi"><b>Hình của từ:</b> do Claude ghép từ các biểu tượng Fluent Emoji (Microsoft, MIT), Noto Emoji (Google, Apache 2.0), Material Design Icons (Pictogrammers, Apache 2.0), Tabler Icons (MIT) và game-icons.net (CC BY 3.0); hình kỹ thuật được vẽ riêng cho trang này. Với từ trừu tượng, hình chỉ là gợi ý: nghĩa đúng nằm ở định nghĩa. <a href="img/w/LICENSES.txt" target="_blank" rel="noopener">Giấy phép đầy đủ</a></p></section>';
  h += '<section class="plain" id="i-src"><h2>Sources for each story</h2><p class="vi">Bài 1–26: chi tiết chính được đối chiếu với ít nhất hai nguồn. Từ bài 27: mỗi bài dựa trên ít nhất một nguồn đã đọc hoặc kiến thức phổ thông; phần ghi chú của từng bài nói rõ chi tiết nào lấy từ đâu. Bài có dòng “sources not opened yet” được viết khi chưa mở được nguồn và cần kiểm tra lại. Mọi bài đều được viết lại bằng lời mới.</p>' + EI.R.map(r => '<details class="card"><summary><b>' + esc(r.title) + '</b> · ' + (r.unchecked ? 'written ' + esc(r.verified) + ' · sources not opened yet' : 'checked ' + esc(r.verified)) + '</summary>' + r.sources.map(s => '<p class="small"><a href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.t) + '</a></p>').join('') + (r.note ? '<p class="vi">' + esc(r.note) + '</p>' : '') + (r.fact.bonusSrc ? '<p class="vi">Chi tiết thêm sau bài: ' + esc(r.fact.bonusSrc) + '</p>' : '') + (r.practiceNote ? '<p class="vi">Lượng luyện tập: ' + esc(r.practiceNote) + '</p>' : '') + '</details>').join('') + '</section>';
  h += '<section class="plain" id="i-ver"><h2>Version ' + EI.VERSION + '</h2><p class="vi">Số phiên bản v0.&lt;giai đoạn&gt;.&lt;lần sửa&gt;: số thứ hai tăng khi xong một giai đoạn bài đọc và từ mới, số thứ ba tăng khi sửa hoặc thêm tính năng mà không thêm từ. Số bài và số từ của giai đoạn chưa làm là ước tính.</p><ul class="steps vi">' +
    [['v0.1', 'A2 · Pass 1: 54 bài, 846 từ A2 (xong)'], ['v0.2', 'A2 · Pass 2: 29 chuyện mới, ôn từ A2, không thêm từ (xong)'], ['v0.3', 'B1 · Pass 1, phần 1: 16 bài, 364 từ B1, 8 bài ngữ pháp B1 (xong)'], ['v0.4', 'B1 · Pass 1, phần 2: 16 bài, 283 từ B1, 8 bài ngữ pháp B1 nhóm hai (xong)'], ['v0.5', 'B1 · Pass 1, phần 3: 20 bài, 155 mục từ B1 — đủ 802/802 mục B1 của bảng tham chiếu (xong)'], ['v0.6', 'B1 · Pass 2: 15 chuyện mới ôn 241 từ B1, không thêm từ (xong)'], ['v0.7', 'B2 · Pass 1, phần 1: 19 bài, 456 từ B2, 8 bài ngữ pháp B2 (xong)'], ['v0.8', 'B2 · Pass 1, phần 2: 20 bài, 480 từ B2 (xong)'], ['v0.9', 'B2 · Pass 1, phần 3: 13 bài, 253 từ B2, 8 bài ngữ pháp B2 nhóm hai (xong)'], ['v0.10', 'B2 · Pass 1, phần 4: 17 bài, 234 mục từ B2 — đủ 1.424/1.424 mục B2 nội dung của bảng tham chiếu (xong)'], ['v0.10.3', 'Ảnh cho mọi bài đọc (Wikimedia Commons). C1 không còn trong kế hoạch hiện tại']].map(x => '<li><b>' + x[0] + '</b> ' + x[1] + '</li>').join('') + '</ul></section>';
  h += '<section class="plain" id="i-audio"><h2>Audio</h2><p class="vi">Nguồn âm thanh đang dùng trên máy này: <b>' + esc(EI.audio.label()) + '</b>.</p><ul class="steps vi"><li><b>Bài đọc và từ vựng:</b> giọng AI tạo sẵn bằng Kokoro-82M (giấy phép Apache-2.0), hai giọng Mỹ Heart và Bella, mỗi bài và mỗi từ một giọng cố định. Đây là giọng máy, không phải người thật. Ngắt dài hơn ở dấu phẩy và cuối câu để dễ nghe. Đổi sang giọng trình duyệt trong Settings → Audio.</li><li><b>Phát âm người thật:</b> âm thanh của Cambridge Dictionary có bản quyền và điều khoản không cho lưu bản sao, nên ứng dụng chỉ kèm liên kết mở đúng mục từ trên Cambridge.</li><li><b>Câu bạn tự viết, câu không có file:</b> dùng giọng máy en-US của trình duyệt; chất lượng phụ thuộc thiết bị.</li><li><b>Speak along:</b> bản thu giọng bạn chỉ nằm trong bộ nhớ của trang, mất khi đóng bảng; cần trình duyệt cho phép micro (trang chạy qua https hoặc localhost).</li></ul></section>';
  const nWl = l => Object.values(EI.W).filter(w => w.level === l).length, nRl = (l, p) => EI.R.filter(r => r.level === l && r.pass === p).length;
  h += '<section class="plain" id="i-missing"><h2>Not available yet</h2><ul class="steps vi"><li>Bộ từ hiện có <b>' + nWl('A2') + ' từ A2</b>, <b>' + nWl('B1') + ' từ B1</b> và <b>' + nWl('B2') + ' từ B2</b>; mỗi bài đọc mang theo nhóm từ mục tiêu của nó.</li><li>A2: ' + nRl('A2', 1) + ' bài Pass 1 và ' + nRl('A2', 2) + ' bài Pass 2 (đủ). B1: ' + nRl('B1', 1) + ' bài Pass 1 và ' + nRl('B1', 2) + ' bài Pass 2 (đủ).</li><li>B2: ' + nRl('B2', 1) + ' bài Pass 1 và 16 bài ngữ pháp B2 (hai nhóm). Đã dạy đủ các mục B2 nội dung của bảng tham chiếu (đến v0.10); chưa có bài Pass 2 cho B2.</li><li>C1: không nằm trong kế hoạch hiện tại (chưa có từ, bài đọc và ngữ pháp).</li><li>Từ không phải từ mục tiêu trong bài đọc: chỉ có nghĩa ngắn cho những từ khó được chú thích sẵn; các từ còn lại dùng bản dịch câu và liên kết Cambridge.</li><li>Âm thanh người thật: chưa có (xem mục Audio).</li><li>Dạng ôn “chọn câu diễn đạt lại đúng nghĩa” hiện được thay bằng “chọn đúng nghĩa của từ trong câu”.</li></ul><p class="vi">Chi tiết các quyết định nằm trong file DECISIONS.md của dự án.</p></section>';
  return page(h);
}

/* ================= events ================= */
const vLv = () => ((S.cur.v === 'vocab' || S.cur.v === 'scan') && S.cur.lv) || lastLv || 'A2';
A.go = d => go(d.v === 'vocab' ? { v: 'vocab', lv: vLv(), per: 20, pg: 1 } : d.v === 'scan' ? { v: 'scan', lv: vLv() } : d.v === 'career' ? { v: 'reading', level: CAR } : d.v === 'reading' ? { v: 'reading', level: (S.cur.v === 'reading' && S.cur.level !== CAR && S.cur.level) || null } : { v: d.v });
A.back = () => { const c = S.cur; if (c.v === 'vocab') go(Object.assign({}, c, { w: null })); else if (c.v === 'grammar') go({ v: 'grammar' }); else if (c.v === 'reading') go(c.tr ? { v: 'reading', level: TRAIL, tid: c.tr } : { v: 'reading', level: c.level }); else if (c.v === 'listen' && c.tr) A.trail({ id: c.tr }); else if (c.v === 'scan') go({ v: 'vocab', lv: vLv(), per: 20, pg: 1 }); else go({ v: 'today' }); };
const runOf = el => { const qc = el.closest && el.closest('.qcard[data-q]'); return qc ? runs.get(qc.dataset.q) || null : null; };
document.addEventListener('click', e => {
  if (lp.fired) { lp.fired = false; e.preventDefault(); return; }
  if (e.target.id === 'sheet') { closeSheet(); return; }
  if (e.target.id === 'modal') { A.closeModal(); return; }
  const el = e.target.closest('[data-a]');
  if (el) {
    if (el.tagName === 'A') e.preventDefault(); const f = A[el.dataset.a]; if (!f) return;
    const mr = runOf(el);
    if (mr) { run = mr; const y = $('#main') ? $('#main').scrollTop : 0; f(el.dataset, el); run = null; if ($('#main')) $('#main').scrollTop = y; return; }   // an item among several: stay where you are
    f(el.dataset, el); return;
  }
  const tk = e.target.closest('.tk'), sn = e.target.closest('.sn');
  if (sn && sn.closest('#reader')) openSheet(+sn.dataset.si, tk ? +tk.dataset.j : null);
});
// press and hold a sentence -> Vietnamese translation
document.addEventListener('pointerdown', e => { const sn = e.target.closest && e.target.closest('#reader .sn'); if (!sn) return; clearTimeout(lp.t); lp.x = e.clientX; lp.y = e.clientY; lp.t = setTimeout(() => { lp.fired = true; toggleVi(sn); }, 480); });
document.addEventListener('pointermove', e => { if (Math.abs(e.clientX - lp.x) + Math.abs(e.clientY - lp.y) > 12) clearTimeout(lp.t); });
['pointerup', 'pointercancel'].forEach(n => document.addEventListener(n, () => { clearTimeout(lp.t); setTimeout(() => { lp.fired = false; }, 350); }));
document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('#reader .sn')) e.preventDefault(); });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'vq') { S.cur.q = t.value; S.cur.pg = 1; $('#vrows').innerHTML = vRows(); }
  else if (t.id === 'wr') { const L = S.lessons[S.cur.rid]; if (L) { L.text = t.value; EI.save(); } }
  else if (t.id === 'ans' && run) run.val = t.value;
});
document.addEventListener('input', e => { if (e.target.id === 'pseek') { P.drag = +e.target.value; paintTime(); } });
document.addEventListener('change', e => {
  const t = e.target, st = S.settings;
  if (t.id === 'vpg') { S.cur.pg = +t.value || 1; $('#vrows').innerHTML = vRows(); }
  else if (t.id === 'vper') { S.cur.per = +t.value; S.cur.pg = 1; $('#vrows').innerHTML = vRows(); }
  else if (t.id === 'vst') { S.cur.st = t.value; S.cur.pg = 1; $('#vrows').innerHTML = vRows(); }
  else if (t.id === 'vsl') { S.cur.sl = t.value; S.cur.pg = 1; EI.save(); render(); return; }
  else if (t.dataset.scan) { EI.setKnown(t.dataset.scan, t.checked); S.scanned[S.cur.lv || 'A2'] = 1; }
  else if (t.dataset.m != null && (runOf(t) || run)) { const r0 = runOf(t) || run; if (t.value === '') delete r0.pick[+t.dataset.m]; else r0.pick[+t.dataset.m] = +t.value; return; }
  else if (t.id === 'lrate') { S.settings.rate = +t.value; EI.save(); EI.radio.setRate(); paintListen(); }
  else if (t.id === 'prate') {   // recorded voice: keep going at the new speed; browser voice: it must start the sentence again
    const p = EI.audio.pos(); st.rate = +t.value;
    if (P.on && !EI.audio.setRate(st.rate)) { P.start = p || 0; speakIdx(true); }
    paintTime();
  }
  else if (t.id === 'pseek') { const v = +t.value; P.drag = null; seekTo(v); return; }
  else if (t.id === 'set-theme') { st.theme = t.value; applyTheme(); }
  else if (t.id === 'set-fs') { st.fs = +t.value; applyTheme(); }
  else if (t.id === 'set-cap') st.cap = +t.value;
  else if (t.id === 'set-voice') st.voice = t.value;
  else if (t.id === 'set-vsrc') { st.vsrc = t.value; EI.save(); render(); return; }
  else if (t.id === 'pstep') { st.seek = +t.value; const b = $('[data-a=pBack]'), f = $('[data-a=pFwd]'); if (b) b.textContent = '−' + st.seek + 's'; if (f) f.textContent = '+' + st.seek + 's'; }
  else if (t.dataset.topic) st.topics[t.dataset.topic] = Math.max(0, Math.min(10, +t.value || 0));
  else return;
  EI.save();
});
document.addEventListener('keydown', e => {
  if (keyCap) {   // recording a shortcut
    if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
    e.preventDefault(); e.stopPropagation();
    if (e.key !== 'Escape') {
      const k = { code: e.code, label: keyLabel(e) }; if (e.altKey) k.alt = 1; if (e.ctrlKey) k.ctrl = 1; if (e.shiftKey) k.shift = 1; if (e.metaKey) k.meta = 1;
      const ks = S.settings.keys || (S.settings.keys = {}); for (const a in ks) if (keyHit(ks[a], e)) delete ks[a];   // one key, one action
      ks[keyCap] = k; EI.save();
    }
    keyCap = null; keep(); return;
  }
  const tag = (e.target.tagName || '').toLowerCase(), typing = tag === 'input' || tag === 'textarea' || tag === 'select';
  if (e.key === 'Enter' && tag === 'input' && e.target.hasAttribute('data-cz')) {
    e.preventDefault(); const ins = [...e.target.closest('.qcard').querySelectorAll('[data-cz]')], i = ins.indexOf(e.target);
    if (i < ins.length - 1) { ins[i + 1].focus(); return; }
    const mr = runOf(e.target); if (mr && !mr.done) { run = mr; const y = $('#main').scrollTop; A.check(); run = null; $('#main').scrollTop = y; } return;
  }
  if (e.key === 'Enter' && tag === 'input' && e.target.hasAttribute('data-ans')) {
    e.preventDefault(); const mr = runOf(e.target);
    if (mr) { run = mr; const y = $('#main').scrollTop; if (!run.done) A.check(); run = null; $('#main').scrollTop = y; return; }
    if (run && run.done) A.next(); else A.check(); return;
  }
  if (e.key === 'Escape') { if (sh) closeSheet(); else A.closeModal(); return; }
  const L = S.cur.v === 'reading' && S.cur.rid && S.lessons[S.cur.rid];
  if (!L || L.stage !== 'read' || typing) return;
  const ks = S.settings.keys || {}, act = KEYACT.map(x => x[0]).find(a => keyHit(ks[a], e)); if (!act) return;
  e.preventDefault();
  if (act === 'play') A.pPlay(); else if (act === 'back') A.pBack(); else if (act === 'fwd') A.pFwd(); else speakIdx(P.on);
});
setInterval(() => { if (document.visibilityState === 'visible' && S) { EI.log('t', 15); EI.save(); } }, 15000);

/* ================= boot ================= */
// All files download at the same time; async = false keeps them running in list order (words before the stories that use them).
// On the published site, EI.bundle (added by tools/bundle.js) replaces the long file list with one file.
function loadScripts(files) { return Promise.all(files.map(f => new Promise((res, rej) => { const s = document.createElement('script'); s.src = f; s.async = false; s.onload = res; s.onerror = () => (f.startsWith('audio/') || f.startsWith('img/')) ? res() : rej(new Error('Could not load ' + f)); /* the voice list is optional */ document.head.appendChild(s); }))); }
const AUDIO_LIST = 'audio/index.js', IMG_LIST = 'img/index.js', dataFiles = () => EI.bundle ? [EI.bundle] : (EI.files || []).filter(f => f !== AUDIO_LIST);
function boot() {
  EI.index(); EI.load(); S = EI.S; if (EI.dropOldLessons()) EI.save(); EI.audio.init();
  const c = S.cur || {}; // reopen exactly where the learner left off
  if ((c.v === 'reading' && c.rid && !EI.rById(c.rid)) || (c.v === 'grammar' && c.gid && !EI.gById(c.gid)) || (c.v === 'vocab' && c.w && !EI.W[c.w]) || (c.v === 'listen' && !EI.tById(c.tr)) || !c.v) S.cur = { v: 'today' };
  render();
  try { const hs = history.state; if (hs && hs.ei) { NAVI = hs.i || 0; NAVMAX = NAVI; history.replaceState({ ei: snap(), i: NAVI }, ''); } else history.replaceState({ ei: snap(), i: 0 }, ''); } catch (e) {}
  paintNav();
  EI.sync.start(r => { if (r.ok && r.changed && ['today', 'progress'].includes(S.cur.v)) keep(); else if (S.cur.v === 'settings') keep(); },
    () => { const L = S.cur.v === 'reading' && S.cur.rid && S.lessons[S.cur.rid]; return !!(L && !L.doneDay) || !!run; });
  setTimeout(() => { if (EI.audio.ok && $('#s-audio')) keep(); }, 700);   // voices load late in some browsers; keep() so the page does not jump to the top
  if (!EI.inlined) loadScripts([AUDIO_LIST]).then(() => { if (EI.audioIndex && ($('#s-audio, #i-audio') || S.cur.v === 'listen')) { if (S.cur.v === 'listen' && !EI.radio.q.length) A.listen({ tr: S.cur.tr }); else keep(); } });
  if (!EI.inlined) loadScripts([IMG_LIST]).then(() => { if (EI.imgIndex && S.cur.v === 'reading' && !$('figure.hero')) keep(); });   // pictures for readings (Wikimedia Commons); optional   // the list of recorded voice files (about 240 KB) is not needed to show the first page
  if (!EI.inlined && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(reg => {
      const urls = ['./', 'index.html', 'css/app.css', 'js/core.js', 'js/ui.js', 'data/manifest.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', ...dataFiles(), AUDIO_LIST, IMG_LIST];
      if (reg.active) reg.active.postMessage({ cache: urls });
    }).catch(() => {});
  }
}
(EI.inlined ? Promise.resolve() : loadScripts(dataFiles())).then(boot).catch(e => { $('#app').innerHTML = '<p class="boot">' + esc(e.message) + '. Reload the page while online.</p>'; });
window.EIui = { go, render, A, cur: () => run || [...runs.values()].find(x => !x.done) || null };
})();
