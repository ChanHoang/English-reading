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
const lvName = l => l;
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ICON = {
  phones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  play: '<path d="M8 5l11 7-11 7z"/>', pause: '<path d="M8 5v14M16 5v14"/>',
  prev: '<path d="M18 6l-8 6 8 6zM7 6v12"/>', next: '<path d="M6 6l8 6-8 6zM17 6v12"/>',
  again: '<path d="M5 10V8a3 3 0 0 1 3-3h11M16 2l3 3-3 3M19 14v2a3 3 0 0 1-3 3H5M8 22l-3-3 3-3"/><path class="o" d="M11 10.5l1.5-1v5"/>',
  hl: '<path d="M9 14l-2-2 8-8 4 4-8 8zM9 14l-2.5 2.5H4L7 12"/><path class="o" d="M4 20.5h16"/>', gram: '<path d="M4 6h16M4 12h10M4 18h7"/><path class="o" d="M16 16l2 2 4-5"/>',
  ear: '<path d="M7 10a5 5 0 0 1 10 0c0 3.6-3.2 4.2-3.2 7.2a2.6 2.6 0 0 1-5 .8M10 10.5a2 2 0 0 1 4 0c0 1.5-1.5 1.8-1.5 3.2"/><path class="o" d="M3 7v6M21 7v6"/>', focus: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><path class="o" d="M8 10h8M8 14h5"/>',
  type: '<path d="M2.5 18L8 5l5.5 13M4.6 13.5h6.8"/><path class="o" d="M15 18l3.2-7.5L21.5 18M16.2 15.5h4"/>', lang: '<path d="M3 6h10M8 4v2M11.5 6c-.6 4-3.5 7-8 8.5M5 9c1 2.3 3.3 4.3 6 5.2"/><path class="o" d="M12.5 20.5l4-9.5 4 9.5M14 17.3h5"/>',
  pieces: '<path d="M2.5 8h5.5v8H2.5zM10 8h5v8h-5z"/><path class="o" d="M17 8h4.5v8H17z"/>', wave: '<path d="M3 11v2M7 8v8M11 4.5v15"/><path class="o" d="M15 8.5v7M19 6v12"/>', verb: '<circle cx="12" cy="12" r="8.5"/><path class="o" d="M12 7v5l3.5 2"/>',
  know: '<circle cx="12" cy="12" r="8.5"/><path class="o" d="M8 12.3l2.8 2.7 5.2-5.7"/>', review: '<path d="M4 6h16v14H4zM4 10h16M8 3.5v4M16 3.5v4"/><path class="o" d="M9 15l2.2 2 3.8-4"/>', more: '<path d="M4 6h16M4 11h16M4 16h7"/><path class="o" d="M17.5 14.5v6M14.5 17.5h6"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path class="o" d="M4 6h.6M4 12h.6M4 18h.6"/>', up: '<path d="M9 14.5L4 9.5l5-5M4 9.5h10a5.5 5.5 0 0 1 0 11h-3"/>', pen: '<path d="M4 20l1-5L16 4l4 4L9 19z"/><path class="o" d="M13.5 6.5l4 4"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A9.7 9.7 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.3 6.3C3.6 8.1 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 5.7-1.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 12l5 5 9-10"/>', back: '<path d="M15 5l-7 7 7 7"/>', fwd: '<path d="M9 5l7 7-7 7"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>', zoom: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  gear: '<path d="M4 6h8M18 6h2M4 12h2M12 12h8M4 18h10M20 18h0"/><circle cx="15" cy="6" r="2.2"/><circle cx="9" cy="12" r="2.2"/><circle cx="17" cy="18" r="2.2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  today: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>',
  vocab: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
  grammar: '<path d="M4 6h16M4 12h10M4 18h7"/><path d="M16 16l2 2 4-5"/>',
  reading: '<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>',
  progress: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  film: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M10.2 7.8l4.6 2.7-4.6 2.7zM8 20.5h8"/>',
};
const flm = r => !EI.inlined && EI.FILMS.includes(r.id) ? '<span class="flm" role="img" aria-label="Has a film" title="' + (EI.fullFilm(r.id) ? 'Có phim đủ cả bài' : 'Có phim bản ngắn') + '">' + ic('film') + '</span>' : '';   // a small screen: this story has a film
const ic = n => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICON[n] + '</svg>';
const icSec = (d, n) => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + (d < 0 ? '<path d="M12 4.5a8 8 0 1 1-8 8M12.5 1.500L9 4.500l3.500 3"/>' : '<path d="M12 4.5a8 8 0 1 0 8 8M11.5 1.500L15 4.500l-3.500 3"/>').replace(/500/g, '5') + '<text class="n" x="12" y="15.6">' + n + '</text></svg>';   // back / forward by n seconds
const rib = (a, i, label, on, tip, more) => '<button class="rib' + (on ? ' on' : '') + '" data-a="' + a + '"' + (on == null ? '' : ' aria-pressed="' + !!on + '"') + (tip ? ' title="' + tip + '"' : '') + (more || '') + '>' + ic(i) + '<span>' + label + '</span></button>';   // one command of a ribbon: icon, and a short label under it
const NAV = [['today', 'Today'], ['vocab', 'Vocabulary'], ['grammar', 'Grammar'], ['reading', 'Reading'], ['progress', 'Progress']];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => EI.us(String(s).toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim());
const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
const toast = (m, ms) => { clearTimeout(toastT); let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); } t.textContent = m; toastT = setTimeout(() => t.remove(), ms || 2600); };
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
/* ----- where each page was left ----- */
const PHQ = '(max-width:820px),(max-width:960px) and (max-height:500px)', PH = () => matchMedia(PHQ).matches;   // a phone, also on its side; the same line as in css/app.css
const POS = new Map(), posKey = c => { const k = Object.assign({}, c); ['w', 'ret', 'focus', 'veil', 'gr', 'from'].forEach(x => { if (x !== 'w' || PH()) delete k[x]; }); const L = c.v === 'reading' && c.rid && S.lessons[c.rid]; return JSON.stringify(k) + (c.w ? '#' + c.w : '') + (L ? L.stage : ''); };
let BACK = false, skipPop = false, waiting = false, holding = null;
const openRead = () => { const c = S && S.cur, L = c && c.v === 'reading' && c.rid && S.lessons[c.rid]; return L && L.stage === 'read' && $('#reader') ? L : null; };
/* The place in a story is a sentence, not a number of pixels: it is still right with another text size, another width, or before the picture has loaded. */
function savePlace() {
  const L = openRead(), m = $('#main'); if (!L || !m || waiting || holding === m) return;
  const t = m.getBoundingClientRect().top, a = $('#reader').getBoundingClientRect(), f = $('#film'); L.scroll = m.scrollTop; delete L.rp;
  if (a.top - t > 0) return;
  if (a.bottom - t > 40) { const el = [...document.querySelectorAll('#reader .sn')].find(x => x.getBoundingClientRect().bottom - t > 6); if (el) L.rp = [+el.dataset.si, Math.round(el.getBoundingClientRect().top - t)]; }
  else if (f) L.rp = ['film', Math.round(f.getBoundingClientRect().top - t)];
}
function toPlace(L, m) {
  const el = L.rp && (L.rp[0] === 'film' ? $('#film') : document.querySelector('#reader .sn[data-si="' + L.rp[0] + '"]'));
  if (el) m.scrollTop += el.getBoundingClientRect().top - m.getBoundingClientRect().top - L.rp[1]; else if (L.scroll) m.scrollTop = L.scroll;
}
const fromTop = L => { L.scroll = 0; delete L.rp; };
function leave() { savePlace(); const m = $('#main'), l = $('.list'); if (S && S.cur && m) POS.set(posKey(S.cur), [m.scrollTop, l ? l.scrollTop : 0]); }
function returnTo() { if (openRead()) return; const p = POS.get(posKey(S.cur)), m = $('#main'), l = $('.list'); if (m) m.scrollTop = p ? p[0] : 0; if (p && l && PH()) l.scrollTop = p[1]; }
let topT = 0;
function topPill() {   // opened in the middle: say so, and offer the start
  const o = $('#totop'); if (o) o.remove(); clearTimeout(topT); const L = openRead(), m = $('#main'); if (!L || !L.rp || m.scrollTop < 300) return;
  const b = document.createElement('button'); b.id = 'totop'; b.dataset.a = 'toTop'; b.textContent = '↑ Start of the story'; document.body.appendChild(b); topT = setTimeout(() => b.remove(), 7000);
}
window.addEventListener('pagehide', () => { if (S && openRead()) { savePlace(); EI.save(); EI.saveNow(); } });
document.addEventListener('keydown', () => { holding = null; }, true);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && S && openRead()) { savePlace(); EI.save(); EI.saveNow(); } });
window.addEventListener('popstate', e => {
  const st = e.state && e.state.ei; if (skipPop) { skipPop = false; return; } if (!st || !S) return;
  const pop = ['#sheet', '#modal'].map($).find(x => x && !x.hidden && x.innerHTML);   // the back gesture of a phone first closes what lies on top of the page
  if (pop && (e.state.i || 0) < NAVI) { if (pop.id === 'sheet') closeSheet(); else A.closeModal(); skipPop = true; history.forward(); return; }
  leave(); NAVI = e.state.i || 0; NAVMAX = Math.max(NAVMAX, NAVI);
  EI.audio.stop(); P.on = false; closeSheet(); run = null; runs.clear(); viOpen = false; openVi = new Set();
  const same = S.cur.v === st.cur.v, l0 = $('.list'), lt = l0 ? l0.scrollTop : 0;
  S.cur = st.cur; const L = S.cur.v === 'reading' && S.cur.rid && S.lessons[S.cur.rid];
  if (L && st.stage) { let g = st.stage; if (['practice', 'write', 'done'].includes(g)) g = L.pst || g; if (g === 'predict' && L.guess != null) g = 'learn'; L.stage = g; }
  EI.save(); render(); const l2 = $('.list'); if (same && l2 && !PH()) l2.scrollTop = lt; returnTo();
});

/* ================= shell ================= */
function applyTheme() {
  const st = S.settings, root = document.documentElement;
  if (st.theme === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', st.theme);
  const tc = $('meta[name=theme-color]'); if (tc) tc.content = getComputedStyle(root).getPropertyValue('--spine').trim();
  root.style.setProperty('--fs', st.fs); root.style.setProperty('--lh', st.lh || 1.75);
}
function go(cur) {   // the microphone never stays on when a page is left; same section (a word, a lesson or a story picked from the list): the list stays where it was
  if (HEAR.on) { HEAR.on = 0; try { HEAR.x.abort(); } catch (e) { /* already stopped */ } }
  leave(); const same = S.cur && S.cur.v === cur.v, l0 = $('.list'), lt = l0 ? l0.scrollTop : 0, L1 = cur.v === 'reading' && cur.rid && S.lessons[cur.rid];
  if (L1 && L1.stage === 'read' && EI.lessonDone(cur.rid) && (L1.rp ? L1.rp[0] === 'film' || L1.rp[0] > EI.rById(cur.rid).S.length * .85 : L1.scroll)) fromTop(L1);   // read to the end before: start again at the top
  EI.audio.stop(); P.on = false; closeSheet(); keyCap = null; S.cur = cur; run = null; runs.clear(); viOpen = false; openVi = new Set();
  EI.save(); render(); const l2 = $('.list'); if (same && l2 && !(PH() && cur.v !== 'reading')) l2.scrollTop = lt; if (BACK) returnTo(); topPill(); pushNav();
}
function keep() { /* re-render without losing the scroll position (show/hide meaning, Known…) */
  const m = $('#main'), l = $('.list'), mt = m ? m.scrollTop : 0, lt = l ? l.scrollTop : 0;
  const was = waiting; render(); const m2 = $('#main'), l2 = $('.list'); if (m2 && !(was && openRead())) m2.scrollTop = mt; if (l2) l2.scrollTop = lt;   // was: only “Loading…” stood there, so 0 is not a place the reader chose
}
function render() {
  document.querySelectorAll('.qcard[data-q] [data-ans]').forEach(x => { const r = runs.get(x.closest('.qcard').dataset.q); if (r && !r.done && !x.disabled) r.val = x.value; });
  document.querySelectorAll('.qcard[data-q] [data-nt]').forEach(x => { const r = runs.get(x.closest('.qcard').dataset.q); if (r && !r.done) r.nt[+x.dataset.nt] = x.value; });
  document.querySelectorAll('.qcard[data-q] [data-cz]').forEach(x => { const r = runs.get(x.closest('.qcard').dataset.q); if (r && !r.done) r.fill[+x.dataset.cz] = x.value; });
  const c = S.cur, v = c.v;
  applyTheme(); document.documentElement.classList.remove('fsx');
  const sec = { review: 'today', mail: 'today', calls: c.from === 'vocab' ? 'vocab' : 'today', known: 'vocab', learned: 'vocab', scan: 'vocab', listen: 'reading', desk: 'today', back: 'progress', themes: 'vocab', sounds: 'vocab', mix: 'vocab', nums: 'vocab', sents: 'vocab', frames: 'vocab', book: 'progress', mini: 'reading', fam: 'vocab', roots: 'vocab', verbs: 'grammar', forms: 'grammar' }[v] || v;
  const noList = (v === 'grammar' && !c.gid) || ['today', 'verbs', 'forms', 'frames', 'book', 'mini', 'review', 'scan', 'listen', 'progress', 'desk', 'back', 'themes', 'sounds', 'mix', 'fam', 'roots', 'nums', 'sents', 'mail', 'calls', 'learned', 'known', 'settings'].includes(v) || (v === 'reading' && !c.rid);
  const detail = !((v === 'vocab' && !c.w) || (v === 'reading' && !c.rid));
  const focus = v === 'reading' && c.rid && c.focus;
  const canBack = (v === 'vocab' && c.w) || (v === 'grammar' && c.gid) || (v === 'reading' && (c.rid || c.tid)) || v === 'listen' || v === 'scan' || v === 'verbs' || v === 'forms' || v === 'frames' || v === 'book' || v === 'mini' || v === 'desk' || v === 'back' || v === 'themes' || v === 'sounds' || v === 'mix' || v === 'fam' || v === 'roots' || v === 'calls' || v === 'learned' || v === 'known' || v === 'nums' || v === 'sents' || v === 'mail' || v === 'settings' || v === 'info';
  let wait = null; const soft = f => { try { return f(); } catch (e) { if (e !== EI.WAIT) throw e; wait = EI.waitId; return '<div class="page">' + (partErr ? '<p class="vi">Không tải được nội dung chuyện này. Kiểm tra mạng rồi thử lại.</p><div><button class="btn primary" data-a="again">Try again</button></div>' : '<p class="vi">Loading the story…</p>') + '</div>'; } };
  const listH = noList ? '' : soft(listHTML), mainH = soft(mainHTML);
  $('#app').innerHTML =
    '<div class="shell s-' + sec + (noList ? ' no-list' : '') + (detail ? ' detail' : '') + (focus ? ' focus' : '') + '">' +
    '<header class="topbar">' + (canBack ? '<button class="btn ghost icon" data-a="back" aria-label="' + (!c.ret && ['reading', 'vocab', 'grammar'].includes(v) ? 'List' : 'Back') + '">' + ic(!c.ret && ['reading', 'vocab', 'grammar'].includes(v) ? 'list' : 'up') + '</button>' : '') +
      '<div class="brand">English <span>Improve</span></div>' + navHTML() +
      '<button class="btn icon ghost" data-a="search" aria-label="Search">' + ic('search') + '</button><button class="btn icon ghost" data-a="go" data-v="settings" aria-label="Settings">' + ic('gear') + '</button>' +
      '<button class="btn icon ghost" data-a="go" data-v="info" aria-label="Info">' + ic('info') + '</button><span class="ver" title="Version of the app">' + EI.VERSION + '</span></header>' +
    '<nav class="rail" aria-label="Main menu"><div class="brand">English <span>Improve</span></div><button class="nav find" data-a="search">' + ic('search') + 'Search<kbd>Ctrl K</kbd></button>' +
      NAV.map(([k, t]) => '<button class="nav' + (sec === k ? ' on' : '') + '" data-a="go" data-v="' + k + '">' + ic(k) + t + '</button>').join('') +
      '<div class="grow"></div>' +
      '<button class="nav' + (v === 'settings' ? ' on' : '') + '" data-a="go" data-v="settings">' + ic('gear') + 'Settings</button>' +
      '<button class="nav' + (v === 'info' ? ' on' : '') + '" data-a="go" data-v="info">' + ic('info') + 'Info<span class="ver">' + EI.VERSION + '</span></button></nav>' +
    '<div class="list"' + (!detail && !noList && PH() ? ' role="main"' : ' role="complementary"') + ' aria-label="List">' + (noList ? '' : (detail ? '' : '<h1 class="vh">Vocabulary</h1>') + '<div class="lbar desk-only">' + navHTML() + '</div>' + listH) + '</div>' +
    '<main class="main" id="main">' + (noList ? '<div class="lbar mbar desk-only">' + navHTML() + '</div>' : '') + mainH + '</main>' +
    '<nav class="tabs" aria-label="Main menu">' + NAV.map(([k, t]) => '<button class="tab' + (sec === k ? ' on' : '') + '" data-a="go" data-v="' + k + '">' + ic(k) + t + '</button>').join('') + '</nav></div>';
  waiting = !!wait; if (wait) { if (!partErr) partOf(wait).then(() => { if (S.cur === c) keep(); }, () => { partErr = true; if (S.cur === c) keep(); }); return; }
  partErr = false; const L = v === 'reading' && c.rid && S.lessons[c.rid];
  if (v === 'reading' && !c.rid) afterLib();
  if (L && L.stage === 'read') { const m = $('#main'); filmIn(); toPlace(L, m); let n = 0, t1 = 0; holding = L.rp ? m : null;
    const free = () => { if (holding === m) holding = null; }, again = () => { if (holding !== m || !m.isConnected) return; if (P.on || ++n > 9) { free(); return; } toPlace(L, m); setTimeout(again, 300); }; if (L.rp) setTimeout(again, 80);   // letters, pictures and the film arrive late and push the text: the sentence is held until the reader touches the page
    ['pointerdown', 'touchstart', 'wheel'].forEach(x => m.addEventListener(x, free, { passive: true }));
    m.onscroll = () => { paintRead(); if (holding === m) return; clearTimeout(t1); t1 = setTimeout(() => { if (m.isConnected) { savePlace(); EI.save(); } }, 300); }; paintRead(); paintPlayer(); const pl = $('.player'); if (pl) m.style.setProperty('--plh', (pl.offsetHeight + 8) + 'px'); if (sh) drawSheet(); }
  const er = $('.tmb .on'); if (er) er.parentNode.scrollLeft = er.offsetLeft - er.parentNode.offsetLeft - er.parentNode.clientWidth / 2 + 20;
  if (v === 'listen') paintListen(); if (v === 'mini') paintMini();
  if (v === 'today') { paintOff(); if (EI.acct.on()) paintBoard(); } if (v === 'settings') paintVoices();
  const tb = $('.ltabs'), to = $('.ltabs .on'); if (tb && to && to.offsetLeft + to.offsetWidth > tb.offsetLeft + tb.clientWidth) tb.scrollLeft = to.offsetLeft - tb.offsetLeft - 40;
  const inp = $('#ans'); if (inp && !inp.disabled && !PH()) inp.focus();
}
A.again = () => { partErr = false; render(); };
const INFOJ = [['i-how', 'How to use'], ['i-srs', 'How review works'], ['i-data', 'Data sources'], ['i-src', 'Sources for each story'], ['i-audio', 'Audio']];
function listHTML() {
  const v = S.cur.v;
  if (v === 'vocab') return lVocab();
  if (v === 'grammar') return lGrammar();
  if (v === 'reading') return lReading();
  const jump = (id, t) => '<button class="li" data-a="jump" data-id="' + id + '"><span class="t">' + t + '</span></button>';
  if (v === 'info') return INFOJ.map(x => jump(x[0], x[1])).join('');
  return '';
}
const VTOOLS = [['learned', 'My words', '×5, next: Friday', 'Từ đang học: gặp mấy lần, nhớ được chưa, lần ôn sau là khi nào'], ['known', 'Known words', '<s>again</s> ✓', 'Các từ bạn đã bấm Known, xem lại hoặc đưa về lịch ôn'],
  ['sounds', 'Sounds', 'side / site', 'Âm người Việt hay sai, nghe từng cặp từ'], ['themes', 'Picture dictionary', '<img src="img/w/1f527.svg" alt=""><img src="img/w/1f3e0.svg" alt=""><img src="img/w/1f34e.svg" alt="">', 'Từ có hình, xếp theo chủ đề'], ['mix', 'Mix-ups', 'say, tell, speak', 'Những nhóm từ hay dùng nhầm'], ['roots', 'Word roots', 're + <mark>port</mark>', 'Tách từ dài thành gốc và tiền tố, để nhớ lâu hơn'], ['fam', 'Word families', 'measure, measurement', 'Danh từ, động từ, tính từ của một từ và chỗ đứng trong câu'],
  [':ssq', 'Real sentences', 'depend <mark>on</mark>', 'Tìm câu thật bằng tiếng Anh hoặc tiếng Việt'], ['frames', 'Sentence frames', 'It took … to …', 'Khung câu hay dùng, để viết câu của bạn'], ['nums', 'Numbers', '25 ± 0.05', 'Đọc và nghe số, ngày, dung sai'], [':calls', 'Practice a call', '“Could you say that again?”', 'Nghe người kia nói rồi tự trả lời']];
const vtoolsH = () => '<div class="tools2">' + VTOOLS.map(x => '<button data-a="' + (x[0][0] === ':' ? x[0].slice(1) + '" data-from="vocab"' : 'go" data-v="' + x[0] + '"') + '><span class="tsm">' + x[2] + '</span><b>' + x[1] + '</b><span class="vi">' + x[3] + '</span></button>').join('') + '</div><div class="dash">' + wordsHTML() + '</div>';
function mainHTML() {
  const c = S.cur;
  switch (c.v) {
    case 'today': return vToday();
    case 'review': return vReview();
    case 'desk': return vDesk();
    case 'themes': return vThemes();
    case 'sounds': return vSounds();
    case 'mix': return vMix();
    case 'fam': return vFam();
    case 'roots': return vRoots();
    case 'calls': return vCalls();
    case 'learned': return vLearned();
    case 'known': return vKnown();
    case 'nums': return vNums();
    case 'sents': return vSents();
    case 'mail': return vMail();
    case 'back': return EI.rById(c.rid) ? vBack() : vDesk();
    case 'vocab': return c.w && EI.W[c.w] ? vWord(EI.W[c.w]) : PH() ? '' : wide('<div class="ph"><h1>Vocabulary</h1><p class="vi">Chọn một từ ở cột bên trái để xem chi tiết, hoặc mở một công cụ dưới đây.</p></div>' + vtoolsH());   // a phone shows them in the list column: lVocab
    case 'scan': return vScan();
    case 'listen': return vListen();
    case 'grammar': return c.gid && EI.gById(c.gid) ? vGram(EI.gById(c.gid)) : vGramHome();
    case 'verbs': return vVerbs();
    case 'forms': return vForms();
    case 'frames': return vFrames();
    case 'book': return vBook();
    case 'mini': return vMini();
    case 'reading': return c.rid && EI.rById(c.rid) ? vLesson(EI.rById(c.rid)) : EI.tById(c.tid) ? vTrail(EI.tById(c.tid)) : vLibrary();
    case 'progress': return vProgress();
    case 'settings': return vSettings();
    case 'info': return vInfo();
  }
  return '';
}
const RATES = [0.75, 0.8, 0.9, 1, 1.25, 1.5, 2];   // speeds of the voice, the same in a story and in a trail
const page = h => '<div class="page">' + h + '</div>';
// pages for a computer screen: `wide` fills the width; `duo` puts two pieces of work side by side when there is room, one under the other on a phone
const wide = (h, k) => '<div class="page wide' + (k ? ' ' + k : '') + '">' + h + '</div>', duo = (a, b, k) => '<div class="duo' + (k ? ' ' + k : '') + '"><div>' + a + '</div><div>' + b + '</div></div>';
// short facts about a story set apart by space, the level as a tab in its own colour
const lvTab = l => '<span class="lvt l-' + l + '">' + l + '</span>';
const meta = (...xs) => xs.filter(Boolean).map(x => x[0] === '<' ? x : '<span>' + x + '</span>').join('');

/* ================= Today ================= */
function calHTML(n) {
  const t = EI.today(), D = S.days, first = t - n + 1, pad = (EI.dayDate(first).getDay() + 6) % 7; let h = '<div class="cal" aria-label="Study days">';
  for (let i = 0; i < pad; i++) h += '<span></span>';
  for (let d = first; d <= t; d++) { const a = D[d] && (D[d].r || D[d].l || D[d].t > 60); h += '<i class="' + (a ? 's' : '') + (d === t ? ' t' : '') + '">' + EI.dayDate(d).getDate() + '</i>'; }
  return h + '</div>';
}
const thumb = r => { const m = !EI.inlined && EI.imgIndex && EI.imgIndex[r.id]; return m && m.f ? '<img src="img/t/' + r.id + '.webp?v=' + esc(m.v) + '-2" alt="" width="320" height="200" loading="lazy" decoding="async">' : '<span class="noimg">' + esc(EI.TOPICS[r.topic]) + '</span>'; };
const big = r => { const m = !EI.inlined && EI.imgIndex && EI.imgIndex[r.id]; return m && m.f ? '<img src="img/' + esc(m.f) + '?v=' + esc(m.v) + '" alt="" width="' + m.w + '" height="' + m.h + '" decoding="async">' : ''; };
// one story as a card: picture, level, state, the question it starts with
function cover(r, o) {
  o = o || {}; const st = trailState(r), sc = S.scores[r.id];
  return '<button class="cov' + (st ? ' ' + st : '') + '" data-a="' + (o.act || 'openR') + '" data-id="' + r.id + '"' + (o.tr ? ' data-tr="' + o.tr + '"' : '') + '><span class="cpic">' + thumb(r) + '<span class="clv l-' + r.level + '">' + r.level + '</span>' + (st ? '<span class="cst">' + { done: ic('check') + (sc ? sc.last + '%' : 'read'), known: 'known', now: 'reading' }[st] + '</span>' : '') + flm(r) + '</span>' +
    '<span class="ct">' + (o.over ? '<small class="over">' + esc(o.over) + '</small>' : '') + '<b>' + esc(r.title) + '</b><span class="vi">' + esc(o.text || (st === 'done' ? r.fact.card : r.predict.q)) + '</span><small class="meta">' + meta(esc(r.era), EI.TOPICS[r.topic]) + '</small></span></button>';
}
const shelf = (title, rs, o) => rs.length ? '<section class="shelf"><h2>' + title + '</h2><div class="row">' + rs.map(r => cover(r, o && o(r))).join('') + '</div></section>' : '';
function vToday() {
  const p = EI.plan(), st = EI.streak(), ls = p.lesson, t = EI.today();
  const lastX = S.lastExport == null ? S.created : S.lastExport, needBackup = Object.keys(S.lessons).length && t - lastX >= 14 && !EI.sync.on();   // with sync on, the online copy covers this; the file stays optional
  let h = '<p class="tday">' + new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + '</p>';
  if (ls && ls.kind === 'reading') {
    const r = EI.rById(ls.id), L = S.lessons[r.id], step = L && ls.resume ? { predict: 0, learn: 0, drill: 0, read: 1, gram: 2, practice: 3, write: 3 }[L.stage] : -1;
    const im = big(r);
    h += '<section class="card today"><div class="todayg">' + (im ? '<span class="tpic">' + im + flm(r) + '</span>' : '') + '<div class="tt"><p class="eyebrow meta">' + meta(ls.again ? 'Read again' : ls.resume ? 'Continue your story' : 'Today’s story', lvTab(r.level), esc(r.era)) + '</p><h1 class="th1">' + esc(r.title) + '</h1><p class="def">' + esc(r.predict.q) + '</p>' +
      (ls.again ? '<p class="vi">Bài có điểm thấp nhất của bạn; đọc lại và làm lại phần Practice.</p>' : ls.resume ? '<ol class="steps4">' + STAGES.map((x, i) => '<li class="' + (i < step ? 'ok' : i === step ? 'on' : '') + '">' + x[1] + '</li>').join('') + '</ol>' : '') +
      '<div class="rowg"><button class="btn primary" data-a="start">' + ic('play') + (ls.resume ? 'Continue' : 'Start') + '</button>' + (ls.resume ? '<button class="btn ghost" data-a="aside" data-id="' + r.id + '">Để sau</button>' : ls.again ? '' : '<button class="btn ghost" data-a="known" data-id="' + r.id + '">Tôi biết chuyện này rồi</button>') + '</div></div></div></section>';
  } else h += '<section class="card"><h2>' + (ls ? 'Today’s grammar' : 'Nothing new to study') + '</h2>' + (ls ? '<p class="def">' + esc(ls.title) + '</p><div class="rowg"><button class="btn primary" data-a="start">' + ic('play') + 'Start</button></div>' : '<p class="vi">Bạn đã học hết nội dung hiện có.</p>') + '</section>';
  if (EI.acct.on() && EI.acct.who()) h += '<section class="plain" id="t-board">' + boardHTML() + '</section>';
  if (!Object.keys(S.lessons).length && EI.sync.available() && !EI.sync.on() && !(EI.acct.on() && EI.acct.who())) h += '<section class="card" id="t-code"><p><b>Already learning on another device?</b> <span class="vi">Nhập mã của bạn để mở tiến độ.</span></p><button class="btn" data-a="syncJoinOpen">Enter my code</button></section>';
  let side = '';
  if (p.dueAll) h += '<section class="card due"><p><b>' + p.rev.length + ' từ nên gặp lại hôm nay.</b> <span class="vi">Đây là những từ dễ quên nhất lúc này' + (p.dueAll > p.rev.length ? '; các từ khác sẽ trở lại trong những chuyện sau' : '') + '. Chúng cũng được hỏi trước và sau bài đọc.' + (p.dueAll > S.settings.cap * 4 ? ' Đang có nhiều từ chờ: hôm nay ôn thêm một lượt có ích hơn mở chuyện mới.' : '') + '</span></p>' + (p.rev.length ? '<button class="btn" data-a="review">Review now (' + p.rev.length + ')</button>' : '') + '</section>';
  const up = !(ls && ls.resume) && EI.readyUp();
  if (up) h += '<section class="card" id="readyup"><h2>You may be ready for ' + up.up + '</h2><p class="vi">Tám chuyện ' + up.lv + ' gần nhất của bạn đạt trung bình ' + up.avg + '%. Thử một chuyện ' + up.up + ' ngắn: nếu vừa sức, bạn có thể để hai cấp xen kẽ; nếu thấy nặng, cứ đi tiếp ' + up.lv + '. Đổi lại lúc nào cũng được trong Settings.</p><div class="rowg"><button class="btn" data-a="openR" data-id="' + up.next.id + '">Try: ' + esc(up.next.title) + '</button><button class="btn" data-a="pathSet" data-p="' + up.lv + '+' + up.up + '">' + up.lv + ' and ' + up.up + ' in turn</button><button class="btn ghost" data-a="upLater" data-n="' + (up.n + 8) + '">Not now</button></div></section>';
  const ct = EI.curTrail(), cn = ct && EI.trailNext(ct);
  if (ct && !(ls && ls.resume)) h += '<section class="shelf"><h2>Your trail: ' + esc(ct.q) + '</h2>' + cover(cn, { tr: ct.id, over: ct.title + ' · ' + EI.trailDone(ct) + ' of ' + ct.S.length + ' read', text: (ct.S.find(x => x[0] === cn.id) || [])[1] }) + '<div><button class="btn ghost small" data-a="trail" data-id="' + ct.id + '">See the trail</button></div></section>';
  if (ls && ls.kind === 'reading' && !ls.again) {   // two more stories to choose from, on other topics when there are any
    const rs = EI.nextReadings().filter(r => !trailState(r)), a = ls.resume ? { topic: EI.rById(ls.id).topic } : rs[0], b = rs.find(r => r.topic !== a.topic) || rs.find(r => r !== a), c = rs.find(r => r !== a && r !== b && (!b || r.topic !== b.topic) && r.topic !== a.topic) || rs.find(r => r !== a && r !== b);
    if (b || c) h += '<section class="shelf"><h2>Or choose another one</h2><div class="two">' + [b, c].filter(Boolean).map(r => '<div class="alt">' + cover(r) + '<button class="btn ghost small" data-a="known" data-id="' + r.id + '">Biết rồi</button></div>').join('') + '</div><div class="rowg"><button class="btn" data-a="go" data-v="reading">See all stories</button><button class="btn" data-a="mini">Half-minute reads</button><button class="btn" data-a="libTab" data-t="map">Story map</button><button class="btn" data-a="dice">' + ic('dice') + 'Surprise me</button></div></section>';
  }
  h += mailCard();
  side += '<section class="plain"><h2>Last three weeks</h2>' + calHTML(21) + '</section>';
  side += '<p class="tline">' + (st.n ? '<b>' + st.n + '</b> ' + (st.n > 1 ? 'days' : 'day') + ' in a row<br>' : '') + '<b>' + Object.keys(S.lessons).filter(EI.lessonDone).length + '</b> of ' + EI.R.length + ' stories finished<br><b>' + Object.values(S.words).filter(r => r.s === 'srs').length + '</b> words in your memory plan</p>';
  if (!st.today && st.total) h += '<p class="vi">Nghỉ một vài ngày không sao cả: không có gì bị trừ. Các từ đến hạn chỉ chờ bạn và được chia nhỏ ra mỗi ngày.</p>';
  if (needBackup) h += '<section class="card"><h3>Back up your progress</h3><p class="vi">Đã ' + (t - lastX) + ' ngày bạn chưa xuất file sao lưu. Tiến độ chỉ nằm trong trình duyệt này.</p><div class="rowg"><button class="btn" data-a="export">Export progress</button></div></section>';
  const cut = h.indexOf('</section>') + 10;   // under the cover: what to do next on the left, the days and the offline copies in the margin
  return '<div class="page wide tdy">' + h.slice(0, cut) + '<div class="tcols"><div>' + h.slice(cut) + '</div><div>' + side + offHTML() + '</div></div></div>';
}
/* ----- how far everybody is: every learner with an account sees the others here; in the order of the IDs, not a ranking ----- */
function boardLi(u, me) {
  const x = u.id === me ? EI.acct.sum() : u.sum, t = EI.today(), r = x && EI.rById(x.now || x.last), lv = r ? r.level : 'A2', all = EI.R.filter(y => y.level === lv).length, n = x ? +(x.lv || {})[lv] || 0 : 0, d = x && x.day ? t - x.day : -1;
  return '<li' + (u.id === me ? ' class="me"' : '') + '><p class="bw"><b class="num">' + esc(u.id) + '</b>' + (u.name ? '<span>' + esc(u.name) + '</span>' : '') + (u.id === me ? '<small>you</small>' : '') + '</p>' +
    (x && (x.n || r || x.w) ? (r ? '<p class="bs"><small class="muted">' + (x.now ? 'Reading now' : 'Last story') + '</small><b>' + esc(r.title) + '</b></p>' : '') +
      '<p class="bb"><span class="lbn l-' + lv + '">' + lv + '</span><span class="bbar" role="img" aria-label="' + n + ' of ' + all + ' stories"><i class="l-' + lv + '" style="width:' + (all ? Math.max(n ? 2 : 0, Math.round(n / all * 100)) : 0) + '%"></i></span><span class="num">' + n + ' / ' + all + '</span></p>' +
      '<p class="small">' + '<b>' + (+x.n || 0) + '</b> ' + (+x.n === 1 ? 'story' : 'stories') + ' read in all, <b>' + (+x.w || 0) + '</b> ' + (+x.w === 1 ? 'word' : 'words') + ' in review<br>Studied <b>' + (+x.d7 || 0) + '</b> of the last 7 days' + (d >= 0 ? '; last time ' + (d < 1 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago') : '') + '</p>'
      : '<p class="small muted">Has not started yet.</p>') + '</li>';
}
const boardHTML = () => { const w = EI.acct.on() && EI.acct.who(); if (!w) return ''; const l = EI.acct.board(); return '<h2>Who is learning</h2><ul class="brd">' + (l.length ? l : [{ id: w.id, name: w.name }]).map(u => boardLi(u, w.id)).join('') + '</ul>'; };
let boardT = 0;
function paintBoard(now) { if (!$('#t-board') || (!now && Date.now() - boardT < 60000)) return; boardT = Date.now(); EI.acct.pull().then(ch => { const b = $('#t-board'); if (ch && b) act(() => { b.innerHTML = boardHTML(); }); }); }
/* ----- take it with you: text, voice and pictures of the next stories are stored on the device, to study without internet ----- */
const OFF = { on: 0, n: 0, all: 0, bad: 0 }, VOICES = 'ei-audio-v1';   // the same cache as in sw.js
const offIds = () => { const ls = EI.plan().lesson, a = ls && ls.kind === 'reading' ? [ls.id] : []; EI.nextReadings().forEach(r => { if (a.length < 3 && !a.includes(r.id)) a.push(r.id); }); return a; };
const offFiles = id => { const r = EI.rById(id), v = t => (EI.audio.fileFor(t) || {}).url, im = EI.imgIndex && EI.imgIndex[id];
  return { voice: [...new Set([...r.S.map(o => v(o.plain)), ...(EI.ms(r).tell || []).map(o => v(o.plain)), ...r.targets.flatMap(w => [v(EI.W[w].hw), v(EI.W[w].exPlain)])].filter(Boolean))], pics: im && im.f ? ['img/' + im.f + '?v=' + im.v, 'img/t/' + id + '.webp?v=' + im.v + '-2'] : [], words: r.targets.flatMap(w => (EI.PIC[w] || '').split('|').filter(x => x && x[0] !== '"').map(x => 'img/w/' + x.replace(/^[+~-]/, '') + '.svg?v=' + EI.picV)) }; };
const offOK = () => !EI.inlined && 'caches' in window && EI.audioIndex && EI.audio.rec();
function offHTML() {
  if (!offOK()) return ''; const ids = offIds(); if (!ids.length) return '';
  return '<section class="plain" id="t-off"><h2>Take it with you</h2><p class="vi">Lưu sẵn ' + ids.length + ' chuyện tiếp theo lên máy này (chữ, giọng đọc, hình) để học khi không có mạng.</p><ul class="offl">' + ids.map(id => '<li data-off="' + id + '"><span>' + esc(EI.rById(id).title) + '</span></li>').join('') + '</ul><div class="rowg"><button class="btn" data-a="offSave" id="offb">Save for offline</button><span class="small muted num" id="offp" role="status"></span></div></section>';
}
async function paintOff() {   // which of the stories are complete on this device
  const b = $('#offb'); if (!b || !offOK()) return;
  const have = new Set((await (await caches.open(VOICES)).keys()).map(r => r.url)), full = u => new URL(u, location.href).href; let miss = 0, sec = 0;
  document.querySelectorAll('[data-off]').forEach(li => { let m = 0; try { offFiles(li.dataset.off).voice.forEach(u => { if (!have.has(full(u))) { m++; const v = EI.audioIndex[u.match(/audio\/([0-9a-z]+)\./)[1]].split(':'); sec += (+v[2] || 40) / 10; } }); } catch (e) { if (e !== EI.WAIT) throw e; m = 1; sec = 0; setTimeout(paintOff, 700); } li.classList.toggle('ok', !m); miss += m; });
  if (OFF.on || !b.isConnected) return; b.disabled = !miss; b.textContent = miss ? 'Save for offline' : 'Saved';
  $('#offp').textContent = OFF.bad ? OFF.bad + ' file chưa tải được. Kiểm tra mạng rồi bấm lại.' : miss ? (sec ? 'about ' + Math.max(1, Math.round(sec * 5 / 1000)) + ' MB' : '') : 'Học được cả khi không có mạng.';
}
A.offSave = async () => {
  if (OFF.on) return; OFF.on = 1; OFF.bad = 0; OFF.n = 0;
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => 0); } catch (e) { /* the browser decides */ }
  const c = await caches.open(VOICES), fs = offIds().map(offFiles), todo = [...fs.flatMap(f => f.voice.map(u => [u, 1])), ...[...new Set(fs.flatMap(f => [...f.pics, ...f.words]))].map(u => [u, 0])]; OFF.all = todo.length;
  const show = () => { const p = $('#offp'), b = $('#offb'); if (p) p.textContent = OFF.n + ' / ' + OFF.all; if (b) { b.disabled = true; b.textContent = 'Saving…'; } }; show();
  const one = async () => { let x; while ((x = todo.shift())) { try { if (x[1]) { if (!(await c.match(x[0]))) { const r = await EI.audio.grab(x[0]); if (!(await c.match(x[0]))) await c.put(x[0], r); } } else await fetch(x[0]); } catch (e) { if (x[1]) OFF.bad++; } OFF.n++; show(); } };
  await Promise.all([1, 2, 3, 4, 5, 6].map(one)); OFF.on = 0; paintOff();
};
async function paintVoices() {   // Settings: how much is stored on this device
  const x = $('#vsaved'); if (!x) return; const ks = (await (await caches.open(VOICES)).keys()).map(r => ((r.url.match(/audio\/([0-9a-z]+)\.mp3/) || [])[1])), sec = ks.reduce((n, k) => n + (EI.audioIndex && EI.audioIndex[k] ? (+EI.audioIndex[k].split(':')[2] || 40) / 10 : 4), 0);
  if (!x.isConnected) return; x.textContent = ks.length ? ks.length.toLocaleString('en-US') + ' voice files on this device, about ' + Math.max(1, Math.round(sec * 5 / 1000)) + ' MB' : 'No voice files on this device yet'; $('#vdel').hidden = !ks.length;
}
A.voiceDel = async () => { await caches.delete(VOICES); paintVoices(); };
A.start = () => { const ls = EI.plan().lesson; if (ls) openLesson(ls); };
A.startLesson = A.start;
A.review = () => { const p = EI.plan(); if (p.rev.length) go({ v: 'review', q: p.rev, i: 0 }); };
function openLesson(ls) { if (ls.kind === 'reading') { const r = EI.rById(ls.id), L = S.lessons[r.id]; if (ls.again && L) { L.stage = 'read'; fromTop(L); } go({ v: 'reading', level: r.level, rid: r.id }); } else go({ v: 'grammar', gid: ls.id }); }

/* ================= item runner (shared by story practice, grammar, review) ================= */
function startItem(it, ctx, sig) {
  run = { it, ctx, sig, done: false, res: null, hint: 0, val: '' };
  if (it.t === 'mc') run.ord = it.fixed || it.o[0] === 'True' ? it.o.map((_, i) => i) : shuffle(it.o.map((_, i) => i));
  if (it.t === 'cloze') { run.fill = {}; run.act = -1; }   // from v0.10.5 the gaps are typed from memory (first letter given), no word box
  if (it.t === 'order') { run.words = it.a.replace(/[.?!]$/, '').split(' '); run.end = (it.a.match(/[.?!]$/) || [''])[0]; do { run.pool = shuffle(run.words.map((_, i) => i)); } while (run.words.length > 2 && run.pool.every((x, i) => x === i)); run.sel = []; }
  if (it.t === 'fix') { run.fx = {}; run.wt = 0; run.at = -1; }
  if (it.t === 'chat') { run.cv = it.turns.map(t => shuffle(t.o.map((_, i) => i))); run.cp = it.turns.map(() => []); run.ct = 0; }
  if (it.t === 'seq') { run.so = shuffle(it.ev.map((_, i) => i)); if (run.so.every((x, i) => x === i)) run.so.reverse(); run.sq = 0; run.bad = 0; run.sw = -1; }
  if (it.t === 'ask') { run.at = 0; run.tr = 0; run.pt = []; askTurn(); }
  if (it.t === 'num') { run.no = shuffle(it.ps.map((_, i) => i)); run.nn = shuffle(it.ps.map((_, i) => i)); run.at = 0; run.bad = 0; run.sw = []; }
  if (it.t === 'note') run.nt = it.ls.map(() => '');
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
    h += listen + '<p class="qtext">' + esc(it.q) + '</p>' + (it.sub ? '<p class="small muted">' + esc(it.sub) + '</p>' : '') + (run.hint ? '<p class="small muted">Hint: ' + esc(hintOf(it)) + '</p>' : '') +
      '<div class="rowg"><input type="text"' + A1 + ' style="flex:1;min-width:9rem" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(run.val) + '"' + dis + '>' +
      (run.done ? '' : '<button class="btn primary" data-a="check">Check</button>' + (run.hint ? '' : '<button class="btn" data-a="hint">Hint</button>')) + '</div>' + (run.near && !run.done ? '<p class="vi near">' + esc(run.near) + '</p>' : '');
  } else if (it.t === 'dict') {
    h += (EI.audio.ok ? listen + '<p>Listen and type the sentence.</p><textarea' + A1 + dis + '>' + esc(run.val) + '</textarea>' + (run.done ? '' : '<div class="rowg"><button class="btn primary" data-a="check">Check</button></div>')
      : '<p class="vi">Thiết bị này không có giọng đọc, nên câu nghe chép được bỏ qua.</p>' + (run.done ? '' : '<button class="btn" data-a="skipItem">Continue</button>'));
  } else if (it.t === 'order') {
    h += '<p>' + esc(it.q || 'Put the words in the right order.') + '</p><div class="chips ans">' + run.sel.map((i, k) => '<button class="wchip" data-a="unsel" data-k="' + k + '">' + esc(run.words[i]) + '</button>').join('') + '</div>' +
      '<div class="chips">' + run.pool.filter(i => !run.sel.includes(i)).map(i => '<button class="wchip" data-a="sel" data-i="' + i + '">' + esc(run.words[i]) + '</button>').join('') + '</div>' +
      (run.done ? '' : '<div class="rowg"><button class="btn primary" data-a="check">Check</button></div>');
  } else if (it.t === 'error') {
    h += '<p class="once">' + esc(it.head2 || 'One word in this sentence is wrong. Tap it.') + '</p><div class="' + (it.audio ? 'spotr' : '') + '">' + (it.audio ? listen : '') + '<p>' + it.q.split(' ').map((w, i) => {
      const hit = norm(w) === norm(it.wrong); return '<button class="etok' + (run.done ? (hit ? ' right' : i === run.pick ? ' wrong' : '') : '') + '" data-a="tapErr" data-i="' + i + '">' + esc(w) + '</button>'; }).join(' ') + '</p></div>';
  } else if (it.t === 'match') {
    h += '<p>' + esc(it.q || 'Match each word with its meaning.') + '</p>' + it.pairs.map((p, i) => '<div class="mrow"><b>' + esc(p[0]) + '</b><select data-m="' + i + '"' + dis + '><option value="">choose…</option>' +
      run.right.map(j => '<option value="' + j + '"' + (run.pick[i] === j ? ' selected' : '') + '>' + esc(it.pairs[j][1]) + '</option>').join('') + '</select></div>').join('') +
      (run.done ? '' : '<div class="rowg"><button class="btn primary" data-a="check">Check</button></div>');
  } else if (it.t === 'cloze') {
    const bl = it.chunk.blanks;
    h += it.box ? '<p>Tap the words into the story. <span class="vi">Bấm một từ trong khung để đặt vào chỗ đang chọn; bấm từ đã đặt để lấy ra. Có hai từ thừa.</span></p><p class="qtext cz">' : '<p>Type the missing words. <span class="vi">Đã cho chữ cái đầu. Đúng từ nhưng sai dạng (chia động từ, số nhiều…) được nửa điểm.</span></p><p class="qtext cz">'; const act = it.box && !run.done ? (run.act >= 0 && !run.fill[run.act] ? run.act : bl.findIndex((_, i) => !run.fill[i])) : -1; h += it.chunk.sents.map(si => run.ctx.r.S[si].tk.map((t, j) => {
      const k = bl.findIndex(b => b.si === si && b.j === j); if (k < 0) return esc(t.t);
      if (run.done) { const g = run.grade[k]; return '<span class="blank ' + (g === 1 ? 'right' : g ? 'half' : 'wrong') + '">' + esc(bl[k].surf) + '</span>' + (g === 1 ? '' : ' <s class="small">' + esc(run.fill[k] || '—') + '</s>'); }
      if (it.box) return '<button class="slot' + (run.fill[k] ? ' full' : '') + (k === act ? ' on' : '') + '" data-a="czBlank" data-b="' + k + '" aria-label="Gap ' + (k + 1) + '">' + (esc(run.fill[k] || '') || '&nbsp;') + '</button>';
      const sz = Math.max(4, bl[k].surf.length + 1);
      return '<input class="czin" data-cz="' + k + '" size="' + sz + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap ' + (k + 1) + ', starts with ' + esc(bl[k].surf[0]) + '" placeholder="' + esc(bl[k].surf[0]) + '…" value="' + esc(run.fill[k] || '') + '">'; }).join('')).join(' ') + '</p>';
    if (it.box && !run.done) { const us = Object.values(run.fill); h += '<div class="wbox">' + it.box.map(w => { const i = us.indexOf(w); if (i >= 0) us.splice(i, 1); return '<button class="wchip" data-a="czPick" data-w="' + esc(w) + '"' + (i >= 0 ? ' disabled' : '') + '>' + esc(w) + '</button>'; }).join('') + '</div>'; }
    if (!run.done) h += '<div class="rowg"><button class="btn primary" data-a="check">Check</button></div>';
  } else if (it.t === 'fix') h += fixHTML(it);
  else if (it.t === 'chat') h += chatHTML(it);
  else if (it.t === 'ask') h += askHTML(it);
  else if (it.t === 'num') h += numHTML(it);
  else if (it.t === 'note') h += noteHTML(it);
  else if (it.t === 'seq') {
    h += '<ol class="seq">' + it.ev.map((x, i) => i < run.sq || run.done ? '<li>' + esc(x) + '</li>' : '').join('') + '</ol>' +
      (run.done ? '' : '<div class="opts">' + run.so.filter(i => i >= run.sq).map(i => '<button class="btn opt' + (run.sw === i ? ' wrong' : '') + '" data-a="seqTap" data-i="' + i + '">' + esc(it.ev[i]) + '</button>').join('') + '</div>');
  } else if (it.t === 'write') {
    h += '<p class="qtext">' + esc(it.q) + '</p><textarea' + A1 + (run.shown ? ' disabled' : '') + '>' + esc(run.val) + '</textarea>';
    if (!run.shown && !run.multi) h += ckBtn('ans');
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
      '<div class="opts">' + run.cv[i].map(j => '<button class="btn opt' + (p.includes(j) ? ' wrong' : '') + '" data-a="chatPick" data-j="' + j + '"' + (p.includes(j) ? ' disabled' : '') + '>' + esc(t.o[j][0]) + '</button>').join('') + '</div>' + sayBtn('chatSay') + '<div>';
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
/* ask the guide: the answer is there already; build the question it belongs to from the words (one or two words are left over) */
function askTurn() {
  const t = run.it.qs[run.at], ws = t.q.replace(/\?$/, '').split(' '), first = ws[0]; if (!/^(I|I'm)$/.test(first)) ws[0] = first[0].toLowerCase() + first.slice(1);
  run.need = ws; run.words = [...ws, ...t.x]; run.pool = shuffle(run.words.map((_, i) => i)); run.sel = []; run.tr = 0; run.say = '';
}
function askHTML(it) {
  const me = t => '<div class="bub me">' + esc(t) + '</div>', you = (t, c) => '<div class="bub' + (c || '') + '">' + esc(t) + '</div>'; let h = '<div class="chat"><p class="small muted">' + esc(it.who) + '</p>';
  it.qs.forEach((t, i) => { if (i < run.at || run.done) h += me(t.q) + you(t.a); });
  if (run.done) return h + '</div>';
  const t = it.qs[run.at];
  return h + '<p class="small muted">What do you ask to get this answer?</p>' + you(t.a, ' card') + '</div>' +
    '<div class="chips ans" aria-label="Your question">' + run.sel.map((i, k) => '<button class="wchip" data-a="unsel" data-k="' + k + '">' + esc(run.words[i]) + '</button>').join('') + (run.sel.length ? '<span>?</span>' : '<span class="small muted">' + run.need.length + ' words</span>') + '</div>' +
    '<div class="chips">' + run.pool.filter(i => !run.sel.includes(i)).map(i => '<button class="wchip" data-a="sel" data-i="' + i + '">' + esc(run.words[i]) + '</button>').join('') + '</div>' +
    (run.say ? '<p class="vi" role="status">' + esc(run.say) + '</p>' : '') + '<div class="rowg"><button class="btn primary" data-a="askGo">Ask</button>' + (run.tr > 1 ? '<button class="btn" data-a="askShow">Show me</button>' : '') + '<span class="small muted num">' + (run.at + 1) + ' / ' + it.qs.length + '</span></div>';
}
const askNext = pt => {
  const it = run.it, t = it.qs[run.at]; run.pt.push(pt); EI.audio.say(t.q, { onend: ok => { if (ok) EI.audio.say(t.a); } }); run.at++;
  if (run.at < it.qs.length) { askTurn(); render(); return; }
  const got = run.pt.reduce((a, b) => a + b, 0), n = it.qs.length, k = run.pt.filter(x => x === 1).length; run.pts = [got, n]; run.title = k + ' of ' + n + ' right the first time'; finish(k === n ? 'ok' : got * 2 >= n ? 'hint' : 'bad');
};
A.askGo = () => {
  if (run.done) return; const w = run.sel.map(i => norm(run.words[i])), a = run.need.map(norm), x = run.it.qs[run.at].x.map(norm);
  if (w.length < a.length) { toast('The question has ' + a.length + ' words.'); return; }
  if (w.join(' ') === a.join(' ')) { askNext(run.tr ? 0.5 : 1); return; }
  run.tr++; let k = 0; while (k < a.length && w[k] === a[k]) k++;
  const cnt = (L, z) => L.filter(y => y === z).length, over = w.find(z => cnt(w, z) > cnt(a, z) && x.includes(z));
  run.say = (over ? 'Không dùng “' + over + '” trong câu này. ' : '') + (k > 0 ? 'Đúng đến “' + run.sel.slice(0, k).map(i => run.words[i]).join(' ') + '”; xem lại từ tiếp theo.' : over ? '' : 'Bắt đầu bằng từ hỏi (what, when, how…) hoặc trợ động từ (did, was, can…).'); render();
};
A.askShow = () => { if (!run.done) askNext(0); };
/* the numbers and names of the story: what does each one stand for? */
function numHTML(it) {
  const row = i => '<div class="nrow"><b>' + esc(it.ps[i][0]) + '</b><span>' + esc(it.ps[i][1]) + '</span></div>';
  if (run.done) return it.ps.map((_, i) => row(i)).join('');
  const cur = run.no[run.at], got = run.no.slice(0, run.at);
  return got.map(row).join('') + '<p class="bignum">' + esc(it.ps[cur][0]) + '</p><div class="opts">' + run.nn.filter(i => !got.includes(i)).map(i => '<button class="btn opt' + (run.sw.includes(i) ? ' wrong' : '') + '" data-a="numTap" data-i="' + i + '"' + (run.sw.includes(i) ? ' disabled' : '') + '>' + esc(it.ps[i][1]) + '</button>').join('') + '</div>';
}
A.numTap = d => {
  if (run.done) return; const i = +d.i, n = run.it.ps.length, cur = run.no[run.at];
  if (i !== cur) { run.bad++; run.sw.push(i); render(); return; }
  run.at++; run.sw = []; if (run.at < n - 1) { render(); return; }
  run.pts = [Math.max(0, 2 - run.bad * 0.5), 2]; run.title = run.bad ? 'All matched, after ' + run.bad + ' wrong tap' + (run.bad > 1 ? 's' : '') : 'All matched, first time'; finish(run.bad ? (run.bad < 3 ? 'hint' : 'bad') : 'ok');
};
/* from notes to sentences: three notes about the story, one sentence for each; the checker reads them, then a model to compare with */
function noteHTML(it) {
  const ed = (t, xs) => { let h = '', i = 0; xs.forEach(x => { h += esc(t.slice(i, x.i)) + '<mark class="ckm">' + (esc(t.slice(x.i, x.i + x.n)) || '&nbsp;') + '</mark>'; i = x.i + x.n; }); return h + esc(t.slice(i)); };
  return (it.to ? '<p>' + esc(it.to) + '</p>' : '') + it.ls.map((l, i) => {
    const g = run.gr && run.gr[i], notes = '<p class="notes">' + l.n.map(x => '<span>' + esc(x) + '</span>').join('') + '</p>';
    if (!g) return '<div class="nt">' + notes + '<textarea rows="2" data-nt="' + i + '" aria-label="Sentence ' + (i + 1) + '" autocomplete="off" spellcheck="false">' + esc(run.nt[i]) + '</textarea></div>';
    const M = g.model.split(' '); let k = 0;
    const model = M.map(w => { const c = (w.match(/[A-Za-z0-9]+(?:['’.,-][A-Za-z0-9]+)*/g) || []).length, neu = c && g.extra.slice(k, k + c).some(Boolean); k += c; return neu ? '<b>' + esc(w) + '</b>' : esc(w); }).join(' ');
    return '<div class="nt ' + g.res + '">' + notes + '<p class="cktext">' + (g.res === 'hint' ? '' : ic(g.res === 'bad' ? 'x' : 'check') + ' ') + (run.nt[i].trim() ? ed(run.nt[i], g.xs) : '—') + '</p>' +
      (g.miss.length ? '<p class="vi">Còn thiếu ý: <b>' + esc(g.miss.join(', ')) + '</b></p>' : '') + g.form.map(f => '<p class="vi"><s>' + esc(f[0]) + '</s> → <b>' + esc(f[1]) + '</b>' + (/^(a|an|the) /.test(f[1]) ? ': cần mạo từ hoặc từ hạn định trước danh từ này.' : ': xem lại dạng của từ.') + '</p>').join('') +
      g.xs.map(x => '<p class="vi">' + (x.fix == null ? '' : (x.n ? '<s>' + esc(run.nt[i].slice(x.i, x.i + x.n)) + '</s> ' : '') + '→ <b>' + (x.fix === '' ? '(bỏ)' : esc(x.fix)) + '</b>: ') + esc(x.vi) + '</p>').join('') +
      '<p class="mdl"><button class="btn icon ghost wsay" data-a="say" data-t="' + esc(g.model) + '" aria-label="Hear the model sentence">' + ic('phones') + '</button> ' + model + '</p></div>';
  }).join('') + (run.done ? '<p class="vi small">Dòng cuối mỗi ô là câu mẫu; chữ đậm là chỗ khác câu của bạn. Khác chưa chắc là sai: máy chỉ bắt được những lỗi hay gặp.</p>' : '<div class="rowg"><button class="btn primary" data-a="noteGo">Check my sentences</button></div>');
}
A.noteGo = () => {
  if (run.done) return; const me = run, card = document.querySelector('.qcard[data-q="' + CSS.escape(run.sig || '') + '"]'); if (card) card.querySelectorAll('[data-nt]').forEach(x => { me.nt[+x.dataset.nt] = x.value; });
  if (me.nt.filter(x => x.trim()).length < me.it.ls.length) { toast('Write a sentence for every note first.'); return; }
  const go = () => { if (me.done) return; run = me; me.gr = me.it.ls.map((l, i) => EI.noteCheck(me.nt[i], l)); const n = me.gr.length, got = me.gr.reduce((a, g) => a + (g.res === 'ok' ? 1 : g.res === 'hint' ? 0.5 : 0), 0), k = me.gr.filter(g => g.res === 'ok').length;
    me.nt.forEach(t => S.sentences.push({ en: t.trim(), kind: 'written', d: EI.today(), src: me.ctx.r ? me.ctx.r.title : '' })); me.pts = [got, n]; me.title = k + ' of ' + n + ' with no mistake found'; finish(k === n ? 'ok' : got * 2 >= n ? 'hint' : 'bad'); };
  ckLoad().then(go, go);   // without the checker (offline before its first use) the notes and the verb forms are still compared
};
const ansEl = () => document.querySelector('.qcard[data-q="' + CSS.escape(run.sig || '') + '"] [data-ans]') || $('#ans');
const hintOf = it => { const a = [].concat(it.a)[0]; return a[0] + ' ' + '_ '.repeat(a.length - 1) + '(' + a.length + ' letters)'; };
function fbHTML() {
  const it = run.it, r = run.res, ctx = run.ctx;
  let h = '<div class="fb ' + (r || '') + '"><p class="ttl">' + ic(r === 'bad' ? 'x' : 'check') + (run.title || (r === 'ok' ? 'Correct' : r === 'hint' ? 'Correct, with a little help' : r === 'bad' ? 'Not this time' : 'Done')) + '</p>';
  if (run.ansText) h += '<p><b>' + esc(run.ansText) + '</b></p>';
  if (it.t === 'dict') { const wy = flowWhy(it.a, 2); if (wy) h += '<details class="flb"' + (run.done === 'ok' ? '' : ' open') + '><summary>How it sounds</summary>' + flowHTML(it.a) + '<ul class="vi">' + wy + '</ul></details>'; }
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
    if (g && EI.gArt(g.id).length) h += '<figure class="gfig gin">' + EI.gArt(g.id)[0].svg + '<figcaption class="vi">' + esc(EI.gArt(g.id)[0].cap) + '</figcaption></figure>';   // the picture first, the rule on request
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
  } else if (ctx.kind === 'gram') {   // the lesson counts as started once a question is answered, and done when every question is
    const st = S.gram[ctx.g.id] || (S.gram[ctx.g.id] = { i: 0 }), key = 'g|' + ctx.g.id + '|' + ctx.i;
    (st.a || (st.a = {}))[ctx.i] = snapRun(run); st.i = Object.keys(st.a).length;
    if (st.i >= ctx.g.q.length && !st.done) { st.done = EI.today(); S.lastKind = 'grammar'; EI.log('l', 1); }
    if (res) EI.gNote(ctx.g.id, res);
    if (res === 'bad') { logErr('grammar', ctx.g.id); if (!S.gq[key]) S.gq[key] = { step: 1, due: t + 1, m: 1, lap: 1, h: [[t, 'G', 'bad']] }; }
  } else if (ctx.kind === 'review' && it.rv) { rvLog(it.rv.key, res || 'hint', it); if (it.rv.key[0] === 'g') EI.gNote(it.rv.key.split('|')[1], res || 'hint'); }
  EI.save(); render();
}
A.pick = d => { if (run.done) return; run.pick = +d.i; const ok = run.pick === run.it.a; finish(ok ? 'ok' : 'bad'); };
A.hint = () => { run.val = ansEl().value; run.hint = 1; render(); };
A.hear = () => EI.audio.say(run.it.audio || run.it.a);
A.sel = d => { if (!run.done) { run.sel.push(+d.i); render(); } };
A.unsel = d => { if (!run.done) { run.sel.splice(+d.k, 1); render(); } };
A.tapErr = d => { if (run.done) return; run.pick = +d.i; const it = run.it, ok = norm(it.q.split(' ')[run.pick]) === norm(it.wrong); run.ansText = it.wrong + ' → ' + it.fix; finish(ok ? 'ok' : 'bad'); };
A.skipItem = () => finish(null);
A.czBlank = d => { if (run.done) return; const k = +d.b; if (run.fill[k]) delete run.fill[k]; run.act = k; render(); };
A.czPick = d => { if (run.done) return; const n = run.it.chunk.blanks.length; let k = run.act == null || run.fill[run.act] ? -1 : run.act; if (k < 0) k = [...Array(n).keys()].find(i => !run.fill[i]); if (k == null) return; run.fill[k] = d.w; const nx = [...Array(n).keys()].find(i => !run.fill[i]); run.act = nx == null ? -1 : nx; render(); };
A.showModel = () => { run.val = ansEl().value; run.shown = true; if (run.val.trim()) S.sentences.push({ en: run.val.trim(), kind: 'written', d: EI.today(), src: run.it.rv ? run.it.rv.w : (run.ctx.g ? run.ctx.g.title : '') }); render(); };
A.self = d => finish(d.r);
const nearT = (v, c) => c.k === 'fam' ? '“' + v.trim() + '” cùng gốc, nhưng chỗ này cần từ loại khác (' + c.pos + '). Thử lại nhé.' : '“' + v.trim() + '” cũng có nghĩa “' + c.vi + '”. Câu này cần một từ khác cùng nghĩa. Thử lại nhé.';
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
    if (as.includes(v)) { if (v !== as[0]) run.noteText = 'In this sentence the form is “' + main + '”.'; if (EI.uk(run.val)) run.noteText = 'Chính tả Anh cũng đúng. Trang này viết kiểu Mỹ: ' + main + '.'; finish(run.hint ? 'hint' : 'ok'); }
    else {
      const w = it.rv ? it.rv.w : /^w:/.test(it.k || '') ? it.k.slice(2) : null, c = w && EI.close(w, v);
      if (c && c.k !== 'form' && !it.audio && !run.near) { run.near = nearT(run.val, c); EI.save(); keep(); const x = $('.qcard .czin, .qcard input[type=text]'); if (x) x.select(); return; }
      if (c && c.k === 'form') { run.ansText = 'Right word, other form: ' + main; finish('hint'); }
      else if (as.some(a => a.length >= 5 && lev(a, v) === 1)) { run.ansText = 'Spelling: ' + main; finish('hint'); }
      else if (c && !it.audio) { run.ansText = 'Answer: ' + main; run.noteText = '“' + run.val.trim() + '” ' + (c.k === 'fam' ? 'cùng gốc từ' : 'cũng gần nghĩa') + ', nên không tính là quên.'; finish('hint'); }
      else { run.ansText = 'Answer: ' + main; finish('bad'); }
    }
  } else if (it.t === 'dict') {
    run.val = ansEl().value; const a = EI.num(norm(it.a)).split(' '), b = EI.num(norm(run.val)).split(' '); if (!norm(run.val)) return;
    const diff = Math.abs(a.length - b.length) + a.filter((w, i) => b[i] !== w).length;
    run.ansText = it.a; finish(diff === 0 ? 'ok' : diff <= 2 ? 'hint' : 'bad');
  } else if (it.t === 'order') {
    if (run.sel.length < run.words.length) { toast('Use all the words first.'); return; }
    const v = norm(run.sel.map(i => run.words[i]).join(' ')), ok = v === norm(it.a), alt = !ok && (EI.ORD[norm(it.a)] || []).includes(v);
    if (alt) run.ansText = 'Also right. The usual order: ' + it.a; else if (!ok) run.ansText = it.a; finish(ok || alt ? 'ok' : 'bad');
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
  else if (ctx.kind === 'review') { S.cur.i++; rvm = null; }
  EI.save(); render(); const m = $('#main'); if (m) m.scrollTop = 0;
};
const dots = (n, i) => '<div class="dots" aria-label="Question ' + (i + 1) + ' of ' + n + '">' + Array.from({ length: n }, (_, k) => '<i class="' + (k < i ? 'd' : k === i ? 'c' : '') + '"></i>').join('') + '</div>';

/* ================= Review ================= */
/* Words that are due come a few at a time on one page (v0.21.3): sentences to complete, and words to match with their pictures.
   What a word is asked (a story sentence, listening, from Vietnamese …) still follows its place in the memory plan (EI.reviewItem);
   grammar questions and "write your own sentence" keep a page of their own. */
let rvm = null;   // the page on screen: { i, k: 'gap' | 'pair' | 'one', xs: [{ key, it }], val, gr, tip, … }
function rvPages(keys) {
  const gap = [], pair = [], one = [], fil = [], bld = [], cut = (xs, n) => { const k = Math.ceil(xs.length / n), out = []; for (let i = 0, a = 0; i < k; i++) { const m = Math.ceil((xs.length - a) / (k - i)); out.push(xs.slice(a, a + m)); a += m; } return out; };
  keys.forEach(k => { const it = EI.reviewItem(k); if (!it) return; if (it.t === 'build') bld.push(k); else if (it.tap) fil.push(k); else if (it.t === 'gap' && it.rv.ty !== 'G' && /_____/.test(it.q)) gap.push(k); else if (it.rv.ty === 'D') pair.push(k); else one.push(k); });
  // at most five sentences on a page, and never two where one sentence shows the answer to the other
  const group = ks => { const G = []; ks.forEach(k => { const it = EI.reviewItem(k), a = [].concat(it.a).map(norm), q = ' ' + norm(it.q) + ' ', leak = (x, y) => x.a.some(w => y.q.includes(' ' + w + ' ')); const me = { k, a, q }, g = G.find(g => g.length < 5 && !g.some(o => leak(me, o) || leak(o, me))); if (g) g.push(me); else G.push([me]); }); return G.sort((a, b) => b.length - a.length).map(g => g.map(x => x.k)); };   // a word that no other sentence can stand beside comes after the full pages
  const F1 = cut(fil, 5).map(x => ['fill', x]), D1 = cut(bld, 5).map(x => ['build', x]), A1 = group(gap).map(x => ['gap', x]), B1 = cut(pair, 5).map(x => ['pair', x]), C1 = one.map(k => ['one', [k]]), out = [];
  while (A1.length || B1.length || C1.length || F1.length || D1.length) { if (F1.length) out.push(F1.shift()); if (D1.length) out.push(D1.shift()); if (A1.length) out.push(A1.shift()); if (B1.length) out.push(B1.shift()); if (C1.length) out.push(C1.shift()); }
  return out;
}
const rvLog = (key, res, it) => { const c = S.cur; EI.answer(key, res, it.rv.ty, it.rv.si); (c.log || (c.log = {}))[key] = res; };
const rpage = h => '<div class="page rvp">' + h + '</div>';
function vReview() {
  const c = S.cur, title = c.tag === 'end' ? 'Quick recall' : 'Review'; if (!c.q && !c.pages) { c.q = EI.plan().rev; c.i = 0; }
  if (!c.pages) { c.pages = rvPages(c.q.slice(c.i || 0)); c.i = 0; c.log = {}; c.n = c.pages.reduce((n, x) => n + x[1].length, 0); EI.save(); }
  if (!rvm || rvm.i !== c.i || rvm.c !== c.pages) {
    rvm = null;   // words already answered are left out, so a page that was checked before closing the app is not asked again
    while (c.i < c.pages.length) { const [k, ks] = c.pages[c.i], xs = k === 'again' ? ks.filter(x => !(x in (c.re || {})) && (x[0] === 'm' ? EI.mineItem(x) : EI.W[x.slice(2)])).map(key => ({ key, it: { rv: { key } } })) : ks.filter(x => !(x in c.log)).map(key => ({ key, it: EI.reviewItem(key) })).filter(x => x.it); if (xs.length) { rvm = { i: c.i, c: c.pages, k, xs, val: {}, tip: Object.fromEntries(xs.filter(x => x.it.lead).map(x => [x.key, 2])), gr: null }; break; } c.i++; }
  }
  if (!rvm) { const left = rvLeft(c); if (left.length) { for (let i = 0; i < left.length; i += 5) c.pages.push(['again', left.slice(i, i + 5)]); EI.save(); return vReview(); } }
  if (!rvm) return rpage(rvEnd(c, title));
  const done = c.pages.slice(0, c.i).reduce((n, x) => n + (x[0] === 'again' ? 0 : x[1].length), 0), head = '<div class="ph"><p class="eyebrow">' + title + ' · ' + done + ' of ' + c.n + '</p><div class="meter"><i style="width:' + Math.round(done / c.n * 100) + '%"></i></div></div>', stop = '<button class="btn ghost" data-a="go" data-v="today">Stop for now</button>';
  if (rvm.k === 'one') { const x = rvm.xs[0], sig = 'rv|' + x.key + '|' + c.i; if (!run || run.sig !== sig) startItem(x.it, { kind: 'review' }, sig); return rpage(head + itemHTML() + '<div class="rowg">' + (run && run.done ? sceneB(x.it.rv) : '') + ezB(x.key) + stop + '</div>'); }
  run = null; return rpage(head + (rvm.k === 'again' ? rvOnce() : rvm.k === 'pair' ? rvPair() : rvm.k === 'fill' ? rvFill() : rvm.k === 'build' ? rvBuild() : rvGap()) + (rvm.gr || rvm.fin ? '' : '<div class="rowg">' + stop + '</div>'));
}
const rvW = x => x.key[0] === 'w' ? EI.W[x.key.slice(2)] : null;
const rvVi = x => { const e = rvW(x); return e ? e.vi : (S.mine[x.key.slice(2)] || {}).vi || ''; };
function rvGap() {
  const g = rvm.gr;
  return '<section class="card wrt"><p class="vi">Gõ từ còn thiếu. Hint cho biết nghĩa và chữ cái đầu của từ.</p>' + rvm.xs.map((x, i) => {
    const [a, b] = x.it.q.split('_____'), ty = x.it.rv.ty, surf = [].concat(x.it.a)[0], e = rvW(x), ez = !g && rvm.ez && rvm.ez[x.key], res = ez ? 'ok' : g && g[x.key], v = rvm.val[x.key] || '', full = a + surf + (b || '');
    return '<div class="wq' + (res ? ' ' + res : '') + '"><p class="qtext">' + (ty === 'C' ? '<button class="btn icon ghost" data-a="say" data-t="' + esc(x.it.audio || full) + '" aria-label="Hear the sentence">' + ic('phones') + '</button> ' : '') + esc(a) +
      (g || ez ? '<b class="blank ' + { ok: 'right', hint: 'half', bad: 'wrong' }[res] + '">' + esc(surf) + '</b>' + (!ez && !(rvm.ez && rvm.ez[x.key]) && norm(v) !== norm(surf) ? ' <s class="small">' + esc(v || '—') + '</s>' : '') : '<input class="czin" data-rv="' + esc(x.key) + '" size="' + Math.max(7, surf.length + 1) + '" value="' + esc(v) + '"' + (rvm.tip[x.key] ? ' placeholder="' + esc(surf[0]) + '…"' : '') + ' autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Missing word ' + (i + 1) + '">') + esc(b || '') + '</p>' +
      (g || ez ? '<p class="vi">' + (e ? '<b>' + esc(e.hw) + '</b> = ' : '') + esc(rvVi(x)) + (ty === 'C' ? '' : ' <button class="btn icon ghost wsay" data-a="say" data-t="' + esc(full) + '" aria-label="Hear the sentence">' + ic('phones') + '</button>') + ' ' + ezB(x.key) + (g ? sceneB(x.it.rv) : '') + '</p>' + (res === 'hint' && e && norm(v) !== norm(surf) ? '<p class="small">' + esc(e.hw + ' — ' + e.def) + '</p>' : '') + (res === 'bad' && e ? picH(e) + '<p class="vi small">' + esc(e.note || e.def) + '</p>' : '')
        : (x.it.sv ? '<p class="vi">' + esc(x.it.sv) + '</p>' : '') + (ty === 'V' || rvm.tip[x.key] ? '<p class="vi"><b>' + esc(rvVi(x)) + '</b>' + (e ? ' <span class="small">(' + esc(e.pos) + ')</span>' : '') + '</p>' : '') + (rvm.near && rvm.near[x.key] ? '<p class="vi near">' + esc(rvm.near[x.key]) + '</p>' : '') + (rvm.tip[x.key] ? '' : '<p><button class="btn ghost small" data-a="rvTip" data-k="' + esc(x.key) + '">Hint</button>' + ezB(x.key) + '</p>')) + '</div>'; }).join('') + '</section><div class="rowg">' +
    (g ? '<span class="small muted">' + rvm.xs.filter(x => g[x.key] === 'ok').length + ' / ' + rvm.xs.length + ' right' + (n => n ? ' · ' + n + ' nearly' : '')(rvm.xs.filter(x => g[x.key] === 'hint').length) + '</span><button class="btn primary" data-a="rvNext">Continue</button>' : '<button class="btn primary" data-a="rvCheck">Check</button>') + '</div>';
}
const rvX = x => { const [a, b] = x.it.q.split('_____'), surf = [].concat(x.it.a)[0]; return { id: x.key, w: x.key.slice(2), q: x.it.q, surf, sv: x.it.sv, vi: rvVi(x), si: x.it.rv.si, au: x.it.audio || null, full: a + surf + (b || '') }; };
/* words that were missed come back at the end of the review, until each has been right once; their next day stays tomorrow */
const rvAgain = (key, res) => { const c = S.cur, r = (key[0] === 'm' ? S.mine : S.words)[key.slice(2)]; if (res === 'bad') return; (c.re || (c.re = {}))[key] = 1; if (r) EI.met(r, [EI.today(), 'R', 'ok']); };
const rvLeft = c => Object.keys(c.log || {}).filter(k => c.log[k] === 'bad' && (k[0] === 'w' ? EI.W[k.slice(2)] : k[0] === 'm' && EI.mineItem(k)) && !(k in (c.re || {})));
const anyW = () => Object.keys(EI.W).find(w => EI.W[w].level === 'A2' && EI.W[w].exSurf);   // a word to pick the other choices around, when only looked-up words are asked
const againX = k => { if (k[0] === 'w') return EI.warmX(k.slice(2)); const x = { key: k, it: EI.mineItem(k) }; return Object.assign(rvX(x), { au: null, sv: EI.mineSent(S.mine[k.slice(2)]).o.vi }); };
function rvOnce() {
  if (!rvm.f) { const xs = rvm.xs.map(x => againX(x.key)), ws = xs.map(x => x.w).filter(w => EI.W[w]); rvm.f = newFill(xs, EI.others(ws.length ? ws : [anyW()], Math.max(3, 6 - xs.length), 'r' + S.cur.i + ws[0]).map(w => EI.low1(EI.W[w].exSurf, w))); rvm.f.shut = 1; rvm.f.again = 1; }
  const fin = rvm.fin = rvm.f.xs.every(x => rvm.f.res[x.id]); return '<h2>Once more</h2>' + fillHTML(rvm.f, 'Các từ vừa sai. Đúng một lần là xong buổi hôm nay.') + rvGo(fin);
}
const rvGo = fin => fin ? '<div class="rowg"><button class="btn primary" data-a="rvNext">Continue</button></div>' : '';
function rvFill() {
  if (!rvm.f) { const xs = rvm.xs.map(rvX), ws = xs.map(x => x.w), n = Math.max(3, 6 - xs.length), my = Object.keys(S.words).filter(w => EI.W[w] && S.words[w].s === 'srs'), wl = ws.filter(w => EI.W[w]), taken = xs.map(x => EI.low1(x.surf, x.w)); rvm.f = newFill(xs, EI.others(wl.length ? wl : [my[0] || anyW()], n, S.cur.i + ws[0], my.length > ws.length + 12 ? my : null).map(w => EI.low1(EI.W[w].exSurf, w)).filter(t => !taken.includes(t))); rvm.f.shut = xs.filter(x => EI.times(S.words[x.w] || S.mine[x.w] || {}) >= 2).length * 2 >= xs.length ? 1 : 0; }   // from the second meeting on: recall first, then look at the words
  const fin = rvm.fin = rvm.f.xs.every(x => rvm.f.res[x.id]); return fillHTML(rvm.f, 'Bấm một từ trong khung để đặt vào câu đang sáng.' + (rvm.f.xs.some(x => x.au) ? ' Câu có hình tai nghe thì nghe trước.' : '')) + rvGo(fin);
}
function rvBuild() { if (!rvm.b) rvm.b = newBuild(rvm.xs.map(rvX)); const fin = rvm.fin = rvm.b.i >= rvm.b.xs.length; return '<p class="vi">Nhìn nghĩa, nhớ ra từ, rồi bấm các mảnh theo đúng thứ tự.</p>' + buildHTML(rvm.b) + rvGo(fin); }
// words that were hard before: see the word in a sentence, tap its meaning; every tile carries the picture
function rvPair() {
  if (rvm.j == null) { rvm.j = 0; rvm.miss = {}; }
  const x = rvm.xs[rvm.j], w = x && x.key.slice(2), last = rvm.xs[rvm.j - 1]; rvm.fin = !x;
  if (x && rvm.at !== rvm.j) { rvm.til = four(w, shuffle(Object.keys(S.words).filter(y => EI.W[y] && EI.PIC[y] && EI.W[y].level === EI.W[w].level)).slice(0, 12), w); rvm.at = rvm.j; rvm.no = []; }
  return '<section class="card hear"><p>' + (x ? 'What does the marked word mean here? <span class="small muted num">' + (rvm.j + 1) + ' / ' + rvm.xs.length + '</span>' : '<b>All found.</b>') + '</p>' + (x ? '<p class="qtext">' + mark(x.it.q, x.it.mark) + ' <button class="btn icon ghost" data-a="say" data-t="' + esc(x.it.q) + '" aria-label="Hear the sentence">' + ic('phones') + '</button></p>' + tile4(rvm.til, 'rvPick', rvm.no) + '<div class="rowg">' + ezB(x.key) + '</div>' : '') +
    (x ? (last ? foundRow(last.key.slice(2)) : '') : rvm.xs.map(y => '<div class="ezr">' + foundRow(y.key.slice(2)) + ezB(y.key) + sceneB(y.it.rv) + '</div>').join('')) + '</section>' + (x ? '' : '<div class="rowg"><button class="btn primary" data-a="rvNext">Continue</button></div>');
}
A.rvPick = d => { const x = rvm.xs[rvm.j]; if (!x) return; if (x.key === 'w|' + d.w) { rvLog(x.key, rvm.miss[x.key] ? 'bad' : 'ok', x.it); rvm.j++; if (EI.audio.ok) EI.audio.say(EI.hw(d.w)); } else { rvm.miss[x.key] = 1; rvm.no.push(d.w); } EI.save(); keep(); };
/* "I know it well": before the answer it settles the word, after the answer it can be taken back */
const ezB = key => { if (!/^[wm]/.test(key)) return ''; const on = EI.isEasy(key); return '<button class="btn ghost small ezb' + (on ? ' on' : '') + '" data-a="rvEz" data-k="' + esc(key) + '" aria-pressed="' + on + '" title="Nhớ chắc rồi: khoảng một tháng nữa mới hỏi lại một lần">' + (on ? ic('check') + 'Easy · in a month' : 'Easy, I know it') + '</button>'; };
A.rvEz = d => {
  const k = d.k, on = EI.isEasy(k), c = S.cur, open = c.v === 'review' && rvm && rvm.k !== 'again' && !(k in (c.log || {}));
  EI.easy(k, !on); if (!on) toast('Khoảng một tháng nữa mới hỏi lại từ này một lần.');
  if (open && !on) {
    (c.log || (c.log = {}))[k] = 'easy'; EI.log('r', 1); const T = rvm.f || rvm.b;
    if (rvm.k === 'pair') rvm.j++;
    else if (rvm.k === 'fill') { T.res[k] = 'ok'; flNext(T); }
    else if (rvm.k === 'build') { T.res[k] = 'ok'; T.i++; T.got = 0; T.x = null; T.til = shuffle(tilesOf(T.xs[T.i])); }
    else if (rvm.k === 'one') { EI.save(); A.rvNext(); return; }
    else { rvRead(); rvm.ez = rvm.ez || {}; rvm.ez[k] = 1; }
  } else if (c.v === 'reading' && L0() && L0().stage === 'read' && L0().wu && L0().wu.f && !on) { const F = L0().wu.f; if (F.xs.some(x => x.id === k) && !F.res[k]) { F.res[k] = 'ok'; flNext(F); } }
  EI.save(); keep();
};
const L0 = () => S.cur.rid && S.lessons[S.cur.rid];
/* the moment of a story sentence in its film: shown after the answer */
const sceneOf = rv => { const w = rv && (rv.w || (rv.key && rv.key[0] === 'w' ? rv.key.slice(2) : '')), e = EI.W[w], x = e && rv.si != null && EI.sentsOf(w)[rv.si]; const ok = z => z && z.rid && !EI.inlined && EI.FSAY[z.rid] && EI.lessonDone(z.rid) && EI.FSAY[z.rid].split(' ').includes(String(z.si)); return ok(x) ? x : e ? e.sents.find(ok) : null; };
const sceneB = rv => { const x = sceneOf(rv); return x ? '<button class="btn ghost small" data-a="scene" data-id="' + x.rid + '" data-i="' + x.si + '">' + ic('film') + 'See the scene</button>' : ''; };
A.scene = d => {
  const r = EI.rById(d.id), si = +d.i, o = r.S[si]; if (!o) return; EI.audio.stop();
  modal('<div class="rowg"><b style="flex:1">' + esc(r.title) + '</b><button class="btn icon ghost" data-a="closeModal" aria-label="Close">' + ic('x') + '</button></div><section class="filmc scn"><figure class="film" data-id="' + r.id + '"><div class="fpic"></div></figure></section><p class="exq">' + esc(o.plain) + '</p><p class="viline">' + esc(o.vi) + '</p><div class="rowg"><button class="btn" data-a="sceneAgain" data-i="' + si + '">' + ic('again') + 'Again</button><button class="btn ghost" data-a="openR" data-id="' + r.id + '">Open the story</button></div>');
  const x = $('#modal .film'); (EI.film ? Promise.resolve() : loadScripts(['js/film.js'])).then(() => EI.film.has(r.id) || loadScripts(['data/films/' + r.id + '.js'])).then(() => { if (!x.isConnected) return; EI.film.mount(x, r, { icon: ic }); EI.film.clip(si); }).catch(() => { if (x.isConnected) x.textContent = 'Không tải được cảnh phim. Kiểm tra mạng rồi thử lại.'; });
};
A.sceneAgain = d => { if (EI.film) EI.film.clip(+d.i); };
const rvRead = () => document.querySelectorAll('[data-rv]').forEach(x => { rvm.val[x.dataset.rv] = x.value; });
A.rvTip = d => { rvRead(); rvm.tip[d.k] = 1; keep(); const x = document.querySelector('[data-rv="' + CSS.escape(d.k) + '"]'); if (x) x.focus(); };
A.rvCheck = () => {
  if (!rvm || rvm.gr) return; rvRead(); if (!Object.values(rvm.val).some(v => v.trim()) && !rvm.ez) { toast('Type at least one word first.'); return; }
  // another English word with the same meaning gets one more try; the right word in another form counts as half
  const cl = x => x.key[0] === 'w' ? EI.close(x.key.slice(2), rvm.val[x.key]) : null, syn = c => c && c.k !== 'form', old = rvm.near || {}, near = {};
  rvm.xs.forEach(x => { if (rvm.ez && rvm.ez[x.key]) return; const v = norm(rvm.val[x.key] || ''), c = v && ![].concat(x.it.a).map(norm).includes(v) && x.it.rv.ty !== 'C' && !old[x.key] && cl(x); if (syn(c)) near[x.key] = nearT(rvm.val[x.key], c); });
  if (Object.keys(near).length) { rvm.near = Object.assign(old, near); keep(); const x = document.querySelector('[data-rv="' + CSS.escape(Object.keys(near)[0]) + '"]'); if (x) x.select(); return; }
  rvm.gr = {}; rvm.xs.forEach(x => { if (rvm.ez && rvm.ez[x.key]) { rvm.gr[x.key] = 'ok'; return; } const v = norm(rvm.val[x.key] || ''), as = [].concat(x.it.a).map(norm), c = v && cl(x), g = !v ? 'bad' : as.includes(v) ? (rvm.tip[x.key] === 1 ? 'hint' : 'ok') : as.some(a => a.length >= 5 && lev(a, v) === 1) || (c && (c.k === 'form' || x.it.rv.ty !== 'C')) ? 'hint' : 'bad'; rvm.gr[x.key] = g; rvLog(x.key, g, x.it); });
  EI.save(); keep();
};
A.rvNext = () => { S.cur.i++; rvm = null; EI.save(); render(); const m = $('#main'); if (m) m.scrollTop = 0; };
function rvEnd(c, title) {
  const log = c.log || {}, ks = Object.keys(log), miss = ks.filter(k => log[k] === 'bad' && k[0] === 'w' && EI.W[k.slice(2)]).map(k => EI.W[k.slice(2)]), good = ks.filter(k => log[k] === 'ok' || log[k] === 'easy').length, then = c.then, fc = EI.forecast();
  return '<div class="ph"><p class="eyebrow">' + title + '</p><h1>Review complete</h1></div>' + (ks.length ? '<p class="def">' + good + ' of ' + ks.length + ' remembered without help.</p>' : '') +
    (miss.length ? '<section class="card"><h2>Coming back tomorrow</h2>' + miss.map(e => '<div class="lw"><div class="rowg"><b class="def">' + esc(e.hw) + '</b><span class="ipa">' + esc(e.ipa) + '</span><button class="btn icon ghost" data-a="say" data-t="' + esc(e.hw) + '" aria-label="Hear the word">' + ic('phones') + '</button><span class="vi">' + esc(e.vi) + '</span></div>' + picH(e) + exQ(e, false) + '</div>').join('') + '</section>' : '') +
    '<p class="vi">' + (fc[1] ? 'Ngày mai có ' + fc[1] + ' từ đến hạn. ' : '') + 'Từ nhớ được sẽ quay lại thưa dần; từ sai vừa được hỏi lại và ngày mai hỏi thêm một lần; từ Easy thì khoảng một tháng nữa.</p><div class="rowg">' +
    (then ? '<button class="btn primary" data-a="thenLesson">' + (then.kind === 'reading' ? 'Go on to the story' : then.kind === 'grammar' ? 'Go on to grammar' : 'Back to the lesson') + '</button>' : '') + '<button class="btn" data-a="go" data-v="today">Back to Today</button></div>';
}
A.thenLesson = () => { const t = S.cur.then; if (t.kind === 'done') go({ v: 'reading', level: EI.rById(t.id).level, rid: t.id }); else openLesson(t); };

/* ================= Vocabulary ================= */
const fold = x => String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').trim();
function vFilter() {
  const c = S.cur, q = fold(c.q || ''), lv = c.lv || 'A2', st = c.st || 'all', vi = c.sl === 'vi';
  return Object.values(EI.W).filter(e => e.level === lv && (!q || (vi ? fold(e.vi).includes(q) : e.w.includes(q))) && (st === 'all' || EI.status(e.w) === st)).sort((a, b) => a.w.localeCompare(b.w));
}
function lVocab() {
  const c = S.cur, vi = c.sl === 'vi', vt = !PH() || (c.q || '').trim() ? 'words' : S.settings.vt || 'tools'; lastLv = c.lv || 'A2';
  return '<div class="rowg" style="flex-wrap:nowrap"><input type="search" id="vq" style="flex:1;min-width:0" placeholder="' + (vi ? 'Gõ nghĩa tiếng Việt, vd: ky su' : 'Search a word') + '" aria-label="Search" value="' + esc(c.q || '') + '">' +
    '<select id="vsl" style="width:auto" aria-label="Search language"><option value="en"' + (vi ? '' : ' selected') + '>English</option><option value="vi"' + (vi ? ' selected' : '') + '>Tiếng Việt</option></select></div>' +
    (PH() ? '<div class="vseg" role="tablist"><button role="tab" data-a="vTab" data-t="tools" class="' + (vt === 'tools' ? 'on' : '') + '" aria-selected="' + (vt === 'tools') + '">Tools</button><button role="tab" data-a="vTab" data-t="words" class="' + (vt === 'words' ? 'on' : '') + '" aria-selected="' + (vt === 'words') + '">Word list</button></div>' : '') +
    '<div class="vbody" data-vt="' + vt + '">' + (PH() && !c.w ? '<div class="vtl">' + vtoolsH() + '</div>' : '') + '<div class="vwords"><div class="rowg">' + LV.filter(l => EI.R.some(r => r.level === l)).map(l => '<button class="chip' + ((c.lv || 'A2') === l ? ' on' : '') + '" data-a="vlevel" data-l="' + l + '">' + lvName(l) + '</button>').join('') + '</div>' +
    '<select id="vst" aria-label="Filter by memory state">' + ['all', 'New', 'Learning', 'Familiar', 'Strong', 'Mastered', 'Known', 'looked'].map(s => '<option value="' + s + '"' + ((c.st || 'all') === s ? ' selected' : '') + '>' + (s === 'all' ? 'All states' : s === 'looked' ? 'Looked up' : s) + '</option>').join('') + '</select>' +
    '<button class="btn" data-a="go" data-v="scan">Quick scan</button><div id="vrows">' + vRows() + '</div></div></div>';
}
function vRows() {
  const c = S.cur, all = vFilter(), per = c.per || 20, pages = Math.max(1, Math.ceil(all.length / per)), pg = Math.min(pages, Math.max(1, c.pg || 1));
  if (!Object.values(EI.W).some(e => e.level === (c.lv || 'A2'))) return '<p class="vi">Chưa có bộ từ ' + (c.lv) + '. Xem Info → Not available yet.</p>';
  if (c.st === 'looked') {   // every word whose meaning was opened while reading, of all levels, the newest first
    const q = fold(c.q || ''), xs = [...Object.keys(S.words).filter(w => S.words[w].lk && EI.W[w]).map(w => ({ w, en: EI.hw(w), vi: EI.W[w].vi, d: S.words[w].lk, st: EI.status(w) })), ...Object.keys(S.mine || {}).filter(k => S.mine[k].lk).map(k => ({ k, en: S.mine[k].surf, vi: S.mine[k].vi, d: S.mine[k].lk, st: 'Learning', rid: S.mine[k].rid }))].filter(x => !q || fold(x.en).includes(q) || fold(x.vi).includes(q)).sort((a, b) => b.d - a.d || a.en.localeCompare(b.en)).slice(0, 300);
    return '<p class="vi">Các từ bạn đã mở nghĩa khi đọc, từ mọi cấp. Chúng tự vào lịch ôn. Từ nào nhớ chắc rồi thì mở từ đó và bấm Known.</p><div class="vtools"><span class="small muted">' + xs.length + ' words</span></div>' + (xs.length ? xs.map(x => { const op = vmOpen.has(x.w || x.k); return '<div class="wrow' + (x.w && c.w === x.w ? ' on' : '') + '"><button class="wmain" data-a="' + (x.w ? 'word' : 'openR') + '" ' + (x.w ? 'data-w="' + esc(x.w) + '"' : 'data-id="' + esc(x.rid) + '"') + '><i class="st ' + x.st + '"></i><b class="ww">' + esc(x.en) + '</b>' + (op ? '<span class="wm">' + esc(x.vi) + '</span>' : '') + '</button><button class="btn icon ghost wsay weye' + (op ? ' on' : '') + '" data-a="vEye" data-w="' + esc(x.w || x.k) + '" aria-pressed="' + op + '" aria-label="' + (op ? 'Hide' : 'Show') + ' the meaning of ' + esc(x.en) + '">' + ic(op ? 'eyeoff' : 'eye') + '</button><button class="btn icon ghost wsay" data-a="say" data-t="' + esc(x.en) + '" aria-label="Hear ' + esc(x.en) + '">' + ic('phones') + '</button></div>'; }).join('') : '<p class="vi">Chưa có từ nào. Khi đọc, bấm một từ rồi bấm Show meaning.</p>');
  }
  const viQ = c.sl === 'vi' && (c.q || '').trim();   // searching by Vietnamese: the meaning is what matched, so it shows on every row
  if (!all.length && (c.q || '').trim()) {
    const lv = c.lv || 'A2', els = LV.filter(l => l !== lv).map(l => { S.cur = Object.assign({}, c, { lv: l }); const xs = vFilter(); S.cur = c; return xs; }).flat().slice(0, 30);
    return '<p class="vi">Không có ở ' + lv + (els.length ? '. Có ở cấp khác:' : ' và các cấp khác.') + '</p>' + els.map(e => '<div class="wrow"><button class="wmain" data-a="sGo" data-k="w" data-id="' + esc(e.w) + '"><i class="st ' + EI.status(e.w) + '"></i><b class="ww">' + esc(e.hw) + '</b><span class="wm">' + lvTab(e.level) + ' ' + esc(e.vi) + '</span></button></div>').join('');
  }
  return '<div class="vtools"><span class="small muted">' + all.length + ' words</span></div>' +
    all.slice((pg - 1) * per, pg * per).map(e => { const op = viQ || vmOpen.has(e.w);   // the eye on each row opens that word’s meaning on the same line
      return '<div class="wrow' + (c.w === e.w ? ' on' : '') + '"><button class="wmain" data-a="word" data-w="' + esc(e.w) + '"><i class="st ' + EI.status(e.w) + '"></i><b class="ww">' + esc(e.hw) + '</b>' + (op ? '<span class="wm"><i>' + esc(e.pos) + '</i> ' + esc(e.vi) + '</span>' : '') + '</button>' +
        (viQ ? '' : '<button class="btn icon ghost wsay weye' + (op ? ' on' : '') + '" data-a="vEye" data-w="' + esc(e.w) + '" aria-pressed="' + op + '" aria-label="' + (op ? 'Hide' : 'Show') + ' the meaning of ' + esc(e.hw) + '">' + ic(op ? 'eyeoff' : 'eye') + '</button>') +
        '<button class="btn icon ghost wsay" data-a="say" data-t="' + esc(e.hw) + '" aria-label="Hear ' + esc(e.hw) + '">' + ic('phones') + '</button></div>'; }).join('') +
    '<div class="pager">Page <input type="number" id="vpg" min="1" max="' + pages + '" value="' + pg + '" aria-label="Page number"> of ' + pages + ' · <select id="vper" aria-label="Words per page">' + [20, 50, 100].map(n => '<option' + (per === n ? ' selected' : '') + '>' + n + '</option>').join('') + '</select> per page</div>';
}
A.vTab = d => { S.settings.vt = d.t; if (d.t === 'tools') S.cur.q = ''; EI.save(); render(); };
A.vlevel = d => { S.cur.lv = lastLv = d.l; S.cur.pg = 1; EI.save(); render(); };
A.vEye = d => { if (vmOpen.has(d.w)) vmOpen.delete(d.w); else vmOpen.add(d.w); $('#vrows').innerHTML = vRows(); };
const retOf = () => { const c = Object.assign({}, S.cur); delete c.ret; return c; };   // a word or a grammar point opened from another page: Back returns there
A.word = d => go(S.cur.v === 'vocab' ? (c => { delete c.ret; return c; })(Object.assign({}, S.cur, { w: d.w })) : { v: 'vocab', lv: EI.W[d.w].level, per: 20, pg: 1, w: d.w, ret: retOf() });
A.wStep = d => { const c = S.cur, xs = vFilter(), i = xs.findIndex(e => e.w === c.w) + +d.d; if (!xs[i]) return; EI.audio.stop(); viOpen = false; c.w = xs[i].w; c.pg = Math.floor(i / (c.per || 20)) + 1; EI.save(); render(); $('#main').scrollTop = 0; try { history.replaceState({ ei: snap(), i: NAVI }, ''); } catch (e) { /* ignore */ } };
// the word in sentences of stories the learner has finished: one per story, the latest story first
function metIn(e, not) {
  const out = [], seen = new Set();
  e.sents.forEach(x => { if (x.rid === not || seen.has(x.rid) || !EI.lessonDone(x.rid)) return; seen.add(x.rid); const r = EI.rById(x.rid); out.push({ r, o: r.S[x.si], surf: x.surf }); });
  return out.sort((a, b) => EI.dayOf(b.r.id) - EI.dayOf(a.r.id));
}
const metQ = (m, vi) => '<p class="exq">' + mark(m.o.plain, m.surf) + ' <button class="btn icon ghost" data-a="say" data-t="' + esc(m.o.plain) + '" aria-label="Hear the sentence">' + ic('phones') + '</button></p>' + (vi ? '<p class="viline">' + esc(m.o.vi) + '</p>' : '');
function vWord(e) {
  const r = S.words[e.w], st = EI.status(e.w);
  let h = '<div class="ph"><p class="eyebrow meta">' + meta(lvTab(e.level), esc(e.pos)) + '</p><div class="word-h"><h1>' + esc(e.hw) + '</h1><span class="ipa">' + esc(e.ipa) + '</span>' +
    '<button class="btn icon" data-a="say" data-t="' + esc(e.hw) + '" aria-label="Hear the word">' + ic('phones') + '</button><span class="chip"><i class="st ' + st + '"></i>' + st + '</span><span class="small">' + cambA(e.w, 'Cambridge Dictionary') + '</span></div></div>';
  h += picH(e) + '<p class="def">' + esc(e.def) + '</p>' + viT(viOpen, e.vi, 'showVi') + exQ(e, viOpen);
  if (e.col.length || e.fam) h += '<dl class="kv">' + (e.col.length ? '<dt>Often with</dt><dd>' + esc(e.col.join(' · ')) + '</dd>' : '') + (e.fam ? '<dt>Word family</dt><dd>' + esc(e.fam) + (k => k ? '<br><a href="#" class="small" data-a="fam" data-f="' + k.id + '">more like ' + esc(k.title.split(', ')[0]) + '</a>' : '')(EI.FA.find(f => f.id !== 'same' && EI.famPairs(f.id).some(q => q.a.w === e.hw || q.b.w === e.hw))) + '</dd>' : '') + '</dl>';
  const rx = rootLine(e.hw); if (rx) h += '<p class="rtl">' + rx + '</p>';
  if (e.note) h += '<p class="note vi">' + esc(e.note) + '</p>';
  const sos = ['th', 'dh', 'start-cluster', 'end-cluster', 'dark-l', 'voiced', 'sh', 'ch', 'ae', 'ee', 'final-s', 'rl'].map(EI.soundOf).filter(x => x && x.re.test(e.ipa)).slice(0, 3);
  const mx = EI.mixFor(e.hw); if (mx.length) h += '<div class="rowg"><span class="small muted">Easy to mix up:</span>' + mx.map(g => '<button class="chip" data-a="mix" data-g="' + g.id + '">' + esc(g.title) + '</button>').join('') + '</div>';
  if (sos.length) h += '<div class="rowg"><span class="small muted">Watch these sounds:</span>' + sos.map(x => '<button class="chip" data-a="sound" data-s="' + x.id + '">' + esc(x.vi) + '</button>').join('') + '</div>';
  h += '<div class="rowg"><button class="btn desk-only" data-a="wReview" data-w="' + esc(e.w) + '">' + ic('review') + 'Review</button><button class="btn" data-a="ssq" data-q="' + esc(e.hw) + '">' + ic('more') + 'More sentences</button><button class="btn desk-only' + (st === 'Known' ? ' on' : '') + '" data-a="wKnown" data-w="' + esc(e.w) + '">' + ic('know') + (st === 'Known' ? 'Known ✓ (tap to undo)' : 'Known') + '</button></div>' +
    '<p class="vi">Review: đưa từ vào hàng ôn ngay hôm nay. Known: bỏ từ khỏi hàng ôn.</p>';
  const met = metIn(e), rest = e.rids.filter(id => !EI.lessonDone(id));
  const h1 = h; h = '<section class="card"><h3>In stories</h3>' + (met.length ? '<p class="vi">Bạn đã gặp từ này trong ' + met.length + ' chuyện:</p>' + met.slice(0, 6).map(m => '<div class="met"><a href="#" class="small" data-a="openR" data-id="' + m.r.id + '">' + esc(m.r.title) + '</a>' + metQ(m, viOpen) + '</div>').join('') : e.rids.length ? '' : '<p class="vi">Chưa có bài đọc nào dùng từ này.</p>') +
    (rest.length ? '<details' + (met.length ? '' : ' open') + '><summary class="small">' + (met.length ? 'You can meet it again in ' : 'You can meet it in ') + rest.length + (rest.length > 1 ? ' stories' : ' story') + '</summary>' + rest.slice(0, 12).map(id => '<button class="li" data-a="openR" data-id="' + id + '"><span class="t">' + esc(EI.rById(id).title) + '</span><span class="m">' + lvName(EI.rById(id).level) + '</span></button>').join('') + '</details>' : '') + '</section>';
  h += '<section class="card"><h3>Memory</h3>';
  if (r && r.s === 'srs') h += '<dl class="kv"><dt>State</dt><dd>' + st + (r.lap >= 3 ? ' · <b>hard word</b>' : '') + '</dd><dt>Next review</dt><dd>' + (r.due <= EI.today() ? 'due now' : EI.fmtDay(r.due) + ' (in ' + (r.due - EI.today()) + ' days)') + '</dd><dt>Misses</dt><dd>' + r.lap + '</dd><dt>Met again in other stories</dt><dd>' + (r.enc || 0) + '</dd></dl>' +
    (r.h.length ? '<p class="small muted">History</p>' + r.h.slice().reverse().map(x => '<p class="small num">' + EI.fmtDay(x[0]) + ' · ' + ({ A: 'story sentence', B: 'new sentence', C: 'listening', D: 'meaning in context', E: 'own sentence', seen: 'met in a story', L: 'learned in a story', G: 'grammar' }[x[1]] || x[1]) + ' · ' + ({ ok: 'remembered', hint: 'with help', bad: 'missed' }[x[2]]) + '</p>').join('') : '<p class="vi">Chưa ôn lần nào.</p>');
  else h += '<p class="vi">' + (st === 'Known' ? 'Bạn đã đánh dấu Known, từ này không nằm trong hàng ôn.' : 'Từ này chưa vào hàng ôn. Nó sẽ vào khi bạn học xong một bài đọc có nó, hoặc khi bạn bấm Review.') + '</p>';
  const ls = PH() && !S.cur.ret ? vFilter() : [], at = ls.findIndex(x => x.w === e.w), stp = (d, t, i) => at < 0 ? '' : '<button class="btn icon" data-a="wStep" data-d="' + d + '"' + (ls[at + d] ? '' : ' disabled') + ' aria-label="' + t + '">' + ic(i) + '</button>';
  return wide(duo(h1, h + '</section>'), 'wordp') + '<div class="wbar">' + stp(-1, 'Previous word in the list', 'back') + '<button class="btn" data-a="wReview" data-w="' + esc(e.w) + '">' + ic('review') + 'Review</button><button class="btn' + (st === 'Known' ? ' on' : '') + '" data-a="wKnown" data-w="' + esc(e.w) + '">' + ic('know') + (st === 'Known' ? 'Known ✓' : 'Known') + '</button>' + stp(1, 'Next word in the list', 'fwd') + '</div>';
}
A.showVi = () => { viOpen = !viOpen; keep(); };
A.say = d => EI.audio.say(d.t);
A.wReview = d => { const r = EI.enroll(d.w); r.due = EI.today(); EI.save(); render(); toast('Added to today’s review.'); };
A.wKnown = d => { EI.setKnown(d.w, EI.status(d.w) !== 'Known'); EI.save(); keep(); };
A.openR = d => { const r = EI.rById(d.id), c = { v: 'reading', level: r.level, rid: r.id }; if (d.tr) c.tr = d.tr; if (S.cur.v === 'reading' && !S.cur.rid && S.cur.tab === 'map') c.from = 'map'; else if (S.cur.from) c.from = S.cur.from; go(c); };
function vScan() {
  const lv = S.cur.lv || lastLv || 'A2', ws = Object.values(EI.W).filter(e => e.level === lv).sort((a, b) => a.w.localeCompare(b.w));
  return page('<div class="ph"><p class="eyebrow">Vocabulary · ' + lvName(lv) + '</p><h1>Quick scan</h1></div><p class="vi">Đánh dấu những từ bạn đã biết chắc (hiểu nghĩa và dùng được). Chúng sẽ được lướt qua trong bài đọc và không vào hàng ôn. Có thể bỏ đánh dấu bất cứ lúc nào.</p>' +
    '<div class="scan">' + ws.map(e => '<label><input type="checkbox" data-scan="' + esc(e.w) + '"' + (EI.status(e.w) === 'Known' ? ' checked' : '') + '> ' + esc(e.hw) + '</label>').join('') + '</div>' +
    '<div class="rowg"><button class="btn primary" data-a="back">Done</button></div>');
}

/* ================= Grammar ================= */
function lGrammar() {
  let h = '<button class="btn ghost small up" data-a="go" data-v="grammar">' + ic('back') + 'All grammar</button>';
  for (const lv of LV) {
    const gs = EI.G.filter(g => g.level === lv);
    h += '<p class="eyebrow">' + lv + ' path</p>' + (gs.length ? gs.map(g => { const st = S.gram[g.id];
      return '<button class="li' + (S.cur.gid === g.id ? ' on' : '') + '" data-a="gram" data-id="' + g.id + '"><span class="t">' + esc(g.title) + '</span><span class="m"><span>' + esc(g.vi) + '</span>' + (st ? '<span class="chip">' + (st.done ? 'done ✓' : 'in progress') + '</span>' : '') + '</span></button>'; }).join('') : '<p class="vi">Chưa có.</p>');
  }
  return h;
}
A.gram = d => go(S.cur.v === 'grammar' ? { v: 'grammar', gid: d.id } : { v: 'grammar', gid: d.id, ret: retOf() });
/* The Grammar page: a picture for each point, grouped by what it is for, with the learner's own progress on it */
const GTH = [
  ['Now, and until now', 'Hiện tại và từ trước tới giờ', 'present-simple-vs-continuous present-perfect present-perfect-vs-past-simple present-perfect-continuous'],
  ['Telling a story in the past', 'Kể chuyện quá khứ', 'past-simple past-continuous past-simple-vs-continuous past-perfect used-to past-perfect-continuous'],
  ['What comes next', 'Tương lai', 'will-vs-going-to future-continuous-perfect future-in-the-past'],
  ['If, and what is not real', 'Điều kiện và điều không có thật', 'first-conditional second-conditional third-conditional wish mixed-conditionals unreal-past'],
  ['Can, must, might', 'Được phép, bắt buộc, phỏng đoán', 'modals-obligation modals-deduction past-modals'],
  ['When the doer is not important', 'Bị động', 'passive passive-tenses causative-have passive-reporting passive-advanced'],
  ['Two ideas in one sentence', 'Nối hai ý thành một câu', 'linking relative-clauses relative-non-defining contrast-linkers participle-clauses purpose-clauses relative-prepositions'],
  ['One verb after another', 'Động từ đi với động từ', 'purpose-and-patterns gerund-infinitive reported-speech verb-patterns-meaning reporting-verbs'],
  ['Which one, how much', 'Cái nào, bao nhiêu, so sánh', 'articles quantifiers comparatives so-such too-enough quantifiers-b2'],
  ['For speaking and for effect', 'Hỏi lại và nhấn mạnh', 'question-tags cleft-sentences inversion']];
/* four steps: met in a story, practiced, mostly right, steady */
const GST = ['Not met yet', 'Met in a story', 'Practising', 'Mostly right', 'Steady'];
const gAcc = id => { const x = (S.gstat || {})[id]; return x && x.h.length ? x.h.reduce((a, b) => a + b, 0) / x.h.length : null; };
function gMetSet() { const m = new Set(); EI.R.forEach(r => { if (EI.lessonDone(r.id)) r.gs.forEach(g => m.add(g)); }); return m; }
const gStep = (id, met) => { const a = gAcc(id), n = a == null ? 0 : S.gstat[id].h.length; return EI.gLevel(id) === 2 ? 4 : a != null && n >= 4 && a >= .7 ? 3 : a != null || S.gram[id] ? 2 : met.has(id) ? 1 : 0; };
const gDots = k => '<span class="gdots" role="img" aria-label="' + GST[k] + '">' + [1, 2, 3, 4].map(i => '<i class="' + (i <= k ? 'on' : '') + '"></i>').join('') + '</span>';
const gFigs = g => { const a = EI.gArt(g.id); return a.length ? '<div class="garts">' + a.map(x => '<figure class="gfig">' + x.svg + '<figcaption class="vi">' + esc(x.cap) + '</figcaption></figure>').join('') + '</div>' : ''; };
const gArt = (g, i) => { const a = EI.gArt(g.id)[i || 0]; return a ? a.svg : ''; };
// the point to open next, and why
function gNext() {
  const open = EI.G.find(g => { const o = S.gram[g.id]; return o && !o.done && o.a && Object.keys(o.a).length; });
  if (open) { const a = Object.keys(S.gram[open.id].a).length; return [open, 'Bạn đang làm dở: ' + a + ' / ' + open.q.length + ' câu.', 'Continue']; }
  const weak = EI.G.map(g => [g, gAcc(g.id)]).filter(x => x[1] != null && S.gstat[x[0].id].h.length >= 4 && x[1] < .7).sort((a, b) => a[1] - b[1])[0];
  if (weak) { const h = S.gstat[weak[0].id].h, w = Math.round(h.length - h.reduce((a, b) => a + b, 0)); return [weak[0], 'Điểm yếu nhất lúc này: sai ' + w + ' trong ' + h.length + ' câu gần nhất.', 'Look at it again']; }
  const n = EI.nextGrammar(); if (!n) return null;
  const r = EI.R.filter(r => EI.lessonDone(r.id) && r.gs.includes(n.id)).sort((a, b) => EI.dayOf(b.id) - EI.dayOf(a.id))[0];
  return [n, r ? 'Bạn đã gặp nó trong “' + r.title + '”.' : 'Chủ điểm đầu tiên chưa học, theo thứ tự từ A2.', 'Open it'];
}
function vGramHome() {
  const met = gMetSet(), st = {}; EI.G.forEach(g => { st[g.id] = gStep(g.id, met); });
  const lv = S.cur.glv || '', cnt = k => EI.G.filter(g => k(st[g.id])).length, nx = gNext();
  let h = '<div class="ph"><h1>Grammar</h1><p class="muted">' + EI.G.length + ' points · ' + cnt(k => k === 4) + ' steady · ' + cnt(k => k === 2 || k === 3) + ' in practice · ' + cnt(k => k === 1) + ' met in stories</p></div>';
  h += '<div class="g2up">'; if (nx) h += '<section class="card gnext"><div class="gpic">' + gArt(nx[0]) + '</div><div class="tt"><p class="eyebrow meta">' + meta('Next for you', lvTab(nx[0].level)) + '</p><h2>' + esc(nx[0].title) + '</h2><p class="vi">' + esc(nx[0].vi) + '. ' + esc(nx[1]) + '</p><div class="rowg"><button class="btn primary" data-a="gram" data-id="' + nx[0].id + '">' + nx[2] + '</button></div></div></section>';
  h += '<section class="card gnext"><div class="gpic">' + EI.tenseArt('pf') + '</div><div class="tt"><h2>The verb machine</h2><p class="vi">Chọn người, việc và thời gian; máy dựng câu đúng, vẽ trục thời gian và đọc cho bạn nghe. Xem một câu chạy qua đủ 12 thì.</p><div class="rowg"><button class="btn" data-a="go" data-v="verbs">Open the machine</button><button class="btn ghost" data-a="go" data-v="forms">Irregular verbs</button></div></div></section></div>';
  h += '<div class="rowg">' + ['', ...GLV].map(x => '<button class="chip' + (lv === x ? ' on' : '') + '" data-a="gLv" data-lv="' + x + '">' + (x || 'All levels') + '</button>').join('') + '<span class="gkey small muted">' + gDots(1) + ' met ' + gDots(2) + ' practicing ' + gDots(3) + ' mostly right ' + gDots(4) + ' steady</span></div>';
  GTH.forEach(t => { const gs = t[2].split(' ').map(EI.gById).filter(g => g && (!lv || g.level === lv)); if (!gs.length) return;
    h += '<section class="gth"><h2>' + t[0] + ' <span class="vi">' + t[1] + '</span></h2><div class="gcs">' + gs.map(g => '<button class="gc s' + st[g.id] + '" data-a="gram" data-id="' + g.id + '"><span class="gpic">' + gArt(g) + '</span><b>' + esc(g.title) + '</b><span class="vi">' + esc(g.vi) + '</span><span class="gm2"><span>' + g.level + '</span>' + gDots(st[g.id]) + '</span></button>').join('') + '</div></section>'; });
  return '<div class="page wide">' + h + '</div>';
}
const GLV = LV.filter(l => l !== 'C1');
A.gLv = d => { S.cur.glv = d.lv; keep(); };

/* The verbs of real sentences (data/lens.js): which tense, and why it is used */
const LX = {
  ps: ['Present simple', 'sự thật, hoặc việc lặp lại', 'present-simple-vs-continuous'], pc: ['Present continuous', 'đang diễn ra', 'present-simple-vs-continuous'],
  pp: ['Present perfect', 'đã xảy ra, còn dính tới bây giờ', 'present-perfect'], ppc: ['Present perfect continuous', 'kéo dài tới tận bây giờ', 'present-perfect-continuous'],
  s: ['Past simple', 'việc đã xong, kể theo thứ tự', 'past-simple'], c: ['Past continuous', 'đang diễn ra lúc đó', 'past-continuous'],
  pf: ['Past perfect', 'xảy ra trước một việc khác trong quá khứ', 'past-perfect'], pfc: ['Past perfect continuous', 'kéo dài tới một mốc trong quá khứ', 'past-perfect-continuous'],
  w: ['will', 'tương lai hoặc dự đoán', 'will-vs-going-to'], g: ['be going to', 'dự định đã có sẵn', 'will-vs-going-to'], fc: ['Future continuous', 'sẽ đang diễn ra vào lúc đó', 'future-continuous-perfect'], fp: ['Future perfect', 'sẽ xong trước mốc đó', 'future-continuous-perfect'],
  fip: ['was going to', 'dự định, nhìn từ quá khứ', 'future-in-the-past'], used: ['used to', 'thói quen xưa, nay không còn', 'used-to'],
  cond: ['would', 'tưởng tượng, hoặc tương lai nhìn từ quá khứ', 'second-conditional'], mod: ['can, must, may…', 'được phép, có thể, bắt buộc', 'modals-obligation'], modp: ['could have, would have…', 'nói lại về việc đã qua: đã có thể, đáng lẽ', 'past-modals'] };
const LORD = ['s', 'pf', 'c', 'pfc', 'used', 'fip', 'ps', 'pc', 'pp', 'ppc', 'w', 'g', 'fc', 'fp', 'mod', 'modp', 'cond'], LTL = { fip: 1, used: 1 };
const lxArt = id => EI.VT.some(t => t.id === id) || LTL[id] ? EI.tenseArt(id === 'used' ? 'used' : id) : id === 'modp' ? gArt(EI.gById('past-modals')) : id === 'mod' ? gArt(EI.gById('modals-obligation')) : '';
const lxWhy = v => LX[v.id][1] + (v.pass ? '; bị động: chủ ngữ là thứ bị tác động' : '');
const lxMark = (text, vs) => { let h = '', i = 0; vs.forEach(v => { h += esc(text.slice(i, v.i)) + '<b class="lv">' + esc(text.slice(v.i, v.i + v.n)) + '</b>'; i = v.i + v.n; }); return h + esc(text.slice(i)); };
function lxHTML(text) {   // one row for each tense of the sentence
  const vs = EI.verbs(text); if (!vs.length) return '<p class="vi">Máy không chắc về động từ trong câu này.</p>';
  const seen = new Map(); vs.forEach(v => { const k = v.id + (v.pass ? 'p' : ''); if (!seen.has(k)) seen.set(k, { v, w: [] }); if (!seen.get(k).w.includes(v.t)) seen.get(k).w.push(v.t); });
  return '<div class="lx">' + [...seen.values()].map(({ v, w }) => '<div class="lxr"><span class="gpic">' + lxArt(v.id) + '</span><p><b class="lv">' + w.map(esc).join('</b>, <b class="lv">') + '</b><br>' + LX[v.id][0] + (v.pass ? ', passive' : '') + ' <span class="vi">· ' + lxWhy(v) + '</span></p></div>').join('') + '</div>';
}
// the verbs of one story: how many of each tense, and its sentences
function storyVerbs(r) {
  const B = {}; let n = 0; r.S.forEach(o => { const got = {}; EI.verbs(o.plain).forEach(v => { n++; const b = B[v.id] || (B[v.id] = { n: 0, S: [] }); b.n++; if (!got[v.id]) { got[v.id] = []; b.S.push([o, got[v.id]]); } got[v.id].push(v); }); });
  const ks = LORD.filter(k => B[k]).sort((a, b) => B[b].n - B[a].n), top = B[ks[0]].n; if (n < 10) return '';
  return '<details class="card sv alsog" id="sv"><summary class="svh"><h2>The verbs of this story</h2><span class="small muted">' + ks.length + ' forms</span></summary><p class="vi">Mở một dòng để xem các câu. Chuyện quá khứ đi bằng past simple; những thì khác xuất hiện khi cần lùi lại, dừng lại hoặc nhìn tới.</p>' + ks.map(k => { const b = B[k]; return '<details><summary><span>' + LX[k][0] + '</span><i class="svb"><i style="width:' + Math.max(3, Math.round(b.n / top * 100)) + '%"></i></i><span class="num">' + b.n + '</span></summary><p class="vi">' + LX[k][1][0].toUpperCase() + LX[k][1].slice(1) + '.</p>' + b.S.slice(0, 6).map(([o, vs]) => '<p class="exq">' + lxMark(o.plain, vs) + ' ' + hearB(o.plain) + '<br><span class="vi small">' + esc(o.vi) + '</span></p>').join('') + (b.S.length > 6 ? '<p class="small muted">and ' + (b.S.length - 6) + ' more in the story</p>' : '') + '</details>'; }).join('') + '</details>';
}
/* Three forms: irregular verbs in groups that change in the same way, with a sentence from a story the learner has finished */
const F3 = [['All three the same', 'cut, cut, cut', (b, p, q) => b === p && p === q], ['The past comes back', 'come, came, come', (b, p, q) => b === q && b !== p], ['i, a, u', 'sing, sang, sung', (b, p, q) => /i/.test(b) && /a/.test(p) && /u/.test(q) && !/ought|aught/.test(p)], ['-ought and -aught', 'buy, bought, bought', (b, p) => /[oa]ught$/.test(p)], ['-n at the end', 'write, wrote, written', (b, p, q) => /n$|ne$/.test(q) && p !== q], ['-d becomes -t', 'send, sent, sent', (b, p, q) => /d$/.test(b) && /t$/.test(p) && p === q], ['A short vowel and -t or -d', 'keep, kept, kept', (b, p, q) => p === q && /[td]$/.test(p) && /ee|ea|eel|ell|ay|ear|ave|ose|eep|ai/.test(b)], ['A new vowel, two forms', 'find, found, found', (b, p, q) => p === q], ['One of a kind', 'go, went, gone', () => true]];
let f3All = 0;
function vForms() {
  const known = new Set(), ex = {}; EI.R.filter(r => EI.lessonDone(r.id)).sort((a, b) => EI.dayOf(b.id) - EI.dayOf(a.id)).slice(0, 8).forEach(r => { r.S.forEach(o => EI.verbs(o.plain).forEach(v => { known.add(v.base); const y = v.t.toLowerCase().split(' ').pop(); if (o.plain.length < 110 && y !== v.base && !/s$/.test(y) && !ex[v.base]) ex[v.base] = [o, v, r]; })); });
  const L = EI.IRR.filter((x, i) => !/^(be|have|do)$/.test(x[0]) && (f3All || i < EI.IRR.findIndex(y => y[0] === 'arise') || known.has(x[0]))), G = F3.map(() => []); L.forEach(x => G[F3.findIndex(f => f[2](...x))].push(x));
  let h = '<div class="ph"><h1>Three forms</h1><p class="vi">Động từ bất quy tắc, xếp theo cách biến đổi. Bấm vào một dòng để nghe cả ba dạng' + (Object.keys(ex).length ? '; câu bên dưới lấy từ các chuyện bạn đã đọc' : '') + '.</p></div>';
  h += '<div class="rowg"><button class="chip' + (f3All ? '' : ' on') + '" data-a="f3" data-x="0">Common verbs</button><button class="chip' + (f3All ? ' on' : '') + '" data-a="f3" data-x="1">All ' + EI.IRR.length + '</button></div>';
  F3.forEach((f, i) => { if (!G[i].length) return; h += '<section class="gth"><h2>' + f[0] + ' <span class="vi">' + f[1] + '</span></h2><div class="f3s">' + G[i].sort((a, b) => !!ex[b[0]] - !!ex[a[0]] || (a[0] < b[0] ? -1 : 1)).map(x => { const e = EI.IRRV[x[0]], z = ex[x[0]]; return '<div class="f3r"><button data-a="say" data-t="' + x.join(', ') + '."><b>' + x[0] + '</b><span>' + x[1] + '</span><span>' + x[2] + '</span></button>' + (e ? '<span class="vi">' + esc(e) + (x[0] === 'read' ? ' · hai dạng sau đọc là /red/' : '') + '</span>' : '') + (z ? '<p class="exq small">' + lxMark(z[0].plain, [z[1]]) + '</p>' : '') + '</div>'; }).join('') + '</div></section>'; });
  return '<div class="page wide">' + h + '</div>';
}
A.f3 = d => { f3All = +d.x; keep(); };

/* The verb machine (data/verbs.js): who, what, when → the right sentence, its picture and its sound */
let VM = { v: 'measure', s: 2, t: 's', f: '+', p: 0 }, vmFor = null;
const vmV = () => EI.VB.find(v => v.b === VM.v), vmT = id => EI.VT.find(t => t.id === (id || VM.t));
const vmSay = (t, o) => EI.vbSay(Object.assign({ v: vmV(), s: EI.VS[VM.s], t: vmT(t), f: VM.f, p: VM.p }, o));
const vmParts = r => r.parts.map((x, i) => (x[1] ? '<span class="p' + x[1] + '">' : '') + esc(x[0]) + (x[1] ? '</span>' : '')).join(' ') + r.end;
function vmHTML(few) {   // few = the tenses of one grammar point; the full page shows all twelve
  const v = vmV(), ts = few ? few.map(vmT) : EI.VT; if (!EI.vbCan(v, vmT(), VM.p)) VM.t = (ts.find(t => EI.vbCan(v, t, VM.p)) || EI.VT[4]).id;
  const r = vmSay(), chip = (k, x, t, on, off) => '<button class="chip' + (on ? ' on' : '') + '" data-a="vm" data-k="' + k + '" data-x="' + x + '"' + (off ? ' disabled' : '') + ' aria-pressed="' + !!on + '">' + t + '</button>';
  const sh1 = t => few ? t.en : { ps: 'simple', pc: 'continuous', pp: 'perfect', ppc: 'perfect continuous', s: 'simple', c: 'continuous', pf: 'perfect', pfc: 'perfect continuous', w: 'will', g: 'be going to', fc: 'continuous', fp: 'perfect' }[t.id];
  const tn = t => chip('t', t.id, sh1(t), VM.t === t.id, !EI.vbCan(v, t, VM.p)), G = { now: 'Present', past: 'Past', next: 'Future' };
  return '<div class="vm" id="vm"><div class="vmout card"><div class="gpic">' + EI.tenseArt(VM.t) + '</div><p class="vms" aria-live="polite">' + vmParts(r) + '</p>' + (r.short !== r.en ? '<p class="muted">People say: <b>' + esc(r.short) + '</b></p>' : '') + '<p class="vi">' + esc(r.vi) + '</p><div class="rowg"><button class="btn" data-a="say" data-t="' + esc(r.short) + '">' + ic('phones') + 'Hear it</button>' + (SR() ? '<button class="btn" data-a="vmHear">' + ic('mic') + 'Say it</button>' : '') + '<button class="btn ghost" data-a="vmAny">Another one</button></div></div>' +
    '<div class="vmin"><div class="vmr"><span class="eyebrow">When</span>' + (few ? '<div class="rowg">' + ts.map(tn).join('') + '</div>' : ['now', 'past', 'next'].map(g => '<div class="vmg"><small class="muted">' + G[g] + '</small><div class="rowg">' + ts.filter(t => t.g === g).map(tn).join('') + '</div></div>').join('')) + '</div>' +
    '<div class="vmr"><span class="eyebrow">Kind of sentence</span><div class="rowg">' + chip('f', '+', 'Yes', VM.f === '+') + chip('f', '-', 'Not', VM.f === '-') + chip('f', '?', 'Question', VM.f === '?') + '</div><div class="rowg">' + chip('p', '0', 'Active', !VM.p) + chip('p', '1', 'Passive', VM.p, !v.ps) + '</div></div>' +
    '<div class="vmr' + (VM.p ? ' off' : '') + '"><span class="eyebrow">Who</span><div class="rowg">' + EI.VS.map((x, i) => chip('s', i, x[0], VM.s === i && !VM.p, VM.p)).join('') + '</div></div>' +
    '<div class="vmr"><label class="eyebrow" for="vmv">What</label><select id="vmv">' + EI.VB.map(x => '<option value="' + x.b + '"' + (x === v ? ' selected' : '') + '>' + esc(x.b + ' ' + x.obj + ' (' + x.past + ', ' + x.pp + ')') + '</option>').join('') + '</select></div></div></div>';
}
function vVerbs() {
  if (vmFor) { vmFor = null; }
  const v = vmV();
  return wide('<div class="ph"><h1>The verb machine</h1><p class="vi">Đổi một thứ mỗi lần và nhìn xem chỗ nào trong câu thay đổi. Màu xanh: trợ động từ và động từ chính.</p></div>' + duo(vmHTML(),
    '<section class="plain"><h2>The same sentence in every tense</h2><p class="vi">Bấm vào một dòng để đưa nó lên máy.</p><div class="vmall">' + EI.VT.map(t => EI.vbCan(v, t, VM.p) ? '<button class="' + (t.id === VM.t ? 'on' : '') + '" data-a="vm" data-k="t" data-x="' + t.id + '" data-top="1"><small>' + t.en + '</small><span>' + vmParts(vmSay(t.id)) + '</span><span class="vi">' + esc(vmSay(t.id).vi) + '</span></button>' : '<div class="off"><small>' + t.en + '</small><span class="muted">' + (VM.p ? 'People rarely use the passive here.' : 'Not used with this verb: the action is too short, or it would mean something else.') + '</span></div>').join('') + '</div></section>', 'vmd'));
}
A.vm = d => { if (d.k === 's') VM.s = +d.x; else if (d.k === 'p') VM.p = +d.x; else VM[d.k] = d.x; EI.audio.stop(); keep(); if (d.top) { const e = $('#vm'); if (e) e.scrollIntoView({ block: 'start', behavior: 'smooth' }); } };
A.vmAny = () => { const pick = a => a[Math.floor(Math.random() * a.length)], G = S.cur.v === 'grammar' && EI.gVerb[S.cur.gid], ts = G ? G.filter(x => typeof x === 'string') : EI.VT.map(t => t.id); let n = 0;
  do { VM.v = pick(EI.VB).b; VM.t = pick(ts); VM.s = pick([0, 1, 2, 3, 4, 5, 6, 7]); VM.f = pick(['+', '+', '-', '?']); } while (!EI.vbCan(vmV(), vmT(), VM.p) && ++n < 60); EI.audio.stop(); keep(); };
A.vmHear = (d, el) => { if (HEAR.on) { try { HEAR.x.stop(); } catch (e) { /* already stopped */ } return; }
  const t = vmSay().short, box = el.closest('.vmout'), lab = x => { el.lastChild.textContent = x; };
  hearOnce(t, () => lab('Listening…'), (said, err) => { if (!box.isConnected) return; lab(said ? 'Say it again' : 'Say it'); const x = box.querySelector('.hrd,.err'); if (x) x.remove(); box.insertAdjacentHTML('beforeend', err ? '<p class="small err" style="color:var(--bad)">' + esc(err) + '</p>' : said ? heardBox(t, said) : ''); }); };
const LMET = { 'present-perfect': ['pp', 'ppp'], 'present-perfect-continuous': ['ppc'], 'past-perfect': ['pf', 'pfp'], 'past-perfect-continuous': ['pfc'], 'past-continuous': ['c', 'cp'], passive: ['sp', 'psp'], 'passive-tenses': ['ppp', 'pfp', 'wp', 'cp', 'pcp'], 'past-modals': ['modp', 'modpp'], 'used-to': ['used'], 'future-in-the-past': ['fip', 'fipp'], 'will-vs-going-to': ['w', 'g'], 'future-continuous-perfect': ['fc', 'fp'] };
// one sentence with this grammar from each of the last stories the learner finished
function gramMet(gid) {
  const out = [], rs = EI.R.filter(r => EI.lessonDone(r.id) && r.gs.includes(gid)).sort((a, b) => EI.dayOf(b.id) - EI.dayOf(a.id)).slice(0, 5);
  rs.forEach(r => { for (const [id, ph] of r.grammar) if (id === gid) { const o = r.S.find(o => o.plain.toLowerCase().includes(ph.toLowerCase())); if (o) { const i = o.plain.toLowerCase().indexOf(ph.toLowerCase()); out.push({ r, o, ph: o.plain.slice(i, i + ph.length) }); break; } } });
  const ids = LMET[gid]; if (ids) rs.forEach(r => { let c = 0; r.S.forEach(o => { if (c > 1 || out.length > 11 || out.some(x => x.o === o) || o.plain.length > 130) return; const v = EI.verbs(o.plain).find(v => ids.includes(v.id + (v.pass ? 'p' : ''))); if (v) { c++; out.push({ r, o, ph: v.t }); } }); });
  return out;
}
function vGram(g) {
  const st = S.gram[g.id] || { i: 0 };
  let h = '<div class="ph"><p class="eyebrow meta">' + meta(lvTab(g.level), 'Grammar') + '</p><h1>' + esc(g.title) + '</h1><p class="muted">' + esc(g.vi) + '</p></div>'; const vg = EI.gVerb[g.id];
  const gh = h; h = gFigs(g);
  h += '<section class="plain"><h2>When to use it</h2><ul class="steps">' + g.use.map(u => '<li class="vi">' + esc(u) + '</li>').join('') + '</ul></section>';
  h += '<section class="plain"><h2>Form</h2><div class="scrollx"><table class="gtable">' + g.forms.map(f => '<tr><th>' + esc(f[0]) + '</th><td><span class="formula">' + esc(f[1]) + '</span><br>' + esc(f[2]) + '<br><span class="vi">' + esc(f[3]) + '</span></td></tr>').join('') + '</table></div></section>';
  const g1 = h; h = '<section class="plain"><h2>Examples</h2><ul class="exl">' + g.ex.map(x => '<li>' + esc(x[0]) + '<span>' + esc(x[1]) + (x[2] && EI.rById(x[2]) ? ' · from “' + esc(EI.rById(x[2]).title) + '”' : '') + '</span></li>').join('') + '</ul></section>';
  const met = gramMet(g.id);
  if (met.length) h += '<section class="plain" id="gmet"><h2>In stories you have read</h2>' + met.map(x => '<div class="met"><p class="exq">' + mark(x.o.plain, x.ph) + ' <button class="btn icon ghost" data-a="say" data-t="' + esc(x.o.plain) + '" aria-label="Hear the sentence">' + ic('phones') + '</button></p><p class="vi small">' + esc(x.o.vi) + '</p><a href="#" class="small" data-a="openR" data-id="' + x.r.id + '">' + esc(x.r.title) + '</a></div>').join('') + '</section>';
  h += '<section class="plain"><h2>Common mistakes</h2><p class="vi">Lỗi người Việt hay mắc:</p>' + g.errors.map(e => '<div class="err"><s>' + esc(e[0]) + '</s><b>' + esc(e[1]) + '</b><span class="vi">' + esc(e[2]) + '</span></div>').join('') + '</section>';
  h = gh + duo(g1, h);
  if (vg) { if (vmFor !== g.id) { vmFor = g.id; VM.t = vg[0]; VM.f = '+'; VM.p = vg[2] || 0; if (!EI.vbCan(vmV(), vmT(), VM.p)) VM.v = 'measure'; }
    h += '<section class="plain" id="gvm"><h2>Try it with other verbs</h2>' + vmHTML(vg.filter(x => typeof x === 'string')) + '<div><button class="btn ghost small" data-a="go" data-v="verbs">See all twelve tenses</button></div></section>'; }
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
  return wide(h + '</section>');
}
A.gAgain = d => { const o = S.gram[d.id] || {}; S.gram[d.id] = o.done ? { i: 0, done: o.done } : { i: 0 }; runs.clear(); EI.save(); render(); const e = document.getElementById('gprac'); if (e) e.scrollIntoView({ block: 'start' }); };
/* what an answered question needs to be shown again exactly as it was (the choice, the order, the feedback) */
const SNAP = ['res', 'pick', 'val', 'sel', 'pool', 'ord', 'right', 'fill', 'title', 'ansText', 'noteText', 'shown', 'hint'];
const snapRun = r => { const o = {}; SNAP.forEach(k => { if (r[k] != null && r[k] !== '') o[k] = r[k]; }); return JSON.parse(JSON.stringify(o)); };

/* ================= Reading ================= */
// the list beside an open story: the other stories of the same level and pass, or of the trail it was opened from
function lReading() {
  const c = S.cur, r = EI.rById(c.rid), t = c.tr && EI.tById(c.tr);
  const li = x => { const L = S.lessons[x.id];
    return '<button class="li' + (c.rid === x.id ? ' on' : '') + '" data-a="openR" data-id="' + x.id + '"><span class="t">' + esc(x.title) + '</span><span class="m">' + flm(x) + '<span>' + EI.TOPICS[x.topic] + '</span>' + '<span>' + esc(x.era) + '</span>' + (S.scores[x.id] ? '<span class="chip score">' + S.scores[x.id].last + '%</span>' : '') + (L && (L.doneDay || L.rd || L.stage !== 'predict') ? '<span class="chip">' + (EI.oldTelling(x) ? 'done ✓ · new telling' : L.doneDay ? 'done ✓' : L.rd ? 'read ✓' : 'in progress') + '</span>' : EI.skipped(x.id) ? '<span class="chip">known story</span>' : '') + '</span></button>'; };
  if (t) return '<button class="btn ghost small up" data-a="trail" data-id="' + t.id + '">' + ic('back') + esc(t.title) + '</button>' + t.S.map(x => trailRow(t, x, c.rid)).join('');
  return '<button class="btn ghost small up" data-a="back">' + ic('back') + 'All stories</button><p class="eyebrow">' + r.level + ' · Pass ' + r.pass + '</p>' + EI.R.filter(x => x.level === r.level && x.pass === r.pass).map(li).join('');
}
/* ================= Reading: all stories (covers and filters), trails, story map ================= */
const LIB0 = { lv: '', tp: '', st: '', ps: '', fm: '', jb: '', q: '' }, LIBN = 48; let libN = LIBN, libTop = 0;
const lib = () => S.settings.lib || (S.settings.lib = Object.assign({}, LIB0));
const libOn = f => !!(f.lv || f.tp || f.st || f.ps || f.fm || f.jb || f.q);
function libFind() {
  const f = lib(), F = f.q.trim() && EI.finder(f.q.trim());
  return EI.R.filter(r => (!f.lv || r.level === f.lv) && (!f.ps || r.pass === +f.ps) && (!f.tp || r.topic === f.tp) && (!f.fm || EI.FILMS.includes(r.id)) && (!f.jb || r.job) && (!f.st || { new: !trailState(r), now: trailState(r) === 'now', done: trailState(r) === 'done' }[f.st]) && (!F || F.story(r)));
}
function libGrid() {
  const rs = libFind();
  return '<p class="small muted" id="libc">' + rs.length + (rs.length === 1 ? ' story' : ' stories') + (libOn(lib()) ? ' · <button class="btn ghost small" data-a="libClear">Clear filters</button>' : '') + '</p>' + (rs.length ? '<div class="covs">' + rs.slice(0, libN).map(r => cover(r)).join('') + '</div>' + (rs.length > libN ? '<div class="more"><button class="btn" data-a="libMore">Show more (' + (rs.length - libN) + ')</button></div>' : '') : '<p class="vi">Không có chuyện nào khớp. Thử bỏ bớt một bộ lọc.</p>');
}
const TABS = [['stories', 'Stories'], ['trails', 'Trails'], ['map', 'Map'], ['time', 'Time']];
function vLibrary() {
  const c = S.cur, tab = c.tab || 'stories', f = lib();
  let h = '<div class="ph"><h1>Reading</h1></div><div class="ltabs" role="tablist">' + TABS.map(x => '<button role="tab" aria-selected="' + (tab === x[0]) + '" class="' + (tab === x[0] ? 'on' : '') + '" data-a="libTab" data-t="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
  if (tab === 'trails') h += '<p class="vi">' + TRAILVI + '</p><div class="trs">' + EI.T.map((t, i) => [t, i, EI.trailDone(t) && EI.trailDone(t) < t.S.length ? 0 : EI.trailDone(t) ? 2 : 1]).sort((a, b) => a[2] - b[2] || a[1] - b[1]).map(([t]) => { const n = EI.trailDone(t), a = (S.trail || {})[t.id], ps = t.S.slice().sort((x, y) => EI.lessonDone(y[0]) - EI.lessonDone(x[0])).slice(0, 4);
    return '<button class="trc" data-a="trail" data-id="' + t.id + '"><span class="tps">' + ps.map(x => thumb(EI.rById(x[0]))).join('') + '</span><span class="ct"><b>' + esc(t.title) + '</b><span class="tq">' + esc(t.q) + '</span><span class="vi">' + esc(t.qvi) + '</span><small><i class="tbar"><i style="width:' + Math.round(n / t.S.length * 100) + '%"></i></i>' + n + ' / ' + t.S.length + (a ? ' · answered ✓' : n >= EI.TRAIL_OPEN ? ' · question open' : '') + '</small></span></button>'; }).join('') + '</div>';
  else if (tab === 'map') h += mapHTML();
  else if (tab === 'time') h += timeHTML();
  else {
    const chip = (k, v, t) => '<button class="chip' + (String(f[k]) === String(v) ? ' on' : '') + '" data-a="libSet" data-k="' + k + '" data-v="' + v + '">' + t + '</button>';
    if (!libOn(f)) {
      const now = EI.R.filter(r => trailState(r) === 'now').slice(0, 6), nx = EI.nextReadings().filter(r => !now.includes(r)).slice(0, 8);
      h += shelf('For you', now.concat(nx).slice(0, 10));
      h += '<button class="card omin" data-a="mini">' + ic('reading') + '<span><b>Half-minute reads</b><small class="vi">Lướt từng chuyện trong sáu câu dễ, hay thì mở đọc cả bài</small></span></button>';
      const nd = EI.R.filter(r => EI.lessonDone(r.id)).length;
      if (nd >= 3) h += '<button class="card omin" data-a="listenTell">' + ic('phones') + '<span><b>One-minute stories</b><small class="vi">Nghe lại ' + nd + ' chuyện đã đọc, mỗi chuyện nửa phút, tiếng Anh dễ</small></span></button>';
    }
    h += '<section class="shelf"><h2>All stories</h2><div class="flt"><label class="fq">' + ic('search') + '<input type="search" id="lq" placeholder="Search a story, English or tiếng Việt" value="' + esc(f.q) + '" autocomplete="off" aria-label="Search stories"></label><div class="rowg">' + LV.filter(l => EI.R.some(r => r.level === l)).map(l => chip('lv', l, l)).join('') + '<i class="sep"></i>' + chip('st', 'new', 'Not read') + chip('st', 'done', 'Read') + (EI.inlined ? '' : chip('fm', '1', ic('film') + 'With a film')) + chip('jb', '1', 'At work') + '<i class="sep"></i><button class="chip" data-a="dice">' + ic('dice') + 'Surprise me</button></div>' +
      '<div class="rowg"><select id="ltp" aria-label="Topic"><option value="">All topics</option>' + Object.keys(EI.TOPICS).map(k => '<option value="' + k + '"' + (f.tp === k ? ' selected' : '') + '>' + EI.TOPICS[k] + '</option>').join('') + '</select><select id="lps" aria-label="Pass"><option value="">All passes</option>' + [['1', 'Pass 1: new words'], ['2', 'Pass 2: words again'], ['3', 'Pass 3: long stories']].map(x => '<option value="' + x[0] + '"' + (String(f.ps) === x[0] ? ' selected' : '') + '>' + x[1] + '</option>').join('') + '</select></div></div><div id="libg">' + libGrid() + '</div></section>';
  }
  return '<div class="page wide">' + h + '</div>';
}
function afterLib() {
  const m = $('#main'); if (!m) return; const k = (S.cur.tab || 'stories') + (S.cur.tid || '');
  m.onscroll = () => { if (!S.cur.rid) libPos[k] = m.scrollTop; };
}
const libPos = {};
A.libTab = d => go({ v: 'reading', tab: d.t });
A.libSet = d => { const f = lib(); f[d.k] = String(f[d.k]) === d.v ? '' : d.v; libN = LIBN; EI.save(); keep(); };
A.libClear = () => { S.settings.lib = Object.assign({}, LIB0); libN = LIBN; EI.save(); keep(); };
A.libMore = () => { libN += LIBN * 2; $('#libg').innerHTML = libGrid(); };
A.dice = () => {   // a random unread story of the learner's level (the level of the next story, or the one chosen in the filter)
  const f = lib(), nx = EI.nextReading(), lv = (S.cur.v === 'reading' && f.lv) || (nx && nx.level) || 'A2', here = S.cur.v === 'reading' && libOn(f) ? libFind() : EI.R.filter(r => r.level === lv);
  const xs = here.filter(r => !trailState(r)); if (!xs.length) { toast('Không còn chuyện nào chưa đọc ở đây.'); return; } A.openR({ id: xs[Math.floor(Math.random() * xs.length)].id });
};
/* ----- story map ----- */
const REG = { world: ['World', 0, 0, 1000, 497], eu: ['Europe', 455, 112, 125, 84], na: ['North America', 130, 105, 215, 145], as: ['Asia', 690, 140, 235, 158], af: ['Africa & Middle East', 440, 190, 200, 135], sa: ['South America', 215, 235, 190, 128], oc: ['Australia & Pacific', 790, 265, 210, 141] };
const AGES = [['', 'All times'], ['-9999,1500', 'before 1500'], ['1500,1800', '1500–1799'], ['1800,1900', '1800s'], ['1900,1950', '1900–1949'], ['1950,2000', '1950–1999'], ['2000,2100', 'since 2000']];
const MP = { box: REG.world.slice(1), age: '', pl: null };
const mapIds = p => { const a = MP.age && MP.age.split(',').map(Number); return p.ids.filter(id => { const r = EI.rById(id); return !a || (r.year != null && r.year >= a[0] && r.year < a[1]); }); };
// Pins that would cover each other are drawn as one; tapping such a group moves closer, or opens its stories when it is small or cannot be split.
function pinGroups() {
  const u = MP.box[2] / (innerWidth < 600 ? 480 : 1000), out = [];
  EI.PL.filter(p => p.la != null).map(p => ({ p, ids: mapIds(p), at: EI.xy(p) })).filter(x => x.ids.length).sort((a, b) => b.ids.length - a.ids.length).forEach(x => {
    const g = out.find(o => Math.hypot(o.at[0] - x.at[0], o.at[1] - x.at[1]) < o.r + 5 * u);
    if (!g) { out.push({ at: x.at, ps: [x], n: x.ids.length }); out[out.length - 1].r = rad(x.ids.length) * u; } else { g.ps.push(x); g.n += x.ids.length; g.r = rad(g.n) * u; } });
  // a group grows while it collects pins and can reach another one: join those, too
  for (let again = true; again;) { again = false; out.sort((a, b) => b.n - a.n);
    for (let i = 0; i < out.length && !again; i++) for (let j = i + 1; j < out.length; j++) { const g = out[i], o = out[j]; if (Math.hypot(g.at[0] - o.at[0], g.at[1] - o.at[1]) < Math.max(g.r, o.r) + u) { g.ps.push(...o.ps); g.n += o.n; g.r = rad(g.n) * u; out.splice(j, 1); again = true; break; } } }
  return { u, out };
}
const rad = n => 6 + Math.min(16, Math.sqrt(n - 1) * 3);
function mapHTML() {
  const { u, out } = pinGroups(), [bx, by, bw, bh] = MP.box, whole = bw >= 999;
  const pins = out.map(g => { const ids = g.ps.flatMap(x => x.ids), n = ids.length, d = ids.filter(EI.lessonDone).length;
    return '<g class="pin' + (d === n ? ' all' : d ? ' some' : '') + (g.ps.some(x => x.p.name === MP.pl) ? ' on' : '') + '" tabindex="0" role="button" transform="translate(' + g.at[0].toFixed(2) + ' ' + g.at[1].toFixed(2) + ')"><circle r="' + g.r.toFixed(2) + '" stroke-width="' + (1.8 * u).toFixed(2) + '"/>' + (n > 1 ? '<text y="' + (4 * u).toFixed(2) + '" font-size="' + (11.5 * u).toFixed(2) + '">' + n + '</text>' : '') + '<title>' + esc(g.ps.length === 1 ? g.ps[0].p.name : g.ps[0].p.name + ' and ' + (g.ps.length - 1) + ' more') + '</title></g>'; }).join('');
  const off = EI.PL.filter(p => p.la == null && mapIds(p).length), pl = EI.PL.find(p => p.name === MP.pl), ids = pl ? mapIds(pl) : MP.grp ? EI.PL.filter(p => MP.grp.includes(p.name)).flatMap(mapIds) : [], ttl = pl ? (pl.la == null ? { space: 'In space', everywhere: 'Everywhere' }[pl.name] : pl.name) : MP.grp ? MP.grp[0] + ' and nearby' : '';
  return '<div class="mapg"><div class="mapa"><p class="vi">Mỗi chấm là nơi chuyện xảy ra; số là số chuyện, chấm đặc là đã đọc hết. Bấm vào chấm để lại gần hoặc mở chuyện.</p><div class="rowg mapr">' + Object.keys(REG).map(k => '<button class="chip' + (String(MP.box) === String(REG[k].slice(1)) ? ' on' : '') + '" data-a="mapR" data-k="' + k + '">' + REG[k][0] + '</button>').join('') + '</div>' +
    '<div class="mapw"><svg id="map" viewBox="' + MP.box.join(' ') + '" role="group" aria-label="Map of the stories"><path class="land" transform="scale(.1)" d="' + EI.MAP.land + '"/>' + pins + '</svg>' + (whole ? '' : '<button class="btn small mzo" data-a="mapR" data-k="world">' + ic('zoom') + 'Whole world</button>') + '</div>' +
    '<div class="rowg mapr ages">' + AGES.map(x => '<button class="chip' + (MP.age === x[0] ? ' on' : '') + '" data-a="mapA" data-k="' + x[0] + '">' + x[1] + '</button>').join('') + '</div></div>' +
    '<section class="shelf" id="mapp">' + (ids.length ? '<h2>' + esc(ttl) + ' <span class="muted small num">' + ids.length + (ids.length > 1 ? ' stories' : ' story') + '</span></h2><div class="covs">' + ids.map(id => EI.rById(id)).sort((a, b) => (a.year || 0) - (b.year || 0)).map(r => cover(r)).join('') + '</div>' : '') + '</section>' +
    (off.length ? '<div class="rowg"><span class="small muted">Not on the map:</span>' + off.map(p => '<button class="chip' + (MP.pl === p.name ? ' on' : '') + '" data-a="mapP" data-k="' + p.name + '">' + (p.name === 'space' ? 'In space' : 'Everywhere') + ' · ' + mapIds(p).length + '</button>').join('') + '</div>' : '') + '</div>';
}
A.mapR = d => { MP.box = REG[d.k].slice(1); MP.pl = MP.grp = null; keep(); };
A.mapA = d => { MP.age = d.k; keep(); };
A.mapP = d => { MP.pl = d.k || null; MP.grp = d.grp || null; keep(); const x = $('#mapp'); if (x) x.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
document.addEventListener('click', e => {   // the pin nearest to the tap, so small pins are easy to hit
  const sv = e.target.closest && e.target.closest('#map'); if (!sv) return;
  const b = sv.getBoundingClientRect(), k = MP.box[2] / b.width, x = MP.box[0] + (e.clientX - b.left) * k, y = MP.box[1] + (e.clientY - b.top) * k; let best = null, bd = 24 * k;
  pinGroups().out.forEach(g => { const d = Math.max(0, Math.hypot(g.at[0] - x, g.at[1] - y) - g.r); if (d < bd) { bd = d; best = g; } });
  if (!best) return; if (best.ps.length === 1) { A.mapP({ k: best.ps[0].p.name }); return; }
  const xs = best.ps.map(q => q.at[0]), ys = best.ps.map(q => q.at[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const w = Math.max(14, 1.5 * Math.max(Math.max(...xs) - Math.min(...xs), 1.5 * (Math.max(...ys) - Math.min(...ys))));
  if (best.n <= 6 || w >= MP.box[2] * 0.85) { A.mapP({ grp: best.ps.map(q => q.p.name) }); return; }
  MP.box = [Math.max(0, Math.min(1000 - w, cx - w / 2)), Math.max(0, Math.min(497 - w * 0.67, cy - w * 0.335)), w, w * 0.67].map(n => +n.toFixed(2)); MP.pl = MP.grp = null; keep();
});
/* ================= Half-minute reads: one story after another in six easy sentences, to taste before choosing ================= */
let mnL = null, mnN = 0, mnO = null;
function mnList() {   // stories not tasted and not read come first; neighbors have different topics
  const seen = S.mini || (S.mini = {}), rnd = EI.R.filter(r => !EI.lessonDone(r.id)).map(r => [seen[r.id] ? 1 : 0, Math.random(), r]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]), out = [];
  while (rnd.length) { const t = out.length ? out[out.length - 1].topic : '', k = rnd.slice(0, 12).findIndex(r => r.topic !== t); out.push(rnd.splice(Math.max(0, k), 1)[0]); }
  return out.map(r => r.id);
}
function mnBody(r) {
  const T = EI.ms(r).tell; return '<ol class="tell ml" data-r="' + r.id + '">' + T.map((o, i) => '<li data-i="' + i + '"><button data-a="tellPlay" data-id="' + r.id + '" data-i="' + i + '" data-one="1">' + esc(o.plain) + '</button>' + (S.settings.tellvi ? '<span class="vi">' + esc(o.vi) + '</span>' : '') + '</li>').join('') + '</ol>';
}
const mnCard = (id, i) => { const r = EI.rById(id), has = EI.has(id); return '<article class="mc" data-mn="' + id + '" data-i="' + i + '">' + big(r) + '<div class="mct"><p class="eyebrow meta">' + meta(lvTab(r.level), esc(r.region), r.year ? String(yearOf(r.year)) : '') + '</p><h2>' + esc(r.title) + '</h2><div class="mnb">' + (has ? mnBody(r) : '<p class="vi">Loading…</p>') + '</div><div class="rowg"><button class="btn" data-a="tellPlay" data-id="' + id + '">' + ic('play') + 'Listen</button><button class="chip' + (S.settings.tellvi ? ' on' : '') + '" data-a="mnVi">Tiếng Việt</button><span class="grow"></span><button class="btn ghost" data-a="mnNext" data-i="' + i + '" aria-label="Next story">Next</button></div><button class="btn primary mno" data-a="openR" data-id="' + id + '">Read the whole story</button></div></article>'; };
function vMini() {
  if (!mnL || !mnL.length) { mnL = mnList(); mnN = 0; } if (!mnN) mnN = 4;
  return '<div class="page mini"><div class="ph"><h1>Half-minute reads</h1><p class="vi">Mỗi chuyện sáu câu dễ. Bấm vào câu để nghe. Chuyện nào hay thì đọc cả bài.</p></div>' + mnL.slice(0, mnN).map(mnCard).join('') + '<div class="mnend" id="mnend"></div></div>';
}
function paintMini() {   // more cards when the end comes near; the text of a card arrives with its part; a card that stayed on the screen counts as tasted
  if (mnO) mnO.disconnect(); if (S.cur.v !== 'mini' || !('IntersectionObserver' in window)) return; const tm = new Map();
  const fill = c => { const id = c.dataset.mn; if (EI.has(id)) return; partOf(id).then(() => { const b = c.isConnected && c.querySelector('.mnb'); if (b) b.innerHTML = mnBody(EI.rById(id)); }, () => { const b = c.querySelector('.mnb'); if (b) b.innerHTML = '<p class="vi">Không tải được. Kiểm tra mạng rồi thử lại.</p>'; }); };
  mnO = new IntersectionObserver(es => es.forEach(e => {
    if (e.target.id === 'mnend') { if (e.isIntersecting && mnN < mnL.length) { const k = mnN; mnN = Math.min(mnL.length, mnN + 4); e.target.insertAdjacentHTML('beforebegin', mnL.slice(k, mnN).map((id, i) => mnCard(id, k + i)).join('')); document.querySelectorAll('.mc').forEach(c => { if (+c.dataset.i >= k) { fill(c); mnO.observe(c); } }); } return; }
    const id = e.target.dataset.mn; clearTimeout(tm.get(id)); if (e.isIntersecting) tm.set(id, setTimeout(() => { if (!S.mini[id]) { S.mini[id] = EI.today(); EI.save(); } }, 2500));
  }), { root: $('#main'), rootMargin: '0px 0px 30% 0px', threshold: .3 });
  document.querySelectorAll('.mc').forEach(c => { fill(c); mnO.observe(c); }); mnO.observe($('#mnend'));
}
A.mini = () => { mnL = null; mnN = 0; go({ v: 'mini' }); };
A.mnNext = d => { EI.audio.stop(); const x = document.querySelector('.mc[data-i="' + (+d.i + 1) + '"]') || $('#mnend'); if (x) x.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
A.mnVi = () => { S.settings.tellvi = S.settings.tellvi ? 0 : 1; EI.save(); keep(); };
/* ================= Time: the stories in the order of history ================= */
const ERAS = [[-9999, 999, 'Before 1000', 'Mũi tên đồng, đồng hồ nước, những thứ xưa nhất trên trang này.'], [1000, 1499, '1000–1499', 'Trung cổ: tu viện, lâu đài, sách chép tay.'], [1500, 1699, '1500–1699', 'Máy in đã có; thư từ, kính hiển vi, những chuyến đi biển dài.'], [1700, 1799, '1700–1799', 'Khí cầu, máy hơi nước, những cuộc cách mạng.'], [1800, 1849, '1800–1849', 'Đường sắt, nhiếp ảnh, những bức điện tín đầu tiên.'], [1850, 1879, '1850–1879', 'Cáp dưới biển, thép, thành phố lớn lên rất nhanh.'], [1880, 1899, '1880–1899', 'Đèn điện, xe đạp, điện thoại.'], [1900, 1919, '1900–1919', 'Máy bay, vô tuyến, chiến tranh thứ nhất.'], [1920, 1938, '1920–1938', 'Radio trong phòng khách, khủng hoảng kinh tế.'], [1939, 1949, '1939–1949', 'Chiến tranh thứ hai và những năm ngay sau đó.'], [1950, 1959, '1950s', 'Ti vi, nhựa, tủ lạnh ở khắp nơi.'], [1960, 1969, '1960s', 'Cuộc đua lên Mặt Trăng.'], [1970, 1979, '1970s', 'Máy tính cá nhân và mã vạch đầu tiên.'], [1980, 1989, '1980s', 'Tàu con thoi, máy nghe nhạc bỏ túi, bức tường Berlin đổ.'], [1990, 1999, '1990s', 'Internet vào nhà.'], [2000, 2009, '2000s', 'Điện thoại thông minh, kính thiên văn khổng lồ.'], [2010, 2100, '2010 to now', 'Những chuyện còn đang tiếp diễn.']];
const timed = () => EI.R.filter(r => r.year).sort((a, b) => a.year - b.year);
const yearOf = y => y < 0 ? -y + ' BC' : String(y);
function timeHTML() {
  const R = timed(), G = ERAS.map(e => R.filter(r => r.year >= e[0] && r.year <= e[1])), mx = Math.max(...G.map(g => g.length));
  let k = S.cur.era; if (k == null) { const L = R.filter(r => EI.lessonDone(r.id)).sort((a, b) => EI.dayOf(b.id) - EI.dayOf(a.id))[0]; k = L ? ERAS.findIndex(e => L.year >= e[0] && L.year <= e[1]) : 1; } k = +k;
  let last = null;
  return '<p class="vi">Mọi chuyện, theo thứ tự lịch sử. Mỗi cột là một thời kỳ; phần đậm là số chuyện đã đọc.</p><div class="tmb" role="group" aria-label="Periods">' + ERAS.map((e, i) => { const n = G[i].length, d = G[i].filter(r => EI.lessonDone(r.id)).length; return '<button class="' + (i === k ? 'on' : '') + '" data-a="era" data-k="' + i + '" aria-label="' + e[2] + ': ' + n + ' stories, ' + d + ' read" title="' + e[2] + '"><span class="tmc" style="height:' + Math.round(8 + n / mx * 72) + 'px"><i style="height:' + Math.round(d / n * 100) + '%"></i></span><small>' + e[2].replace(/–.*| to now|s$/g, '').replace('Before 1000', '…') + '</small></button>'; }).join('') + '</div>' +
    '<div class="tmh"><button class="btn icon ghost" data-a="era" data-k="' + (k - 1) + '"' + (k ? '' : ' disabled') + ' aria-label="Earlier">' + ic('back') + '</button><div><h2>' + ERAS[k][2] + '</h2><p class="vi">' + ERAS[k][3] + '</p></div><button class="btn icon ghost" data-a="era" data-k="' + (k + 1) + '"' + (k < ERAS.length - 1 ? '' : ' disabled') + ' aria-label="Later">' + ic('fwd') + '</button></div>' +
    '<ol class="tml">' + G[k].map(r => { const st = trailState(r), y = yearOf(r.year), same = y === last; last = y; return '<li class="' + (st || '') + '"><span class="tmy num">' + (same ? '' : y) + '</span><button data-a="openR" data-id="' + r.id + '"><span class="tmp">' + thumb(r) + flm(r) + '</span><span class="ct"><b>' + esc(r.title) + '</b><small>' + esc(r.region) + ' · ' + r.level + (st === 'done' ? ' · read ✓' : st === 'now' ? ' · reading' : '') + '</small></span></button></li>'; }).join('') + '</ol>';
}
A.era = d => { S.cur.era = +d.k; keep(); };
/* the years of one story on a line, with the sentence that says what happened */
const YR = /\b(1[0-9]{3}|20[0-2][0-9])\b(?!s\b|[,.]\d|\s+(?:people|men|women|meters|kilos|dollars|miles|years|feet|pounds|tons|workers|kilometers|times|words|of|copies|degrees|euros|soldiers|children|houses|grams|liters|volts|cars|bottles|letters|students|stories|parts|hours|minutes)\b)/;
function storyTime(r) {
  const Y = {}; r.S.forEach(o => { const m = o.plain.match(YR); if (m && !Y[m[1]] && o.plain.length < 200) Y[m[1]] = o; });
  const ys = Object.keys(Y).map(Number).sort((a, b) => a - b); if (ys.length < 4) return '';
  const a = ys[0], span = Math.max(1, ys[ys.length - 1] - a), x = y => (4 + (y - a) / span * 92).toFixed(1);
  return '<details class="card stm" id="stm"><summary><h2>The story in time</h2><span class="small muted">' + ys.length + ' years</span><span class="stl" aria-hidden="true"><span></span>' + ys.map(y => '<i style="left:' + x(y) + '%"></i>').join('') + '<small style="left:4%">' + ys[0] + '</small><small class="e" style="right:4%">' + ys[ys.length - 1] + '</small></span></summary><ol>' + ys.map(y => '<li><b class="num">' + y + '</b><span><span class="exq">' + esc(Y[y].plain) + '</span> ' + hearB(Y[y].plain) + '<br><span class="vi small">' + esc(Y[y].vi) + '</span></span></li>').join('') + '</ol></details>';
}
/* ================= Story trails: one question, stories from different levels and centuries ================= */
const TRAILVI = 'Mỗi mạch chuyện đi quanh một câu hỏi, qua nhiều thế kỷ, từ bài dễ tới bài khó. Đọc xong ba chuyện bất kỳ trong mạch thì câu hỏi lớn mở ra để bạn trả lời bằng tiếng Anh.';
const trailState = r => EI.lessonDone(r.id) ? 'done' : EI.skipped(r.id) ? 'known' : S.lessons[r.id] && S.lessons[r.id].stage !== 'predict' ? 'now' : '';
function trailRow(t, x, rid) {
  const r = EI.rById(x[0]), st = trailState(r);
  return '<button class="li' + (rid === r.id ? ' on' : '') + '" data-a="openR" data-id="' + r.id + '" data-tr="' + t.id + '"><span class="t">' + esc(r.title) + '</span><span class="m">' + flm(r) + '<span>' + r.level + '</span><span>' + esc(r.era) + '</span>' + (st ? '<span class="chip">' + { done: 'done ✓', known: 'known story', now: 'in progress' }[st] + '</span>' : '') + '</span></button>';
}
function vTrail(t) {
  const n = EI.trailDone(t), left = EI.TRAIL_OPEN - n, nx = EI.trailNext(t), ans = (S.trail || {})[t.id], rd = t.S.filter(x => EI.lessonDone(x[0])).map(x => EI.rById(x[0]));
  let h = '<button class="btn ghost small up" data-a="libTab" data-t="trails">' + ic('back') + 'All trails</button><div class="ph"><p class="eyebrow">Story trail · ' + n + ' of ' + t.S.length + ' stories read</p><h1>' + esc(t.title) + '</h1></div>'; const th = h; h = '<div class="tgrid"><div class="tga"><blockquote class="bigq">' + esc(t.q) + '<small>' + esc(t.qvi) + '</small></blockquote><p class="vi">' + esc(t.intro) + '</p>';
  h += '<div class="rowg">' + (nx ? '<button class="btn primary" data-a="openR" data-id="' + nx.id + '" data-tr="' + t.id + '">' + (n || trailState(nx) ? 'Continue' : 'Start') + ': ' + esc(nx.title) + '</button>' : '') + (rd.length && rd.every(EI.radio.can) ? '<button class="btn" data-a="listen" data-tr="' + t.id + '">' + ic('phones') + 'Listen (' + rd.length + ')</button>' : '') + '</div>';
  h += '</div><ol class="trail">' + t.S.map(x => { const r = EI.rById(x[0]), st = trailState(r);
    return '<li class="' + st + (nx === r ? ' next' : '') + '"><button class="li" data-a="openR" data-id="' + r.id + '" data-tr="' + t.id + '"><span class="tmp">' + thumb(r) + flm(r) + '</span><span class="m">' + lvTab(r.level) + '<span>' + esc(r.era) + '</span>' + (st === 'known' ? '<span>known story</span>' : st === 'now' ? '<span>in progress</span>' : '') + '</span><span class="t">' + esc(r.title) + '</span><span class="vi">' + esc(x[1]) + '</span></button></li>'; }).join('') + '</ol>';
  h += '<section class="card" id="bigq"><h2>Your answer to the big question</h2>';
  if (left > 0 && !ans) h += '<p class="vi">Đọc thêm ' + left + ' chuyện trong mạch này để mở câu hỏi. Khi đó bạn sẽ có đủ ví dụ để so sánh, thay vì chỉ nêu ý kiến.</p>';
  else {
    const d = trDraft[t.id] || {}, text = d.text != null ? d.text : ans ? ans.t : '';
    h += '<p>' + esc(t.q) + '</p><p class="vi">Viết 4–6 câu tiếng Anh, dùng ít nhất hai chuyện bạn đã đọc làm ví dụ. Không chấm điểm, sửa lại lúc nào cũng được.</p><p class="small muted">Stories you can use:</p><div class="rowg">' + rd.map(r => '<span class="chip">' + esc(r.title) + '</span>').join('') + '</div>' +
      '<p class="small muted">Tap a beginning to use it:</p><div class="rowg">' + t.start.map((x, i) => '<button class="btn small startb" data-a="trStart" data-i="' + i + '">' + esc(x) + '</button>').join('') + '</div>' +
      '<textarea id="trw" rows="7" aria-label="Your answer" placeholder="I think that …">' + esc(text) + '</textarea>' + ckBtn('trw') +
      '<div class="rowg"><button class="btn primary" data-a="trSave">Save my answer</button><button class="btn" data-a="trCopy">Copy for correction</button><button class="btn ghost" data-a="trModel">' + (d.model ? 'Hide' : 'Compare with') + ' a model</button></div>' + (ans ? '<p class="small muted">Saved ' + EI.fmtDay(ans.d) + '</p>' : '') +
      (d.model ? '<div class="fb"><p class="small muted">One possible answer (not graded)</p><blockquote>' + esc(t.model) + '</blockquote><div><button class="btn small" data-a="say" data-t="' + esc(t.model) + '">' + ic('phones') + 'Hear it</button></div></div>' : '');
  }
  return wide(th + h + '</section></div>');
}
const trDraft = {};   // text typed but not saved yet, while the page is open
const trKeep = () => { const id = S.cur.tid, x = $('#trw'); if (id && x) (trDraft[id] = trDraft[id] || {}).text = x.value; return EI.tById(id); };
A.trail = d => go({ v: 'reading', tab: 'trails', tid: d.id });
A.trStart = d => { const t = trKeep(), x = $('#trw'), add = t.start[+d.i].replace(/\s*…\s*$/, ' '); x.value = (x.value.trim() ? x.value.trim() + ' ' : '') + add; trKeep(); x.focus(); x.setSelectionRange(x.value.length, x.value.length); };
A.trModel = () => { const t = trKeep(), d = trDraft[t.id]; d.model = !d.model; keep(); };
A.trSave = () => { const t = trKeep(), x = trDraft[t.id].text.trim(); if (!x) { toast('Write a few sentences first.'); return; } (S.trail || (S.trail = {}))[t.id] = { t: x, d: EI.today(), at: Date.now() }; delete trDraft[t.id].text; EI.save(); keep(); toast('Saved.'); };
A.trCopy = () => { const t = trKeep(), x = trDraft[t.id].text.trim(); if (!x) { toast('Write a few sentences first.'); return; }
  copyFix('Tôi vừa đọc một nhóm chuyện và trả lời câu hỏi “' + t.q + '” bằng đoạn dưới đây.', 'A2–B1', x); };

/* ================= Listen to a trail: its finished stories, one after another, also with the screen locked ================= */
function vListen() {
  const X = EI.radio, q = X.q, t = EI.tById(S.cur.tr);
  const mt = X.mode === 'tell' && S.cur.m === 'tell';
  let h = mt ? '<button class="btn ghost small up" data-a="libTab" data-t="stories">' + ic('back') + 'All stories</button><div class="ph"><p class="eyebrow">Listen again</p><h1>One-minute stories</h1></div>' : '<div class="ph"><p class="eyebrow">Listen to the trail</p><h1>' + esc(t.title) + '</h1></div>';
  if (!q.length) return page(h + '<p class="vi">Cần giọng đọc thu sẵn (Settings → Audio). Danh sách giọng có thể đang tải, thử lại sau vài giây.</p><div><button class="btn" ' + (mt ? 'data-a="listenTell"' : 'data-a="listen" data-tr="' + t.id + '"') + '>Try again</button></div>');
  const r = EI.rById(q[X.i]), im = EI.imgIndex && EI.imgIndex[r.id], tx = S.settings.ltext == null ? 1 : S.settings.ltext;
  h += '<p class="vi">' + (mt ? 'Những chuyện bạn đã đọc, mỗi chuyện kể lại trong nửa phút bằng tiếng Anh dễ, tự chuyển bài. Hợp để nghe lúc đi đường.' : 'Các chuyện bạn đã đọc trong mạch này, tự chuyển bài.') + '</p>';
  h += '<section class="card lnow">' + (im && im.f ? '<img src="img/' + esc(im.f) + '?v=' + esc(im.v) + '" alt="" decoding="async">' : '') + '<div class="nowt"><p class="eyebrow">' + lvName(r.level) + ' · ' + (X.i + 1) + ' of ' + q.length + '</p><h2>' + esc(r.title) + '</h2><p class="small muted num" id="ltime"></p></div>' +
    '<div class="meter" id="lbar"><i></i></div><div id="lline"></div>' +
    '<div class="lctl"><button class="btn icon" data-a="lGo" data-d="-1" aria-label="Previous story">' + ic('prev') + '</button><button class="btn" data-a="lStep" data-d="-1">− sentence</button><button class="btn primary" id="lplay" data-a="lPlay" aria-label="Play or pause"></button><button class="btn" data-a="lStep" data-d="1">+ sentence</button><button class="btn icon" data-a="lGo" data-d="1" aria-label="Next story"' + (X.i + 1 >= q.length ? ' disabled' : '') + '>' + ic('next') + '</button></div>' +
    '<div class="rowg"><button class="chip' + (tx > 0 ? ' on' : '') + '" data-a="lText" data-n="' + (tx > 0 ? 0 : 1) + '">Text</button><button class="chip' + (tx > 1 ? ' on' : '') + '" data-a="lText" data-n="' + (tx > 1 ? 1 : 2) + '">Tiếng Việt</button><select id="lrate" aria-label="Speed">' + RATES.map(x => '<option value="' + x + '"' + (S.settings.rate === x ? ' selected' : '') + '>' + x + '×</option>').join('') + '</select></div></section>';
  h += '<section class="plain">' + q.map((id, i) => { const y = EI.rById(id);
    return '<button class="li' + (i === X.i ? ' on' : '') + '" data-a="lAt" data-i="' + i + '"><span class="t">' + esc(y.title) + '</span><span class="m"><span>' + lvName(y.level) + '</span><span>' + esc(y.era) + '</span></span></button>'; }).join('') + '</section>';
  return page(h);
}
function paintListen() {
  const X = EI.radio, b = $('#lplay'); if (!b || !X.q.length) return;
  b.innerHTML = X.load ? '…' : ic(X.on ? 'pause' : 'play') + (X.on ? 'Pause' : 'Play');
  const r = EI.rById(X.q[X.i]), T = X.T, tx = S.settings.ltext == null ? 1 : S.settings.ltext, x = X.pos(), rate = S.settings.rate || 1, o = X.lines(r)[T ? X.si() : 0];
  $('#ltime').textContent = X.err || (T ? mmss(x / rate) + ' / ' + mmss(T.total / rate) : X.load ? 'Loading…' : X.mode === 'tell' ? '' : r.wc + ' words');
  $('#lbar').firstElementChild.style.width = (T ? x / T.total * 100 : 0) + '%';
  const h = tx > 0 ? '<p class="reader">' + esc(o.plain) + '</p>' + (tx > 1 ? '<p class="vi">' + esc(o.vi) + '</p>' : '') : '<p class="vi">Chữ đang ẩn: chỉ nghe thôi.</p>', L = $('#lline');
  if (L.dataset.k !== h) { L.dataset.k = h; L.innerHTML = h; }
}
setInterval(() => { if (EI.radio.on && !document.hidden) paintListen(); }, 300);
EI.radio.onchange = () => { if (S.cur.v !== 'listen') return; const i = EI.radio.i; if (lShown !== i) { lShown = i; keep(); } else paintListen(); };
let lShown = 0;
A.listen = d => { const t = EI.tById(d.tr), X = EI.radio; X.set([]); X.set(t.S.map(x => x[0]).filter(id => EI.lessonDone(id) && X.can(EI.rById(id)))); X.name = t.title; lShown = 0; go({ v: 'listen', tr: t.id }); };
A.listenTell = () => { const X = EI.radio; X.set([], 'tell'); const q = tellDone().filter(r => X.can(r)).map(r => r.id); for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; } X.set(q, 'tell'); X.name = 'One-minute stories'; lShown = 0; go({ v: 'listen', m: 'tell' }); };
const tellDone = () => EI.R.filter(r => EI.lessonDone(r.id) && EI.has(r.id) && EI.ms(r).tell);
A.lPlay = () => { const X = EI.radio; if (X.on) X.pause(); else X.play(); };
A.lStep = d => EI.radio.step(+d.d);
A.lGo = d => EI.radio.go(+d.d);
A.lAt = d => EI.radio.start(+d.i, 0);
A.lText = d => { S.settings.ltext = +d.n; EI.save(); keep(); };
// Picture for a reading: img/<id>.webp, credit from img/index.js (tools/fetch-images.py). Nothing shows until the file exists.
function heroHTML(r) {
  const m = !EI.inlined && EI.imgIndex && EI.imgIndex[r.id], im = r.image || {};
  if (!m || !m.f) return '';
  const who = m.by && !/^unknown/i.test(m.by) ? esc(m.by) + ' · ' : '';
  return '<figure class="hero"><img data-a="picBig" data-id="' + r.id + '" src="img/' + esc(m.f) + '?v=' + esc(m.v) + '" width="' + m.w + '" height="' + m.h + '" alt="' + esc(im.alt || im.cap || 'Picture for the story: ' + r.title) + '" decoding="async"><figcaption>' + (im.cap ? '<span>' + esc(im.cap) + '</span>' : '') +
    '<small>Image: ' + who + (m.lu ? '<a href="' + esc(m.lu) + '" target="_blank" rel="noopener">' + esc(m.lic) + '</a>' : esc(m.lic)) + ' · <a href="' + esc(m.src) + '" target="_blank" rel="noopener">Wikimedia Commons</a></small></figcaption></figure>';
}
// "Before you read" stays available after the first guess: the question, the options and the learner's guess.
// No right answer is stored (it is a quick guess, not scored); the learner checks it against the story.
// the three guesses in an order of their own for every story: the writer always puts the right one first
const guessOrd = r => r.predict.o.map((o, i) => [o, i]).sort((a, b) => EI.hash(r.id + a[0]) - EI.hash(r.id + b[0]));
function predictRev(r, L, open) {
  const g = L.guess, has = g != null && r.predict.o[g] != null;
  return '<details class="card prev"' + (open ? ' open' : '') + '><summary><b>Before you read</b> <span class="small muted">· ' + (has ? 'your guess: ' + esc(r.predict.o[g]) : 'no guess yet') + '</span></summary><p>' + esc(r.predict.q) + '</p><div class="opts">' +
    guessOrd(r).map(([o, i]) => '<button class="btn opt' + (i === g ? ' picked' : '') + '" aria-pressed="' + (i === g) + '" data-a="reguess" data-i="' + i + '">' + esc(o) + (i === g ? '<small>Your guess</small>' : '') + '</button>').join('') +
    '</div><p class="vi">Đây là câu đoán trước khi đọc, không tính điểm. Đọc xong, xem lại dự đoán của mình có đúng không; muốn đổi lựa chọn thì bấm vào phương án khác.</p></details>';
}
const TAPS = 'Bấm vào một từ để xem nghĩa và nghe; bấm vào một câu để nghe và xem bản dịch. Khi đang phát, bấm vào câu nào thì đọc ngay từ câu đó. Bấm giữ một câu để hiện bản dịch ngay dưới câu.';   // shown in full for the first three stories, then behind one line
const STAGES = [['learn', 'Learn words', 'vocab'], ['read', 'Read & listen', 'reading'], ['gram', 'Grammar', 'gram'], ['practice', 'Practice', 'pen']];
const SEC = { c: 'Understanding the story', w: 'Vocabulary of this story', g: 'Grammar of this story' };
const PARTVI = {
  seq: 'Năm việc này xảy ra theo thứ tự nào? Bấm việc xảy ra trước nhất, rồi đến việc tiếp theo.',
  story: 'Nghe câu trong bài rồi so với chữ trên màn hình: có một từ đã bị đổi.',
  num: 'Mỗi con số hoặc tên này là gì trong câu chuyện? Chọn ý đúng.',
  guide: 'Người hướng dẫn đã có sẵn câu trả lời. Xếp các từ thành câu hỏi dẫn tới câu trả lời đó; sẽ có từ thừa.',
  note: 'Bạn ghi chú vội khi đọc. Viết mỗi dòng thành một câu hoàn chỉnh: chia động từ, thêm the, a, giới từ khi cần.',
  chat: 'Một người bạn hỏi bạn về câu chuyện. Chọn câu trả lời đúng với bài và hợp lý nhất.',
  fix: 'Có người kể lại câu chuyện nhưng nhớ nhầm vài chi tiết. Bấm vào chỗ sai rồi chọn từ đúng.',
  ask: 'Vài câu hỏi ngắn về câu chuyện.',
  words: 'Các từ bạn sai hoặc chưa làm ở Learn words. Từ nào đã đúng thì không hỏi lại.',
  email: 'Email công việc này có vài lỗi ngữ pháp thuộc chủ điểm của bài. Bấm vào chỗ sai rồi chọn từ đúng.' };
const freshSc = () => ({ c: [0, 0], w: [0, 0], g: [0, 0] });
function newTest(r, L, long) { L.long = long ? 1 : 0; L.q = long ? EI.practiceQueue(r) : EI.missionQueue(r, L, EI.audio.ok); L.qv = 3; L.pi = 0; L.sc = freshSc(); L.added = {}; L.miss = {}; L.res = {}; runs.clear(); }
/* the practice comes in parts (understanding, vocabulary, grammar); L.pi is the first item of the current part,
   a follow-up item ('F…') belongs to the part it was added to */
// the short practice is grouped by task (story, mission, words, email), the long test by section
const secOf = (r, ref) => { const L = S.lessons[r.id]; if (L.long) return EI.sec(resolveQ(r, ref)); const c = ref[0]; return c === 'S' || c === 't' || c === 'n' ? 'story' : c === 'm' || c === 'f' || c === 'a' || c === 'o' || c === 'p' || c === 'x' ? 'mission' : c === 'k' || c === 'w' ? 'words' : 'email'; };
const refIn = (r, s) => ((S.lessons[r.id] || {}).q || []).find(x => x[0] !== 'F' && secOf(r, x) === s) || '';
const partName = (r, s) => { const M = EI.ms(r), c = refIn(r, s)[0]; return SEC[s] || { story: c === 'n' ? 'Numbers and names' : M.ev ? 'What happened?' : 'Listen and compare', mission: c === 'a' ? 'Ask the guide' : c === 'o' ? 'From notes to sentences' : M.chat && c !== 'f' ? 'Answer ' + M.chat.who : M.fix ? 'Find the mistakes' : 'About the story', words: 'Your words', email: 'Fix the email' }[s]; };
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
  const L = S.lessons[r.id] || (S.lessons[r.id] = { stage: 'predict', pi: 0, q: null, added: {}, miss: {}, start: EI.today(), rev: r.rev, told: r.told });
  if (L.aside) { L.stage = L.aside; delete L.aside; }   // put aside on Today: it goes on where it stopped
  if (S.cur.tr && !L.tr) L.tr = S.cur.tr;   // the learner follows this trail: Today shows its next story
  if (L.q && (!L.sc || !L.res || L.qv !== 3 || L.q.some(x => typeof x === 'number'))) { newTest(r, L); if (L.stage === 'practice') L.pi = 0; }   // older test formats (before v0.10.5) start again in the new, shorter form   // progress saved by an older version (one question per page)
  const sKey = { predict: 'learn', learn: 'learn', drill: 'learn', read: 'read', gram: 'gram', practice: 'practice', write: 'practice', done: 'practice' }[L.stage];
  let h = '<div class="ph' + (/^(learn|drill|practice|write)$/.test(L.stage) ? ' cph' : '') + '"><p class="eyebrow meta">' + meta(lvTab(r.level), r.job ? 'At work' : '<span class="nop">Pass ' + r.pass + '</span>', EI.TOPICS[r.topic], esc(r.era)) + '</p><h1>' + esc(r.title) + '</h1>' +
    '<div class="stages" role="tablist" aria-label="Lesson steps">' + STAGES.map(s => '<button role="tab" aria-selected="' + (s[0] === sKey) + '" class="' + (s[0] === sKey ? 'on' : '') + '" data-a="stage" data-s="' + s[0] + '">' + ic(s[2]) + s[1] + '</button>').join('') + '</div></div>';
  const top = h, pic = heroHTML(r);
  if (L.stage === 'predict') {
    h += heroHTML(r) + '<section class="card"><h2>Before you read</h2><p>' + esc(r.predict.q) + '</p><div class="opts">' + guessOrd(r).map(([o, i]) => '<button class="btn opt" data-a="guess" data-i="' + i + '">' + esc(o) + '</button>').join('') + '</div><p class="vi">Đoán nhanh thôi, không tính đúng sai. Đoán trước giúp bạn đọc có mục đích. Bạn có thể dừng ở bất kỳ bước nào và quay lại sau.</p>' + (L.doneDay ? '' : '<div class="rowg"><button class="btn ghost small" data-a="known" data-id="' + r.id + '">' + (EI.skipped(r.id) ? 'Marked as known · undo' : 'Tôi biết chuyện này rồi') + '</button></div>') + '</section>' +
      ((/^B/.test(r.level) || r.job) && EI.ms(r).tell ? '<details class="card prev" id="easy"><summary><b>The story in one minute</b> <span class="small muted">· easy English</span></summary><p class="vi">Nghe trước cả câu chuyện bằng tiếng Anh dễ thì bài ' + r.level + ' sẽ nhẹ hơn nhiều. Lưu ý: đoạn này kể luôn phần kết.</p>' + tellHTML(r) + '</details>' : '');
  } else if (L.stage === 'learn' || L.stage === 'drill') {
    L.stage = 'learn'; h += learnHTML(r, L) + predictRev(r, L, !!L.prevOpen);
  } else if (L.stage === 'read') {
    const c = S.cur;
    h += '<div id="wu">' + warmHTML(r, L) + '</div><div class="tools ribb">' + rib('tHl', 'hl', 'Words', !!S.settings.hl, 'Tô các từ cần học của bài') + rib('tGr', 'gram', 'Grammar', !!c.gr, 'Tô các chỗ có điểm ngữ pháp của bài') + '<span class="sep"></span>' + rib('tVeil', 'ear', 'Ear first', !!c.veil, 'Nghe trước, chữ hiện sau') + rib('spk', 'mic', 'Say it', null, 'Nói theo sáu câu của bài') + '<span class="sep"></span>' + rib('tFocus', 'focus', 'Focus', !!c.focus, 'Chỉ còn bài đọc trên màn hình') + rib('tType', 'type', 'Text', null, 'Cỡ chữ, màu nền, bước lùi và tiến') + '</div>' +
      (S.facts.length < 3 ? '<p class="vi">' + TAPS + '</p>' : '<details class="taps"><summary class="small muted">What can I tap?</summary><p class="vi">' + TAPS + '</p></details>') +
      heroHTML(r) + '<article class="reader' + (S.settings.hl ? ' hl' : '') + (c.gr ? ' gr' : '') + (c.veil ? ' veil' : '') + '" id="reader">' + readerHTML(r) + '</article>' + (c.veil ? '' : filmHTML(r)) + '<div id="rdend">' + endRead(r, L) + '</div><div id="tapped">' + tappedHTML(r, L) + '</div>' + (c.veil ? '' : storyTime(r)) + predictRev(r, L, L.prevOpen !== false) +
      '<div class="rowg"><button class="btn" data-a="stage" data-s="gram">Grammar in this story</button><button class="btn" data-a="stage" data-s="practice">Go to practice</button></div>';
    // wide screen: the picture sits in the free column on the left of the story (above the word / sentence panel), so the story stays short
    return '<div class="rdbar" aria-hidden="true"><i></i></div><div class="rdgrid"><aside class="side" aria-label="Picture, word and sentence">' + (heroHTML(r) ? '<div class="sidepic">' + heroHTML(r) + '</div>' : '') + '<div class="sidebox" id="side">' + SIDE0 + '</div></aside>' + page(h) + '</div>' + playerHTML();
  } else if (L.stage === 'gram') {
    const mg = EI.mainGram(r), ids = [...new Set((r.grammar || []).map(x => x[0]))].filter(id => EI.gById(id) && id !== mg), G0 = mg && EI.gById(mg);
    if (G0) {   // the main point of this story: the rule in full, its sentences in the story, and the usual mistakes
      const phs = r.grammar.filter(x => x[0] === mg).map(x => x[1]), ss = [];
      r.S.forEach(o => { const ph = phs.find(p => o.plain.toLowerCase().includes(p.toLowerCase())); if (ph && ss.length < 4) ss.push([o, ph]); });
      const lv = ['Not started', 'Practising', 'Solid'][EI.gLevel(mg)];
      h += '<section class="card main-g"><p class="eyebrow meta">' + meta(lvTab(G0.level), 'Main grammar', lv) + '</p><div class="rowg" style="justify-content:space-between"><h2>' + esc(G0.title) + '</h2><span class="small muted">' + esc(G0.vi) + '</span></div>' +
        '<div class="duo"><div>' + gFigs(G0) +
        (ss.length ? '<p class="small muted">In this story:</p><ul class="exl">' + ss.map(x => '<li>' + markCI(x[0].plain, x[1]) + '<span>' + esc(x[0].vi) + '</span></li>').join('') + '</ul>' : '') +
        '<ul class="vi">' + G0.use.map(u => '<li>' + esc(u) + '</li>').join('') + '</ul></div><div>' +
        '<div class="scrollx"><table class="gtable">' + G0.forms.map(f => '<tr><th>' + esc(f[0]) + '</th><td><span class="formula">' + esc(f[1]) + '</span><br>' + esc(f[2]) + (f[3] ? '<br><span class="small vi">' + esc(f[3]) + '</span>' : '') + '</td></tr>').join('') + '</table></div>' +
        ((G0.errors || []).length ? '<p class="small muted">Mistakes Vietnamese learners often make:</p><ul class="errl">' + G0.errors.map(e => '<li><s>' + esc(e[0]) + '</s> → <b>' + esc(e[1]) + '</b><br><span class="small vi">' + esc(e[2]) + '</span></li>').join('') + '</ul>' : '') +
        '</div></div><p class="vi">Phần Grammar của Practice chỉ hỏi chủ điểm này, phần lớn là câu phải tự gõ.</p><div><button class="btn ghost" data-a="gram" data-id="' + mg + '">Open the full lesson: ' + esc(G0.title) + '</button></div></section>' +
        '';
    }
    if (G0) h += '<div class="rowg"><button class="btn primary" data-a="stage" data-s="practice">Start practice</button></div>' + (ids.length ? '<h3>Also in this story</h3>' : '');   // enough for one lesson; the rest is there to open
    h += (G0 ? '' : '<p class="vi">Các cấu trúc chính của bài, giải thích bằng chính câu trong bài.</p>') + ids.map(id => {
      const g = EI.gById(id), phs = r.grammar.filter(x => x[0] === id).map(x => x[1]), ss = [];
      r.S.forEach(o => { const ph = phs.find(p => o.plain.toLowerCase().includes(p.toLowerCase())); if (ph && ss.length < 3) ss.push([o, ph]); });
      const top = '<h2>' + esc(g.title) + '</h2><span class="small muted">' + esc(g.vi) + '</span>';
      return (G0 ? '<details class="card alsog"><summary>' + top + '</summary>' : '<section class="card"><div class="rowg" style="justify-content:space-between">' + top + '</div>') + '<p class="vi">' + esc(g.use[0]) + '</p>' +
        '<p>' + g.forms.slice(0, 2).map(f => '<span class="small muted">' + esc(f[0]) + ':</span> <span class="formula">' + esc(f[1]) + '</span>').join('<br>') + '</p>' +
        '<ul class="exl">' + ss.map(x => '<li>' + markCI(x[0].plain, x[1]) + '<span>' + esc(x[0].vi) + '</span></li>').join('') + '</ul>' +
        '<div><button class="btn ghost" data-a="gram" data-id="' + id + '">Open the full lesson: ' + esc(g.title) + '</button></div>' + (G0 ? '</details>' : '</section>'); }).join('') +
      storyVerbs(r) + (G0 ? '' : '<div class="rowg"><button class="btn primary" data-a="stage" data-s="practice">Start practice</button></div>');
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
      (end - L.pi < 2 ? '' : '<div class="meter"><i style="width:' + Math.round((end - L.pi - open) / (end - L.pi) * 100) + '%"></i></div>') +
      '<p class="vi">' + (L.long ? 'Trả lời hết các câu trong phần này, theo thứ tự nào cũng được, rồi sang phần sau.' : PARTVI[{ S: 'seq', n: 'num', a: 'guide', o: 'note', m: EI.ms(r).chat ? 'chat' : 'fix', f: 'fix', p: 'ask', x: 'ask' }[L.q[L.pi][0]] || sec]) + '</p>' + items +
      '<div class="rowg partnext">' + (open ? (end - L.pi < 2 ? '' : '<span class="small muted">' + open + ' question' + (open > 1 ? 's' : '') + ' left in this part</span>') : '<button class="btn primary" data-a="nextPart">' + (end >= L.q.length ? 'See my score' : 'Next: ' + esc(partName(r, secOf(r, L.q[end])))) + '</button>') + '</div>' +
      (!L.long && L.pi === 0 && !Object.keys(L.res).length ? '<p class="small muted">Prefer a test? <button class="btn small ghost" data-a="longTest">Take the long test (about 20 questions)</button></p>' : '');
  } else if (L.stage === 'write') {
    const say = L.how === 'say', M = EI.ms(r), fin = '<button class="btn primary" data-a="finishLesson">Finish the lesson</button>', tab = (k, t, i) => '<button role="tab" aria-selected="' + (say === (k === 'say')) + '" class="' + (say === (k === 'say') ? 'on' : '') + '" data-a="how" data-k="' + k + '">' + ic(i) + t + '</button>';
    h += scoreCard(r) + '<section class="card"><h2>Tell it in your own words</h2><p class="vi">' + esc(r.write.vi) + ' Phần này không chấm điểm.</p>' + cueHTML(r, L) + '<div class="rowg">' + r.write.use.map(w => '<span class="chip">' + esc(w) + '</span>').join('') + '</div>' +
      '<div class="how" role="tablist" aria-label="Write it or say it">' + tab('write', 'Write it', 'grammar') + tab('say', 'Say it', 'mic') + '</div>';
    if (!say) h += frStory(r) + '<textarea id="wr" placeholder="Write 2–4 sentences in English">' + esc(L.text || '') + '</textarea>' + ckBtn('wr') +
      (L.shown ? '<div class="fb"><p class="small muted">A model answer, to compare with yours (not graded)</p><blockquote>' + esc(r.write.model) + '</blockquote></div><div class="rowg">' + fin + '</div>' : '<div class="rowg"><button class="btn primary" data-a="wShow">Compare with a model</button></div>') +
      '<details class="note"><summary>Muốn được sửa từng lỗi?</summary><p class="vi">Nút này chép bài viết của bạn kèm lời nhờ sửa. Dán vào Claude để nhận bản sửa có giải thích.</p><div><button class="btn" data-a="wCopy">Copy my text for correction</button></div></details></section>';
    else h += '<div id="retell"><p class="vi">Kể lại câu chuyện trong 30–60 giây. Chưa quen thì <a href="#" data-a="spk" data-go="1">nói theo sáu câu của bài</a> trước.</p>' + saidHTML(L) + (rec.err && !sh ? '<p class="small" style="color:var(--bad)">' + esc(rec.err) + '</p>' : '') +
      '<div class="rowg"><button class="btn" data-a="recToggle">' + ic('mic') + (rec.on ? 'Stop recording' : rec.url && rec.owner === 'retell' ? 'Record again' : SR() ? 'Only record me' : 'Record') + '</button>' + (rec.on ? '<span class="small muted">Recording… speak for 30–60 seconds, then stop.</span>' : '') + (rec.url && rec.owner === 'retell' && !rec.on ? '<button class="btn" data-a="rtPlay">' + ic('play') + 'Hear myself</button>' : '') + (M.tell ? '<button class="btn" data-a="tellShow">' + ic('phones') + (L.tell ? 'Hide the example' : 'See one way to tell it') + '</button>' : '') + '</div><p class="vi small">Bản thu chỉ nằm trong bộ nhớ của trang, không lưu và không gửi đi đâu.</p>' +
      (L.tell && M.tell ? tellHTML(r, 1) : '<p class="small muted">Start: <i>Do you know…?</i> · Then: <i>So… / But…</i> · End: <i>In the end…</i></p>') + '</div><div class="rowg">' + fin + '</div></section>';
  } else {
    const nr = EI.nextReading(), q = recallQ(r), miss = Object.keys(L.miss || {});
    if (EI.oldTelling(r)) h += '<section class="card" id="newtell"><h2>This story has a new telling</h2><p class="vi">Vẫn chuyện này, vẫn các từ này, nhưng được kể lại bằng câu mới kể từ lần bạn học. Đọc lại là một cách ôn từ nhẹ nhất; kết quả cũ của bạn giữ nguyên.</p><div><button class="btn primary" data-a="stage" data-s="read">Read the new telling</button></div></section>';
    h += scoreCard(r) + (miss.length ? '<section class="card"><h3>Words to look at again</h3><div class="rowg">' + miss.map(w => '<button class="chip" data-a="word" data-w="' + esc(w) + '">' + esc(EI.hw(w)) + '</button>').join('') + '</div></section>' : '') +
      '<section class="fact"><p class="eyebrow">Added to your fact collection</p><p>' + esc(r.fact.card) + '</p></section>' +
      '<section class="card"><h2>One more true detail</h2><p class="reader" style="font-size:1.05em">' + esc(r.fact.bonus) + '</p></section>';
    const t = EI.tById(S.cur.tr) || EI.trailOf(r.id);
    if (t) { const n = EI.trailDone(t), tn = EI.trailNext(t), ans = (S.trail || {})[t.id];
      h += '<section class="card"><p class="eyebrow">Story trail · ' + n + ' of ' + t.S.length + ' read</p><h2>' + esc(t.title) + '</h2><p>' + esc(t.q) + '</p><p class="vi">' + (n < EI.TRAIL_OPEN ? 'Chuyện này thuộc một mạch chuyện. Đọc thêm ' + (EI.TRAIL_OPEN - n) + ' chuyện nữa trong mạch để mở câu hỏi lớn.' : ans ? 'Bạn đã trả lời câu hỏi này; có thêm chuyện mới thì thử sửa lại câu trả lời.' : 'Bạn đã đọc đủ chuyện để trả lời câu hỏi này.') + '</p><div class="rowg">' + (n >= EI.TRAIL_OPEN && !ans ? '<button class="btn primary" data-a="trail" data-id="' + t.id + '">Answer the question</button>' : '') + (tn ? '<button class="btn" data-a="openR" data-id="' + tn.id + '" data-tr="' + t.id + '">Next on the trail: ' + esc(tn.title) + '</button>' : '') + '<button class="btn ghost" data-a="trail" data-id="' + t.id + '">See the trail</button></div></section>'; }
    if (q.length) h += '<section class="card"><h3>Quick recall before you go</h3><p class="vi">Ta quên nhanh nhất trong 24 giờ đầu. Lượt này gồm ' + q.length + ' mục: các từ khó nhất của bài này và những từ của bài trước đã đến hạn ôn.</p><div class="rowg"><button class="btn primary" data-a="recall" data-id="' + r.id + '">Start quick recall</button></div></section>';
    const mw = EI.meanwhile(r), nx = [nr].filter(Boolean);
    if (mw || nx.length) h += '<section class="shelf"><h2>Read next</h2><div class="two">' + (mw ? cover(mw, { over: mw.year === r.year ? 'The same year, somewhere else' : 'Meanwhile, ' + (Math.abs(mw.year - r.year) === 1 ? 'one year' : Math.abs(mw.year - r.year) + ' years') + (mw.year > r.year ? ' later' : ' earlier') }) : '') + nx.filter(x => x !== mw).map(x => cover(x, { over: 'Next for you' })).join('') + '</div></section>';
    h += '<section class="card"><h2>Write it back</h2><p class="vi">Dịch ngược một đoạn của chuyện này từ tiếng Việt sang tiếng Anh, rồi so với câu gốc.</p><div><button class="btn" data-a="backGo" data-id="' + r.id + '">Choose a paragraph for me</button></div></section>';
    h += '<div class="rowg"><button class="btn" data-a="retake">Take the practice again</button><button class="btn" data-a="longTest">Long test (about 20 questions)</button><button class="btn ghost" data-a="go" data-v="today">Back to Today</button></div>';
  }
  const body = h.slice(top.length);   // on a computer: the picture beside the question, the panels of the last page side by side
  if (L.stage === 'predict' && pic) return wide(top + duo(pic, body.slice(pic.length)), 'lsn lpre');
  if (L.stage === 'practice' || L.stage === 'write') return wide(top + (pic ? duo(body, '<div class="desk-only lsp">' + pic + '</div>', 'wside') : body), 'lsn');
  return wide(L.stage === 'done' ? top + '<div class="panels c2">' + body + '</div>' : h, 'lsn l-' + L.stage);
}
function recallQ(r) {   // hardest new words of this story first, then words of earlier stories that are due
  const L = S.lessons[r.id] || {}, miss = L.miss || {};
  const mine = EI.focus(r).filter(w => S.words[w] && S.words[w].s === 'srs' && S.words[w].step === 0).sort((a, b) => (miss[b] || 0) - (miss[a] || 0) || EI.W[b].diff - EI.W[a].diff).slice(0, 8).map(w => 'w|' + w);
  const old = EI.due().filter(k => !(k[0] === 'w' && EI.focus(r).includes(k.slice(2)))).slice(0, Math.max(0, S.settings.cap - mine.length));
  return [...mine, ...old];
}
/* A2 (v1.09): the missing words stand in a box, three of them do not belong; a typed question about one word becomes a choice of four */
const boxed = (r, it) => { if (!EI.tapR(r)) return it; const ws = it.chunk.blanks.map(b => b.lem), ex = EI.others(ws, 3, r.id + ws[0], EI.focus(r).concat(EI.focus(r).length < ws.length + 6 ? Object.keys(EI.W).filter(w => EI.W[w].level === r.level) : []));
  it.box = [...it.chunk.blanks.map(b => EI.low1(b.surf, b.lem)), ...ex.map(w => EI.low1(EI.W[w].exSurf, w))].sort((a, b) => EI.hash(a + r.id) - EI.hash(b + r.id)); return it; };
const pickW = it => { const w = it && it.t === 'gap' && /^w:/.test(it.k || '') ? it.k.slice(2) : ''; return w && EI.tapW(w) && /_{3,}/.test(it.q) && !it.audio ? EI.pickOf(it, w) : it; };
function resolveQ(r, ref) {
  if (ref[0] === 'F') return Object.assign({}, resolveQ(r, ref.slice(1)), { fu: 1 });   // follow-up after a mistake: practice only
  const M = EI.ms(r);
  if (ref === 'S') return { t: 'seq', k: 'c:seq', ev: M.ev, head: 'What happened first?' };
  if (ref[0] === 't') return EI.spots(r)[+ref.slice(1)];
  if (ref === 'n') return { t: 'num', k: 'c:num', ps: M.num, head: 'Numbers and names of the story' };
  if (ref === 'a') return { t: 'ask', k: 'c:ask', who: M.ask.who, qs: M.ask.qs, head: 'Ask the guide' };
  if (ref === 'o') return { t: 'note', k: 'c:note', to: M.note.to, ls: M.note.ls, head: 'From notes to sentences' };
  if (ref === 'm' || ref === 'f') return M.chat ? Object.assign({ t: 'chat', k: 'c:chat', head: 'A message from ' + M.chat.who }, M.chat) : { t: 'fix', k: 'c:fix', ps: M.fix, bad: M.fix.flat().filter(x => typeof x !== 'string'), head: 'Find the mistakes' };
  if (ref === 'k') { const kw = S.lessons[r.id].kw || [], bl = EI.cloze(r).flatMap(c => c.blanks).filter(b => kw.includes(b.lem)); return boxed(r, { t: 'cloze', k: 'w:cloze', head: 'Your words in the story', chunk: { sents: [...new Set(bl.map(b => b.si))], blanks: bl } }); }
  if (ref.startsWith('e|')) { const [, gid, i] = ref.split('|'), m = EI.EM[gid][+i], g = EI.gById(gid); return { t: 'fix', k: 'g:' + gid, who: m.who, subj: m.subj, ps: m.ps, bad: m.ps.flat().filter(x => typeof x !== 'string'), head: 'Fix the email · ' + g.title }; }
  if (ref[0] === 'p') return pickW(r.practice[+ref.slice(1)]);
  if (ref[0] === 'x') return pickW(r.extra[+ref.slice(1)]);
  if (ref[0] === 'z') return boxed(r, { t: 'cloze', k: 'w:cloze', chunk: EI.cloze(r)[+ref.slice(1)], head: 'The story with gaps' });
  if (ref[0] === 'g') { const x = EI.gItem(ref); return Object.assign({}, x.it, { k: 'g:' + x.g.id, head: 'Grammar · ' + x.g.title }); }
  const w = ref.slice(2), e = EI.W[w], s = EI.sentsOf(w).filter(x => x.kind === 'x')[0]; // 'w:word' -> a new sentence with this word
  return pickW({ t: 'gap', k: ref, head: 'One more with this word', q: s.cloze, a: [s.surf, e.hw], why: e.hw + ' — ' + e.def });
}
/* Before the text: up to five old words that are due and stand in this story (v1.10). They are recalled first and then met again while reading. */
function warmHTML(r, L) {
  if (EI.lessonDone(r.id) && !(L.wu && L.wu.d === EI.today())) return '';
  if (!L.wu || (L.wu.d !== EI.today() && !L.wu.off)) { const xs = EI.warm(r, 5).map(w => EI.warmX(w, r.id)), ws = xs.map(x => x.w); L.wu = { d: EI.today(), f: xs.length ? newFill(xs, EI.others(ws, Math.max(3, 6 - xs.length), r.id).map(w => EI.low1(EI.W[w].exSurf, w))) : null }; }
  const F = L.wu.f; if (!F || L.wu.off || F.xs.some(x => !EI.W[x.w])) return '';
  const n = F.xs.length, fin = F.xs.every(x => F.res[x.id]);
  if (fin && L.wu.sum) return '<section class="card wus"><p>' + ic('check') + ' <b>' + n + (n > 1 ? ' old words' : ' old word') + ' recalled.</b> Look for ' + (n > 1 ? 'them' : 'it') + ' in the story:</p><div class="rowg">' + F.xs.map(x => '<button class="chip" data-a="say" data-t="' + esc(EI.hw(x.w)) + '">' + esc(EI.hw(x.w)) + '</button>').join('') + '</div></section>';
  return '<div class="wuh"><div><h2>' + n + (n > 1 ? ' old words are' : ' old word is') + ' in this story</h2><p class="vi">Nhớ lại nhanh trước khi đọc, rồi gặp lại trong chuyện.</p></div>' + (fin ? '' : '<button class="btn ghost small" data-a="wuOff">Skip</button>') + '</div>' + fillHTML(F, 'Bấm một từ trong khung để đặt vào câu đang sáng.') + (fin ? '<div class="rowg"><button class="btn primary" data-a="wuSum">Read the story</button></div>' : '');
}
A.wuOff = () => { L0().wu.off = 1; EI.save(); keep(); };
A.wuSum = () => { L0().wu.sum = 1; EI.save(); keep(); const x = $('.wus'); if (x) x.scrollIntoView({ block: 'start' }); };
/* After the text: reading to the end is enough for the words to enter the plan */
function endRead(r, L) {
  if (!EI.lessonDone(r.id)) return '<section class="card rdend"><h2>Finished reading?</h2><p class="vi">Bấm vào đây là từ của chuyện vào lịch ôn từ ngày mai. Nghe hết bài, xem hết phim hoặc đọc tới cuối thì web tự ghi. Grammar và Practice không bắt buộc.</p><div class="rowg"><button class="btn primary" data-a="rdDone">I have read it</button></div></section>';
  const ws = EI.focus(r).filter(w => S.words[w] && S.words[w].s === 'srs'), today = EI.dayOf(r.id) === EI.today(), due = EI.plan().rev, nx = EI.nextReading();
  return '<section class="card rdend"><h2>' + ic('check') + ' Story read</h2>' + (today && ws.length ? '<p class="vi"><b>' + ws.length + ' từ của chuyện đã nằm trong lịch ôn</b>; từ ngày mai web sẽ hỏi lại từng từ trong một câu ngắn, không cần đọc lại cả bài. Từ nào nhớ chắc rồi thì bấm vào: khoảng một tháng nữa mới hỏi.</p><div class="rowg ezl">' + ws.map(w => { const on = EI.isEasy('w|' + w); return '<button class="chip' + (on ? ' on' : '') + '" data-a="rdEz" data-w="' + esc(w) + '" aria-pressed="' + on + '">' + (on ? ic('check') : '') + esc(EI.hw(w)) + '</button>'; }).join('') + '</div>' : '') +
    '<div class="rowg">' + (due.length ? '<button class="btn primary" data-a="rdRev">Review ' + due.length + (due.length > 1 ? ' old words' : ' old word') + ' now</button>' : '') + (nx && nx !== r ? '<button class="btn' + (due.length ? '' : ' primary') + '" data-a="openR" data-id="' + nx.id + '">Next story: ' + esc(nx.title) + '</button>' : '') + '</div></section>';
}
const rdPaint = () => { const r = S.cur.v === 'reading' && S.cur.rid && EI.rById(S.cur.rid), b = r && $('#rdend'); if (b) b.innerHTML = endRead(r, S.lessons[r.id]); };
const rdMark = film => { const r = S.cur.v === 'reading' && S.cur.rid && EI.rById(S.cur.rid); if (r && EI.readDone(r, film === 1)) { EI.save(); rdPaint(); return true; } return false; };
A.rdDone = () => { rdMark(); };
A.rdEz = d => { const k = 'w|' + d.w; EI.easy(k, !EI.isEasy(k)); EI.save(); rdPaint(); };
A.rdRev = () => { const id = S.cur.rid, q = EI.plan().rev; if (q.length) go({ v: 'review', q, i: 0, tag: 'due', then: { kind: 'done', id } }); };
/* reading in silence: the end of the text was on the screen, and there was time enough to read it (300 words a minute) */
let RT = { id: null, s: 0, far: false };
setInterval(() => {
  const r = S && S.cur && S.cur.v === 'reading' && S.cur.rid && EI.rById(S.cur.rid), L = r && S.lessons[r.id]; if (!L || L.stage !== 'read' || document.visibilityState !== 'visible') return;
  if (RT.id !== r.id) RT = { id: r.id, s: 0, far: false }; RT.s += 2; const a = $('#reader'), m = $('#main'); if (a && m && m.scrollTop + m.clientHeight >= a.offsetTop + a.offsetHeight) RT.far = true;
  if (RT.far && !EI.lessonDone(r.id) && RT.s >= r.wc / 5) rdMark();
}, 2000);
function readerHTML(r) {
  let p = -1, h = ''; const old = w => { const x = S.words[w]; return x && x.s === 'srs' && x.step <= 3 && x.first < EI.today() && !EI.isFocus(r, w); }, isOld = t => { const w = t.lem || EI.lem1(t.t); return w && EI.W[w] && old(w); };   // words of earlier stories that are still being learned: a thin dotted line
  r.S.forEach(o => {
    if (o.p !== p) { h += (p >= 0 ? '</p>' : '') + '<p>'; p = o.p; }
    h += '<span class="sn" data-si="' + o.i + '">' + o.tk.map((t, j) => t.w ? '<span class="tk' + (t.tg && EI.isFocus(r, t.lem) ? ' tg' : isOld(t) ? ' ow' : '') + (t.g ? ' g' : '') + '" data-j="' + j + '">' + esc(t.t) + '</span>' : esc(t.t)).join('') + '</span> ';
  });
  return h + '</p>';
}
/* ----- two ways to practice a word by tapping (v1.09), used in Learn words (A2) and in Review -----
   fill: { xs: [{ id, w, q, surf, sv, vi, au }], bank, at, miss, res }   a word from the box goes into the sentence
   build: { xs: [{ id, w, q, surf, vi }], i, got, til, miss, help, res }   the word is put together from its pieces
   res[id] = ok (right at once) | hint (after one mistake, or with help) | bad (shown) */
const tapOf = () => { if (S.cur.v === 'review') return rvm; const L = (S.cur.rid && S.lessons[S.cur.rid]) || {}; return L.stage === 'read' ? L.wu : L.ws; };
const tapEnd = (T, x, res) => { T.res[x.id] = res; if (S.cur.v === 'review') { if (rvm.k === 'again') rvAgain(x.id, res); else rvLog(x.id, res, rvm.xs.find(y => y.key === x.id).it); } else if (S.lessons[S.cur.rid].stage === 'read') EI.answer(x.id, res, 'A', x.si); else wsNote(S.lessons[S.cur.rid], x.w, res); };
const newFill = (xs, extra) => ({ xs, bank: shuffle(xs.map(x => EI.low1(x.surf, x.w)).concat(extra)), at: 0, miss: {}, res: {} });
const newBuild = xs => ({ xs, i: 0, got: 0, til: shuffle(tilesOf(xs[0])), miss: {}, help: {}, res: {} });
const tilesOf = x => { if (!x) return []; const b = EI.bits(EI.hw(x.w)); return b.ps.concat(b.bad).map((t, i) => ({ t, i })); };
const exX = w => { const e = EI.W[w]; return { id: w, w, q: e.exCloze, surf: e.exSurf, sv: e.exVi, vi: e.vi, full: e.exPlain }; };
function fillHTML(F, tip) {
  const fin = F.xs.every(x => F.res[x.id]), rvw = S.cur.v === 'review' || (L0() || {}).stage === 'read', used = F.xs.filter(x => F.res[x.id]).map(x => EI.low1(x.surf, x.w));
  return '<section class="card wrt fil"><p class="vi">' + (fin ? 'Xong nhóm này. Bấm tai nghe để nghe lại cả câu.' : tip) + '</p>' + F.xs.map((x, i) => {
    const [a, b] = x.q.split('_____'), g = F.res[x.id], on = !g && i === F.at;
    return '<div class="wq' + (g ? ' ' + g : '') + (on ? ' on' : '') + '"' + (g ? '' : ' data-a="flAt" data-i="' + i + '"') + '><p class="qtext">' + (x.au ? '<button class="btn icon ghost" data-a="say" data-t="' + esc(x.au) + '" aria-label="Hear the sentence">' + ic('phones') + '</button> ' : '') + esc(a) +
      (g ? '<b class="blank ' + { ok: 'right', hint: 'half', bad: 'wrong' }[g] + '">' + esc(x.surf) + '</b>' : '<button class="slot' + (on ? ' on' : '') + '" data-a="flAt" data-i="' + i + '" aria-label="Gap ' + (i + 1) + '">&nbsp;</button>') + esc(b || '') + '</p>' +
      (g ? '<p class="vi"><b>' + esc(EI.hw(x.w)) + '</b> = ' + esc(x.vi) + (x.au ? '' : ' <button class="btn icon ghost wsay" data-a="say" data-t="' + esc(x.full) + '" aria-label="Hear the sentence">' + ic('phones') + '</button>') + (rvw && !F.again ? ' ' + ezB(x.id) + sceneB({ w: x.w, si: x.si }) : '') + '</p>' : (x.sv ? '<p class="vi">' + esc(x.sv) + '</p>' : '') + (x.sv && F.miss[x.id] ? '<p class="vi near">Từ cần tìm: <b>' + esc(x.vi) + '</b></p>' : '') + (rvw && !F.again && on ? '<p>' + ezB(x.id) + '</p>' : '')) + '</div>'; }).join('') + '</section>' +
    (fin ? '' : F.shut ? '<div class="wbox flb shut"><p class="vi">Đọc câu và tự nhớ từ trong đầu trước.</p><button class="btn primary" data-a="flOpen">Show the words</button></div>' : '<div class="wbox flb" role="group" aria-label="Words">' + F.bank.map(w => '<button class="wchip' + (F.x === w ? ' no' : '') + '" data-a="flPick" data-t="' + esc(w) + '"' + (used.includes(w) ? ' disabled' : '') + '>' + esc(w) + '</button>').join('') + '</div>');
}
const tapSee = () => { const x = $('.fil .wq.on') || $('.bld .wbox'); if (x && x.getBoundingClientRect) x.scrollIntoView({ block: 'nearest' }); };   // on a phone the next gap must not hide behind the box of words
A.flOpen = () => { const F = (tapOf() || {}).f; if (!F) return; F.shut = 0; const y = F.xs[F.at]; if (y && y.au && !F.res[y.id]) EI.audio.say(y.au); EI.save(); keep(); tapSee(); };
const flNext = F => { const n = F.xs.length; F.x = null; for (let k = 1; k <= n; k++) { const j = (F.at + k) % n; if (!F.res[F.xs[j].id]) { F.at = j; break; } } const y = F.xs[F.at]; if (y.au && !F.res[y.id]) setTimeout(() => EI.audio.say(y.au), 500); };
A.flAt = d => { const T = tapOf(), F = T && T.f; if (!F || F.res[F.xs[+d.i].id]) return; F.at = +d.i; F.x = null; EI.save(); keep(); tapSee(); if (F.xs[F.at].au) EI.audio.say(F.xs[F.at].au); };
A.flPick = d => {
  const F = (tapOf() || {}).f, x = F && F.xs[F.at]; if (!x || F.res[x.id]) return;
  if (d.t === EI.low1(x.surf, x.w)) { tapEnd(F, x, F.miss[x.id] ? 'hint' : 'ok'); F.x = null; if (EI.audio.ok && !x.au) EI.audio.say(x.full); }
  else {
    const o = F.xs.find(y => EI.low1(y.surf, y.w) === d.t); F.x = d.t;
    if (o && EI.sameSense(o.w, x.w)) toast('“' + d.t + '” cũng gần nghĩa, nhưng câu này cần một từ khác. Thử lại nhé.');   // not a mistake
    else { F.miss[x.id] = (F.miss[x.id] || 0) + 1; if (F.miss[x.id] >= 2) { tapEnd(F, x, 'bad'); F.x = null; } }
  }
  if (F.res[x.id]) flNext(F);
  EI.save(); keep(); tapSee();
};
function buildHTML(B) {
  const x = B.xs[B.i], last = B.xs[B.i - 1], row = y => { const g = B.res[y.id], e = EI.W[y.w]; return '<p class="bdone ' + g + '">' + ic(g === 'bad' ? 'x' : 'check') + '<b>' + esc(e.hw) + '</b> <span class="ipa">' + esc(e.ipa) + '</span> <button class="btn icon ghost wsay" data-a="say" data-t="' + esc(e.hw) + '" aria-label="Hear ' + esc(e.hw) + '">' + ic('phones') + '</button> <span class="vi">' + esc(e.vi) + '</span></p>'; };
  if (!x) return '<section class="card bld"><p><b>All ' + B.xs.length + ' built.</b></p>' + B.xs.map(row).join('') + '</section>';
  const e = EI.W[x.w], b = EI.bits(e.hw), done = b.ps.slice(0, B.got).join(''), [a, z] = x.q.split('_____');
  return '<section class="card bld">' + (last ? row(last) : '') + '<p class="small muted num">' + (B.i + 1) + ' / ' + B.xs.length + '</p>' + picH(e) + '<p class="def">' + esc(e.vi) + '</p>' +
    '<p class="bword" aria-label="The word so far: ' + esc(done || 'empty') + '">' + (done ? '<b>' + esc(done) + '</b>' : '') + '<i>' + [...e.hw.slice(done.length)].map(c => /[ -]/.test(c) ? '<u></u>' : '<s></s>').join('') + '</i></p>' +
    '<div class="wbox">' + B.til.map(t => '<button class="wchip' + (B.x === t.i ? ' no' : '') + '" data-a="blPick" data-i="' + t.i + '"' + (t.u ? ' disabled' : '') + '>' + esc(t.t.trim()) + '</button>').join('') + '</div>' +
    '<p class="qtext small">' + esc(a) + '<span class="slot">&nbsp;</span>' + esc(z || '') + '</p>' + (EI.audio.ok ? '<div><button class="btn ghost small" data-a="blHelp">' + ic('phones') + 'Hear the word</button>' + (S.cur.v === 'review' ? ezB(x.id) : '') + '</div>' : '') + '</section>';
}
A.blHelp = () => { const B = (tapOf() || {}).b, x = B && B.xs[B.i]; if (!x) return; B.help[x.id] = 1; EI.audio.say(EI.hw(x.w)); EI.save(); };
A.blPick = d => {
  const B = (tapOf() || {}).b, x = B && B.xs[B.i]; if (!x) return; const hw = EI.hw(x.w), ps = EI.bits(hw).ps, t = B.til.find(y => y.i === +d.i); if (!t || t.u) return;
  if (t.t === ps[B.got]) { t.u = 1; B.got++; B.x = null; } else { B.x = t.i; B.miss[x.id] = (B.miss[x.id] || 0) + 1; }
  const m = B.miss[x.id] || 0;
  if (B.got === ps.length || m >= 4) { tapEnd(B, x, m >= 4 ? 'bad' : m || B.help[x.id] ? 'hint' : 'ok'); B.i++; B.got = 0; B.x = null; B.til = shuffle(tilesOf(B.xs[B.i])); if (EI.audio.ok) EI.audio.say(hw); }
  EI.save(); keep(); tapSee();
};
/* ----- Learn words, A2 (v1.09) -----
   sort   which words are known already? they are only checked by ear
   set    five new words at a time: Look → Hear → Fill; the words of the set before come back in Build, so every word is recalled again after a pause
   Nothing is typed here. The first result of every word goes to L.dr.first, as in the other levels. */
const TSTEP = [['meet', 'Look'], ['hear', 'Hear'], ['fill', 'Fill'], ['build', 'Build']];
const bldOf = W => { const k = W.k, n = W.sets.length, ok = w => EI.W[w] && EI.status(w) !== 'Known'; return [...new Set([...(k ? W.sets[k - 1] : []), ...(W.back || []).filter(w => !W.sets[k].includes(w)), ...(k === n - 1 ? W.sets[k] : [])])].filter(ok); };
const tapSets = (r, L) => { const W = L.ws, fail = W.fail || [], rest = EI.focus(r).filter(w => EI.status(w) !== 'Known' && (!(W.know || []).includes(w) || fail.includes(w))); W.sets = EI.wordSets(r, rest, 5); W.ph = 'set'; W.k = 0; W.step = 'meet'; W.h = null; if (!W.sets.length) W.end = true; };
/* every question has four meanings, chosen anew: a word that was found does not leave the page, so the last one is as hard as the first */
function four(w, near, seed) {
  const out = [w], put = x => { if (out.length < 4 && EI.W[x] && !out.some(y => EI.sameSense(x, y))) out.push(x); };
  shuffle(near.filter(x => x !== w)).forEach(put); if (out.length < 4) EI.others([w], 8, seed).forEach(put); return shuffle(out);
}
const tile4 = (til, a, no) => '<div class="tiles t4">' + til.map(w => { const e = EI.W[w]; return '<button class="tile' + (no.includes(w) ? ' no' : '') + '" data-a="' + a + '" data-w="' + esc(w) + '">' + picH(e) + '<span>' + esc(e.vi) + '</span></button>'; }).join('') + '</div>';
const foundRow = w => { const e = EI.W[w]; return '<p class="bdone ok">' + ic('check') + '<b>' + esc(e.hw) + '</b> <span class="ipa">' + esc(e.ipa) + '</span> <button class="btn icon ghost wsay" data-a="say" data-t="' + esc(e.hw) + '" aria-label="Hear ' + esc(e.hw) + '">' + ic('phones') + '</button> <span class="vi">' + esc(e.vi) + '</span></p>'; };
function hearBox(W, key, ws) {
  if (!W.h || W.h.k !== key || W.h.ord.some(w => !ws.includes(w))) W.h = { k: key, ord: shuffle(ws), i: 0, bad: {} };
  const H = W.h, cur = H.ord[H.i], fin = H.i >= H.ord.length, snd = EI.audio.ok;
  if (!fin && (!H.til || H.at !== H.i || H.til.some(w => !EI.W[w]))) { H.til = four(cur, EI.focus(EI.rById(S.cur.rid)), key + cur); H.at = H.i; H.no = []; }
  return [fin, '<section class="card hear"><p>' + (fin ? '<b>All ' + H.ord.length + ' found.</b>' : (snd ? 'Listen, then tap the right meaning.' : 'Which one is <b>' + esc(EI.hw(cur)) + '</b>?') + ' <span class="small muted num">' + (H.i + 1) + ' / ' + H.ord.length + '</span>') + '</p>' + (fin || !snd ? '' : '<div><button class="btn primary bigear" data-a="wsHear" aria-label="Hear the word again">' + ic('phones') + '</button></div>') +
    (fin ? H.ord.map(foundRow).join('') : tile4(H.til, 'wsPick', H.no || []) + (H.i ? foundRow(H.ord[H.i - 1]) : '')) + '</section>'];
}
function learnTap(r, L, list) {
  const W = L.ws, fo = EI.focus(r).filter(w => EI.status(w) !== 'Known'), skip = '<button class="btn ghost small" data-a="stage" data-s="read">Skip to the story</button>';
  if (W.ph === 'sort') {
    const kn = W.know.filter(w => fo.includes(w)), n = fo.length - kn.length;
    if (!fo.length) return '<p class="vi">Bạn đã đánh dấu Known mọi từ của bài này.</p>' + list + '<div class="rowg"><button class="btn primary" data-a="stage" data-s="read">Start reading</button></div>';
    return '<section class="card srt"><h2>Which words do you know?</h2><p class="vi">Bấm vào những từ bạn đã biết nghĩa. Các từ đó chỉ được kiểm tra nhanh bằng tai; bạn dành thời gian cho những từ còn lại.</p><div class="srg">' + fo.map(w => { const on = kn.includes(w); return '<button class="srw' + (on ? ' on' : '') + '" data-a="wkTog" data-w="' + esc(w) + '" aria-pressed="' + on + '">' + esc(EI.hw(w)) + (on ? ic('check') : '') + '</button>'; }).join('') + '</div>' +
      '<div class="rowg"><button class="btn primary" data-a="wkGo">' + (kn.length ? 'Check the ' + (kn.length > 1 ? kn.length + ' words' : 'word') + ' I know' : 'Learn ' + n + (n > 1 ? ' words' : ' word')) + '</button><span class="small muted num">' + kn.length + ' known · ' + n + ' to learn</span>' + skip + '</div></section>' + list;
  }
  if (W.ph === 'check') {
    const ws = (W.ck[W.ci] || []).filter(w => EI.W[w]), [fin, box] = hearBox(W, 'c' + W.ci, ws);
    return '<div class="wsn"><p class="eyebrow">Quick check' + (W.ck.length > 1 ? ' · ' + (W.ci + 1) + ' of ' + W.ck.length : '') + '</p>' + skip + '</div>' + box + '<div class="rowg"><button class="btn' + (fin ? ' primary' : '') + '" data-a="wkNext"' + (fin ? '' : ' disabled') + '>' + (W.ci + 1 < W.ck.length ? 'Next' : 'Go on') + '</button></div>';
  }
  let h = '<div class="wsn"><div class="wsd" role="group" aria-label="Word sets">' + W.sets.map((x, i) => '<button class="' + (i === W.k && !W.end ? 'on' : '') + (W.done[i] ? ' ok' : '') + '" data-a="wsGo" data-k="' + i + '" aria-label="Set ' + (i + 1) + '">' + (W.done[i] ? ic('check') : i + 1) + '</button>').join('') + '</div>' + (W.end ? '' : skip) + '</div>';
  if (W.end) return h + endHTML(L, W) + list;
  const ws = wsSet(W), step = W.step || 'meet', bl = bldOf(W), steps = TSTEP.filter(x => x[0] !== 'build' || bl.length), nx = W.k + 1 < W.sets.length ? 'Next set' : 'Finish';
  h += '<div class="wst">' + steps.map((x, i) => '<button class="' + (x[0] === step ? 'on' : '') + '" data-a="wsStep" data-s="' + x[0] + '">' + (i + 1) + '. ' + x[1] + '</button>').join('') + '</div>';
  if (step === 'meet') {
    h += (W.k === 0 ? '<p class="vi">' + (r.pass === 1 ? '' : r.pass === 2 ? 'Bạn đã gặp các từ này ở Pass 1, giờ gặp lại trong chuyện mới. ' : 'Bài này không có từ mới. ') + 'Mỗi lượt vài từ: nhìn, nghe, đặt vào câu; nhóm sau sẽ gọi lại các từ của nhóm trước. Chưa cần gõ từ nào.</p>' : '') + '<section class="card lws lwt">' + W.sets[W.k].filter(w => EI.W[w]).map(w => { const e = EI.W[w]; if (EI.status(w) === 'Known') return knownCard(w);
      return '<div class="lw"><div class="rowg"><b class="def">' + esc(e.hw) + '</b><span class="ipa">' + esc(e.ipa) + '</span><button class="btn icon ghost" data-a="say" data-t="' + esc(e.hw) + '" aria-label="Hear the word">' + ic('phones') + '</button><button class="btn ghost" style="margin-left:auto" data-a="lKnown" data-w="' + esc(w) + '">Known</button></div>' + picH(e) + '<p class="lvi">' + esc(e.vi) + ' <span class="small muted">' + esc(e.pos) + '</span></p>' + exQ(e, true) + '<p class="small muted">' + esc(e.def) + ' · ' + cambA(w, 'Cambridge') + '</p></div>'; }).join('') + '</section><div class="rowg"><button class="btn primary" data-a="wsStep" data-s="hear">Next: hear and find</button></div>' + list;
  } else if (step === 'hear') {
    if (!ws.length) return h + '<p class="vi">Các từ của nhóm này đều đã Known.</p><div><button class="btn primary" data-a="wsNext">Next</button></div>' + list;
    const [fin, box] = hearBox(W, W.k, ws); h += box + '<div class="rowg"><button class="btn' + (fin ? ' primary' : '') + '" data-a="wsStep" data-s="fill">Next: put the words into sentences</button></div>';
  } else if (step === 'fill') {
    if (!ws.length) return h + '<p class="vi">Các từ của nhóm này đều đã Known.</p><div><button class="btn primary" data-a="wsNext">Next</button></div>' + list;
    if (!W.f || W.f.k !== W.k || W.f.xs.some(x => !ws.includes(x.w))) { const sw = shuffle(ws); W.f = Object.assign(newFill(sw.map(exX), EI.others(ws, 3, r.id + W.k, EI.focus(r).filter(w => !W.sets[W.k].includes(w))).map(w => EI.low1(EI.W[w].exSurf, w))), { k: W.k }); }
    const fin = W.f.xs.every(x => W.f.res[x.id]); if (fin) { W.back = [...new Set([...(W.back || []).filter(w => !ws.includes(w)), ...W.f.xs.filter(x => W.f.res[x.id] === 'bad').map(x => x.w)])]; if (!bl.length) W.done[W.k] = 1; }
    h += fillHTML(W.f, 'Bấm một từ trong khung để đặt vào câu đang sáng. Khung có ba từ thừa.') + (fin ? '<div class="rowg"><button class="btn primary" data-a="' + (bl.length ? 'wsStep' : 'wsNext') + '" data-s="build">' + (bl.length ? 'Next: build ' + (W.k ? 'earlier words' : 'the words') : nx) + '</button></div>' : '');
  } else {
    if (!W.b || W.b.k !== W.k) W.b = Object.assign(newBuild((W.k && W.k === W.sets.length - 1 ? [...shuffle(bl.filter(w => !ws.includes(w))), ...shuffle(bl.filter(w => ws.includes(w)))] : shuffle(bl)).map(exX)), { k: W.k });
    const fin = W.b.i >= W.b.xs.length; if (fin) { W.done[W.k] = 1; W.back = W.b.xs.filter(x => W.b.res[x.id] === 'bad' && W.k + 1 < W.sets.length).map(x => x.w); }
    h += '<p class="vi">' + (W.k ? 'Các từ của nhóm trước quay lại: ' : '') + 'nhìn nghĩa, nhớ ra từ, rồi bấm các mảnh theo đúng thứ tự.</p>' + buildHTML(W.b) + (fin ? '<div class="rowg"><button class="btn primary" data-a="wsNext">' + nx + '</button></div>' : '');
  }
  return h;
}
A.wkTog = d => { const W = wsOf(), i = W.know.indexOf(d.w); if (i < 0) W.know.push(d.w); else W.know.splice(i, 1); if (EI.audio.ok) EI.audio.say(EI.hw(d.w)); EI.save(); keep(); };
A.wkGo = () => { const r = EI.rById(S.cur.rid), L = S.lessons[r.id], W = L.ws, kn = W.know.filter(w => EI.isFocus(r, w) && EI.status(w) !== 'Known'); W.fail = [];
  if (kn.length) { W.ck = EI.wordSets(r, kn, 6); if (W.ck.length > 1 && W.ck[W.ck.length - 1].length < 2) W.ck[0].push(...W.ck.pop()); W.ci = 0; W.ph = 'check'; W.h = null; wsShow(1); A.wsHear(); } else { tapSets(r, L); wsShow(1); } };
A.wkNext = () => { const r = EI.rById(S.cur.rid), L = S.lessons[r.id], W = L.ws; W.h = null; if (W.ci + 1 < W.ck.length) { W.ci++; wsShow(1); A.wsHear(); return; } L.kn = W.know.filter(w => !W.fail.includes(w)); tapSets(r, L); wsShow(1); };
/* ----- Learn words, other levels: five or six words at a time — look, hear and find, write ----- */
const wsOf = () => { const L = S.cur.rid && S.lessons[S.cur.rid]; return (L && L.ws) || null; };
const wsNote = (L, w, res) => { const D = L.dr || (L.dr = { first: {} }), f = D.first || (D.first = {}), k = 'V|' + w, bad = { bad: 0, hint: 1, ok: 2 }; if (!(k in f) || bad[res] < bad[f[k]]) f[k] = res; if (res !== 'ok') { L.miss = L.miss || {}; L.miss[w] = 1; } };
const wsSet = W => (W.sets[W.k] || []).filter(w => EI.W[w] && EI.status(w) !== 'Known');
const WSTEP = [['meet', 'Look'], ['hear', 'Hear'], ['write', 'Write']];
const endHTML = (L, W) => {
  const f = (L.dr && L.dr.first) || {}, ks = Object.keys(f), miss = ks.filter(k => f[k] !== 'ok').map(k => k.slice(2)).filter(w => EI.W[w]), n = W.sets.flat().length + (W.ph ? (W.know || []).filter(w => !(W.fail || []).includes(w)).length : 0);
  return '<section class="card"><h2>Ready to read</h2><p class="vi">Bạn đã đi qua ' + n + ' từ.' + (miss.length ? ' Để ý các từ này khi đọc; Practice sẽ chỉ hỏi lại chúng.' : ' Từ nào cũng đúng ngay lần đầu.') + '</p>' + (miss.length ? '<div class="rowg">' + miss.map(w => '<button class="chip" data-a="say" data-t="' + esc(EI.hw(w)) + '">' + esc(EI.hw(w)) + '</button>').join('') + '</div>' : '') + '<div class="rowg"><button class="btn primary" data-a="stage" data-s="read">Start reading</button><button class="btn" data-a="wsAgain">Do the words again</button></div></section>';
};
const knownCard = w => { const e = EI.W[w]; return '<div class="lw known"><div class="rowg"><b class="def">' + esc(e.hw) + '</b><span class="ipa">' + esc(e.ipa) + '</span><button class="btn icon ghost" data-a="say" data-t="' + esc(e.hw) + '" aria-label="Hear the word">' + ic('phones') + '</button><span class="chip" style="margin-left:auto">' + ic('check') + 'Known</span></div><p class="vi">' + esc(e.vi) + '</p><div class="rowg"><button class="btn small" data-a="peek" data-w="' + esc(w) + '">See it again</button><button class="btn ghost small" data-a="lKnown" data-w="' + esc(w) + '">Undo: learn this word</button></div></div>'; };
function learnHTML(r, L) {
  const fo = EI.focus(r);
  const tap = EI.tapR(r);
  if (!L.ws || !L.ws.sets || L.ws.sets.flat().some(w => !EI.W[w]) || !!L.ws.ph !== tap) L.ws = tap ? { ph: 'sort', know: fo.filter(w => EI.status(w) !== 'Known' && ((S.words[w] || {}).step || 0) >= 2), sets: [], k: 0, step: 'meet', back: [], done: {} } : { sets: EI.wordSets(r), k: 0, step: 'meet', back: [], done: {} };
  const W = L.ws, kns = fo.filter(w => EI.status(w) === 'Known'), knb = kns.length ? '<section class="plain knw"><h3>Words you marked as Known</h3><p class="vi">Bấm một từ để xem lại nghĩa và câu ví dụ, hoặc đưa nó trở lại bài học.</p><div class="rowg">' + kns.map(w => '<button class="chip" data-a="peek" data-w="' + esc(w) + '">' + esc(EI.hw(w)) + '</button>').join('') + '</div></section>' : '', list = knb + '<details class="card also"><summary><b>All ' + fo.length + ' words of this story</b></summary><div class="alsol">' + fo.map(w => { const e = EI.W[w], kn = EI.status(w) === 'Known'; return '<div' + (kn ? ' class="kn"' : '') + '><button class="btn icon ghost wsay" data-a="say" data-t="' + esc(e.hw) + '" aria-label="Hear ' + esc(e.hw) + '">' + ic('phones') + '</button> <button class="lk" data-a="peek" data-w="' + esc(w) + '"><b>' + esc(e.hw) + '</b></button> <span class="vi">' + esc(e.vi) + '</span>' + (kn ? ' <button class="btn ghost small" data-a="lKnown" data-w="' + esc(w) + '">Known · undo</button>' : '') + '</div>'; }).join('') + '</div></details>';
  if (tap) return learnTap(r, L, list);
  if (!W.sets.length) return '<p class="vi">Bạn đã đánh dấu Known mọi từ của bài này.</p>' + list + '<div class="rowg"><button class="btn primary" data-a="stage" data-s="read">Start reading</button></div>';
  let h = '<div class="wsn"><div class="wsd" role="group" aria-label="Word sets">' + W.sets.map((x, i) => '<button class="' + (i === W.k && !W.end ? 'on' : '') + (W.done[i] ? ' ok' : '') + '" data-a="wsGo" data-k="' + i + '" aria-label="Set ' + (i + 1) + '">' + (W.done[i] ? ic('check') : i + 1) + '</button>').join('') + '</div><button class="btn ghost small" data-a="stage" data-s="read">Skip to the story</button></div>';
  if (W.end) return h + endHTML(L, W) + list;
  const ws = wsSet(W), step = W.step || 'meet';
  h += '<div class="wst">' + WSTEP.map((x, i) => '<button class="' + (x[0] === step ? 'on' : '') + '" data-a="wsStep" data-s="' + x[0] + '">' + (i + 1) + '. ' + x[1] + '</button>').join('') + '</div>';
  if (!ws.length && step !== 'meet') return h + '<p class="vi">Các từ của nhóm này đều đã Known.</p><div><button class="btn primary" data-a="wsNext">Next</button></div>' + list;
  if (step === 'meet') {
    if (W.k === 0) h += '<p class="vi">' + (r.pass === 1 ? '' : r.pass === 2 ? 'Bạn đã gặp các từ này ở Pass 1, giờ gặp lại trong chuyện mới. ' : 'Bài này không có từ mới. Bạn đã học ' + fo.filter(w => S.words[w]).length + ' trong ' + fo.length + ' từ được ôn ở đây. ') + 'Mỗi lượt chỉ vài từ: nhìn, nghe rồi viết. Từ nào biết chắc rồi thì bấm Known: từ đó không bị hỏi nữa nhưng vẫn nằm đây để xem lại.</p>';
    h += '<section class="card lws">' + W.sets[W.k].filter(w => EI.W[w]).map(w => { const e = EI.W[w];
      if (EI.status(w) === 'Known') return knownCard(w);
      return '<div class="lw"><div class="rowg"><b class="def">' + esc(e.hw) + '</b><span class="small muted">' + esc(e.pos) + '</span><span class="ipa">' + esc(e.ipa) + '</span><button class="btn icon ghost" data-a="say" data-t="' + esc(e.hw) + '" aria-label="Hear the word">' + ic('phones') + '</button><button class="btn ghost" style="margin-left:auto" data-a="lKnown" data-w="' + esc(w) + '">Known</button></div>' +
        picH(e) + '<p>' + esc(e.def) + '</p>' + '<div class="rowg lwv">' + viT(openVi.has(w), e.vi, 'lVi', w) + '<span class="small">' + cambA(w, 'Cambridge') + '</span></div>' + exQ(e, openVi.has(w)) + '</div>'; }).join('') + '</section><div class="rowg"><button class="btn primary" data-a="wsStep" data-s="hear">Next: hear and find</button></div>' + list;
  } else if (step === 'hear') {
    const [fin, box] = hearBox(W, W.k, ws);
    h += box +
      '<div class="rowg"><button class="btn' + (fin ? ' primary' : '') + '" data-a="wsStep" data-s="write">Next: write</button></div>';
  } else {
    const xs = W.xs && W.xs.k === W.k ? W.xs.ws : (W.xs = { k: W.k, ws: shuffle([...ws, ...(W.back || []).filter(w => !ws.includes(w) && EI.W[w]).slice(0, 4)]) }).ws, gr = W.gr, vals = W.val || {};
    h += '<section class="card wrt"><p class="vi">Viết từ còn thiếu theo nghĩa tiếng Việt. Đã cho chữ cái đầu.' + (xs.length > ws.length ? ' Có ' + (xs.length - ws.length) + ' từ của nhóm trước quay lại.' : '') + '</p>' + xs.map(w => { const e = EI.W[w], [a, b] = e.exCloze.split('_____'), g = gr && gr[w], v = vals[w] || '';
      return '<div class="wq' + (g ? ' ' + g : '') + '"><p class="qtext">' + esc(a) + (gr ? '<b class="blank ' + ({ ok: 'right', hint: 'half', bad: 'wrong' }[g]) + '">' + esc(e.exSurf) + '</b>' + (g !== 'ok' ? ' <s class="small">' + esc(v || '—') + '</s>' : '') : '<input class="czin" data-ws="' + esc(w) + '" size="' + Math.max(5, e.exSurf.length + 1) + '" value="' + esc(v) + '" placeholder="' + esc(e.exSurf[0]) + '…" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + esc(e.vi) + '">') + esc(b || '') + '</p><p class="vi">' + esc(e.vi) + ' <span class="small">(' + esc(e.pos) + ')</span>' + (gr ? ' <button class="btn icon ghost wsay" data-a="say" data-t="' + esc(e.exPlain) + '" aria-label="Hear the sentence">' + ic('phones') + '</button>' : '') + '</p></div>'; }).join('') + '</section>' +
      '<div class="rowg">' + (gr ? '<span class="small muted">' + xs.filter(w => gr[w] === 'ok').length + ' / ' + xs.length + ' right</span><button class="btn primary" data-a="wsNext">' + (W.k + 1 < W.sets.length ? 'Next set' : (W.back || []).length && !W.last ? 'One last look' : 'Finish') + '</button>' : '<button class="btn primary" data-a="wsCheck">Check</button>') + '</div>';
  }
  return h;
}
const wsShow = top => { EI.save(); render(); const m = $('#main'); if (m && top) { m.scrollTop = 0; if ($('.bld')) tapSee(); } };
A.wsStep = d => { const W = wsOf(); W.step = d.s; if (d.s === 'fill' && W.f && W.f.xs.every(x => W.f.res[x.id])) W.f = null; if (d.s === 'build' && W.b && W.b.i >= W.b.xs.length) W.b = null; if (d.s === 'write' && W.gr) { W.gr = W.xs = W.val = null; } if (d.s === 'hear') W.h = null; wsShow(1); if (d.s === 'hear') A.wsHear(); if (d.s === 'write') { const x = $('[data-ws]'); if (x && !matchMedia('(max-width:820px)').matches) x.focus(); } };
A.wsGo = d => { const W = wsOf(); W.k = +d.k; W.step = 'meet'; W.end = false; W.gr = W.xs = W.val = W.h = W.f = W.b = null; W.last = 0; wsShow(1); };
A.wsHear = () => { const W = wsOf(), H = W && W.h; if (H && H.i < H.ord.length && EI.audio.ok) EI.audio.say(EI.hw(H.ord[H.i])); };
A.wsPick = d => { const L = S.lessons[S.cur.rid], H = L.ws.h, w = H.ord[H.i]; const ck = L.ws.ph === 'check'; if (d.w === w) { if (!H.bad[w]) wsNote(L, w, 'ok'); else if (ck) L.ws.fail.push(w); H.i++; EI.save(); keep(); setTimeout(A.wsHear, 350); } else { H.bad[w] = 1; (H.no || (H.no = [])).push(d.w); if (!ck) wsNote(L, w, 'hint'); EI.save(); keep(); A.wsHear(); } };
A.wsCheck = () => {
  const L = S.lessons[S.cur.rid], W = L.ws; if (W.gr) { A.wsNext(); return; }
  document.querySelectorAll('[data-ws]').forEach(x => { (W.val || (W.val = {}))[x.dataset.ws] = x.value; });
  if (!Object.values(W.val || {}).some(v => v.trim())) { toast('Type at least one word first.'); return; }
  W.gr = {}; W.xs.ws.forEach(w => { const e = EI.W[w], v = norm(W.val[w] || ''), a = norm(e.exSurf); const c = v && EI.close(w, v), g = v === a ? 'ok' : v && (v === norm(e.hw) || (a.length >= 5 && lev(a, v) === 1) || (c && c.k === 'form')) ? 'hint' : 'bad'; W.gr[w] = g; wsNote(L, w, g); });
  W.back = W.xs.ws.filter(w => W.gr[w] === 'bad'); W.done[W.k] = 1; wsShow();
};
A.wsNext = () => { const W = wsOf(); W.gr = W.xs = W.val = W.h = W.f = W.b = null;
  if (W.k + 1 < W.sets.length) { W.k++; W.step = 'meet'; } else if ((W.back || []).length && !W.last && !W.ph && W.step === 'write') { W.last = 1; W.xs = { k: W.k, ws: shuffle(W.back) }; } else W.end = true;
  wsShow(1); };
A.wsAgain = () => { const L = S.lessons[S.cur.rid]; L.ws = null; delete L.kn; wsShow(1); };
A.reguess = d => { const L = S.lessons[S.cur.rid]; L.guess = +d.i; L.prevOpen = true; EI.save(); keep(); };
A.known = d => {   // a story the learner already knows leaves Today; it stays in the list and can be opened or put back at any time
  const on = !EI.skipped(d.id); EI.setSkip(d.id, on); EI.save();
  if (on) { toast('Bỏ khỏi Today: ' + EI.rById(d.id).title); if (S.cur.v === 'reading') { go({ v: 'today' }); return; } }
  keep();
};
A.guess = d => { if (EI.skipped(S.cur.rid)) EI.setSkip(S.cur.rid, false); const L = S.lessons[S.cur.rid]; L.guess = +d.i; L.stage = 'learn'; EI.save(); render(); $('#main').scrollTop = 0; };
A.lVi = d => { if (openVi.has(d.w)) openVi.delete(d.w); else openVi.add(d.w); keep(); };
A.lKnown = d => { const on = EI.status(d.w) !== 'Known', W = wsOf(); EI.setKnown(d.w, on); if (!on && W && !W.sets.flat().includes(d.w)) { if (W.sets.length) W.sets[Math.min(W.k, W.sets.length - 1)].push(d.w); else W.sets.push([d.w]); } EI.save(); keep(); };   // a word brought back joins the set on screen
A.unKnown = d => { if (EI.status(d.w) === 'Known') { if (S.cur.v === 'reading' && S.cur.rid && EI.isFocus(EI.rById(S.cur.rid), d.w)) A.lKnown(d); else { EI.setKnown(d.w, false); EI.save(); keep(); } } if (d.p) modal(peekH(EI.W[d.w])); else if (sh) drawSheet(); toast('“' + EI.hw(d.w) + '” is no longer marked as Known.'); };
A.stage = d => {
  const r = EI.rById(S.cur.rid), L = S.lessons[r.id]; let s = d.s;
  leave(); EI.audio.stop(); P.on = false; S.cur.focus = false; closeSheet();
  if (s === 'read' && EI.oldTelling(r)) { L.told = r.told; fromTop(L); delete L.back; }   // now they know the new telling, too
  if (s === 'practice') { s = L.pst || 'practice'; if (s === 'practice' && !L.q) newTest(r, L); }
  L.stage = s; if (s === 'practice' || s === 'write' || s === 'done') L.pst = s;
  run = null; EI.save(); render(); if (s !== 'read') $('#main').scrollTop = 0; topPill(); pushNav();
};
A.longTest = () => { const r = EI.rById(S.cur.rid), L = S.lessons[r.id]; newTest(r, L, true); L.stage = L.pst = 'practice'; run = null; EI.save(); render(); $('#main').scrollTop = 0; };
A.retake = () => { const r = EI.rById(S.cur.rid), L = S.lessons[r.id]; newTest(r, L); L.stage = L.pst = 'practice'; run = null; EI.save(); render(); $('#main').scrollTop = 0; };
A.tHl = (d, el) => { S.settings.hl = !S.settings.hl; EI.save(); $('#reader').classList.toggle('hl', S.settings.hl); el.classList.toggle('on', S.settings.hl); };
A.tGr = (d, el) => { S.cur.gr = !S.cur.gr; EI.save(); $('#reader').classList.toggle('gr', S.cur.gr); el.classList.toggle('on', S.cur.gr); if (S.cur.gr) toast('Blue underline = grammar of this story. Tap one to open the lesson.'); };
A.tVeil = (d, el) => { S.cur.veil = !S.cur.veil; EI.save(); $('#reader').classList.toggle('veil', S.cur.veil); el.classList.toggle('on', S.cur.veil); if (S.cur.veil) toast('Text is hidden until you hear each sentence.'); };
function paintRead() { const m = $('#main'), b = $('.rdbar i'), a = $('#reader'); if (!b || !a) return; const t = a.offsetTop, h = a.offsetHeight - m.clientHeight * 0.6; b.style.width = Math.max(0, Math.min(100, (m.scrollTop - t + 80) / Math.max(1, h) * 100)) + '%'; }
const FS = [0.9, 1, 1.15, 1.3], PAPER = [['light', 'Light'], ['dark', 'Dark'], ['sepia', 'Paper'], ['system', 'Auto']], LH = [[1.55, 'Tight'], [1.75, 'Normal'], [2.05, 'Loose']];
const typeH = () => { const st = S.settings, i = FS.indexOf(st.fs); return '<h2>Text and paper</h2><div class="rowg"><button class="btn" data-a="tySize" data-d="-1"' + (i <= 0 ? ' disabled' : '') + ' aria-label="Smaller text">A−</button><button class="btn" data-a="tySize" data-d="1"' + (i >= FS.length - 1 ? ' disabled' : '') + ' aria-label="Larger text">A+</button></div><div class="rowg">' + LH.map(x => '<button class="btn small' + ((st.lh || 1.75) === x[0] ? ' on' : '') + '" data-a="tyLh" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + '</div><div class="papers">' + PAPER.map(x => '<button class="pp ' + x[0] + (st.theme === x[0] ? ' on' : '') + '" data-a="tyPaper" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + '</div><div class="rowg"><span class="small muted">Player: back / forward by</span>' + STEPS.map(x => '<button class="btn small' + (step() === x ? ' on' : '') + '" data-a="tyStep" data-v="' + x + '">' + x + ' s</button>').join('') + '</div><p class="reader">She opened the letter and read it twice.</p><div><button class="btn primary" data-a="closeModal">Done</button></div>'; };
const tyShow = () => { EI.save(); applyTheme(); modal(typeH()); };
A.tType = () => modal(typeH());
A.tySize = d => { S.settings.fs = FS[Math.max(0, Math.min(FS.length - 1, (FS.indexOf(S.settings.fs) < 0 ? 1 : FS.indexOf(S.settings.fs)) + +d.d))]; tyShow(); };
A.tyLh = d => { S.settings.lh = +d.v; tyShow(); };
const secBtns = (b, f, n) => { if (b) { b.innerHTML = '<span class="seci">' + icSec(-1, n) + '</span>'; b.setAttribute('aria-label', 'Go back ' + n + ' seconds'); } if (f) { f.innerHTML = '<span class="seci">' + icSec(1, n) + '</span>'; f.setAttribute('aria-label', 'Go forward ' + n + ' seconds'); } };
A.tyStep = d => { S.settings.seek = +d.v; EI.save(); const b = $('.player [data-a=pBack]'), f = $('.player [data-a=pFwd]'), q = $('#pstep'); secBtns(b, f, d.v); if (q) q.value = d.v; modal(typeH()); };
A.tyPaper = d => { S.settings.theme = d.v; tyShow(); };
A.picBig = d => { const r = EI.rById(d.id); modal('<figure class="zoomed">' + big(r) + '</figure><p><b>' + esc(r.title) + '</b></p><div><button class="btn" data-a="closeModal">Close</button></div>'); $('#modal').firstElementChild.classList.add('zoomd'); };
A.toTop = () => { holding = null; const m = $('#main'), b = $('#totop'); if (b) b.remove(); if (m) m.scrollTo({ top: 0, behavior: 'smooth' }); };
A.tFocus = () => { const m = $('#main').scrollTop; S.cur.focus = !S.cur.focus; EI.save(); render(); $('#main').scrollTop = m; };
const copyFix = (what, lv, t) => {
  const msg = 'Tôi đang học tiếng Anh, trình độ ' + lv + '. ' + what + '\nHãy: (1) chỉ ra từng lỗi, giải thích ngắn bằng tiếng Việt và đưa câu đúng; (2) viết lại cả đoạn cho tự nhiên nhưng vẫn dùng từ dễ; (3) nêu một lỗi tôi nên chú ý nhất.\n\nĐoạn của tôi:\n' + t;
  const done = () => toast('Copied. Paste it into Claude.'), fail = () => { const x = document.createElement('textarea'); x.value = msg; document.body.appendChild(x); x.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } x.remove(); if (ok) done(); else toast('Could not copy on this browser.'); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg).then(done, fail); else fail();
};
A.wCopy = () => {
  const r = EI.rById(S.cur.rid), L = S.lessons[r.id], t = ($('#wr') ? $('#wr').value : L.text || '').trim(); if (!t) { toast('Write a few sentences first.'); return; }
  L.text = t; EI.save();
  copyFix('Tôi vừa đọc bài “' + r.title + '” và viết đoạn dưới đây.', r.job ? 'B1' : r.level, t);
};
A.how = d => { const L = S.lessons[S.cur.rid]; keepText(L); if (HEAR.on) { HEAR.on = 0; try { HEAR.x.stop(); } catch (e) { /* already stopped */ } } if (rec.on) A.recToggle(); L.how = d.k; CK = null; EI.save(); keep(); };
A.wShow = () => { const L = S.lessons[S.cur.rid]; L.text = $('#wr').value; L.shown = true; EI.save(); render(); };
A.finishLesson = () => {
  const r = EI.rById(S.cur.rid), L = S.lessons[r.id], t = EI.today();
  [L.said, L.text].forEach(x => { if ((x || '').trim()) S.sentences.push({ en: x.trim(), kind: 'written', d: t, src: r.title }); }); delete L.said;
  L.stage = L.pst = 'done'; delete L.ws; delete L.cue; L.doneDay = t; L.fin = Date.now(); S.lastKind = 'reading';
  EI.lessonWords(r, L);
  if (!S.facts.includes(r.id)) S.facts.push(r.id);
  if (!L.rd) { EI.log('l', 1); EI.log('w', r.wc); } EI.save(); render(); $('#main').scrollTop = 0;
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
    '<div class="ptrack"><input type="range" id="pseek" min="0" max="1" step="0.1" value="0" aria-label="Position in the story"><span id="ptime" class="ptime">0:00 / 0:00</span>' +
    '<select id="prate" aria-label="Speed">' + RATES.map(x => '<option value="' + x + '"' + (S.settings.rate === x ? ' selected' : '') + '>' + x + '×</option>').join('') + '</select></div>' +
    '<div class="pctl">' + ic('phones') +
    '<button class="btn icon" data-a="pPrev" aria-label="Previous sentence">' + ic('prev') + '</button>' +
    '<button class="btn icon" id="pplay" data-a="pPlay" aria-label="Play or pause">' + ic('play') + '</button>' +
    '<button class="btn icon" data-a="pNext" aria-label="Next sentence">' + ic('next') + '</button>' +
    '<button class="btn icon" data-a="pAgain" aria-label="Hear this sentence again">' + ic('again') + '</button>' +
    '<span class="pseekg"><button class="btn small" data-a="pBack" aria-label="Go back ' + step() + ' seconds"><span class="seci">' + icSec(-1, step()) + '</span></button>' +
    '<select id="pstep" aria-label="How far back or forward">' + STEPS.map(x => '<option value="' + x + '"' + (step() === x ? ' selected' : '') + '>' + x + ' s</option>').join('') + '</select>' +
    '<button class="btn small" data-a="pFwd" aria-label="Go forward ' + step() + ' seconds"><span class="seci">' + icSec(1, step()) + '</span></button></span>' + '</div></div>';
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
  EI.audio.say(r.S[P.i].plain, { start, next: auto ? r.S.slice(P.i + 1, P.i + 4).map(o => o.plain) : null, onend: ok => { if (seq !== P.seq) return; if (ok && auto && P.on) { if (P.i + 1 < r.S.length) { P.i++; speakIdx(true); } else { P.on = false; paintPlayer(); rdMark(); } } else if (!ok) { P.on = false; paintPlayer(); } } });
}
const seenFirst = () => { const m = $('#main'), a = $('#reader'); if (!m || !a) return 0; const t = m.getBoundingClientRect().top, q = a.getBoundingClientRect(); if (q.top > t || q.bottom < t + 80) return 0; const x = [...a.querySelectorAll('.sn')].find(x => x.getBoundingClientRect().top >= t - 4); return x ? +x.dataset.si : 0; };   // the first play of a story starts with the first whole sentence on the screen
A.pPlay = () => { if (!EI.audio.ok) { toast('This device has no speech voice.'); return; } const r = EI.rById(S.cur.rid); if (P.rid !== r.id) { P.rid = r.id; P.i = seenFirst(); } P.on = !P.on; if (P.on) speakIdx(true); else { P.start = EI.audio.pos() || 0; P.seq++; EI.audio.stop(); paintPlayer(); EI.save(); } };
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

/* ----- a film at the end of the text: drawn in the page from js/film.js + data/films/<id>.js, with the voice of the story ----- */
function filmHTML(r) {
  if (EI.inlined || !EI.FILMS.includes(r.id)) return '';
  const b = (a, i, t) => '<button class="btn icon" data-a="' + a + '" aria-label="' + t + '" title="' + t + '">' + ic(i) + '</button>', tg = (k, t) => '<button class="chip' + (S.settings[k] === 0 ? '' : ' on') + '" data-a="fSet" data-k="' + k + '" aria-pressed="' + (S.settings[k] !== 0) + '">' + t + '</button>';
  return '<section class="filmc" id="film"><div class="fhd"><h2>Watch the story</h2><p class="vi">' + (EI.fullFilm(r.id) ? 'Phim vẽ kể đủ cả bài, từng câu một.' : 'Phim vẽ bản ngắn, kể bằng một phần các câu trong bài.') + ' Xem sau khi đọc, vì phim cho biết phần kết.</p></div>' +
    '<figure class="film' + (S.settings.fen === 0 ? ' noen' : '') + (S.settings.fvi === 0 ? ' novi' : '') + '" data-id="' + r.id + '"><div class="fpic" data-a="fPlay"><button class="fbig" data-a="fPlay" aria-label="Play the film">' + ic('play') + '</button></div><div class="fcap" lang="en"></div>' +
    '<div class="fctl">' + b('fPlay', 'play', 'Play or pause the film') + b('fPrev', 'prev', 'Previous sentence of the film') + b('fAgain', 'again', 'Hear this sentence of the film again') + b('fNext', 'next', 'Next sentence of the film') +
    '<input type="range" class="fseek" min="0" max="1" step="0.1" value="0" aria-label="Position in the film"><span class="ftime num"></span>' + b('fFull', 'zoom', 'Full screen') + '</div></figure>' +
    '<div class="rowg fset"><span class="small muted">Show:</span>' + tg('fen', 'English') + tg('fvi', 'Tiếng Việt') + tg('fsnd', 'Sound effects') + '</div><p class="vi small fnote"></p></section>';
}
let filmIO = null;
function filmIn() {   // the code of a film is loaded when its place comes near the screen
  if (filmIO) { filmIO.disconnect(); filmIO = null; } const x = $('.film'); if (!x) return;
  const id = x.dataset.id, go = () => { if (x.isConnected) filmMount(x, EI.rById(id)); };
  if (EI.film && EI.film.has(id)) { go(); return; }
  const load = () => (EI.film ? Promise.resolve() : loadScripts(['js/film.js'])).then(() => EI.film.has(id) || loadScripts(['data/films/' + id + '.js'])).then(go).catch(() => { const n = $('.fnote'); if (n) n.textContent = 'Không tải được phim. Kiểm tra mạng rồi mở lại bài.'; });
  if (typeof IntersectionObserver === 'undefined') { load(); return; }
  filmIO = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { filmIO.disconnect(); filmIO = null; load(); } }, { root: $('#main'), rootMargin: '900px' }); filmIO.observe(x);
}
let filmSee = null;   // on a phone the film’s own controls and the player of the story would lie on top of each other
function filmMount(x, r) {
  if (filmSee) filmSee.disconnect(); if (typeof IntersectionObserver !== 'undefined') { filmSee = new IntersectionObserver(es => { const m = $('#main'); if (m) m.classList.toggle('filmon', es[es.length - 1].intersectionRatio > .45); }, { root: $('#main'), threshold: [0, .3, .45, .6, 1] }); filmSee.observe(x); }
  EI.film.mount(x, r, { icon: ic, end: () => rdMark(1), before: () => { if (P.on) { P.on = false; P.seq++; paintPlayer(); } if (sh) closeSheet(); } });
  // all captions lie on top of each other, so the space under the picture always fits the longest one
  x.querySelector('.fcap').innerHTML = '<div class="fc on" data-k="-1"><p class="vi" lang="vi">Bấm vào một từ dưới hình: phim dừng lại và hiện nghĩa của từ đó.</p></div>' + EI.film.slots().map((s, k) => { const n = s.o.plain.length; let c = 0;
    return '<div class="fc" data-k="' + k + '"><p class="fen"><span class="sn" data-si="' + s.i + '">' + s.o.tk.map((t, j) => { const f = (c / n).toFixed(3); c += t.t.length; return t.w ? '<span class="tk' + (t.tg ? ' tg' : '') + '" data-j="' + j + '" data-f="' + f + '">' + esc(t.t) + '</span>' : esc(t.t); }).join('') + '</span></p><p class="fvi" lang="vi">' + esc(s.o.vi) + '</p></div>'; }).join('');
  const n = $('.fnote'); if (n) n.textContent = EI.film.note(); if (EI.film.time() > 0) EI.film.show();
}
A.fPlay = () => { if (EI.film) EI.film.toggle(); };
A.fPrev = () => { if (EI.film) EI.film.sentence(-1); }; A.fNext = () => { if (EI.film) EI.film.sentence(1); }; A.fAgain = () => { if (EI.film) EI.film.sentence(0); };
A.fFull = () => { const x = $('.film'); if (document.fullscreenElement) document.exitFullscreen(); else if (x && document.fullscreenEnabled && x.requestFullscreen) x.requestFullscreen().catch(() => {}); else if (x) fsx(!x.classList.contains('fsx')); };
const fsx = on => { const x = $('.film'); document.documentElement.classList.toggle('fsx', !!(on && x)); if (x) x.classList.toggle('fsx', !!on); if (EI.film) EI.film.resize(); if (on && innerHeight > innerWidth) toast('Xoay ngang điện thoại để phim to hơn. Bấm lại nút này để thoát.'); };   // an iPhone has no full screen for a page: the film covers the window
A.fSet = (d, e) => { const v = S.settings[d.k] === 0 ? 1 : 0; S.settings[d.k] = v; EI.save(); e.classList.toggle('on', !!v); e.setAttribute('aria-pressed', !!v); const x = $('.film'); if (d.k === 'fsnd') { if (EI.film) EI.film.sound(); } else if (x) x.classList.toggle(d.k === 'fen' ? 'noen' : 'novi', !v); };
document.addEventListener('fullscreenchange', () => { if (EI.film) EI.film.resize(); });
document.addEventListener('input', e => { if (e.target.classList && e.target.classList.contains('fseek') && EI.film) EI.film.seek(+e.target.value); });

/* ----- word / sentence sheet ----- */
function openSheet(si, j) {
  const r = EI.rById(S.cur.rid), o = r.S[si];
  sh = { r, o, j, t: j == null ? null : o.tk[j], vi: !!(sh && sh.vi), viW: false, shadow: false };
  rec.url = null; rec.rhy = null; rec.owner = 'sheet';
  rec.err = '';
  const jump = P.on && (P.rid !== r.id || P.i !== si);   // playing: go straight to the sentence that was tapped
  P.i = si; P.rid = r.id; P.touched = true; P.start = 0;
  const L = S.lessons[r.id]; if (L && sh.t && sh.t.w) { const w = sh.t.t.toLowerCase(), tp = L.tp || (L.tp = []); if (!tp.some(x => r.S[x[0]] && r.S[x[0]].tk[x[1]] && r.S[x[0]].tk[x[1]].t.toLowerCase() === w) && tp.length < 60) { tp.push([si, j]); EI.save(); const b = $('#tapped'); if (b) b.innerHTML = tappedHTML(r, L); } }
  if (jump) speakIdx(true); else paintPlayer();
  drawSheet();
}
/* the words the learner tapped in this story, in one place at its end: nothing to do, unless a word is worth keeping */
function tappedHTML(r, L) {
  const xs = (L.tp || []).map(([si, j]) => { const o = r.S[si], t = o && o.tk[j]; return t && t.w ? { si, j, t } : null; }).filter(Boolean); if (!xs.length) return '';
  const n = xs.filter(x => { const e = EI.W[x.t.lem || EI.lem1(x.t.t)]; return !(x.t.tg || e && EI.status(e.w) !== 'New' || S.mine[x.t.t.toLowerCase()]); }).length;
  return '<section class="card tapd"><h2>Words you looked up</h2><p class="vi">' + 'Từ nào bạn đã mở nghĩa thì được giữ lại ở Vocabulary → Looked up và được hỏi lại từ ngày mai.' + (n ? ' Từ khác muốn gặp lại thì bấm ngôi sao.' : '') + '</p><div class="alsol">' + xs.map((x, i) => {
    const e = EI.W[x.t.lem || EI.lem1(x.t.t)], g = !x.t.tg && glossOf(r, x.t.t), k = EI.look(x.t.t) || {}, vi = g || (x.t.tg && e ? e.vi : k.alt || (e ? e.vi : k.vi)) || '', on = x.t.tg || e && EI.status(e.w) !== 'New' || S.mine[x.t.t.toLowerCase()], ph = EI.phraseAt(r.S[x.si], x.j);
    return '<div><button class="btn icon ghost" data-a="say" data-t="' + esc(e && !g ? e.hw : x.t.t) + '" aria-label="Hear the word">' + ic('phones') + '</button><a href="#" data-a="tpGo" data-i="' + i + '"><b>' + esc(x.t.t) + '</b></a><span class="vi">' + esc(vi) + (ph ? ' <span class="phi"><b>' + esc(ph.en) + '</b> ' + esc(ph.vi) + '</span>' : '') + '</span>' + (on ? '' : '<button class="btn icon ghost" data-a="tpAdd" data-i="' + i + '" aria-label="Add to my review" title="Add to my review">' + ic('star') + '</button>') + '</div>'; }).join('') + '</div></section>';
}
const tpAt = d => { const r = EI.rById(S.cur.rid), L = S.lessons[r.id], xs = (L.tp || []).filter(([si, j]) => r.S[si] && r.S[si].tk[j] && r.S[si].tk[j].w); return [r, L, xs[+d.i]]; };
A.tpGo = d => { const [r, , x] = tpAt(d); if (!x) return; const el = document.querySelector('.sn[data-si="' + x[0] + '"]'); if (el) el.scrollIntoView({ block: 'center' }); openSheet(x[0], x[1]); };
A.tpAdd = d => { const [r, L, x] = tpAt(d); if (!x) return; const t = r.S[x[0]].tk[x[1]], e = EI.W[t.lem || EI.lem1(t.t)]; if (e) EI.enroll(e.w, EI.today()); else EI.addMine(r, x[0], x[1]); EI.save(); const b = $('#tapped'); if (b) b.innerHTML = tappedHTML(r, L); toast('Added to your reviews.'); };
const SIDE0 = '<p class="small muted vi">Bấm vào một từ để xem nghĩa, nghe và tra từ điển; bấm vào một câu để nghe và xem bản dịch. Nội dung hiện ở khung này.</p>';
function closeSheet() { sh = null; if (HEAR.on) { HEAR.on = 0; try { HEAR.x.abort(); } catch (e) { /* already stopped */ } } const s = $('#sheet'); if (s) { s.hidden = true; s.innerHTML = ''; } const sd = $('#side'); if (sd) sd.innerHTML = SIDE0; if (rec.on && rec.mr) rec.mr.stop(); }
function glossOf(r, t) { const g = r.gloss || {}, k = t.toLowerCase(); return g[k] || g[k.replace(/(es|s|ed|d|ing)$/, '')] || g[k.replace(/(s|d)$/, '')] || null; }
// a target word in the word panel: the sentence where the learner met it before, in another story
function metSheet(e, r) {
  const ms = metIn(e, r.id); if (!ms.length) return '';
  const m = ms[(sh.mi || 0) % ms.length];
  return '<div class="met"><p class="small muted">You met it in “' + esc(m.r.title) + '”' + (ms.length > 1 ? ' <button class="btn small ghost" data-a="shMet">another (' + ms.length + ')</button>' : '') + '</p>' + metQ(m, sh.viW) + '</div>';
}
/* ----- the rhythm of a sentence: loudness of the model and of the learner on one time line, measured in the browser ----- */
function envelope(buf) {   // loudness every 20 ms, silence at both ends removed; pauses = quiet stretches of 0.2 s or more
  const d = buf.getChannelData(0), n = Math.round(buf.sampleRate * 0.02), e = [];
  for (let i = 0; i + n <= d.length; i += n) { let q = 0; for (let k = i; k < i + n; k++) q += d[k] * d[k]; e.push(Math.sqrt(q / n)); }
  const top = e.slice().sort((a, b) => b - a)[Math.floor(e.length * 0.03)] || 0; if (top < 0.004) return null;
  const lim = top * 0.1, on = e.map(x => x > lim); let a = on.indexOf(true), b = on.lastIndexOf(true); const v = e.slice(a, b + 1).map(x => Math.min(1, x / top));
  let p = 0, run0 = 0; on.slice(a, b + 1).forEach(x => { if (x) { if (run0 >= 10) p++; run0 = 0; } else run0++; });
  return { v, s: v.length * 0.02, p };
}
async function rhythm(text, blob) {
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; const cx = new C();
  try {
    const f = EI.audio.fileFor(text), dec = b => new Promise((res, rej) => { const q = cx.decodeAudioData(b, res, rej); if (q && q.catch) q.catch(rej); });
    const me = envelope(await dec(await blob.arrayBuffer())), m = f ? envelope(await dec(await (await fetch(f.url)).arrayBuffer())) : null;
    return me ? { me, m } : { quiet: 1 };
  } catch (e) { return null; } finally { cx.close(); }
}
function rhyHTML(x) {
  if (x.quiet) return '<p class="vi">Gần như không nghe thấy tiếng. Kiểm tra micro rồi thu lại.</p>';
  const T = Math.max(x.me.s, x.m ? x.m.s : 0), W = 300, H = 34, sec = n => n.toFixed(1).replace('.', ',') + ' giây', cut = n => n ? 'ngắt ' + n + ' lần' : 'không ngắt';
  const wave = (e, c) => { const k = 0.02 / T * W, st = Math.max(1, Math.round(1.6 / k)); let d = ''; for (let i = 0; i < e.v.length; i += st) { const h = Math.max(0.6, Math.max(...e.v.slice(i, i + st)) * H / 2 * 0.95); d += 'M' + (i * k + 0.8).toFixed(1) + ' ' + (H / 2 - h).toFixed(1) + 'v' + (2 * h).toFixed(1); } return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="wave ' + c + '" preserveAspectRatio="none" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  const q = x.m ? x.me.s / x.m.s : 1;
  return '<div class="rhy">' + (x.m ? '<span>Model</span>' + wave(x.m, 'm') : '') + '<span>You</span>' + wave(x.me, 'y') + '</div><p class="vi">' + (x.m ? 'Mẫu ' + sec(x.m.s) + ', ' + cut(x.m.p) + '. ' : '') + 'Bạn ' + sec(x.me.s) + ', ' + cut(x.me.p) + '.' +
    (x.m && x.me.p > x.m.p ? ' Thử nói liền các từ trong một cụm, chỉ ngắt ở chỗ mẫu ngắt.' : x.m && q > 1.35 ? ' Bạn nói chậm hơn mẫu ' + q.toFixed(1).replace('.', ',') + ' lần; các từ nhỏ (a, the, of, to) có thể nói lướt nhanh hơn.' : x.m && q < 0.75 ? ' Bạn nói nhanh hơn mẫu khá nhiều; thử giữ đủ các âm cuối.' : x.m ? ' Độ dài gần với mẫu.' : '') + '</p>';
}
// six lines worth saying: short sentences with a target word, spread over the story
function sayLines(r) {
  const xs = r.S.filter(o => { const n = o.plain.split(' ').length; return n >= 5 && n <= 13 && o.tk.some(t => t.tg); }), out = [];
  for (let k = 0; k < 6; k++) { const mid = (k + 0.5) / 6 * r.S.length, c = xs.filter(o => !out.includes(o)).sort((a, b) => Math.abs(a.i - mid) - Math.abs(b.i - mid))[0]; if (c) out.push(c); }
  return (out.length ? out : r.S.slice(0, 6)).map(o => o.i).sort((a, b) => a - b);
}
function spkLine(lines, li) {
  const on = document.querySelector('.sn[data-si="' + lines[li] + '"]'); if (on) on.scrollIntoView({ block: 'center' });
  P.on = false; if (rec.on && rec.mr) rec.mr.stop(); rec.url = null; rec.rhy = null; openSheet(lines[li], null); sh.shadow = true; sh.vi = true; sh.lines = lines; sh.li = li; drawSheet();
}
A.spk = d => { const r = EI.rById(S.cur.rid); if (d.go) { const w = $('#wr'); if (w) S.lessons[r.id].text = w.value; A.stage({ s: 'read' }); } spkLine(sayLines(r), 0); A.shSay(); };
A.spkGo = d => { spkLine(sh.lines, Math.max(0, Math.min(sh.lines.length - 1, sh.li + +d.d))); A.shSay(); };
function drawSheet() {
  if (!sh) return;
  const { r, o, t } = sh; let h = '';
  const xb = '<button class="btn icon ghost" data-a="closeSheet" aria-label="Close">' + ic('x') + '</button>', close = t ? '' : '<div class="rowg"><b>This sentence</b><span style="flex:1"></span>' + xb + '</div>';
  if (t) {
    const lem = t.lem || EI.lem1(t.t), e = lem && EI.W[lem], g0 = !t.tg && glossOf(r, t.t), gl = !e && (g0 || (EI.look(t.t) || {}).vi), ctx = e && g0, on = sh.viW;   // ctx: untagged word whose meaning in this story differs from the list entry (World’s Fair vs fair = công bằng)
    const alt = e && !t.tg && !ctx && (EI.look(t.t) || {}).alt, ph = EI.phraseAt(o, sh.j), mean = ctx || alt || (e ? e.vi : gl);   // alt: can = có thể, before the entry can = lon
    h += '<div class="rowg shw"><span class="sw">' + esc(t.t) + '</span>' + (e && !alt ? '<span class="ipa">' + esc(e.ipa) + '</span>' : '') + '<button class="btn icon" data-a="say" data-t="' + esc(e ? e.hw : t.t) + '" aria-label="Hear the word">' + ic('phones') + '</button><span style="flex:1"></span>' + xb + '</div>' +
      (mean ? viT(on, mean, 'shViW') : '<p class="vi">Chưa có mục cho từ này. Xem bản dịch cả câu bên dưới, hoặc mở từ điển.</p>');
    if (on && ctx) h += '<p class="small muted">Trên là nghĩa trong câu này. Nghĩa thường gặp của <b>' + esc(e.hw) + '</b>: ' + esc(e.vi) + '</p>';
    if (on && alt) h += '<p class="vi">Nghĩa khác, có trong bộ từ của web: ' + esc(e.vi) + ' <i>(' + esc(e.pos) + ')</i></p>';
    if (ph) h += '<div class="phb"><p><b>' + esc(ph.at.map((k, i) => (i && k - ph.at[i - 1] > 2 ? '… ' : '') + o.tk[k].t).join(' ')) + '</b> <span class="muted small">phrase in this sentence</span></p>' + (on ? '<p class="vibox">' + esc(ph.vi) + '</p>' : '') + '</div>';
    if (e && !alt) h += (e.hw !== t.t.toLowerCase() ? '<p class="small muted">form of <b>' + esc(e.hw) + '</b> · ' + esc(e.pos) + '</p>' : '<p class="small muted">' + esc(e.pos) + '</p>') + (ctx ? '' : picH(e)) + '<p class="def">' + esc(e.def) + '</p>' +
      (ctx ? '' : metSheet(e, r)) + (e.fam ? '<p class="small"><span class="muted">Word family:</span> ' + esc(e.fam) + '</p>' : '') + (x => x ? '<p class="small rtl">' + x + '</p>' : '')(rootLine(e.hw)) +
      (t.tg || ctx ? '' : '<p class="small muted">Nghĩa trong từ điển của từ này; trong câu có thể khác đôi chút — xem bản dịch câu.</p>');
    h += '<p class="small">' + cambA(e ? e.w : t.t) + (e ? ' · <a href="#" data-a="word" data-w="' + esc(e.w) + '">full entry</a>' : '') + '</p>';
    const mk = t.t.toLowerCase(), own = !e || ctx || alt, stt = own ? null : EI.status(e.w), W0 = own ? S.mine[mk] : S.words[e.w], kept = W0 && W0.lk ? ' · in “Looked up”' : '';   // opening the meaning keeps the word (A.shViW)
    h += '<div class="shact">';
    if (stt === 'Known') h += '<p class="small muted"><i class="st Known"></i> Marked as Known' + kept + '</p><div><button class="btn small" data-a="unKnown" data-w="' + esc(e.w) + '">Ask me this word again</button></div>';
    else if (!own) h += stt === 'New' ? '<div><button class="btn" data-a="shAdd">' + ic('star') + 'Add to my review</button></div>' : '<div class="rowg"><span class="small muted"><i class="st ' + stt + '"></i> In your review plan' + kept + '</span><button class="btn ghost small" data-a="shKn" data-w="' + esc(e.w) + '">' + ic('know') + 'I know this word</button></div>';
    else h += W0 ? '<div class="rowg"><span class="small muted">In your review plan' + kept + '</span>' + '<button class="btn ghost small" data-a="shRm">Take it out</button>' + '</div>' : '<div><button class="btn" data-a="shAdd">' + ic('star') + 'Add to my review</button></div>';
    h += '<button class="btn ghost small shmini" data-a="shSent">This sentence ↓</button></div>';
    if (t.g && EI.gById(t.g)) h += '<div><button class="btn" data-a="gram" data-id="' + t.g + '">Grammar here: ' + esc(EI.gById(t.g).title) + '</button></div>';
  }
  const cut = h.length; if (t) h += '<i id="shsent"></i>';
  const pcs = o.plain.split(' ').length >= 10 ? EI.pieces(o.plain) : [], inP = pcs.length > 1 && (sh.shadow || S.settings.pcs);   // the pieces a voice makes; always shown for speaking
  h += (inP ? '<p class="exq pcs">' + pcs.map(x => '<span>' + esc(x) + '</span>').join(' ') + '</p>' : S.settings.flow ? '' : '<p class="exq">' + esc(o.plain) + '</p>') + (sh.vi ? '<p class="viline">' + esc(o.vi) + '</p>' : '');
  if (S.settings.flow) h += '<div class="flb">' + flowHTML(o.plain) + '<ul class="vi">' + flowWhy(o.plain, 3) + '</ul></div>';
  if (S.settings.vbs && !sh.shadow) h += lxHTML(o.plain);
  const saved = S.sentences.some(x => x.kind === 'saved' && x.en === o.plain);
  h += '<div class="ribb">' + rib('shSay', 'phones', 'Hear', null, 'Nghe câu này', ' aria-label="Hear this sentence"') + rib('shVi', 'lang', 'Dịch', !!sh.vi, 'Bản dịch của câu') + (pcs.length > 1 && !sh.shadow ? rib('shPcs', 'pieces', 'Pieces', !!S.settings.pcs, 'Chia câu thành từng cụm') : '') + rib('shFlow', 'wave', 'Sounds', !!S.settings.flow, 'Câu này nghe ra sao khi nói liền') + rib('shVbs', 'verb', 'Verbs', !!S.settings.vbs, 'Động từ trong câu này đang ở thì nào, vì sao') +
    (sh.lines ? '' : rib('shSave', 'star', saved ? 'Saved' : 'Save', !!saved, 'Giữ câu này để ôn') + rib('shShadow', 'mic', 'Speak', !!sh.shadow, 'Nói theo và so với giọng mẫu')) + '</div>';
  if (sh.shadow) h += '<div class="note spk">' + (sh.lines ? '<div class="rowg"><b>Line ' + (sh.li + 1) + ' of ' + sh.lines.length + '</b><span style="flex:1"></span><button class="btn icon" data-a="spkGo" data-d="-1"' + (sh.li ? '' : ' disabled') + ' aria-label="Previous line">' + ic('back') + '</button><button class="btn icon" data-a="spkGo" data-d="1"' + (sh.li + 1 < sh.lines.length ? '' : ' disabled') + ' aria-label="Next line">' + ic('fwd') + '</button></div>' : '') +
    (rec.err ? '<p class="small" style="color:var(--bad)">' + esc(rec.err) + '</p>' : '') +
    '<div class="rowg"><button class="btn' + (rec.on || !rec.url ? ' primary' : '') + '" data-a="recToggle">' + ic('mic') + (rec.on ? 'Stop recording' : rec.url ? 'Record again' : 'Record') + '</button>' + (rec.url && !rec.on ? '<button class="btn primary" data-a="recCompare">' + ic('play') + 'Model, then me</button>' : '') + (SR() ? '<button class="btn" data-a="hear1">' + ic('mic') + (HEAR.on ? 'Listening…' : sh.said ? 'Say it again' : 'What does it hear?') + '</button>' : '') + '</div>' + heardHTML() +
    (rec.rhy && !rec.on ? rhyHTML(rec.rhy) : '<p class="vi">Nghe câu, thu giọng mình, rồi nghe hai bản liền nhau. Mỗi dòng là một cụm: đọc liền trong cụm, ngắt nhẹ ở cuối dòng. Hình nhịp nói sẽ hiện ở đây để so độ dài và chỗ ngắt. Bản thu chỉ nằm trong bộ nhớ của trang, không lưu, không gửi đi đâu, không chấm điểm.' + (SR() ? ' Riêng <b>What does it hear?</b> thì trình duyệt gửi câu bạn nói tới máy chủ của hãng làm ra nó để đổi thành chữ, rồi chỉ ra từ nào máy không nghe ra.' : '') + '</p>') + '</div>';
  const side = $('#side'), s = $('#sheet');
  if (side && side.offsetParent) {   // wide screen: the empty space beside the story holds it (word on top, sentence below)
    side.innerHTML = (cut ? '<section class="card sidecard">' + close + h.slice(0, cut) + '</section><section class="card sidecard">' : '<section class="card sidecard">' + close) + h.slice(cut) + '</section>';
    s.hidden = true; s.innerHTML = ''; return;
  }
  const so = s.firstElementChild, st0 = so && so.scrollTop || 0;
  s.innerHTML = '<div class="sheet' + (t ? ' wd' : '') + (s.innerHTML ? ' still' : '') + '" role="dialog" aria-label="Word and sentence">' + close + h + '</div>'; s.hidden = false; if (sh.shown === sh.o.i + '-' + sh.j) s.firstElementChild.scrollTop = st0; sh.shown = sh.o.i + '-' + sh.j;
}
A.camPop = d => { const u = camb(d.w), W = 520, H = Math.min(760, screen.availHeight - 60);
  const w = window.open(u, 'cambridge', 'popup=yes,width=' + W + ',height=' + H + ',left=' + Math.max(0, screen.availWidth - W - 40) + ',top=40');
  if (w) { try { w.opener = null; } catch (e) {} w.focus(); } else window.open(u, '_blank', 'noopener'); };
window.addEventListener('resize', () => { if (sh) drawSheet(); });
matchMedia(PHQ).addEventListener && matchMedia(PHQ).addEventListener('change', () => { const a = document.activeElement; if (S && S.cur && !(a && /^(INPUT|TEXTAREA)$/.test(a.tagName))) { savePlace(); keep(); const L = openRead(); if (L) toPlace(L, $('#main')); } });   // turned on its side and back   // side panel <-> pop-up when the window changes size
A.navBack = () => history.back();
A.navFwd = () => history.forward();
A.closeSheet = closeSheet;
A.shSent = () => { const x = $('#shsent'), s = $('.sheet'); if (x && s) s.scrollTo({ top: x.offsetTop - s.offsetTop - 60, behavior: 'smooth' }); };
A.shAdd = () => { const lem = sh.t.lem || EI.lem1(sh.t.t), e = lem && EI.W[lem], other = e && !sh.t.tg && (glossOf(sh.r, sh.t.t) || (EI.look(sh.t.t) || {}).alt); if (e && !other) EI.enroll(e.w, EI.today()); else { const k = EI.addMine(sh.r, sh.o.i, sh.j); if (other) S.mine[k].vi = other; } EI.save(); drawSheet(); toast('Added. You will meet this word again in your reviews, inside this sentence.'); };
A.shRm = () => { delete S.mine[sh.t.t.toLowerCase()]; EI.save(); drawSheet(); };
A.mineRm = d => { delete S.mine[d.k]; EI.save(); render(); };
/* ----- the story in six pictures: words of the story in the order they appear, as cues for retelling ----- */
function cues(r) {
  const seen = new Set(), xs = []; r.S.forEach(o => o.tk.forEach(t => { if (t.tg && t.lem && !seen.has(t.lem) && EI.PIC[t.lem] && EI.W[t.lem] && /^(n|v|adj)/.test(EI.W[t.lem].pos)) { seen.add(t.lem); xs.push({ w: t.lem, si: o.i, t: t.t }); } }));
  if (xs.length <= 6) return xs; const N = r.S.length, out = [];
  for (let k = 0; k < 6; k++) { const mid = (k + 0.5) / 6 * N, c = xs.filter(x => !out.includes(x)).sort((a, b) => Math.abs(a.si - mid) - Math.abs(b.si - mid))[0]; if (c) out.push(c); }
  return out.sort((a, b) => a.si - b.si);
}
function cueHTML(r, L) {
  const xs = EI.inlined ? [] : cues(r); if (xs.length < 4) return ''; const on = L.cue == null ? null : xs[L.cue];
  return '<p class="small muted">The story in ' + xs.length + ' pictures. Tap one if you need its sentence.</p><div class="cues">' + xs.map((x, i) => '<button class="cue' + (i === L.cue ? ' on' : '') + '" data-a="cue" data-i="' + i + '"><small>' + (i + 1) + '</small>' + picH(EI.W[x.w]) + '<b>' + esc(EI.hw(x.w)) + '</b></button>').join('') + '</div>' + (on ? '<p class="exq">' + mark(r.S[on.si].plain, on.t) + '</p>' : '');
}
A.cue = d => { const L = S.lessons[S.cur.rid], w = $('#wr'); if (w) L.text = w.value; L.cue = L.cue === +d.i ? null : +d.i; EI.save(); keep(); };
const recRedraw = () => { if (sh) drawSheet(); else keep(); };
A.rtPlay = () => { if (rec.url) new Audio(rec.url).play().catch(() => {}); };
A.tellShow = () => { const L = S.lessons[S.cur.rid]; keepText(L); L.tell = L.tell ? 0 : 1; EI.audio.stop(); EI.save(); keep(); };
/* The story in one minute, in easy spoken English (data/tells-*.js) */
const tellHTML = (r, cue) => { const T = EI.ms(r).tell || []; return '<div class="tell" data-r="' + esc(r.id) + '"><div class="rowg"><button class="btn" data-a="tellPlay" data-id="' + esc(r.id) + '">' + ic('play') + 'Play all</button><button class="chip' + (S.settings.tellvi ? ' on' : '') + '" data-a="tellVi">Tiếng Việt</button>' + (cue ? '<button class="chip' + (S.settings.tellcue ? ' on' : '') + '" data-a="tellCue">Say it first</button>' : '') + '</div>' + (cue && S.settings.tellcue ? '<p class="small muted">Nhìn tiếng Việt, nói câu tiếng Anh thành tiếng, rồi bấm vào dòng để so.' + (SR() ? ' Bấm Say it thì trình duyệt nghe và chỉ ra từ nào khác lời mẫu; nói cách khác mà vẫn đúng thì không sao.' : '') + '</p>' : '') + '<ol class="exl' + (cue && S.settings.tellcue ? ' cuel' : '') + '">' + T.map((o, i) => '<li data-i="' + i + '"><button class="btn icon ghost wsay" data-a="tellPlay" data-id="' + esc(r.id) + '" data-i="' + i + '" data-one="1" aria-label="Hear the sentence">' + ic('phones') + '</button>' + (cue && S.settings.tellcue ? '<div><button class="cueb" data-a="cueShow">' + esc(o.vi) + '<b>' + esc(o.plain) + '</b></button>' + (SR() ? '<div class="cuem"><button class="btn small ghost" data-a="cueHear" data-id="' + esc(r.id) + '" data-i="' + i + '">' + ic('mic') + 'Say it</button></div>' : '') + '</div>' : '<div>' + esc(o.plain) + (S.settings.tellvi ? '<span>' + esc(o.vi) + '</span>' : '') + '</div>') + '</li>').join('') + '</ol></div>'; };
A.tellVi = () => { S.settings.tellvi = S.settings.tellvi ? 0 : 1; const L = S.lessons[S.cur.rid]; if (L) keepText(L); const d = $('#easy'), o = d && d.open; EI.save(); keep(); if (o && $('#easy')) $('#easy').open = true; };
A.tellCue = () => { S.settings.tellcue = S.settings.tellcue ? 0 : 1; const L = S.lessons[S.cur.rid]; if (L) keepText(L); EI.audio.stop(); EI.save(); keep(); };
A.cueHear = (d, el) => {   // say the line from its Vietnamese; the words that were not heard are marked in the English line
  if (HEAR.on) { try { HEAR.x.stop(); } catch (e) { /* already stopped */ } return; }
  const o = EI.ms(EI.rById(d.id)).tell[+d.i], box = el.parentNode, lab = t => { el.lastChild.textContent = t; };
  hearOnce(o.plain, () => lab('Listening…'), (said, err) => { if (!box.isConnected) return; lab(said ? 'Say it again' : 'Say it'); let x = box.querySelector('.hrd,.err'); if (x) x.remove(); box.insertAdjacentHTML('beforeend', err ? '<p class="small err" style="color:var(--bad)">' + esc(err) + '</p>' : said ? heardBox(o.plain, said) : ''); });
};
A.cueShow = (d, el) => { el.classList.add('open'); el.closest('li').querySelector('.wsay').click(); };
A.tellPlay = d => { const T = EI.ms(EI.rById(d.id)).tell, one = d.one; let i = +d.i || 0;
  const mark = k => document.querySelectorAll('.tell li').forEach(x => x.classList.toggle('now', +x.dataset.i === k && x.closest('.tell').dataset.r === d.id)), st = () => { if (i >= T.length) { mark(-1); return; } mark(i); EI.audio.say(T[i].plain, { next: T[i + 1] && !one ? [T[i + 1].plain] : null, onend: () => { i = one ? T.length : i + 1; st(); } }); };
  st(); };
A.shMet = () => { sh.mi = (sh.mi || 0) + 1; drawSheet(); };
A.shViW = () => {   // a word whose meaning had to be opened is kept: in the list "Looked up", and in the review plan from tomorrow
  sh.viW = !sh.viW;
  if (sh.viW && sh.t && sh.t.w && !sh.kept) { sh.kept = 1; const t = sh.t, lem = t.lem || EI.lem1(t.t), other = !t.tg && EI.W[lem] && (glossOf(sh.r, t.t) || (EI.look(t.t) || {}).alt); if (EI.lookedUp(sh.r, sh.o.i, sh.j, other) && S.cur.v === 'reading') { const b = $('#tapped'); if (b) b.innerHTML = tappedHTML(sh.r, S.lessons[sh.r.id]); } EI.save(); }
  drawSheet();
};
A.shKn = d => { EI.setKnown(d.w, true); EI.save(); drawSheet(); toast('Known. Từ này không bị hỏi nữa; xem lại ở Vocabulary → Known.'); };
A.shPcs = () => { S.settings.pcs = !S.settings.pcs; EI.save(); drawSheet(); };
A.shVi = () => { sh.vi = !sh.vi; drawSheet(); };
A.shSay = () => { P.seq++; P.on = false; paintPlayer(); EI.audio.say(sh.o.plain); };
A.shSave = () => { const en = sh.o.plain, i = S.sentences.findIndex(x => x.kind === 'saved' && x.en === en); if (i >= 0) S.sentences.splice(i, 1); else S.sentences.push({ en, vi: sh.o.vi, kind: 'saved', d: EI.today(), src: sh.r.title }); EI.save(); drawSheet(); };
A.shShadow = () => { sh.shadow = !sh.shadow; drawSheet(); };
/* one sentence: the words that the recognition of the browser did not hear are marked */
const heardBox = (plain, said) => { const ws = EI.heard(plain, said), miss = ws.filter(w => w.ok === 0);
  return '<div class="hrd"><p class="exq">' + ws.map(w => w.ok === 0 ? '<button data-a="say" data-t="' + esc(w.t.replace(/[^A-Za-z’'-]/g, '')) + '">' + esc(w.t) + '</button>' : '<span' + (w.ok ? '' : ' class="muted"') + '>' + esc(w.t) + '</span>').join(' ') + '</p><p class="vi small">' + (miss.length ? 'Máy nghe: “' + esc(said) + '”. Bấm vào từ có vạch để nghe lại rồi nói lại cả câu.' : 'Máy nghe ra đủ các từ.') + '</p></div>'; };
const heardHTML = () => HEAR.err && !HEAR.on ? '<p class="small" style="color:var(--bad)">' + esc(HEAR.err) + '</p>' : sh && sh.said && !HEAR.on ? heardBox(sh.o.plain, sh.said) : '';
const hearErr = e => e === 'network' ? 'Cần mạng để đổi tiếng nói thành chữ.' : e === 'no-speech' ? 'Chưa nghe thấy gì. Bấm nút rồi nói ngay.' : 'Trình duyệt không cho dùng micro hoặc không nhận được giọng nói ở đây.';
const hearOnce = (plain, start, end) => {
  EI.audio.stop(); let said = '', err = '';
  const x = HEAR.x = new (SR())(); x.lang = 'en-US'; x.interimResults = false; x.continuous = false; x.maxAlternatives = 3;
  // of up to three guesses, take the one closest to the sentence: the aim is to be understood, not to beat the machine
  x.onresult = e => { const n = t => Math.max(...[].concat(plain).map(p => EI.heard(p, t).filter(w => w.ok).length)); said = [...e.results[0]].map(a => a.transcript).sort((a, b) => n(b) - n(a))[0].trim(); };
  x.onerror = e => { if (e.error !== 'aborted') err = hearErr(e.error); };
  x.onend = () => { HEAR.on = 0; end(said, err); };
  HEAR.on = 1; start(); try { x.start(); } catch (e) { HEAR.on = 0; end('', hearErr('')); }
};
/* Answer by speaking: the learner says one of the replies, and the one that was heard is chosen */
const sayWhich = (opts, said) => {   // shared words, counted from both sides, so that "eight miles" and "a hundred miles" stay apart
  const W = t => t.toLowerCase().replace(/[’']/g, '').match(/[a-z0-9]+/g) || [], b = W(said), sc = opts.map(o => { const a = W(o), c = b.slice(); let n = 0; a.forEach(x => { const k = c.indexOf(x); if (k >= 0) { n++; c.splice(k, 1); } }); return 2 * n / Math.max(1, a.length + b.length); });
  const ord = sc.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]); return ord[0][0] >= .5 && (ord.length < 2 || ord[0][0] - ord[1][0] >= .04) ? ord[0][1] : -1; };
function sayPick(el, opts, pick) {
  if (HEAR.on) { try { HEAR.x.stop(); } catch (e) { /* already stopped */ } return; }
  if (!S.settings.dictok) { S.settings.dictok = 1; EI.save(); toast('Giọng nói được gửi tới máy chủ của hãng làm trình duyệt để đổi thành chữ. Bấm lần nữa để bắt đầu.'); return; }
  const lab = t => { if (el.isConnected) el.lastChild.textContent = t; };
  hearOnce(opts, () => lab('Listening…'), (said, err) => { lab('Say your answer'); if (!el.isConnected) return; if (err || !said) { if (err) toast(err); return; } const k = sayWhich(opts, said); if (k < 0) toast('Máy nghe: “' + said + '”. Đọc to trọn một câu trả lời nhé.'); else pick(k, said); });
}
const sayBtn = a => SR() ? '<button class="btn sayb" data-a="' + a + '">' + ic('mic') + 'Say your answer</button>' : '';
A.chatSay = (d, el) => { const R = run, i = R.ct, js = R.cv[i].filter(j => !R.cp[i].includes(j)); sayPick(el, js.map(j => R.it.turns[i].o[j][0]), k => { run = R; A.chatPick({ j: js[k] }); }); };
A.clSay = (d, el) => { const t = clOf().ts[cl.k]; sayPick(el, t.as.map(a => a[0]), k => A.clPick({ i: k })); };
A.hear1 = () => {
  if (HEAR.on) { try { HEAR.x.stop(); } catch (e) { /* already stopped */ } return; }
  P.seq++; P.on = false; paintPlayer(); const o = sh.o; HEAR.err = ''; sh.said = '';
  hearOnce(o.plain, drawSheet, (said, err) => { if (!sh || sh.o !== o) return; sh.said = said; HEAR.err = err; drawSheet(); });
};
/* Speech to text: what did the machine hear? Uses the recognition of the browser (Chrome, Edge, Safari); the browser sends the voice to its own maker. */
const SR = () => window.SpeechRecognition || window.webkitSpeechRecognition, HEAR = { on: 0, x: null, err: '' };
const saidHTML = L => !SR() ? '' : '<div class="said"><div class="rowg"><button class="btn" data-a="talk">' + ic('mic') + (HEAR.on ? 'Stop' : L.said ? 'Say more' : 'Say it, see the text') + '</button>' + (HEAR.on ? '<span class="small muted">Listening… speak slowly, sentence by sentence.</span>' : '') + (L.said && !HEAR.on ? '<button class="btn ghost" data-a="hearClear">Clear</button>' : '') + '</div>' +
  (HEAR.err ? '<p class="small" style="color:var(--bad)">' + esc(HEAR.err) + '</p>' : '') + (L.said || HEAR.on ? '<textarea id="said" aria-label="What the browser heard">' + esc(L.said || '') + '</textarea><p class="small muted" id="hnow" aria-live="polite"></p>' + (HEAR.on ? '' : '<p class="vi small">Từ nào hiện ra khác từ bạn định nói thì nghe lại từ đó rồi nói lại. Sửa chữ được, sau đó bấm kiểm tra câu.</p>' + ckBtn('said')) :
  '<p class="vi small">Bạn nói, trình duyệt gõ lại thành chữ: máy nghe ra đúng từ thì người khác cũng nghe ra. Giọng nói được gửi tới máy chủ của hãng làm trình duyệt (Google, Apple, Microsoft), không gửi tới trang này.</p>') + '</div>';
const keepText = L => { const w = $('#wr'), t = $('#said'); if (w) L.text = w.value; if (t) L.said = t.value; };
const hearText = t => { t = t.trim(); return t && t[0].toUpperCase() + t.slice(1).replace(/\bi\b/g, 'I') + (/[.?!]$/.test(t) ? '' : '.'); };
// dictation in English into any text box of the app (the microphone of a phone keyboard often listens in Vietnamese)
A.dict = (d, el) => {
  if (HEAR.on) { HEAR.on = 0; try { HEAR.x.stop(); } catch (e) { /* already stopped */ } return; }
  if (!S.settings.dictok) { S.settings.dictok = 1; EI.save(); toast('Giọng nói sẽ được gửi tới máy chủ của hãng làm trình duyệt để đổi thành chữ. Bấm lần nữa để bắt đầu nói.', 7000); return; }
  const t = document.getElementById(d.for), lab = x => { el.lastChild.textContent = x; }; let got = 0, seen = 0; EI.audio.stop();
  const x = HEAR.x = new (SR())(); x.lang = 'en-US'; x.interimResults = true; x.continuous = false;
  x.onresult = e => { const q = e.results[e.results.length - 1]; if (!t.isConnected) { HEAR.on = 0; x.abort(); return; } if (!q.isFinal || seen === e.results.length) { if (!q.isFinal) lab(q[0].transcript.slice(-28)); return; } seen = e.results.length; got = 1; lab('Listening… tap to stop'); t.value = (t.value.trim() + ' ' + hearText(q[0].transcript)).trim(); t.dispatchEvent(new Event('input', { bubbles: true })); };
  x.onerror = e => { if (e.error === 'no-speech' || e.error === 'aborted') return; HEAR.on = 0; if (!got) toast(hearErr(e.error)); };
  x.onend = () => { seen = 0; if (HEAR.on && t.isConnected) try { x.start(); return; } catch (e) { /* one phrase for each tap */ } HEAR.on = 0; if (el.isConnected) lab('Speak English'); };
  HEAR.on = 1; lab('Listening… tap to stop'); try { x.start(); } catch (e) { HEAR.on = 0; lab('Speak English'); }
};
A.hearClear = () => { const L = S.lessons[S.cur.rid]; keepText(L); L.said = ''; CK = null; EI.save(); keep(); };
A.talk = () => {
  const id = S.cur.rid, L = S.lessons[id]; keepText(L);
  if (HEAR.on) { HEAR.on = 0; try { HEAR.x.stop(); } catch (e) { /* already stopped */ } EI.save(); keep(); return; }
  EI.audio.stop(); HEAR.err = ''; CK = null;
  const x = HEAR.x = new (SR())(); x.lang = 'en-US'; x.interimResults = true; x.continuous = false; let done = 0, got = 0;
  const here = () => S.cur.rid === id && $('#said');
  x.onresult = e => { const q = e.results[e.results.length - 1], t = q[0].transcript; if (!here()) { HEAR.on = 0; x.abort(); return; } if (q.isFinal && done !== e.results.length) { done = e.results.length; got = 1; keepText(L); L.said = ((L.said || '').trim() + ' ' + hearText(t)).trim(); $('#said').value = L.said; $('#hnow').textContent = ''; EI.save(); } else if (!q.isFinal) $('#hnow').textContent = t; };
  x.onerror = e => { if (e.error === 'no-speech' || e.error === 'aborted') return; HEAR.on = 0; if (!got) HEAR.err = hearErr(e.error); /* some phones allow only one phrase for each tap */ if (here() || S.cur.rid === id) keep(); };
  x.onend = () => { done = 0; if (!HEAR.on) return; if (!here()) { HEAR.on = 0; return; } try { x.start(); } catch (e) { HEAR.on = 0; keep(); } };   // one phrase at a time: phones repeat words in continuous mode
  HEAR.on = 1; keep(); try { x.start(); } catch (e) { HEAR.on = 0; keep(); }
};
A.recToggle = async () => {
  if (rec.on) { rec.mr.stop(); return; }
  const own = sh ? 'sheet' : S.cur.v === 'sounds' ? 'sound' : S.cur.v === 'calls' ? 'call' : 'retell'; if (rec.owner !== own) { rec.url = null; rec.owner = own; }
  try {
    if (!navigator.mediaDevices || typeof MediaRecorder === 'undefined') throw new Error('unsupported');
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    rec.chunks = []; rec.mr = new MediaRecorder(st); rec.err = '';
    rec.mr.ondataavailable = e => rec.chunks.push(e.data);
    rec.mr.onstop = () => { st.getTracks().forEach(x => x.stop()); if (rec.url) URL.revokeObjectURL(rec.url); const bl = new Blob(rec.chunks, { type: rec.mr.mimeType }); rec.url = URL.createObjectURL(bl); rec.on = false; rec.rhy = null; if (rec.owner === 'sheet' && sh) { const o = sh.o; rhythm(o.plain, bl).then(x => { if (sh && sh.o === o && x) { rec.rhy = x; drawSheet(); } }); } if (rec.owner === 'retell' && S.lessons[S.cur.rid]) { S.lessons[S.cur.rid].spoke = 1; EI.save(); } recRedraw(); };
    rec.mr.start(); rec.on = true; recRedraw();
  } catch (e) { rec.err = 'Không dùng được micro ở đây (trình duyệt chặn hoặc trang chưa chạy qua https). Bạn vẫn có thể nghe và nói theo.'; recRedraw(); }
};
A.recCompare = () => { const play = () => { const a = new Audio(rec.url); a.play().catch(() => {}); }; if (EI.audio.ok) EI.audio.say(sh.o.plain, { onend: play }); else play(); };
function toggleVi(el) {
  const nx = el.nextElementSibling;
  if (nx && nx.classList.contains('viline')) { nx.remove(); return; }
  const o = EI.rById(S.cur.rid).S[+el.dataset.si], d = document.createElement('span'); d.className = 'viline'; d.textContent = o.vi; el.after(d);
}

/* ================= picture dictionary: words by theme ================= */
function vThemes() {
  const c = S.cur, t = c.t && EI.theme(c.t), known = w => EI.status(w) !== 'New';
  if (!t) {
    const ts = EI.TH.concat([EI.theme('career')]);
    return '<div class="page wide"><div class="ph"><h1>Picture dictionary</h1></div><p class="vi">' + ts.reduce((n, x) => n + x.ws.length, 0).toLocaleString('vi-VN') + ' từ của lộ trình, xếp theo chủ đề. Xem để nối các từ với nhau; từ nào muốn ôn thì đưa vào lịch.</p><div class="ths">' + ts.map(x => { const n = x.ws.filter(known).length, ps = [...new Set(x.ws.map(w => picH1(EI.W[w])).filter(Boolean))].slice(0, 6);
      return '<button class="th" data-a="theme" data-t="' + x.id + '"><span class="thp">' + ps.join('') + '</span><b>' + esc(x.title) + '</b><span class="vi">' + esc(x.vi) + '</span><small class="muted num"><i class="tbar"><i style="width:' + Math.round(n / x.ws.length * 100) + '%"></i></i>' + n + ' / ' + x.ws.length + '</small></button>'; }).join('') + '</div></div>';
  }
  const lv = c.lv || '', ws = t.ws.filter(w => !lv || EI.W[w].level === lv);
  return '<div class="page wide"><button class="btn ghost small up" data-a="back">' + ic('back') + 'All themes</button><div class="ph"><h1>' + esc(t.title) + '</h1><p class="vi">' + esc(t.vi) + ' · ' + t.ws.filter(known).length + ' / ' + t.ws.length + ' từ đã vào lịch ôn</p></div>' +
    (t.id === 'career' ? '' : '<div class="rowg">' + [['', 'All'], ['A2', 'A2'], ['B1', 'B1'], ['B2', 'B2']].map(x => '<button class="chip' + (lv === x[0] ? ' on' : '') + '" data-a="themeLv" data-l="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>') +
    '<div class="wts">' + ws.map(w => { const e = EI.W[w], st = EI.status(w); return '<button class="wt" data-a="peek" data-w="' + esc(w) + '">' + picH(e) + '<b>' + esc(e.hw) + '</b><span class="vi">' + esc(e.vi) + '</span>' + (st === 'New' ? '' : '<i class="st ' + st + '" title="' + st + '"></i>') + '</button>'; }).join('') + '</div></div>';
}
const picH1 = e => { const s = !EI.inlined && EI.PIC[e.w]; if (!s) return ''; const f = s.split('|').find(x => x[0] !== '"'); return f ? '<img src="img/w/' + f.replace(/^[+~-]/, '') + '.svg?v=' + EI.picV + '" alt="" loading="lazy" width="40" height="40">' : ''; };
A.theme = d => go({ v: 'themes', t: d.t });
A.themeLv = d => { S.cur.lv = d.l; EI.save(); keep(); };
const peekH = e => { const st = EI.status(e.w); return '<div class="rowg"><span class="sw">' + esc(e.hw) + '</span><span class="ipa">' + esc(e.ipa) + '</span><button class="btn icon" data-a="say" data-t="' + esc(e.hw) + '" aria-label="Hear the word">' + ic('phones') + '</button><span class="small muted">' + esc(e.pos) + ' · ' + lvName(e.level) + '</span></div>' + picH(e) + '<p class="vibox">' + esc(e.vi) + '</p><p class="def">' + esc(e.def) + '</p>' + exQ(e, true) + (e.col.length ? '<p class="small"><span class="muted">Often with:</span> ' + esc(e.col.join(' · ')) + '</p>' : '') + (x => x ? '<p class="small rtl">' + x + '</p>' : '')(rootLine(e.hw)) +
  '<div class="rowg">' + (st === 'New' ? '<button class="btn" data-a="peekAdd" data-w="' + esc(e.w) + '">' + ic('star') + 'Add to my review</button>' : '<span class="small muted"><i class="st ' + st + '"></i> ' + st + '</span>' + (st === 'Known' ? '<button class="btn" data-a="unKnown" data-p="1" data-w="' + esc(e.w) + '">Undo Known</button>' : '')) + '<button class="btn ghost" data-a="peekFull" data-w="' + esc(e.w) + '">Full entry</button><button class="btn primary" data-a="closeModal">Close</button></div>'; };
A.peek = d => { const e = EI.W[d.w]; modal(peekH(e)); $('#modal').firstElementChild.classList.add('peek'); if (EI.audio.ok) EI.audio.say(e.hw); };
A.peekAdd = d => { EI.enroll(d.w, EI.today()); EI.save(); keep(); modal(peekH(EI.W[d.w])); };
A.peekFull = d => { A.closeModal(); go({ v: 'vocab', lv: EI.W[d.w].level, per: 20, pg: 1, w: d.w, ret: retOf() }); };

/* ================= sounds: pronunciation for Vietnamese learners ================= */
const ipaMark = (ipa, re) => { if (!re) return esc(ipa); const m = ipa.match(re); return m ? esc(ipa.slice(0, m.index)) + '<b>' + esc(m[0].replace(/^\/ˈ?|\/$/g, '')) + '</b>' + esc(ipa.slice(m.index + m[0].length)) + (/\/$/.test(m[0]) ? '/' : '') : esc(ipa); };
const soundWords = x => { const st = e => ({ New: 1, Known: 2 }[EI.status(e.w)] || 0), LV2 = { A2: 0, B1: 1, B2: 2 };   // words the learner is studying first, then the easier ones
  return Object.values(EI.W).filter(e => (x.re ? x.re.test(e.ipa) : true) && !/[ ~-]/.test(e.w)).sort((a, b) => st(a) - st(b) || LV2[a.level] - LV2[b.level] || EI.hash(a.w) - EI.hash(b.w)); };
const dotsOf = e => { const [n, k] = EI.syll(e.ipa); return '<span class="stx" aria-hidden="true">' + Array.from({ length: n }, (_, i) => '<i' + (i === k ? ' class="on"' : '') + '></i>').join('') + '</span>'; };
const swBtn = (e, x) => '<button class="wt sw1" data-a="say" data-t="' + esc(e.hw) + '"><b>' + esc(e.hw) + '</b><span class="ipa">' + ipaMark(e.ipa, x.re) + '</span>' + (x.stress ? dotsOf(e) : '') + '<span class="vi">' + esc(e.vi) + '</span></button>';
function soundSents(x) {   // short example sentences that are full of this sound
  if (x.stress) return []; const seen = new Set();
  return Object.values(EI.W).filter(e => /^(A2|B1)$/.test(e.level)).map(e => { const ws = e.exPlain.match(/[A-Za-z']+/g) || [], hit = [...new Set(ws.filter(w => x.re.test(EI.ipaOf(w.toLowerCase()))))]; return { e, hit, n: ws.length }; }).filter(y => y.hit.length && y.n <= 12).sort((a, b) => Math.min(3, b.hit.length) - Math.min(3, a.hit.length) || a.n - b.n).filter(y => { const k = y.hit.map(h => h.toLowerCase()).sort().join(); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 5);
}
function vSounds() {
  const jo = S.cur.s && EI.JO.find(y => y.id === S.cur.s); if (jo) return vJoin(jo);
  const x = S.cur.s && EI.soundOf(S.cur.s);
  if (!x) return '<div class="page wide"><div class="ph"><h1>Sounds</h1></div><p class="vi">' + EI.SO.length + ' điểm phát âm người Việt hay vướng, từ điểm gây hiểu nhầm nhiều nhất. Mỗi điểm có cách đặt lưỡi và môi, cặp từ để nghe chỗ khác, và từ trong lộ trình của bạn. Không chấm điểm.</p><div class="ths">' + EI.SO.map((x, i) => '<button class="th" data-a="sound" data-s="' + x.id + '"><small class="muted">' + (i + 1) + '</small><b>' + esc(x.title) + '</b><span class="vi">' + esc(x.vi) + '</span></button>').join('') + '</div><h2 class="mt">When words meet</h2><p class="vi">Vì sao đọc thì hiểu mà nghe thì không ra: trong câu, các từ dính vào nhau và từ nhỏ gần như biến mất. Tám điểm, mỗi điểm nghe bằng câu thật.</p><div class="ths">' + EI.JO.map((y, i) => '<button class="th" data-a="sound" data-s="' + y.id + '"><small class="muted">' + (i + 1) + '</small><b>' + esc(y.title) + '</b><span class="vi">' + esc(y.vi) + '</span></button>').join('') + '</div></div>';
  const i = EI.SO.indexOf(x), nx = EI.SO[i + 1], ws = soundWords(x), ss = soundSents(x);
  let h = '<button class="btn ghost small up" data-a="back">' + ic('back') + 'All sounds</button><div class="ph"><p class="eyebrow">Sounds · ' + (i + 1) + ' of ' + EI.SO.length + '</p><h1>' + esc(x.title) + '</h1><p class="muted">' + esc(x.vi) + '</p></div>'; const sh0 = h; h = '<section class="card"><ul class="steps">' + x.how.map(t => '<li class="vi">' + esc(t) + '</li>').join('') + '</ul></section>';
  if (x.pairs) h += '<section class="plain"><h2>Hear the difference</h2><p class="vi">Bấm từng từ, rồi bấm nút giữa để nghe hai từ liền nhau.</p><div class="prs">' + x.pairs.split(' ').map(p => { const [a, b] = p.split('/').map(EI.byHw); return '<div class="pr"><button class="btn" data-a="say" data-t="' + esc(a.hw) + '"><span><b>' + esc(a.hw) + '</b><small class="ipa">' + esc(a.ipa) + '</small></span></button><button class="btn icon ghost" data-a="pairSay" data-x="' + esc(a.hw) + '" data-y="' + esc(b.hw) + '" aria-label="Hear both">' + ic('phones') + '</button><button class="btn" data-a="say" data-t="' + esc(b.hw) + '"><span><b>' + esc(b.hw) + '</b><small class="ipa">' + esc(b.ipa) + '</small></span></button></div>'; }).join('') + '</div></section>';
  h += '<section class="card"><h2>Record yourself</h2><p class="vi">Thu giọng đọc vài từ' + (x.pairs ? ' hoặc một cặp' : '') + ' ở trên, rồi nghe lại. Bản thu chỉ nằm trong bộ nhớ của trang.</p>' + (rec.err && rec.owner === 'sound' ? '<p class="small" style="color:var(--bad)">' + esc(rec.err) + '</p>' : '') + '<div class="rowg"><button class="btn primary" data-a="recToggle">' + ic('mic') + (rec.on ? 'Stop recording' : rec.url && rec.owner === 'sound' ? 'Record again' : 'Record') + '</button>' + (rec.url && rec.owner === 'sound' && !rec.on ? '<button class="btn" data-a="rtPlay">' + ic('play') + 'Hear myself</button>' : '') + '</div>' + (SR() ? '<div class="said"><div class="rowg"><button class="btn" data-a="sndHear">' + ic('mic') + 'What does it hear?</button><b id="sndh" aria-live="polite"></b></div><p class="vi small">' + (x.pairs ? 'Chọn một từ trong cặp, nói một mình nó. Máy viết ra từ kia thì hai âm còn giống nhau.' : 'Nói một từ hoặc cả câu bên dưới, máy viết ra điều nó nghe thấy.') + ' Máy cũng có lúc nghe nhầm, nên thử vài lần. Giọng nói được gửi tới máy chủ của hãng làm trình duyệt.</p></div>' : '') + '</section>';
  if (ss.length) h += '<section class="plain"><h2>Sentences full of this sound</h2>' + ss.map(y => '<p class="exq">' + y.e.exPlain.split(/([A-Za-z']+)/).map(t => y.hit.includes(t) ? '<b>' + esc(t) + '</b>' : esc(t)).join('') + ' <button class="btn icon ghost" data-a="say" data-t="' + esc(y.e.exPlain) + '" aria-label="Hear the sentence">' + ic('phones') + '</button></p><p class="vi small">' + esc(y.e.exVi) + '</p>').join('') + '</section>';
  if (x.stress) { const g = [['Hai âm tiết, nhấn âm đầu', e => EI.syll(e.ipa).join() === '2,0' && /^(n|adj)/.test(e.pos)], ['Động từ hai âm tiết, nhấn âm sau', e => EI.syll(e.ipa).join() === '2,1' && /^v/.test(e.pos)], ['Nhấn ngay trước -tion, -sion', e => /[ts]ion$/.test(e.hw) && EI.syll(e.ipa)[0] >= 3], ['Nhấn ngay trước -ic, -ical', e => /(ic|ical)$/.test(e.hw) && EI.syll(e.ipa)[0] >= 3], ['Nhấn ngay trước -ity', e => /ity$/.test(e.hw)]];
    h += g.map(([t, f]) => '<section class="plain"><h2>' + t + '</h2><div class="wts">' + ws.filter(f).slice(0, 8).map(e => swBtn(e, x)).join('') + '</div></section>').join('');
  } else h += '<section class="plain"><h2>Words with this sound</h2><p class="vi">' + ws.length + ' từ trong lộ trình có âm này; các từ bạn đang học đứng trước.</p><div class="wts">' + ws.slice(0, 24).map(e => swBtn(e, x)).join('') + '</div></section>';
  return wide(sh0 + '<div class="panels c2">' + h + '</div>' + (nx ? '<div class="rowg"><button class="btn" data-a="sound" data-s="' + nx.id + '">Next: ' + esc(nx.title) + '</button></div>' : ''));
}
A.sound = d => go({ v: 'sounds', s: d.s });
A.sndHear = (d, el) => {
  if (HEAR.on) { try { HEAR.x.stop(); } catch (e) { /* already stopped */ } return; }
  const out = $('#sndh'), x = EI.soundOf(S.cur.s), pr = (x.pairs || '').split(' ').map(p => p.split('/')).flat().map(w => EI.byHw(w)).filter(Boolean).map(e => e.hw.toLowerCase());
  document.querySelectorAll('.pr .on').forEach(b => b.classList.remove('on')); out.textContent = '';
  hearOnce('', () => { el.lastChild.textContent = 'Listening…'; }, (said, err) => { if (!out.isConnected) return; el.lastChild.textContent = 'Say another'; out.textContent = err || (said ? '“' + said + '”' : '');
    const w = said.toLowerCase().replace(/[^a-z']/g, ''); if (pr.includes(w)) document.querySelectorAll('.pr [data-a=say]').forEach(b => b.classList.toggle('on', b.dataset.t.toLowerCase() === w)); });
};
A.pairSay = d => EI.audio.say(d.x, { onend: () => setTimeout(() => EI.audio.say(d.y), 250) });

/* ================= how a sentence sounds: small words, links between words (EI.flow in core.js) ================= */
const JM = { link: '‿', flap: '‿', ch: '‿', j2: '‿', same: '‿', j: '‿', w: '‿' }, JKIND = { ch: 'you', j2: 'you', j: 'glide', w: 'glide' };
function flowHTML(text, only, hide) {   // only: one kind to show; hide: its small words are covered until they are tapped
  const W = EI.flow(text), on = k => !only || only === k; let q = 0;
  return '<p class="flow" lang="en">' + W.map((x, i) => {
    if (!x.w) return esc(x.t) + (x.sp ? ' ' : '');
    const py = W[i - 1], pj = only && py && py.join && (JKIND[py.join] || py.join) === only, wk = x.weak && (on('weak')), kind = JKIND[x.join] || x.join, j = x.join && on(kind), hot = only && (only === 'weak' ? wk && x.ipa && !/^(a|an|the)$/i.test(x.t) : only === 'cut' ? x.cut === 1 : only === 'h' ? x.cut === -1 : j || pj);
    let t = esc(x.t); if (x.cut === 1 && on('cut')) t = esc(x.t.slice(0, -1)) + '<s>' + esc(x.t.slice(-1)) + '</s>'; else if (x.cut === -1 && on('h')) t = '<s>' + esc(x.t[0]) + '</s>' + esc(x.t.slice(1));
    const ipa = wk && x.ipa && !/^(a|an)$/i.test(x.t) && (x.ipa !== 'ðə') ? '<small>' + x.ipa + '</small>' : '';
    if (hide && hot) return '<button class="fh" data-a="flShow" data-t="' + esc(x.t) + '" aria-label="Show the hidden word">?</button>' + (x.sp ? ' ' : '');
    const sep = j ? '<i class="jn jn-' + kind + '" title="' + esc(EI.JO.find(y => y.k === kind).vi) + '">' + JM[x.join] + '</i>' : x.sp ? ' ' : '';
    return '<span class="' + (only && only !== 'weak' ? '' : x.str ? 'fs' : 'fw') + (hot ? ' hot' : '') + '">' + t + ipa + '</span>' + sep;
  }).join('') + '</p>';
}
// the one or two things in this sentence that a learner most often mishears, in Vietnamese
function flowWhy(text, n) {
  const W = EI.flow(text), K = EI.flowKinds(W), two = i => W[i].t + ' ' + W[i + 1].t, ex = { you: i => two(i), h: i => (W[i - 1] ? W[i - 1].t + ' ' : '') + W[i].t, cut: i => two(i), flap: i => two(i), link: i => two(i), glide: i => two(i), same: i => two(i), weak: i => W[i].t };
  return ['you', 'h', 'weak', 'cut', 'flap', 'link', 'glide', 'same'].filter(k => K[k]).slice(0, n || 3).map(k => { const y = EI.JO.find(x => x.k === k), xs = [...new Set(K[k].map(i => ex[k](i).toLowerCase()))].slice(0, 3); return '<li><button class="lk" data-a="sound" data-s="' + y.id + '">' + esc(y.vi) + '</button>: <b lang="en">' + xs.map(esc).join('</b>, <b lang="en">') + '</b></li>'; }).join('');
}
A.flShow = (d, b) => { const x = document.createElement('span'); x.className = 'fw hot'; x.textContent = d.t; b.replaceWith(x); };
A.shVbs = () => { S.settings.vbs = !S.settings.vbs; EI.save(); drawSheet(); };
A.shFlow = () => { S.settings.flow = !S.settings.flow; EI.save(); drawSheet(); };
// sentences for one kind: from finished stories first, then from easy ones; other sentences every day
function joinSents(k, n) {
  const d = EI.today(), done = EI.R.filter(r => EI.lessonDone(r.id)), rs = [...done, ...EI.R.filter(r => r.level === 'A2' && !done.includes(r))], out = []; let look = 0;
  const near = rs.map(r => [r, (done.includes(r) ? 0 : 1e10) + EI.hash(r.id + d + k)]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  for (const r of near) { if (out.length >= n || look > 900) break; const xs = r.S.filter(o => { const c = o.plain.split(' ').length; return c >= 5 && c <= 13; }); let best = null, bn = 0;
    for (const o of xs) { look++; const c = (EI.flowKinds(EI.flow(o.plain))[k] || []).length; if (c > bn) { bn = c; best = o; } if (bn >= (k === 'weak' ? 3 : k === 'link' ? 2 : 1)) break; } if (best) out.push({ r, o: best }); }
  return out;
}
function vJoin(y) {
  const i = EI.JO.indexOf(y), nx = EI.JO[i + 1], xs = joinSents(y.k, 7);
  let h = '<button class="btn ghost small up" data-a="back">' + ic('back') + 'All sounds</button><div class="ph"><p class="eyebrow">When words meet · ' + (i + 1) + ' of ' + EI.JO.length + '</p><h1>' + esc(y.title) + '</h1><p class="muted">' + esc(y.vi) + '</p></div>'; const sh0 = h; h = '<section class="card"><ul class="steps">' + y.how.map(t => '<li class="vi">' + t + '</li>').join('') + '</ul></section>';
  const ask = y.ask ? xs.splice(0, 3) : [];
  if (ask.length) h += '<section class="card"><h2>Which small words do you hear?</h2><p class="vi">Nghe câu trước, đoán các từ bị che, rồi bấm vào dấu hỏi để xem.</p>' + ask.map(z => '<div class="fx">' + hearB(z.o.plain) + flowHTML(z.o.plain, 'weak', true) + '</div>').join('') + '</section>';
  h += '<section class="plain"><h2>In real sentences</h2><p class="vi">Câu lấy từ các chuyện' + (xs.some(z => EI.lessonDone(z.r.id)) ? ' bạn đã đọc' : '') + '. Giọng đọc trên web nói rõ và chậm hơn người thật một chút, nên có câu âm vẫn còn nghe được.</p>' + xs.map(z => '<div class="fx">' + hearB(z.o.plain) + '<div>' + flowHTML(z.o.plain, y.k) + '<p class="vi small">' + esc(z.o.vi) + '</p><p class="small muted">' + esc(z.r.title) + '</p></div></div>').join('') + '</section>';
  return wide(sh0 + '<div class="panels c2">' + h + '</div>' + (nx ? '<div class="rowg"><button class="btn" data-a="sound" data-s="' + nx.id + '">Next: ' + esc(nx.title) + '</button></div>' : ''));
}

/* ================= mix-ups: words that Vietnamese learners confuse ================= */
const hearB = (t, l) => '<button class="btn icon ghost" data-a="say" data-t="' + esc(t) + '" aria-label="' + (l || 'Hear the sentence') + '">' + ic('phones') + '</button>';
const wordRe = fs => new RegExp('\\b(' + fs.map(f => f.replace(/ /g, '\\s+')).sort((a, b) => b.length - a.length).join('|') + ')\\b', 'i');
// sentences of finished stories that match, a few from different stories; a new choice every day
function fromStories(re, n, ok) {
  const out = [], rs = EI.R.filter(r => EI.lessonDone(r.id)).sort((a, b) => EI.hash(a.id + EI.today()) - EI.hash(b.id + EI.today()));
  for (const r of rs) { if (out.length >= n) break; const xs = r.S.filter(o => re.test(o.plain) && o.plain.length < 130 && (!ok || ok(o.plain))); if (xs.length) { const o = xs[EI.hash(r.id + EI.today()) % xs.length]; out.push({ r, o, m: o.plain.match(re)[0] }); } }
  return out;
}
function vMix() {
  const g = S.cur.g && EI.mixOf(S.cur.g);
  if (!g) return '<div class="page wide"><div class="ph"><h1>Mix-ups</h1></div><p class="vi">' + EI.MX.length + ' nhóm từ người Việt hay dùng nhầm, vì tiếng Việt chỉ có một từ cho cả nhóm, hoặc vì chúng viết gần giống nhau.</p><div class="ths">' + EI.MX.map(g => '<button class="th" data-a="mix" data-g="' + g.id + '"><b>' + esc(g.title) + '</b><span class="vi">' + esc(g.vi) + '</span></button>').join('') + '</div></div>';
  const nx = EI.MX[EI.MX.indexOf(g) + 1];
  let h = '<button class="btn ghost small up" data-a="back">' + ic('back') + 'All mix-ups</button><div class="ph"><h1>' + esc(g.title) + '</h1></div><section class="card"><p class="vi">' + esc(g.vi) + '</p>' + (g.x ? '<div class="err"><s>' + esc(g.x[0]) + '</s><b>' + esc(g.x[1]) + '</b></div>' : '') + '</section>';
  h += g.items.map(it => { const e = EI.byHw(it.w), re = wordRe(it.fs), sib = g.items.filter(y => y !== it && y.fs.some(f => it.fs.some(k => f.startsWith(k + ' ') || f.endsWith(' ' + k)))).map(y => wordRe(y.fs)), met = it.no ? [] : fromStories(re, 2, t => !sib.some(q => q.test(t)));   // “find” does not show “find out”
     return '<section class="plain mxi"><h2>' + esc(it.w) + (e && e.ipa ? ' <span class="ipa">' + esc(e.ipa) + '</span>' : '') + '</h2><p class="vi">' + esc(it.use) + '</p><p class="exq">' + mark(it.ex, (it.ex.match(re) || [''])[0]) + ' ' + hearB(it.ex) + '</p><p class="vi small">' + esc(it.vi) + '</p>' +
    (met.length ? '<div class="mxs"><p class="small muted">In your stories</p>' + met.map(m => '<p class="exq">' + mark(m.o.plain, m.m) + ' ' + hearB(m.o.plain) + '<br><a href="#" class="small" data-a="openR" data-id="' + m.r.id + '">' + esc(m.r.title) + '</a></p>').join('') + '</div>' : '') + '</section>'; }).join('');
  return page(h + (nx ? '<div class="rowg"><button class="btn" data-a="mix" data-g="' + nx.id + '">Next: ' + esc(nx.title) + '</button></div>' : ''));
}
/* ================= word families: one word, its other forms, and where each form stands in a sentence ================= */
const POSN = { n: 'noun', v: 'verb', j: 'adjective', a: 'adverb' };
const PLACE = { n: '<b>Danh từ</b> đứng sau a, the, this, your; sau giới từ (of, for, after…); hoặc làm chủ ngữ.', j: '<b>Tính từ</b> đứng trước danh từ, hoặc sau be, look, feel, very.', a: '<b>Trạng từ</b> bổ nghĩa cho động từ hoặc tính từ: thường ở cuối câu, hoặc ngay trước từ nó bổ nghĩa.', v: '<b>Động từ</b> đứng sau chủ ngữ, hoặc sau to, can, will, please.' };
let famN = 24;
const famRow = (q, id, i) => '<button class="wfr" data-a="famW" data-f="' + id + '" data-i="' + i + '"><span><b>' + esc(q.a.w) + '</b><span class="vi">' + (esc(q.a.vi) || '<i class="muted">dùng như danh từ</i>') + '</span></span><i aria-hidden="true">' + (id === 'same' ? '=' : '→') + '</i><span><b>' + esc(q.b.w) + '</b><span class="vi">' + (esc(q.b.vi) || '<i class="muted">dùng như động từ</i>') + '</span></span></button>';
const famSort = id => { const st = w => (EI.W[w] && !['New', 'Known'].includes(EI.status(w)) ? 0 : 1), lv = w => ({ A2: 0, B1: 1, B2: 2 }[(EI.W[w] || {}).level] ?? 3); return EI.famPairs(id).map((q, i) => [q, i]).sort((x, y) => Math.min(st(x[0].a.w), st(x[0].b.w)) - Math.min(st(y[0].a.w), st(y[0].b.w)) || lv(x[0].a.w) + lv(x[0].b.w) - lv(y[0].a.w) - lv(y[0].b.w)); };
function vFam() {
  const x = S.cur.f && EI.FA.find(f => f.id === S.cur.f);
  if (!x) return '<div class="page wide"><div class="ph"><h1>Word families</h1></div><p class="vi">Biết một từ thì đoán được các từ cùng gốc. ' + EI.FA.length + ' kiểu đổi từ dưới đây gom ' + EI.FA.reduce((n, f) => n + EI.famPairs(f.id).length, 0).toLocaleString('vi-VN') + ' cặp từ của web; từ bạn đang học đứng trước.</p><div class="ths">' + EI.FA.map(f => '<button class="th" data-a="fam" data-f="' + f.id + '"><b>' + esc(f.title) + '</b><span class="vi">' + esc(f.vi.split(/[.:]/)[0]) + '</span><small class="muted num">' + EI.famPairs(f.id).length + '</small></button>').join('') + '</div></div>';
  const ps = famSort(x.id), nx = EI.FA[EI.FA.indexOf(x) + 1];
  return page('<button class="btn ghost small up" data-a="back">' + ic('back') + 'All word families</button><div class="ph"><h1>' + esc(x.title) + '</h1></div><section class="card"><p class="vi">' + esc(x.vi) + '</p>' + (PLACE[x.to] ? '<p class="vi">' + PLACE[x.to] + '</p>' : '') + (x.x ? '<div class="err"><s>' + esc(x.x[0]) + '</s><b>' + esc(x.x[1]) + '</b></div>' : '') + '</section><p class="vi small">Bấm một dòng để nghe và xem câu thật của từng từ.</p><div class="wfs">' + ps.slice(0, famN).map(([q, i]) => famRow(q, x.id, i)).join('') + '</div>' +
    (ps.length > famN ? '<div><button class="btn" data-a="famMore">Show more (' + (ps.length - famN) + ')</button></div>' : '') + (nx ? '<div class="rowg"><button class="btn" data-a="fam" data-f="' + nx.id + '">Next: ' + esc(nx.title) + '</button></div>' : ''));
}
// a real sentence of the site with exactly this form; for a word that is noun and verb, the word before it decides
function famSent(w, pos, same) {
  const x = EI.sentFind(w, true); if (!x) return null; const re = new RegExp('\\b' + w + '\\b', 'i');
  const N = /(?:\b(?:a|an|the|this|that|my|your|his|her|its|our|their|of|for|in|no|any|some|more|much|every|first|new|good|great|big)) $/i, V = /(?:\b(?:to|i|you|we|they|can|could|will|would|must|should|not|did|do|don't|didn't|might|may|please|people)) $/i;
  const J = /\b(?:is|are|was|were|be|been|feel|feels|felt|look|looks|looked|very|so|too|more|not|a|an|the|really|quite) $/i, ok = q => x.hits.filter(h => { const m = h.s.en.match(re); return m && (!q || q.test(h.s.en.slice(0, m.index))); });
  let hs = ok(same ? (pos === 'n' ? N : V) : pos === 'j' && /(ed|ing)$/.test(w) ? J : null); if (!hs.length && !same) hs = ok(null);
  hs.sort((a, b) => Math.abs(a.s.en.length - 60) - Math.abs(b.s.en.length - 60)); return hs[0] ? { s: hs[0].s, m: hs[0].s.en.match(re)[0] } : null;
}
A.fam = d => { A.closeModal(); famN = 24; go({ v: 'fam', f: d.f }); };
A.famMore = () => { famN += 48; keep(); };
A.famW = d => { const q = EI.famPairs(d.f)[+d.i]; if (!q) return;
  modal([q.a, q.b].map(z => { const e = EI.W[d.f === 'same' && z.pos === 'v' ? z.w + '~v' : z.w] || EI.W[z.w], h = famSent(z.w, z.pos, d.f === 'same'); return '<section class="wfx"><div class="rowg"><span class="sw">' + esc(z.w) + '</span>' + (e ? '<span class="ipa">' + esc(e.ipa) + '</span>' : '') + hearB(z.w, 'Hear the word') + '<span class="small muted">' + POSN[z.pos] + '</span></div>' + (z.vi ? '<p class="vibox">' + esc(z.vi) + '</p>' : '') + (h ? '<p class="exq">' + mark(h.s.en, h.m) + ' ' + hearB(h.s.en) + '</p><p class="vi small">' + esc(h.s.vi) + '</p>' : '') + '</section>'; }).join('') + '<div class="rowg"><button class="btn primary" data-a="closeModal">Close</button></div>'); $('#modal').firstElementChild.classList.add('peek'); };
A.mix = d => { A.closeModal(); go({ v: 'mix', g: d.g }); };

/* ================= word roots: the Latin root inside the words of the stories (data/roots.js, data/rootpics.js) ================= */
let rtSel = {}, rtPick = {}, rtMove = true, rtKind = 'en';   // the word that is open on the page of each root; the sentence shown for a word; the picture moves when a root is opened
const rtAllW = r => [r.w, ...r.ds.map(d => d.w)], rtSeen = g => { const o = (S.roots || {})[g.id] || []; return g.rows.filter(r => rtAllW(r).some(w => o.includes(w))).map(r => r.w); }, rtWords = g => g.rows.flatMap(rtAllW);
const RTBG = ['#e6eefb', '#eaf4e2', '#fdf0dc', '#f1eefb', '#e4f3ee', '#fbeee6'], rtMd = t => esc(t).replace(/\*([^*]+)\*/g, '<i class="en" lang="en">$1</i>');
const rtBg = g => RTBG[EI.RT.indexOf(g) % RTBG.length], rtId = w => w.replace(/[^a-z]+/g, '-'), rtEn = g => !!g.en && !g.sm;   // sm: small Latin roots, many on one page
const rootPic = (g, live) => { const s = EI.rootPics[g.id] || rtBg(g) + '|' + EI.rootScene(g.gpic), i = s.indexOf('|'); return '<svg class="rpic' + (live ? ' live' : '') + '" viewBox="0 0 200 120" style="background:' + s.slice(0, i) + '" role="img" aria-label="' + esc(g.cap || g.vi) + '">' + s.slice(i + 1) + '</svg>'; };
// the picture of a word of an English group: the drawings the word has everywhere else on the site, in one row
const partScene = r => { const e = rtEs(r.w).find(x => EI.PIC[x.w]), ts = e ? EI.PIC[e.w].split('|') : [], k = { 1: 78, 2: 60, 3: 48, 4: 40 }[ts.length] || 36, zs = ts.map(t => t[0] === '"' ? Math.max(k * .8, (t.length - 1) * k * .24) : k * ({ '+': 1.25, '-': .72 }[t[0]] || 1)), sum = zs.reduce((a, b) => a + b, 0), gap = Math.min(10, (196 - sum) / Math.max(1, ts.length)), f = Math.min(1, 190 / (sum + gap * (ts.length - 1))); let x = 100 - (sum + gap * (ts.length - 1)) * f / 2;
  return ts.map((t, i) => { const z = zs[i] * f, m = x + z / 2; x += z + gap * f; return t[0] === '"' ? '<text x="' + m.toFixed(1) + '" y="' + (60 + k * f * .16).toFixed(1) + '" text-anchor="middle" font-size="' + (k * f * .44).toFixed(1) + '" font-weight="700" fill="#2b2850">' + esc(t.slice(1)) + '</text>' : '<image href="img/w/' + t.replace(/^[+~-]/, '') + '.svg?v=' + EI.picV + '" x="' + (m - z / 2).toFixed(1) + '" y="' + (60 - z / 2).toFixed(1) + '" width="' + z.toFixed(1) + '" height="' + z.toFixed(1) + '"' + (t[0] === '~' ? ' opacity=".45"' : '') + '/>'; }).join(''); };
const wordSvg = (g, r) => EI.inlined ? '' : '<svg class="rpic" viewBox="0 0 200 120" style="background:' + rtBg(g) + '" role="img" aria-label="' + esc(r.lit[0]) + '">' + (g.en ? partScene(r) : EI.rootScene(r.pic)) + '</svg>', wordPic = (g, r) => EI.inlined ? '' : g.en ? '<div class="wpic">' + wordSvg(g, r) + '</div>' : '<button class="wpic" data-a="wordPlay" aria-label="Play the picture of ' + esc(r.w) + '">' + wordSvg(g, r) + '</button>';
// one line for a word that has a root: the root, its meaning, and the words of this root the learner has already opened
function rootLine(hw) {
  const x = EI.rootOf(hw); if (!x) return ''; const o = rtSeen(x.g).filter(w => w !== x.r.w).slice(0, 4);
  return '<span class="rtlp" aria-hidden="true">' + (x.g.en ? '' : wordSvg(x.g, x.r)) + '</span><span class="rtlt"><span class="rtls">' + x.r.ps.map(p => '<b' + (rtIs(x.r, p) ? ' class="rt"' : '') + '>' + esc(p[0]) + '</b>').join(' + ') + ' <span class="vi">= ' + rtMd(x.r.lit[0]) + '</span></span><span><span class="muted">' + (rtEn(x.g) ? 'Word parts' : 'Word root') + ':</span> <a href="#" data-a="root" data-r="' + x.g.id + '" data-w="' + esc(x.r.w) + '"><b>' + (x.g.sm ? x.r.ps.filter(p => p[2]).map(p => esc(p[0]) + '</b> = ' + esc(p[1])).join('') : esc(x.g.root) + '</b>' + (x.g.en ? '' : ' = ' + esc(x.g.vi))) + '</a>' + (o.length ? ' · cùng ' + (x.g.en ? 'nhóm' : 'gốc') + ' với <b>' + o.map(esc).join('</b>, <b>') + '</b>' : '') + '</span></span>';
}
// a sentence of a story for the word in the meaning of its entry: stories already read come first, then easier levels; its own example while the stories are still loading
function rootSent(e) {
  if (rtPick[e.w]) return rtPick[e.w];
  const c = e.sents.filter(x => EI.has(x.rid)).map(x => { const r = EI.rById(x.rid), o = r.S[x.si], n = o.plain.length; return { r, o, surf: x.surf, k: Math.abs(n - 60) + (n < 26 ? 40 : 0) + (EI.lessonDone(x.rid) ? -70 : 0) + ({ A2: 0, B1: 20, B2: 35 }[r.level] || 0) + (/Hitler|Nazi|murder/.test(o.plain) ? 80 : 0) }; }).sort((a, b) => a.k - b.k)[0];
  return c ? (rtPick[e.w] = { en: c.o.plain, vi: c.o.vi, surf: c.surf, r: c.r }) : { en: e.exPlain, vi: e.exVi, surf: e.exSurf, r: null };
}
const markW = (t, w) => { const m = t.match(new RegExp('\\b' + w.replace(/[^\w’' -]/g, '\\$&') + '\\b')); return m ? esc(t.slice(0, m.index)) + '<b>' + esc(w) + '</b>' + esc(t.slice(m.index + w.length)) : esc(t); };
const rtEs = w => Object.values(EI.W).filter(e => e.hw === w), rtVi = es => es.map(e => (es.length > 1 ? '<i class="muted">' + esc(e.pos) + '</i> ' : '') + esc(e.vi)).join('; ');
// everything about one word, from the word lists or, for a word outside them, from data/roots.js
const rtInfo = (w, x) => { if (x) { const m = x.en.match(new RegExp('\\b' + w.slice(0, Math.max(3, w.length - 1)) + '[a-z]*', 'i')); return { ipa: x.ipa, vi: esc(x.vi), en: x.en, evi: x.evi, surf: m ? m[0] : w, lv: '', pic: x.pic ? '<img src="img/w/' + x.pic + '.svg?v=' + EI.picV + '" alt="" loading="lazy" width="40" height="40">' : '' }; }
  const es = rtEs(w), e = es[0], s = rootSent(e); return { e, ipa: e.ipa, vi: rtVi(es), en: s.en, evi: s.vi, surf: s.surf, lv: lvName(e.level), pic: picH1(e) }; };
// why a prefix has this meaning: its base form, why it is spelled another way here, and a word the learner knows
const RTFR = ['pur-', 'por-', 'sur-', 'enter-', 'main-', 'sou-'];
function preNote(p, next) {
  const x = EI.rootPre(p); if (!x) return ''; const b = x.sp[0], [k, why] = x.known.split(': ');
const w = t => (t.match(/[^\s,;]+/g) || []), here = p[1], same = x.vi.includes(here) || w(here).every(k => w(x.vi).includes(k));
  return '<p class="pfx vi"><a href="#" data-a="rtPre" data-p="' + x.id + '"><b>' + esc(p[0]) + '</b></a> ' + (p[0] !== b ? 'chính là <i class="en">' + esc(b) + '</i>, ' + (RTFR.includes(p[0]) ? 'viết theo kiểu tiếng Pháp' : 'viết khác đi cho dễ đọc trước chữ <b>' + esc(next[0]) + '</b>') + '. Nghĩa: ' : 'nghĩa là ') + '<b>' + esc(/hẳn|kỹ|gọn/.test(here) ? x.vi : x.vi.split('; ')[0]) + '</b>, như trong <i class="en">' + esc(k) + '</i> (' + esc(why) + ').' + (same ? '' : ' Ở từ này nó là “' + esc(here) + '”.') + '</p>';
}
// what an ending adds: respect + -ful
const RTSUF = [['-ability', 'khả năng'], ['-ation', 'việc, sự'], ['-ition', 'việc, sự'], ['-tion', 'việc, sự'], ['-sion', 'việc, sự'], ['-ion', 'việc, sự'], ['-ally', 'một cách'], ['-ly', 'một cách'], ['-ments', 'việc'], ['-ment', 'việc, sự'], ['-ful', 'đầy'], ['-able', 'có thể'], ['-ible', 'có thể'], ['-ance', 'sự, việc'], ['-ence', 'sự, việc'], ['-ency', 'sự'], ['-ity', 'tính, sự'], ['-ure', 'sự, kết quả'], ['-ive', 'có tính, hay làm'], ['-ing', 'việc làm đó; đang làm'], ['-ed', 'đã, bị'], ['-er', 'người hoặc vật làm việc đó'], ['-or', 'người hoặc vật làm việc đó'], ['-ant', 'người làm việc đó; có tính'], ['-ent', 'có tính'], ['-al', 'thuộc về'], ['-ous', 'có tính'], ['-ory', 'nơi; có tính']];
const sufNote = (h, w) => { let i = 0; while (i < h.length && h[i] === w[i]) i++; if (i < 4 && i < h.length - 2) return ''; const s = RTSUF.find(x => w.endsWith(x[0].slice(1)) && !h.endsWith(x[0].slice(1)) && w.length - x[0].length + 1 >= i - 2); return s ? esc(s[0]) + ': ' + s[1] : ''; };
const rtIs = (r, p) => p.length > 2 ? !!p[2] : r.src ? !p[1] && !/^-|-$/.test(p[0]) || r.ps.length === 1 : !p[1];   // the piece that is the root (in an English group: the part the group is about)
// how the spelling changes when an ending joins an English word
const spellNote = r => { const a = r.ps.map(p => p[0].replace(/^-|-$/g, '')), i = a.length - 1; if (i < 1 || r.ps[i][0][0] !== '-') return ''; const b = a[i - 1], z = a[i], t = r.w.slice(-(z.length + b.length + 1)), en = '<i class="en">' + esc(b) + '</i>', add = ' rồi thêm <b>-' + esc(z) + '</b>.';
  if (/e$/.test(b) && t.endsWith(b.slice(0, -1) + z)) return 'Cách viết: bỏ chữ <b>e</b> cuối của ' + en + add;
  if (/y$/.test(b) && t.endsWith(b.slice(0, -1) + 'i' + z)) return 'Cách viết: đổi <b>y</b> cuối của ' + en + ' thành <b>i</b>' + add;
  if (t.endsWith(b + b.slice(-1) + z)) return 'Cách viết: viết đôi chữ <b>' + esc(b.slice(-1)) + '</b> cuối của ' + en + add; return ''; };
const rtShort = r => (r.lit[r.lit.length - 1] || '').split(/[;,]/)[0];
// one word, open: picture → pieces → what the pieces say → today's meaning, then how to remember it, a sentence, the dictionary
function rootCard(g, r) {
  const t = rtInfo(r.w, r.x), pp = p => { const f = g.part === 6 && !EI.inlined && EI.PP[p[0]]; return f ? '<img src="img/w/' + f + '.svg?v=' + EI.picV + '" alt="" width="44" height="44">' : ''; }, sp = rtEn(g) ? spellNote(r) : '', notes = g.en ? (sp ? '<p class="pfx vi">' + sp + '</p>' : '') : r.ps.map((p, i) => preNote(p, (r.ps[i + 1] || [''])[0].replace(/[^a-z]/g, ''))).join('');
  let h = '<section class="rrow" id="rt-' + rtId(r.w) + '" data-w="' + esc(r.w) + '">' + wordPic(g, r) + '<div class="rbody"><div class="rowg"><h2 class="sw">' + esc(r.w) + '</h2><span class="ipa">' + esc(t.ipa) + '</span>' + hearB(r.w, 'Hear the word') + (t.lv ? '<span class="small muted">' + t.lv + '</span>' : '') + '</div>' +
    '<div class="mor" aria-label="How the word is built">' + r.ps.map(p => '<span class="' + (rtIs(r, p) ? 'rt' : '') + '">' + pp(p) + '<b>' + esc(p[0]) + '</b><small class="vi">' + (rtIs(r, p) && !p[2] ? esc(g.vi) : p[1] ? esc(p[1]) : '&nbsp;') + '</small></span>').join('<i aria-hidden="true">+</i>') + '</div>' +
    '<p class="rsum vi"><span>' + (r.lit.length < 2 && g.en ? '<b>' + rtMd(r.lit[0]) + '</b>' : rtMd(r.lit[0])) + '</span>' + r.lit.slice(1).map((x, i, a) => ' <i aria-hidden="true">→</i> ' + (i === a.length - 1 ? '<b>' + rtMd(x) + '</b>' : '<span>' + rtMd(x) + '</span>')).join('') + '</p>' +
    (r.how ? '<p class="rhow vi">' + (g.en ? '' : '<b>Cách nhớ:</b> ') + rtMd(r.how) + '</p>' : '') + (notes ? '<div class="rpn small">' + notes + '</div>' : '') + '</div>' +
    '<div class="rex"><p class="exq">' + markW(t.en, t.surf) + ' ' + hearB(t.en) + '</p><p class="viline">' + esc(t.evi) + '</p></div>';
  if (r.ds.length) h += '<h3 class="rdh">Words made from ' + esc(r.w) + '</h3><ul class="rds">' + r.ds.map(d => { const q = rtInfo(d.w, d.x), sn = sufNote(r.w, d.w); return '<li>' + (q.pic ? '<span class="rdp">' + q.pic + '</span>' : '<span class="rdp"></span>') + '<div><p class="rowg">' + (q.e ? '<button class="rdw" data-a="peek" data-w="' + esc(q.e.w) + '">' + esc(d.w) + '</button>' : '<b class="rdw">' + esc(d.w) + '</b>') + '<span class="ipa small">' + esc(q.ipa) + '</span>' + hearB(d.w, 'Hear the word') + '</p><p class="vi">' + q.vi + '</p>' + (d.why || sn ? '<p class="vi small muted">' + rtMd(d.why || '') + (d.why && sn ? ' ' : '') + (sn && !d.why ? '<i class="en">' + sn.replace(': ', '</i> là “') + '”' : '') + '</p>' : '') + '<p class="exq small">' + markW(q.en, q.surf) + ' ' + hearB(q.en) + '</p><p class="vi small muted">' + esc(q.evi) + '</p></div></li>'; }).join('') + '</ul>';
  return h + '<div class="rmore"><p class="rsrc small">' + (rtEn(g) ? '<a href="https://www.etymonline.com/search?q=' + encodeURIComponent(r.w) + '" target="_blank" rel="noopener">Check in Etymonline</a>' : '<span class="muted vi">' + (/^parts: /.test(r.src) ? 'Từ này mới hơn từ điển Webster 1913, nguồn gốc tra theo từng phần:' : /^ety: /.test(r.src) ? 'Nguồn gốc từ, theo Etymonline:' : 'Nguồn gốc từ, theo từ điển Webster 1913:') + '</span> <span lang="en">' + esc(r.src.replace(/^(parts|ety): /, '')) + '.</span> <a href="https://www.etymonline.com/word/' + r.w + '" target="_blank" rel="noopener">Check in Etymonline</a>') + '</p>' + ((g.en ? t.vi !== esc(r.lit[r.lit.length - 1]) : r.lit.length > 1) && t.e ? '<p class="small vi"><span class="muted">Nghĩa trong bộ từ của web:</span> ' + t.vi + '</p>' : '') + '</div></section>';
}
const pfPic = x => x.pic && !EI.inlined ? '<img src="img/w/' + x.pic + '.svg?v=' + EI.picV + '" alt="" loading="lazy" width="44" height="44">' : '';
function vPre() {
  const of = x => EI.RT.filter(g => !g.en).flatMap(g => g.rows.filter(r => r.ps.some(p => EI.rootPre(p) === x)).map(r => ({ g, r }))), xs = EI.RPX.map(x => ({ x, w: of(x) })).filter(q => q.w.length).sort((a, b) => b.w.length - a.w.length);
  return '<div class="page wide"><div><button class="btn ghost small up" data-a="back">' + ic('back') + (S.cur.rid ? 'Back to the story' : 'All word roots') + '</button></div><div class="ph"><h1>Prefixes</h1><p class="vi">Tiền tố là phần đứng trước gốc và thường chỉ <b>hướng</b>: ra, vào, lên, xuống, tới, lùi. Phần lớn chúng là các giới từ của tiếng Latin, giống như <i class="en">in</i>, <i class="en">out</i>, <i class="en">under</i> trong tiếng Anh. Bạn không cần học thuộc: nhớ một từ quen cho mỗi tiền tố là đủ.</p>' +
    '<p class="note vi">Vì sao một tiền tố có nhiều cách viết? Vì đọc cho trơn miệng. Thử đọc nhanh <i class="en">sub-port</i>: âm b và p vướng nhau, nên người ta đọc và viết thành <i class="en">support</i>. Cũng vậy, <i class="en">in-port</i> thành <i class="en">import</i>, <i class="en">ad-cept</i> thành <i class="en">accept</i>.</p></div><div class="pfs">' +
    xs.map(({ x, w }) => { const [k, why] = x.known.split(': '); return '<section class="pf' + (S.cur.p === x.id ? ' on' : '') + '" id="pf-' + x.id + '"><div class="rowg">' + pfPic(x) + '<h2>' + esc(x.sp[0]) + '</h2><span class="vi">' + esc(x.vi) + '</span></div><p class="vi">Từ quen: <i class="en"><b>' + esc(k) + '</b></i>, ' + esc(why) + '.</p>' + (x.sp.length > 1 ? '<p class="small muted vi">Cũng viết là ' + x.sp.slice(1).map(s => '<b>' + esc(s) + '</b>').join(', ') + '</p>' : '') + '<div class="rowg">' + w.map(({ g, r }) => '<button class="chip" data-a="root" data-r="' + g.id + '" data-w="' + r.w + '">' + esc(r.w) + '</button>').join('') + '</div></section>'; }).join('') + '</div></div>';
}
function vRoots() {
  if (S.cur.p) return vPre(); if (S.cur.tb) return vTable();
  const g = S.cur.r && EI.RT.find(x => x.id === S.cur.r), full = x => rtSeen(x).length === x.rows.length;
  if (!g) {
    const en = (S.cur.k || rtKind) === 'en'; rtKind = en ? 'en' : 'la'; const gs = EI.RT.filter(x => rtEn(x) === en), cnt = xs => xs.reduce((a, x) => a + rtWords(x).length, 0), n = cnt(gs), any = gs.some(x => rtSeen(x).length), nx = gs.find(x => !full(x)), tab = (k, t) => '<button class="chip' + (rtKind === k ? ' on' : '') + '" data-a="rtKind" data-k="' + k + '" aria-pressed="' + (rtKind === k) + '">' + t + ' <small>' + cnt(EI.RT.filter(x => rtEn(x) === (k === 'en'))) + '</small></button>';
    const card = x => { const k = rtSeen(x).length; return '<button class="th" data-a="root" data-r="' + x.id + '">' + rootPic(x) + '<b>' + esc(x.root).replace(/[^ ]+/g, '<span class="nb">$&</span>') + '</b><span class="vi">' + esc(x.vi) + '</span><small class="muted">' + esc(x.rows.slice(0, 3).map(r => r.w).join(', ')) + '…</small>' + (k ? '<small class="rok">' + (full(x) ? '✓ ' : '') + k + ' of ' + x.rows.length + ' opened</small>' : '') + '</button>'; };
    return '<div class="page wide"><div class="ph"><h1>Word roots</h1><div class="rowg" role="group" aria-label="Kind of words">' + tab('en', 'English parts') + tab('la', 'Latin roots') + '</div>' + (en ?
      '<p class="vi">Bắt đầu ở đây. Các từ này ghép từ những từ ngắn bạn đã biết: <i class="en">head</i> + <i class="en">ache</i>, <i class="en">care</i> + <i class="en">-ful</i>. ' + gs.length + ' nhóm, ' + n + ' từ. Mở một nhóm rồi học từng từ một.</p>' :
      '<p class="vi">Nhiều từ dài được ghép từ một gốc Latin và một tiền tố. ' + gs.filter(x => !x.sm).length + ' gốc có trang riêng, các gốc chỉ có một, hai từ gom vào ' + gs.filter(x => x.sm).length + ' trang cuối. Tất cả giải thích ' + n + ' từ, mỗi từ có một hình và một câu. Mở một gốc rồi học từng từ một: nhìn hình, xem các phần ghép lại thành gì, đọc câu.</p><p class="small muted vi">Nguồn gốc của từng từ chính đã được đối chiếu với từ điển Webster 1913 (vài từ theo Etymonline) và ghi ngay dưới từ đó. Phần “Cách nhớ” và hình là do web soạn để dễ nhớ, không phải lịch sử của từ.</p>') + '</div>' +
      '<div class="rowg">' + (nx ? '<button class="btn primary" data-a="root" data-r="' + nx.id + '">' + (any ? 'Continue: ' : 'Start: ') + esc(nx.root) + ' (' + esc(nx.vi) + ')</button>' : '') + (en ? '' : '<button class="btn" data-a="rtPre" data-p="1">Prefixes: re-, ex-, sub-…</button><button class="btn" data-a="rtTab">Prefix + root table</button>') + '</div>' +
      EI.RTP.filter(p => gs.some(x => x.part === p.n)).map(p => { const xs = gs.filter(x => x.part === p.n), op = xs.filter(full).length, box = '<div class="ths rts' + (en ? ' rsm' : xs.length > 6 && xs.length < 9 ? ' r4' : '') + '">' + xs.map(card).join('') + '</div>', num = cnt(xs) + ' words';
        return en ? '<section class="rpart"><h2>' + esc(p.title) + '</h2><p class="vi">' + esc(p.vi) + '</p>' + box + '</section>' :
          '<details class="rpart rfold"' + (nx && nx.part === p.n || xs.some(x => rtSeen(x).length && !full(x)) ? ' open' : '') + '><summary><h2>' + esc(p.title) + '</h2><span class="vi">' + esc(p.vi) + '</span><small class="muted">' + (p.n === 18 ? '' : xs.length + ' roots, ') + num + (op ? ', ' + op + ' finished' : '') + '</small></summary>' + box + '</details>'; }).join('') + '</div>';
  }
  const lvl = r => Math.min(...rtAllW(r).flatMap(rtEs).map(e => LV.indexOf(e.level)), r.x ? r.x.k : 9), b2 = EI.R.some(r => r.level === 'B2' && EI.lessonDone(r.id));
  const now = b2 ? g.rows : g.rows.filter(r => lvl(r) < 2), later = g.rows.filter(r => !now.includes(r)), all = now.concat(later), i = EI.RT.indexOf(g), nb = EI.RT.slice(i + 1).find(x => rtEn(x) === rtEn(g)), seen = rtSeen(g), cur = all.find(r => r.w === rtSel[g.id]) || all.find(r => !seen.includes(r.w)) || all[0], k = all.indexOf(cur), pv = all[k - 1], nw = all[k + 1];
  const tile = r => '<button class="rtile' + (r === cur ? ' on' : '') + '" data-a="rtOpen" data-r="' + g.id + '" data-w="' + r.w + '"' + (r === cur ? ' aria-current="true"' : '') + '>' + wordSvg(g, r) + '<b>' + esc(r.w) + '</b><small class="vi">' + (seen.includes(r.w) || r === cur ? esc(rtShort(r)) : '&nbsp;') + '</small></button>', tiles = rs => '<div class="rtiles">' + rs.map(tile).join('') + '</div>';
  const why = '<p class="vi">' + rtMd(g.note) + '</p>' + (g.forms.length > 1 ? '<p class="small vi muted">Trong từ, gốc này có thể viết là: ' + g.forms.map(f => '<b>' + esc(f) + '</b>').join(', ') + '.</p>' : '') + g.qs.map(q => '<div class="note vi"><b>' + rtMd(q[0]) + '</b> ' + rtMd(q[1]) + '</div>').join('') + (g.no.length ? '<h3>Not this root</h3>' + g.no.map(x => '<p class="small"><b>' + esc(x[0]) + '</b> <span class="vi">' + rtMd(x[1]) + '</span></p>').join('') : '');
  const mvB = (r, t, c) => '<button class="btn' + c + '" data-a="rtOpen" data-top="1" data-r="' + g.id + '" data-w="' + r.w + '">' + t + '</button>';
  return '<div class="page wide rootp"><div class="rowg"><button class="btn ghost small up" data-a="back">' + ic('back') + (S.cur.rid ? 'Back to the story' : 'All word roots') + '</button></div><div class="rcols"><aside class="rside"><button class="rplay" data-a="rootPlay" aria-label="Play the picture again">' + rootPic(g, rtMove) + '</button><div class="ph"><h1>' + esc(g.root) + ' <span class="vi">' + esc(g.vi) + '</span></h1></div>' +
    (g.note ? '<details class="rwhyd"' + (matchMedia('(min-width:1000px)').matches ? ' open' : '') + '><summary class="vi">' + (g.en ? 'Về nhóm này' : 'Vì sao ' + esc(g.root) + ' là “' + esc(g.vi) + '”?') + '</summary>' + why + '</details>' : '') + '</aside>' +
    '<nav class="rlist' + (all.length > 12 ? ' rlong' : '') + '" aria-label="Words of this root"><p class="small muted vi">' + all.length + ' từ ' + (g.en ? 'trong nhóm này' : 'có gốc ' + esc(g.root)) + '. Chọn một từ; từ đã mở thì hiện nghĩa.</p>' + (now.length ? tiles(now) : '') + (later.length ? (now.length ? '<h3>Harder words</h3>' : '') + tiles(later) : '') + '</nav>' +
    '<div class="rmain">' + rootCard(g, cur) + '<div class="rowg rnav">' + (pv ? mvB(pv, 'Previous: ' + esc(pv.w), ' ghost') : '') + (nw ? mvB(nw, 'Next: ' + esc(nw.w), ' primary') : nb ? '<button class="btn primary" data-a="root" data-r="' + nb.id + '">Next ' + (g.en ? 'group' : 'root') + ': ' + esc(nb.root) + ' <span class="vi">(' + esc(nb.vi) + ')</span></button>' : '') + '<span class="small muted">' + (k + 1) + ' of ' + all.length + '</span></div></div></div></div>';
}
// every prefix across, every root down: what the two make together
const RTTX = ['re', 'in', 'ex', 'con', 'de', 'pro', 'sub', 'ad', 'ob', 'trans', 'inter', 'per', 'dis', 'pre'];
function vTable() {
  const xs = RTTX.map(id => EI.RPX.find(x => x.id === id)).filter(Boolean), at = {}, short = v => v.split(/[;,]/)[0]; let n = 0;
  EI.RT.filter(g => !g.en).forEach(g => g.rows.forEach(r => { const p = r.ps[0], x = r.ps.length > 1 && !rtIs(r, p) && rtIs(r, r.ps[1]) && EI.rootPre(p); if (x && xs.includes(x)) { (at[g.id + ' ' + x.id] = at[g.id + ' ' + x.id] || []).push(r); n++; } }));
  const gs = EI.RT.filter(g => !g.en && xs.filter(x => at[g.id + ' ' + x.id]).length > 1);
  return '<div class="page wide"><div><button class="btn ghost small up" data-a="back">' + ic('back') + 'All word roots</button></div><div class="ph"><h1>Prefix + root</h1><p class="vi">Chọn một gốc ở cột trái, đi ngang tới một tiền tố ở hàng trên: ô gặp nhau là từ do hai phần đó ghép thành. ' + xs.length + ' tiền tố và ' + gs.length + ' gốc cho ' + n + ' từ. Ô trống là phần ghép chưa có trong mục này.</p></div>' +
    '<div class="rtabw" tabindex="0"><table class="rtab"><thead><tr><td></td>' + xs.map(x => '<th scope="col"><button data-a="rtPre" data-p="' + x.id + '"><b>' + esc(x.sp[0]) + '</b><small class="vi">' + esc(short(x.vi)) + '</small></button></th>').join('') + '</tr></thead><tbody>' +
    gs.map(g => { const o = rtSeen(g); return '<tr><th scope="row"><button data-a="root" data-r="' + g.id + '"><b>' + esc(g.root) + '</b><small class="vi">' + esc(short(g.vi)) + '</small></button></th>' + xs.map(x => '<td>' + (at[g.id + ' ' + x.id] || []).map(r => '<button class="rtc' + (o.includes(r.w) ? ' on' : '') + '" data-a="root" data-r="' + g.id + '" data-w="' + r.w + '"><b>' + esc(r.w) + '</b><small class="vi">' + esc(rtShort(r)) + '</small></button>').join('') + '</td>').join('') + '</tr>'; }).join('') + '</tbody></table></div></div>';
}
const rtMark = (g, w) => { S.roots = S.roots || {}; const a = S.roots[g] || (S.roots[g] = []); if (!a.includes(w)) a.push(w); }, rtFrom = () => { const c = S.cur; return c.v === 'reading' && c.rid || (c.v === 'roots' && c.rid) || null; }, rtLive = s => { if (!s) return; s.classList.remove('live'); void s.getBoundingClientRect(); s.classList.add('live'); };
const rtStrip = () => document.querySelectorAll('.rtiles').forEach(b => { const x = b.querySelector('.on'); if (x) { b.scrollLeft = x.offsetLeft - b.offsetLeft - (b.clientWidth - x.offsetWidth) / 2; b.scrollTop = x.offsetTop - b.offsetTop - (b.clientHeight - x.offsetHeight) / 2; } });   // on a phone the words stand in one row: bring the open one to the middle
A.root = d => { const rid = rtFrom(); rtKind = d.r.startsWith('e-') ? 'en' : 'la'; A.closeModal(); rtMove = true; const g = EI.RT.find(x => x.id === d.r), o = rtSeen(g); if (d.w) rtSel[d.r] = d.w; else if (!rtSel[d.r] || o.includes(rtSel[d.r])) delete rtSel[d.r]; go(Object.assign({ v: 'roots', r: d.r }, rid ? { rid } : {})); const x = $('.rrow'); if (x) { rtSel[d.r] = x.dataset.w; rtMark(d.r, rtSel[d.r]); EI.save(); rtStrip(); if (d.w) { if (x.getBoundingClientRect().top > innerHeight * .6) x.scrollIntoView({ block: 'start' }); rtLive(x.querySelector('.rpic')); } } rtMove = false; };
A.rtKind = d => { rtKind = d.k; go({ v: 'roots', k: d.k }); };
A.rtTab = () => { A.closeModal(); go({ v: 'roots', tb: 1 }); };
A.rtPre = d => { const rid = rtFrom(); A.closeModal(); go(Object.assign({ v: 'roots', p: d.p }, rid ? { rid } : {})); const x = $('#pf-' + d.p); if (x) x.scrollIntoView({ block: 'center' }); };
A.rtOpen = d => { rtSel[d.r] = d.w; rtMark(d.r, d.w); EI.save(); const bar = document.querySelectorAll('.rtiles'), l = [...bar].map(x => [x.scrollLeft, x.scrollTop]); keep(); document.querySelectorAll('.rtiles').forEach((x, i) => { if (l[i]) { x.scrollLeft = l[i][0]; x.scrollTop = l[i][1]; } }); const c = $('.rrow'); if (d.top) rtStrip(); if (c && (d.top || c.getBoundingClientRect().top > innerHeight * .75)) c.scrollIntoView({ block: 'start' }); const b = d.top ? $('.rnav .primary') : $('.rtile.on'); if (b) b.focus({ preventScroll: true }); rtLive($('.rrow .rpic')); };
A.rootPlay = () => rtLive($('.rplay .rpic'));
A.wordPlay = (d, el) => rtLive(el.querySelector('.rpic'));

/* ================= numbers: how to say them, and hearing them in the learner's own stories ================= */
const NUMW = '(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|billion)';
const NUMRE = new RegExp('\\$?\\d[\\d,.]*\\d%?|\\$?\\d%?|\\b(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-[a-z]+\\b|\\b(?:eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)\\b|\\b' + NUMW + ' (?:hundred|thousand|million|billion)\\b', 'gi');
let numOpen = new Set();
function vNums() {
  const ls = fromStories(new RegExp(NUMRE.source, 'i'), 8, t => t.match(NUMRE).length < 4);
  let h = '<div class="ph"><h1>Numbers</h1></div><p class="vi">Số viết thì dễ, nghe và nói mới khó. Bấm từng dòng để nghe.</p><div class="rowg">' + EI.NU.map((g, i) => '<button class="chip" data-a="jump" data-id="nu' + i + '">' + esc(g.title) + '</button>').join('') + '</div>';
  h += '<section class="card" id="nustory"><h2>Numbers in your stories</h2>' + (ls.length ? '<p class="vi">Nghe câu trước, thử bắt con số, rồi bấm vào ô để xem. Câu lấy từ các chuyện bạn đã học xong; mỗi ngày đổi một lượt.</p>' + ls.map((m, i) => { let k = 0; return '<p class="exq">' + hearB(m.o.plain) + ' ' + esc(m.o.plain).replace(NUMRE, x => { const id = i + '-' + k++; return numOpen.has(id) ? '<b>' + x + '</b>' : '<button class="nub" data-a="nub" data-id="' + id + '" aria-label="Show the number">· · ·</button>'; }) + '</p>'; }).join('') + '<div class="rowg"><button class="btn small" data-a="nuall">' + (numOpen.size ? 'Hide the numbers' : 'Show all') + '</button></div>' : '<p class="vi">Học xong một chuyện, các câu có con số của chuyện đó sẽ hiện ở đây để bạn luyện nghe.</p>') + '</section>';
  h += '<div class="fgrid">' + EI.NU.map((g, i) => '<section class="plain" id="nu' + i + '"><h2>' + esc(g.title) + '</h2>' + (g.vi ? '<p class="small muted">' + esc(g.vi) + '</p>' : '') + (g.note ? '<p class="vi">' + esc(g.note) + '</p>' : '') + '<div class="nus">' + g.ls.map(l => '<button class="nu" data-a="say" data-t="' + esc(l[1]) + '"><b class="num">' + esc(l[0]) + '</b><span>' + esc(l[1]) + (l[2] ? '<small class="vi">' + esc(l[2]) + '</small>' : '') + '</span>' + ic('phones') + '</button>').join('') + '</div></section>').join('') + '</div>';
  return wide(h);
}
A.nub = d => { numOpen.add(d.id); keep(); };
A.nuall = () => { if (numOpen.size) numOpen = new Set(); else for (let i = 0; i < 8; i++) for (let k = 0; k < 4; k++) numOpen.add(i + '-' + k); keep(); };

/* ================= sentence search: how do people really say it? ================= */
let sentN = 20, ssT = 0;
function sentRows(fast) {   // fast: while typing, only sentences with exactly these words; the nearest ones a moment later
  const q = S.cur.q || '', x = EI.sentFind(q, fast); if (fast && x && !x.hits.length) { ssT = setTimeout(() => ssPaint(), 500); return '<p class="vi">Đang tìm câu gần nhất…</p>'; } if (!x) return '<p class="vi">Ví dụ: <a href="#" data-a="ssq" data-q="depend on">depend on</a>, <a href="#" data-a="ssq" data-q="make a decision">make a decision</a>, <a href="#" data-a="ssq" data-q="interested">interested</a>, <a href="#" data-a="ssq" data-q="chờ">chờ</a>, <a href="#" data-a="ssq" data-q="càng">càng</a></p>';
  if (!x.hits.length) return '<p class="vi">Không có câu nào. Thử ít từ hơn, hoặc gõ nghĩa tiếng Việt.' + (EI.allIn ? '' : ' Một số chuyện còn đang tải.') + '</p>';
  const chips = (t, xs, f) => xs.length ? '<div class="rowg"><span class="small muted">' + t + '</span>' + xs.map(([w, n]) => '<button class="chip" data-a="ssq" data-q="' + esc(f(w)) + '">' + esc(w) + ' <span class="num muted">' + n + '</span></button>').join('') + '</div>' : '', nq = q.trim(), hl = (t, h) => esc(t.slice(0, h.i)) + '<b>' + esc(t.slice(h.i, h.i + h.n)) + '</b>' + esc(t.slice(h.i + h.n));
  return x.near ? '<p class="vi">Không có câu nào khớp hẳn. Đây là những câu gần nhất:</p><div class="ssr">' + x.hits.map(h => '<div><p class="exq">' + esc(h.s.en) + ' ' + hearB(h.s.en) + '</p><p class="vi">' + esc(h.s.vi) + '</p><p class="small muted">' + (h.s.r ? '<a href="#" data-a="openR" data-id="' + h.s.r.id + '">' + esc(h.s.r.title) + '</a> · ' + lvName(h.s.r.level) : esc(h.s.src)) + '</p></div>').join('') + '</div>' : '<p class="small muted num">' + x.hits.length.toLocaleString('en-US') + (x.hits.length > 1 ? ' sentences' : ' sentence') + (x.vi ? ' · tìm trong bản dịch' : '') + '</p>' + chips('Words before:', x.bef, w => w + ' ' + nq) + chips('Words after:', x.aft, w => nq + ' ' + w) +
    '<div class="ssr">' + x.hits.slice(0, sentN).map(h => '<div><p class="exq">' + (x.vi ? esc(h.s.en) : hl(h.s.en, h)) + ' ' + hearB(h.s.en) + '</p><p class="vi">' + (x.vi && h.s.vi.length === h.s.vi.normalize('NFC').length ? hl(h.s.vi, h) : esc(h.s.vi)) + '</p><p class="small muted">' + (h.s.r ? '<a href="#" data-a="openR" data-id="' + h.s.r.id + '">' + esc(h.s.r.title) + '</a> · ' + lvName(h.s.r.level) + (EI.lessonDone(h.s.r.id) ? ' · read ✓' : '') : esc(h.s.src)) + '</p></div>').join('') + '</div>' + (x.hits.length > sentN ? '<div class="rowg"><button class="btn" data-a="ssMore">Show more</button></div>' : '');
}
function vSents() {
  return wide('<div class="ph"><h1>How do people say it?</h1></div><p class="vi">Tìm trong mọi câu của web: gõ một từ hoặc cụm từ tiếng Anh để xem người ta dùng nó với từ nào, hoặc gõ tiếng Việt để xem câu tiếng Anh tương ứng.</p><label class="fq">' + ic('search') + '<input type="search" id="ssq" placeholder="depend on, chờ, …" autocomplete="off" autocapitalize="off" aria-label="Find sentences" value="' + esc(S.cur.q || '') + '"></label><div id="ssrows">' + sentRows() + '</div>');
}
const ssPaint = fast => { const b = $('#ssrows'); if (b) b.innerHTML = sentRows(fast); };
A.ssq = d => { const from = S.cur.v === 'sents' ? S.cur.from : d.from === 'desk' || d.from === 'mail' ? { v: d.from } : null; closeSheet(); A.closeModal(); sentN = 20; go(Object.assign({ v: 'sents', q: d.q || '' }, from ? { from } : {})); if (!d.q) { const x = $('#ssq'); if (x) x.focus(); } };
A.ssMore = () => { sentN += 30; ssPaint(); };

/* ================= Sentence frames (data/frames.js): the skeleton of a useful sentence, with real examples ================= */
const frMark = (t, re) => { const m = t.match(re); return m ? esc(t.slice(0, m.index)) + '<b class="lv">' + esc(m[0]) + '</b>' + esc(t.slice(m.index + m[0].length)) : esc(t); };
const frAll = () => EI.FR.flatMap(g => g.ls);
const frName = f => esc(f.f).replace(/…/g, '<i>…</i>');
// the frames of one story, the less common ones first: ready to be borrowed for the learner's own text
function frStory(r) {
  const out = []; frAll().forEach(f => { const o = r.S.filter(o => f.re.test(o.plain)).sort((a, b) => a.plain.length - b.plain.length)[0]; if (o) out.push({ f, o }); }); if (!out.length) return '';
  out.sort((a, b) => a.f.n - b.f.n);
  return '<details class="note frs" id="frs"><summary><b>Borrow a sentence from the story</b></summary><p class="vi">Giữ khung câu, thay phần còn lại bằng chuyện của bạn. Bấm Use it để đưa khung vào bài viết.</p>' + out.slice(0, 4).map(({ f, o }) => '<div class="frr"><p><b class="frn">' + frName(f) + '</b> <span class="vi">' + esc(f.vi) + '</span></p><p class="exq">' + frMark(o.plain, f.re) + '</p><button class="btn small" data-a="frUse" data-id="' + f.id + '" data-for="wr">Use it</button></div>').join('') + '</details>';
}
A.frUse = d => { const f = EI.frame(d.id), t = document.getElementById(d.for); if (!t || !f) return; const v = t.value.replace(/\s+$/, ''), x = f.f.replace(/\s+/g, ' '); t.value = (v ? v + (/[.!?…]$/.test(v) ? ' ' : '. ') : '') + x; t.dispatchEvent(new Event('input', { bubbles: true })); t.focus(); const at = t.value.length - x.length + x.indexOf('…'); t.setSelectionRange(at, at + 1); };
let frMore = null;
function vFrames() {
  const LVN = { A2: 0, B1: 1, B2: 2 }, open = S.cur.fr, rank = r => (EI.lessonDone(r.id) ? 0 : 4) + (LVN[r.level] == null ? 3 : LVN[r.level]);
  // the learner's own stories first, then the easy ones; it stops as soon as there is enough to choose from
  const find = (f, n) => { const out = []; EI.R.filter(r => EI.has(r.id)).sort((a, b) => rank(a) - rank(b)).some(r => { r.S.forEach(o => { if (o.plain.length < 150 && f.re.test(o.plain)) out.push({ en: o.plain, vi: o.vi, r }); }); return out.length >= n * 3; }); return out.sort((a, b) => rank(a.r) - rank(b.r) || a.en.length - b.en.length); };
  return wide('<div class="ph"><h1>Sentence frames</h1><p class="vi">Khung của những câu hay dùng. Mở một khung để xem câu thật trong các chuyện, rồi viết câu của bạn.</p></div><div class="fgrid">' + EI.FR.map(g => '<section class="plain"><h2>' + esc(g.t) + ' <span class="vi" style="font-weight:400;font-size:.8em">' + esc(g.vi) + '</span></h2><div class="frl">' + g.ls.map(f => { const on = open === f.id; let h = '<div class="fri' + (on ? ' on' : '') + '" id="fr-' + f.id + '"><button data-a="fr" data-id="' + f.id + '" aria-expanded="' + on + '"><b class="frn">' + frName(f) + '</b><span class="vi">' + esc(f.vi) + '</span></button>';
    if (on) { const k = frMore === f.id ? 15 : 4, xs = find(f, k + 1);
      h += '<div class="frb"><p class="vi">' + esc(f.use) + '</p><p class="def">' + frMark(f.ex, f.re) + ' ' + hearB(f.ex) + '</p><p class="small muted">In the stories:</p>' + xs.slice(0, k).map(s => '<p class="exq">' + frMark(s.en, f.re) + ' ' + hearB(s.en) + '<br><span class="vi small">' + esc(s.vi) + ' · </span><a href="#" class="small" data-a="openR" data-id="' + s.r.id + '">' + esc(s.r.title) + '</a></p>').join('') + (xs.length > k ? '<div><button class="btn ghost small" data-a="frMore" data-id="' + f.id + '">' + ic('more') + 'More sentences</button></div>' : '') +
        '<label class="f">Your own sentence<textarea id="frt" rows="2" placeholder="' + esc(f.f) + '"></textarea></label>' + ckBtn('frt') + '<div><button class="btn small" data-a="frSave" data-id="' + f.id + '">' + ic('star') + 'Save to My sentences</button></div></div>'; }
    return h + '</div>'; }).join('') + '</div></section>').join('') + '</div>');
}
A.fr = d => { S.cur.fr = S.cur.fr === d.id ? null : d.id; CK = null; keep(); };
A.frMore = d => { const t = $('#frt'), v = t && t.value; frMore = d.id; keep(); if (v) $('#frt').value = v; };
A.frSave = d => { const t = $('#frt').value.trim(); if (!t) { toast('Write something first.'); return; } S.sentences.push({ en: t, kind: 'written', d: EI.today(), src: 'the frame “' + EI.frame(d.id).f + '”' }); EI.save(); toast('Saved. Find it in Progress → Writing.'); };
/* ================= writing: check my text, writing desk, write it back ================= */
// The checker (js/check.js and its word list, about 90 KB) is only loaded when it is used for the first time.
let CK = null, ckP = null;   // the last check: { id, text, xs }
let ckWarm = false;
const ckLoad = () => EI.check && EI.forms ? Promise.resolve() : ckP || (ckP = loadScripts(['js/check.js', 'data/forms.js']).catch(e => { ckP = null; throw e; }));
const ckBtn = id => '<div class="ck" data-ck="' + id + '"><div class="rowg"><button class="btn' + (id === 'deskt' ? ' primary' : '') + '" data-a="ck" data-for="' + id + '">' + ic('check') + 'Check my text</button>' + (SR() && !/^(ans|said)$/.test(id) ? '<button class="btn ghost" data-a="dict" data-for="' + id + '" title="Nói tiếng Anh, trình duyệt gõ thay bạn">' + ic('mic') + 'Speak English</button>' : '') + '</div>' + (CK && CK.id === id ? ckHTML() + ckVerbs(CK.text) : '') + '</div>';
function ckVerbs(text) {
  const vs = EI.verbs(text), n = {}; if (vs.length < 3) return ''; vs.forEach(v => { const k = LX[v.id][0] + (v.pass ? ', passive' : ''); n[k] = (n[k] || 0) + 1; });
  return '<details class="note ckv"><summary>Verbs in your text: ' + Object.entries(n).sort((a, b) => b[1] - a[1]).map(x => x[0] + ' ' + x[1]).join(' · ') + '</summary><p class="cktext">' + lxMark(text, vs) + '</p><p class="vi">Không phải lỗi, chỉ để nhìn lại: các thì có khớp với lúc việc xảy ra không?</p></details>';
}
function ckHTML() {
  const { text, xs } = CK; if (!xs.length) return '<div class="fb ok"><p class="ttl">' + ic('check') + 'Nothing found</p><p class="vi">Không thấy lỗi nào trong các lỗi máy nhận ra được (dạng động từ, số ít số nhiều, mạo từ, giới từ hay nhầm, chính tả). Máy không hiểu ý câu; trên bài viết mới, máy thường chỉ tìm ra khoảng một nửa số câu có lỗi, nên đoạn văn vẫn có thể còn lỗi hoặc chỗ chưa tự nhiên.</p></div>';
  let h = '', i = 0; xs.forEach((x, k) => { h += esc(text.slice(i, x.i)) + '<mark class="ckm">' + (esc(text.slice(x.i, x.i + x.n)) || '&nbsp;') + '<sup>' + (k + 1) + '</sup></mark>'; i = x.i + x.n; });
  return '<div class="fb hint"><p class="ttl">' + xs.length + (xs.length > 1 ? ' places' : ' place') + ' to look at</p><p class="cktext">' + h + esc(text.slice(i)) + '</p><ol class="ckl">' + xs.map((x, k) => '<li><p>' + (x.n ? '<s>' + esc(text.slice(x.i, x.i + x.n)) + '</s> ' : '') + (x.fix == null ? '' : x.fix === '' ? '→ <b>(bỏ)</b>' : '→ <b>' + esc(x.fix) + '</b>') + '</p><p class="vi">' + esc(x.vi) + '</p><div class="rowg">' + (x.fix == null ? '' : '<button class="btn small" data-a="ckFix" data-k="' + k + '">Fix this</button>') + (ckKept(x) ? '<span class="chip">In your review ✓</span>' : x.n && x.fix && x.fix.length <= 48 ? '<button class="btn ghost small" data-a="ckKeep" data-k="' + k + '" title="Lưu câu này để ôn lại">Practice it later</button>' : '') + (ckQ(x.fix) ? '<button class="btn ghost small" data-a="ckSee" data-k="' + k + '" aria-expanded="' + (CK.see === k) + '">Real sentences</button>' : '') + (x.g && EI.gById(x.g) ? '<button class="btn ghost small" data-a="ckRule" data-id="' + x.g + '">The rule: ' + esc(EI.gById(x.g).title) + '</button>' : '') + '</div>' + (CK.see === k ? ckSents(x.fix) : '') + '</li>').join('') + '</ol></div>';
}
// the corrected words in real sentences of the site: small words at both ends are left out until sentences are found
const ckQ = f => { const w = String(f || '').toLowerCase().replace(/[^a-z' -]/g, ' ').trim().split(/\s+/).filter(Boolean), t = /^(the|a|an|my|your|our|his|her|their|this|that|me|you|us|them|him|it|i|we|they|he|she|and|because)$/; while (w.length > 1 && t.test(w[w.length - 1])) w.pop(); while (w.length > 1 && t.test(w[0])) w.shift(); return w.length > 6 || !w.length || (w.length === 1 && t.test(w[0])) ? '' : w.join(' '); };
function ckSents(f) {
  let w = ckQ(f).split(' '), x = null; while (w.length && !((x = EI.sentFind(w.join(' '), true)) && !x.vi && x.hits.length > 1) && w.length > 2) w = w.slice(1);
  if (!x || x.vi || !x.hits.length) return '<p class="vi">Web chưa có câu nào với cụm này.</p>';
  return '<div class="ssr">' + x.hits.slice(0, 3).map(h => '<div><p class="exq">' + esc(h.s.en.slice(0, h.i)) + '<b>' + esc(h.s.en.slice(h.i, h.i + h.n)) + '</b>' + esc(h.s.en.slice(h.i + h.n)) + ' ' + hearB(h.s.en) + '</p><p class="vi">' + esc(h.s.vi) + '</p></div>').join('') + '</div>';
}
// one corrected sentence of the learner goes into the review plan, only when the learner asks for it
const ckKey = x => EI.hash(x.fix + '|' + CK.text.slice(Math.max(0, x.i - 30), x.i + x.n)).toString(36), ckKept = x => !!(S.own || {})[ckKey(x)];
A.ckKeep = d => {
  const x = CK.xs[+d.k], o = x && EI.keepOwn(CK.text, x); if (!o) { toast('Câu này dài hoặc ngắn quá, không ôn được.'); return; }
  S.own = S.own || {}; const ks = Object.keys(S.own); if (ks.length >= 60) delete S.own[ks.sort((a, b) => S.own[a].first - S.own[b].first)[0]];
  S.own[ckKey(x)] = o; EI.save(); ckPaint(); toast('It comes back in Review tomorrow.');
};
A.ownRm = d => { delete S.own[d.k]; EI.save(); render(); };
const ownHTML = () => { const ks = Object.keys(S.own || {}), t = EI.today(); return ks.length ? '<section class="plain" id="p-own"><h2>My corrected sentences</h2><p class="vi">Những câu của bạn mà bạn đã bấm “Practice it later”. Mỗi câu quay lại trong Review, chỗ từng sai để trống; làm đúng năm lần cách quãng thì câu tự rời danh sách.</p>' + ks.map(k => { const o = S.own[k]; return '<div class="sent">' + esc(o.s.slice(0, o.i)) + '<b>' + esc(o.s.slice(o.i, o.i + o.n)) + '</b>' + esc(o.s.slice(o.i + o.n)) + '<small><s>' + esc(o.b) + '</s> · next review ' + (o.due <= t ? 'due now' : EI.fmtDay(o.due)) + ' · <a href="#" data-a="ownRm" data-k="' + esc(k) + '">remove</a></small></div>'; }).join('') + '</section>' : ''; };
A.ckSee = d => { CK.see = CK.see === +d.k ? null : +d.k; ckPaint(); const b = document.querySelector('[data-a="ckSee"][data-k="' + d.k + '"]'); if (b) b.focus({ preventScroll: true }); };
const ckPaint = () => { const b = document.querySelector('.ck[data-ck="' + CK.id + '"]'); if (b) b.outerHTML = ckBtn(CK.id); };
// which kinds of mistakes come back: only the kind and a number are kept, never the text
const slipSeen = new Set();
const slipLog = (text, xs) => { S.slips = S.slips || {}; let n = 0; xs.forEach(x => { const k = x.g || (/chính tả/i.test(x.vi) ? 'spelling' : null), at = k + '|' + text.slice(Math.max(0, x.i - 12), x.i + x.n + 12); if (!k || slipSeen.has(at)) return; slipSeen.add(at); const a = S.slips[k] || [0, 0]; S.slips[k] = [a[0] + 1, EI.today()]; n++; }); if (n) EI.save(); };
function slipHTML() {
  const xs = Object.entries(S.slips || {}).filter(([k]) => k === 'spelling' || EI.gById(k)).sort((a, b) => b[1][0] - a[1][0]);
  return '<section class="plain" id="p-slips"><h2>Mistakes in my own writing</h2>' + (xs.length ? '<p class="vi">Các loại lỗi mà Check my text đã tìm thấy trong bài bạn viết, loại hay gặp nhất đứng trước. Chỉ đếm loại lỗi, không lưu câu.</p><div class="gmap">' + xs.map(([k, [n, d]]) => { const g = EI.gById(k); return '<button class="gm"' + (g ? ' data-a="ckRule" data-id="' + k + '"' : ' disabled') + '><span><b>' + (g ? esc(g.title) : 'Spelling') + '</b><small>' + (g ? esc(g.vi) : 'Chính tả') + '</small></span><span class="small num">' + n + (n > 1 ? ' times' : ' time') + ' · last ' + EI.fmtDay(d) + '</span><i class="meter"><i style="width:' + Math.round(n / xs[0][1][0] * 100) + '%"></i></i></button>'; }).join('') + '</div>' : '<p class="vi">Viết ở bất kỳ đâu trong web rồi bấm “Check my text”. Các loại lỗi hay lặp lại của bạn sẽ hiện ở đây, kèm quy tắc.</p>') + '</section>';
}
const ckRun = id => { const t = document.getElementById(id); if (!t) return; CK = { id, text: t.value, xs: EI.check(t.value) }; ckPaint(); };
A.ck = d => { const t = document.getElementById(d.for); if (!t.value.trim()) { toast('Write something first.'); return; } const run1 = () => { ckRun(d.for); if (CK) slipLog(CK.text, CK.xs); }, bt = document.querySelector('[data-a="ck"][data-for="' + d.for + '"]');
  if (!ckWarm && bt) { ckWarm = true; bt.disabled = true; bt.lastChild.textContent = 'Checking…'; ckLoad().then(() => setTimeout(run1, 40), () => { ckWarm = false; bt.disabled = false; bt.lastChild.textContent = 'Check my text'; toast('Không tải được phần kiểm tra. Thử lại khi có mạng.'); }); return; }   // the first check prepares about two thousand rules: on a slow phone that takes a moment
  ckLoad().then(run1, () => toast('Không tải được phần kiểm tra. Thử lại khi có mạng.')); };
A.ckFix = d => { const t = document.getElementById(CK.id), x = CK.xs[+d.k]; if (!t || t.value !== CK.text) { ckRun(CK.id); return; } t.value = EI.checkFix(CK.text, x); t.dispatchEvent(new Event('input', { bubbles: true })); ckRun(CK.id); };
A.ckRule = d => { const g = EI.gById(d.id); modal('<h2>' + esc(g.title) + '</h2><p class="vi">' + esc(g.vi) + '</p><div class="scrollx"><table class="gtable">' + g.forms.map(f => '<tr><th>' + esc(f[0]) + '</th><td><span class="formula">' + esc(f[1]) + '</span><br>' + esc(f[2]) + '</td></tr>').join('') + '</table></div>' + g.errors.map(e => '<div class="err"><s>' + esc(e[0]) + '</s><b>' + esc(e[1]) + '</b><span class="vi">' + esc(e[2]) + '</span></div>').join('') + '<div class="rowg"><button class="btn primary" data-a="closeModal">Close</button><button class="btn" data-a="ckLesson" data-id="' + g.id + '">Open the lesson</button></div>'); };
A.ckLesson = d => { A.closeModal(); A.gram(d); };
/* ----- the desk: any text, for example an email for work; it stays in memory and is gone when the page closes ----- */
let deskT = ''; const deskO = new Set();
document.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.phr != null) { if (d.open) deskO.add(+d.dataset.phr); else deskO.delete(+d.dataset.phr); } }, true);
A.deskAdd = d => { const t = $('#deskt'), p = t.selectionEnd == null ? t.value.length : document.activeElement === t || t.dataset.used ? t.selectionEnd : t.value.length, a = t.value.slice(0, p), b = t.value.slice(p), sep = !a || /\n$/.test(a) ? '' : /^(Dear|Best)/.test(d.t) || /,$/.test(a) ? '\n' : ' ', add = sep + d.t; t.value = a + add + b; t.dataset.used = 1; t.selectionStart = t.selectionEnd = (a + add).length; deskT = t.value; toast('Added.'); };
/* ================= read an email: a pasted text with meanings for words and expressions, what it asks for, and its dates (DECISIONS §79) ================= */
let mlT = '', mlX = null, mlS = null, mlV = false;   // the text, what was found in it, the practice email it came from; memory only, never saved
const mlTok = (o, i, j) => o.tk.map((t, k) => t.p || t.w ? '<span class="' + (t.p ? 'mp' : 'mw') + (t.d ? ' md' : '') + '" role="button" tabindex="0" data-a="mlW" data-i="' + i + '" data-j="' + j + '" data-k="' + k + '">' + esc(t.t) + '</span>' : t.d ? '<span class="md">' + esc(t.t) + '</span>' : esc(t.t)).join('');
const mlAt = d => mlX.ps[+d.i][+d.j];
const mlVi = o => { if (!mlS) return ''; for (const p of mlS.ps) for (const l of p) if (l[0].replace(/’/g, "'") === o.t) return l[1]; return ''; };
// 1/8 is January 8 in an American email and August 1 in a British one
const MNS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const mlDay = d => { const m = d.match(/(?:^|[^\d/.-])(\d{1,2})[/.-](\d{1,2})(?:[/.-]\d{2,4})?$/), a = m && +m[1], b = m && +m[2]; return m && a !== b && a > 0 && b > 0 && a < 13 && b < 13 ? '<p class="vi small">' + a + '/' + b + ': người Mỹ viết tháng trước, nên là ngày ' + b + ' tháng ' + a + '; người Anh và châu Âu viết ngày trước, nên là ngày ' + a + ' tháng ' + b + '. Không chắc thì hỏi: “Do you mean ' + MNS[a - 1] + ' ' + b + '?”</p>' : ''; };
function vMail() {
  const mh = '<div class="ph"><h1>Read an email</h1>'; let h = '';
  if (!mlX) return wide(mh + '<p class="vi">Dán một email hoặc đoạn văn tiếng Anh bạn nhận được. Trang sẽ chỉ ra người ta nhờ bạn làm gì, hạn chót là khi nào, và nghĩa của từng từ, từng cụm hay dùng trong email. Mọi thứ chạy trên máy này: không gửi đi đâu, không lưu lại.</p></div>' + duo('<textarea id="mailt" rows="9" aria-label="The email" placeholder="Hi Kai, please find attached …">' + esc(mlT) + '</textarea><div class="rowg"><button class="btn primary" data-a="mlGo">Read it</button></div>',
    '<section class="plain"><h2>Practice emails</h2><p class="vi">Email mẫu tự soạn, giống email công việc thường gặp. Thử đọc trước khi dán email thật.</p>' + EI.MS2.map((m, i) => '<button class="li" data-a="mlSample" data-i="' + i + '"><span class="t">' + esc(m.title) + '</span><span class="m"><span class="vi">' + esc(m.vi) + '</span></span></button>').join('') + '</section>', 'work'));
  const x = mlX, bf = o => o.ask && o.j && o.t.split(/\s+/).length < 5 && !x.ps[o.i][o.j - 1].ask ? mlTok(x.ps[o.i][o.j - 1], o.i, o.j - 1) + ' ' : '',   // “Mind resending?” means nothing without the sentence before it
    li = o => '<li><p class="exq">' + bf(o) + mlTok(o, o.i, o.j) + '</p>' + o.ds.map(mlDay).join('') + (o.ask ? '<details class="ans"' + (o.op ? ' open' : '') + ' data-ml="' + o.i + '-' + o.j + '"><summary>How to answer</summary>' + EI.replyFor(o.t).map((l, k) => '<div class="phl"><button data-a="mlPick" data-i="' + o.i + '" data-j="' + o.j + '" data-k="' + k + '" aria-pressed="' + (o.pick || []).includes(k) + '"' + ((o.pick || []).includes(k) ? ' class="on"' : '') + '><b>' + esc(l[0]) + '</b><span class="vi">' + esc(l[1]) + '</span></button><button class="btn icon ghost wsay" data-a="say" data-t="' + esc(l[0].replace(/[[\]]/g, '')) + '" aria-label="Hear it">' + ic('phones') + '</button></div>').join('') + '</details>' : '') + '</li>', only = x.when.filter(o => !o.ask);
  x.ps.forEach((p, i) => p.forEach((o, j) => { o.i = i; o.j = j; }));
  h += '<section class="card mla"><h2>What they want from you</h2>' + (x.ask.length ? '<ol>' + x.ask.map(li).join('') + '</ol>' : '<p class="vi">Không thấy câu nào nhờ bạn làm gì.</p>') + (only.length ? '<h3>Other dates</h3><ul>' + only.map(li).join('') + '</ul>' : '') +
    '<p class="small muted vi">Máy tìm theo dấu hiệu như please, could you, need, ngày giờ; nó không hiểu nội dung, nên vẫn hãy đọc cả email.</p>' + (x.ask.length ? '<div class="rowg"><button class="btn primary" data-a="mlReply">Write a reply</button><span class="vi small">Chọn sẵn câu trả lời ở mỗi ý, rồi mở Writing desk để sửa phần trong [ngoặc vuông].</span></div>' : '') + '</section>';
  const m1 = h; h = '<div class="rowg"><button class="btn icon" data-a="mlSay" aria-label="Hear the whole text">' + ic('phones') + '</button>' + (mlS ? '<button class="btn' + (mlV ? ' on' : '') + '" data-a="mlVi">Tiếng Việt</button>' : '') + '' + (x.ask.length ? '' : '<button class="btn" data-a="mlReply">Write a reply</button>') + '<button class="btn ghost" data-a="mlNew">Another text</button></div>' +
    '<p class="vi small">Bấm vào từ để xem nghĩa. Cụm <span class="mp">gạch chân</span> có nghĩa riêng; <span class="md">nền vàng</span> là ngày giờ, hạn chót.' + (x.old ? ' Các thư cũ ở dưới được bỏ qua; muốn đọc thư nào thì dán riêng thư đó.' : '') + '</p><section class="mltext">' + x.ps.map((p, i) => '<p>' + p.map((o, j) => '<span class="mls' + (o.ask ? ' ask' : '') + '">' + mlTok(o, i, j) + '</span>' + (mlV && mlVi(o) ? ' <span class="viline">' + esc(mlVi(o)) + '</span>' : '')).join(' ') + '</p>').join('') + '</section>';
  const ph = [...new Set(x.ps.flat().flatMap(o => o.tk.filter(t => t.p).map(t => t.p)))], nw = [], seen = new Set();
  x.words.forEach(w => { const l = EI.look(w); if (!l || l.basic || !/^[a-z]/.test(w) || seen.has(l.base)) return; seen.add(l.base); const st = l.e ? EI.status(l.e.w) : 'New'; if (st === 'New' && !(l.e && l.alt)) nw.push([l, w]); });
  const row = (a, b, n, say) => '<div class="phl"><div class="pht"><b>' + esc(a) + '</b><span class="vi">' + esc(b) + (n ? '<br><small>' + esc(n) + '</small>' : '') + '</span></div><button class="btn icon ghost wsay" data-a="say" data-t="' + esc(say || a) + '" aria-label="Hear it">' + ic('phones') + '</button></div>';
  if (ph.length) h += '<section class="plain"><h2>Expressions in this text</h2>' + ph.map(p => row(p.w, p.vi, p.note)).join('') + '</section>';
  if (nw.length) h += '<section class="plain"><h2>Words you have not learned here yet</h2><div class="rowg">' + nw.slice(0, 24).map(([l, w]) => '<button class="chip" data-a="mlWord" data-w="' + esc(w) + '">' + esc(l.base) + '</button>').join('') + '</div>' + (nw.length > 24 ? '<p class="small muted">and ' + (nw.length - 24) + ' more in the text</p>' : '') + '</section>';
  return wide(mh + '</div>' + duo(m1, h, 'flip'));
}
const mlOpen = (t, s) => { mlT = t; mlS = s || null; mlV = false; mlX = EI.mailRead(t); };
A.mail = () => go({ v: 'mail', from: S.cur.v });
A.mlGo = () => { const t = $('#mailt').value; if (!t.trim()) { toast('Paste a text first.'); return; } mlOpen(t); render(); $('#main').scrollTop = 0; };
A.mlSample = d => { const m = EI.MS2[+d.i]; mlOpen(m.ps.map(p => p.map(l => l[0] + (/,$/.test(l[0]) ? '\n' : ' ')).join('')).join('\n'), m); render(); $('#main').scrollTop = 0; };
A.mlNew = () => { mlT = ''; mlX = mlS = null; render(); $('#main').scrollTop = 0; };
A.mlVi = () => { mlV = !mlV; keep(); };
A.mlSay = () => { const xs = mlX.ps.flat().map(o => o.t); let i = 0; const nx = () => { if (S.cur.v === 'mail' && i < xs.length) EI.audio.say(xs[i++], { onend: ok => { if (ok) nx(); } }); }; nx(); };
// the reply starts with a greeting to the sender (a short last line such as “Sarah”) and one line for each thing that was asked
A.mlReply = () => { const ls = mlX.ps.map(p => p.map(o => o.t).join(' ')), nmR = l => (String(l || '').match(/^(?:[^,]{3,30}, )?([A-Z][a-z]+(?: [A-Z][a-z]+)?)$/) || [])[1], ci = ls.findIndex((l, i) => i && /^(?:many )?(?:thanks|thank you|cheers|sincerely|(?:with )?(?:best|kind|warm)?(?: and)?(?: best)? ?regards|best)\b[^a-z]*(?:and (?:best )?regards)?[,.!]?$/i.test(l)), nm = (ci >= 0 && nmR(ls[ci + 1])) || ls.slice(-3).reverse().map(nmR).find(Boolean), short = t => t.length > 110 ? t.slice(0, 107) + '…' : t;
  const t = 'Dear ' + (nm || '[Name]') + ',\n\nThank you for your email.\n\n' + mlX.ask.map((o, i) => (o.pick || []).length ? o.pick.map(k => EI.replyFor(o.t)[k][0]).join(' ') + '\n' : '“' + short(o.t) + '”\n[Your answer]\n').join('\n') + (mlX.ask.length ? '\n' : '[Your text]\n\n') + 'Please let me know if you have any questions.\n\nBest regards,\n[Your name]';
  deskT = deskT.trim() ? deskT.trimEnd() + '\n\n-----\n\n' + t : t; CK = null; go({ v: 'desk', from: 'mail' }); };
A.mlPick = d => { const o = mlAt(d); const k = +d.k; o.pick = (o.pick || []).includes(k) ? o.pick.filter(q => q !== k) : [...(o.pick || []), k].sort(); o.op = true; keep(); };
document.addEventListener('toggle', e => { const k = e.target.dataset && e.target.dataset.ml; if (k && mlX) { const [i, j] = k.split('-'); mlX.ps[+i][+j].op = e.target.open; } }, true);
let mlQ = null;   // the word or expression in the panel
function mlSheet() {
  const { o, t, w } = mlQ, close = '<div class="rowg"><span style="flex:1"></span><button class="btn icon ghost" data-a="closeSheet" aria-label="Close">' + ic('x') + '</button></div>'; let h = '';
  if (t && t.p) h = '<div class="rowg"><span class="sw">' + esc(t.t) + '</span><button class="btn icon" data-a="say" data-t="' + esc(t.t) + '" aria-label="Hear it">' + ic('phones') + '</button></div><p class="vibox">' + esc(t.p.vi) + '</p>' + (t.p.note ? '<p class="vi">' + esc(t.p.note) + '</p>' : '') + '<div class="rowg">' + t.t.split(/\s+/).filter(z => /^[A-Za-z][a-z'-]{2,}$/.test(z) && EI.look(z)).map(z => '<button class="chip" data-a="mlWord" data-w="' + esc(z) + '">' + esc(z) + '</button>').join('') + '</div>';
  else { const l = EI.look(w), e = l && l.e;
    h = '<div class="rowg"><span class="sw">' + esc(w) + '</span>' + (e ? '<span class="ipa">' + esc(e.ipa) + '</span>' : '') + '<button class="btn icon" data-a="say" data-t="' + esc(w) + '" aria-label="Hear the word">' + ic('phones') + '</button></div>' + (l && l.base !== w.toLowerCase() ? '<p class="small muted">form of <b>' + esc(l.base) + '</b></p>' : '');
    if (e) h += '<p class="vibox">' + esc(l.alt || e.vi) + '</p>' + (l.alt ? '<p class="vi">Nghĩa khác: ' + esc(e.vi) + '</p>' : '') + '<p class="def">' + esc(e.def) + '</p>'; else h += l ? '<p class="vibox">' + esc(l.vi) + '</p>' : '<p class="vi">Có thể là tên riêng, hoặc từ chưa có trong web.</p>';
    h += '<p class="small">' + cambA(e ? e.w : l ? l.base : w) + (e ? ' · <a href="#" data-a="word" data-w="' + esc(e.w) + '">full entry</a>' : '') + '</p>';
    if (e) { const st = EI.status(e.w); h += st === 'New' ? '<div><button class="btn" data-a="mlAdd" data-w="' + esc(e.w) + '">' + ic('star') + 'Add to my review</button></div>' : '<p class="small muted"><i class="st ' + st + '"></i> ' + (st === 'Known' ? 'Marked as Known' : 'In your review plan · ' + st) + '</p>'; }
  }
  if (o) h += '<p class="exq">' + esc(o.t) + '</p>' + (mlVi(o) ? '<p class="viline">' + esc(mlVi(o)) + '</p>' : '') + '<div class="rowg"><button class="btn icon" data-a="say" data-t="' + esc(o.t) + '" aria-label="Hear this sentence">' + ic('phones') + '</button></div>';
  h += '<div class="rowg"><button class="btn ghost small" data-a="ssq" data-q="' + esc(t ? t.t : w) + '" data-from="mail">' + ic('search') + 'More sentences with it</button></div>';
  const s = $('#sheet'); s.innerHTML = '<div class="sheet" role="dialog" aria-label="Meaning">' + close + h + '</div>'; s.hidden = false;
}
A.mlW = d => { const o = mlAt(d), t = o.tk[+d.k]; mlQ = t.p ? { o, t } : { o, w: t.t }; mlSheet(); };
A.mlWord = d => { mlQ = { o: mlQ && !$('#sheet').hidden ? mlQ.o : null, w: d.w }; mlSheet(); };
A.mlAdd = d => { EI.enroll(d.w, EI.today()); EI.save(); mlSheet(); toast('Added to your review plan.'); };
const copyT = t => { if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => toast('Copied.'), () => toast('Copy was blocked. Select the text and copy it yourself.')); };

/* ================= My words and Known words: two tables (v1.11) ================= */
const dueT = d => { const n = d - EI.today(); return n < 0 ? 'now' : n === 0 ? 'today' : n === 1 ? 'tomorrow' : n < 7 ? 'in ' + n + ' days' : EI.fmtDay(d); };
const inStories = w => { const e = EI.W[w], r = S.words[w] || {}, m = e.rids.filter(EI.lessonDone).length; return Math.max(m, (r.enc || 0) + (m ? 1 : 0)); };   // stories read to the end that have the word
function wordRow(k) {
  const mine = k[0] === 'm', w = k.slice(2), r = mine ? S.mine[w] : S.words[w], e = mine ? null : EI.W[w], h = (r.h || []).filter(x => !/^(seen|Z|Q)$/.test(x[1])), extra = (r.h || []).length - h.length;
  const asked = Math.max(0, EI.times(r) - extra), ok = h.filter(x => x[2] === 'ok').length, read = mine ? 1 : inStories(w);
  return { k, w, mine, en: mine ? r.surf : e.hw, vi: mine ? r.vi : e.vi, lv: mine ? '' : e.level, st: mine ? (r.step <= 1 ? 'Learning' : r.step <= 3 ? 'Familiar' : r.step <= 5 ? 'Strong' : 'Mastered') : EI.status(w), asked, read, met: asked + read, pct: h.length ? Math.round(ok / h.length * 100) : null, days: EI.okDays(r), lap: r.lap || 0, due: r.due, last: h.length ? h[h.length - 1][0] : r.first || 0, lk: r.lk || 0, rid: r.rid };
}
const LSORT = [['due', 'Next review', (a, b) => a.due - b.due], ['met', 'Met most', (a, b) => b.met - a.met], ['few', 'Met least', (a, b) => a.met - b.met], ['hard', 'Hardest', (a, b) => b.lap - a.lap || (a.pct == null ? 101 : a.pct) - (b.pct == null ? 101 : b.pct)], ['new', 'Newest', (a, b) => b.last - a.last], ['az', 'A–Z', (a, b) => a.en.localeCompare(b.en)]];
const lrnAll = () => [...Object.keys(S.words).filter(w => EI.W[w] && S.words[w].s === 'srs').map(w => 'w|' + w), ...Object.keys(S.mine || {}).map(w => 'm|' + w)].map(wordRow);
const hitQ = (x, q) => !q || fold(x.en).includes(q) || fold(x.vi).includes(q);
function lrnRows() {
  const c = S.cur, q = fold(c.q || ''), so = LSORT.find(x => x[0] === c.so) || LSORT[0], xs = lrnAll().filter(x => (!c.f || x.lv === c.f) && hitQ(x, q)).sort((a, b) => so[2](a, b) || a.en.localeCompare(b.en)), n = c.n || 50;
  if (!xs.length) return '<p class="vi">' + (c.q || c.f ? 'Không có từ nào khớp.' : 'Đọc xong một chuyện thì các từ của chuyện hiện ở đây.') + '</p>';
  return '<div class="wtb" role="table" aria-label="My words"><div class="wtr wth" role="row"><span>Word</span><span>State</span><span>Met</span><span>Asked</span><span>Right</span><span>Days recalled</span><span>Last</span><span>Next review</span></div>' + xs.slice(0, n).map(x => '<button class="wtr" role="row" data-a="' + (x.mine ? 'openR' : 'peek') + '" ' + (x.mine ? 'data-id="' + esc(x.rid) + '"' : 'data-w="' + esc(x.w) + '"') + '><span class="wtw"><b>' + esc(x.en) + '</b><small class="vi">' + esc(x.vi) + '</small></span><span data-l="State"><i class="st ' + x.st + '"></i> ' + x.st + '</span><span data-l="Met"><b>' + x.met + '×</b></span><span data-l="Asked">' + x.asked + '</span><span data-l="Right">' + (x.pct == null ? '–' : x.pct + '%') + '</span><span data-l="Days recalled"><i class="dts" aria-hidden="true">' + [0, 1, 2].map(i => '<i class="' + (i < x.days ? 'on' : '') + '"></i>').join('') + '</i> ' + x.days + '</span><span data-l="Last">' + (x.last ? EI.fmtDay(x.last) : '–') + '</span><span data-l="Next review" class="' + (x.due <= EI.today() ? 'nw' : '') + '">' + dueT(x.due) + '</span></button>').join('') + '</div>' + (xs.length > n ? '<div class="more"><button class="btn" data-a="lrnMore">Show more (' + (xs.length - n) + ')</button></div>' : '');
}
function vLearned() {
  const c = S.cur, all = lrnAll(), t = EI.today(), av = all.length ? (all.reduce((a, x) => a + x.met, 0) / all.length).toFixed(1) : 0, st = (n, l) => '<div class="stat"><b>' + n + '</b><span>' + l + '</span></div>', chip = (k, v, l) => '<button class="chip' + ((c[k] || (k === 'so' ? 'due' : '')) === v ? ' on' : '') + '" data-a="lrnSet" data-k="' + k + '" data-v="' + v + '">' + l + '</button>', nd = all.filter(x => x.due <= t).length;
  return '<div class="page wide"><div class="ph"><h1>My words</h1><p class="vi">Các từ đang nằm trong lịch ôn, không gồm từ bạn đã bấm Known. <b>Met</b> = số lần được hỏi cộng số chuyện đã đọc có từ đó. <b>Days recalled</b> = số ngày khác nhau bạn nhớ đúng; đủ ba ngày là từ bắt đầu chắc.</p></div>' +
    '<div class="stats">' + st(all.length, 'words') + st(av + '×', 'met on average') + st(all.filter(x => x.days >= 3).length, 'recalled on 3 days or more') + st(nd, 'to review now') + st(all.filter(x => x.due === t + 1).length, 'tomorrow') + st(all.filter(x => x.due > t && x.due <= t + 7).length, 'in the next 7 days') + '</div>' +
    (nd ? '<div><button class="btn primary" data-a="review">Review now (' + EI.plan().rev.length + ')</button></div>' : '') +
    '<div class="flt"><label class="fq">' + ic('search') + '<input type="search" id="lrq" placeholder="Search a word, English or tiếng Việt" value="' + esc(c.q || '') + '" autocomplete="off" aria-label="Search my words"></label><div class="rowg">' + chip('f', '', 'All levels') + LV.filter(l => all.some(x => x.lv === l)).map(l => chip('f', l, l)).join('') + '<i class="sep"></i>' + LSORT.map(x => chip('so', x[0], x[1])).join('') + '</div></div><div id="lrows">' + lrnRows() + '</div></div>';
}
A.lrnSet = d => { S.cur[d.k] = d.v; S.cur.n = 50; EI.save(); keep(); };
A.lrnMore = () => { S.cur.n = (S.cur.n || 50) + 100; EI.save(); keep(); };
function knwRows() {
  const c = S.cur, q = fold(c.q || ''), xs = Object.keys(S.words).filter(w => EI.W[w] && S.words[w].s === 'known').map(w => ({ w, en: EI.hw(w), vi: EI.W[w].vi, lv: EI.W[w].level, d: S.words[w].kt || 0, n: inStories(w) })).filter(x => (!c.f || x.lv === c.f) && hitQ(x, q)).sort((a, b) => c.so === 'az' ? a.en.localeCompare(b.en) : b.d - a.d || a.en.localeCompare(b.en)), n = c.n || 50;
  if (!xs.length) return '<p class="vi">' + (c.q || c.f ? 'Không có từ nào khớp.' : 'Chưa có từ nào. Khi đọc hoặc học từ, bấm Known ở từ bạn đã biết chắc.') + '</p>';
  return '<p class="small muted">' + xs.length + (xs.length > 1 ? ' words' : ' word') + '</p><div class="wtb kn" role="table" aria-label="Known words"><div class="wtr wth" role="row"><span>Word</span><span>Level</span><span>In stories you read</span><span>Known since</span><span></span></div>' + xs.slice(0, n).map(x => '<div class="wtr" role="row"><button class="wtw lk" data-a="peek" data-w="' + esc(x.w) + '"><b>' + esc(x.en) + '</b><small class="vi">' + esc(x.vi) + '</small></button><span data-l="Level">' + x.lv + '</span><span data-l="In stories you read">' + x.n + '</span><span data-l="Known since">' + (x.d ? new Date(x.d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '–') + '</span><span><button class="btn ghost small" data-a="knwBack" data-w="' + esc(x.w) + '">Ask me again</button></span></div>').join('') + '</div>' + (xs.length > n ? '<div class="more"><button class="btn" data-a="lrnMore">Show more (' + (xs.length - n) + ')</button></div>' : '');
}
function vKnown() {
  const c = S.cur, lv = LV.filter(l => Object.keys(S.words).some(w => EI.W[w] && EI.W[w].level === l && S.words[w].s === 'known')), chip = (k, v, l) => '<button class="chip' + ((c[k] || '') === v ? ' on' : '') + '" data-a="lrnSet" data-k="' + k + '" data-v="' + v + '">' + l + '</button>';
  return '<div class="page wide"><div class="ph"><h1>Known words</h1><p class="vi">Các từ bạn đã bấm Known: web không hỏi lại. Từ nào thấy chưa chắc thì bấm Ask me again để đưa về lịch ôn.</p></div><div class="flt"><label class="fq">' + ic('search') + '<input type="search" id="lrq" placeholder="Search a word, English or tiếng Việt" value="' + esc(c.q || '') + '" autocomplete="off" aria-label="Search known words"></label><div class="rowg">' + chip('f', '', 'All levels') + lv.map(l => chip('f', l, l)).join('') + '<i class="sep"></i>' + chip('so', '', 'Newest') + chip('so', 'az', 'A–Z') + '</div></div><div id="lrows">' + knwRows() + '</div></div>';
}
A.knwBack = d => { EI.enroll(d.w, EI.today() + 1); const r = S.words[d.w]; r.s = 'srs'; r.due = EI.today() + 1; r.kt = Date.now(); EI.save(); keep(); toast('“' + EI.hw(d.w) + '” will be asked from tomorrow.'); };

/* ================= practice a call: hear the other person, say your answer, then see good answers ================= */
let cl = null;   // { id, k: turn, ph: 'say' | 'shown' | 'end', tx: the text of the line is open, vi, picks: [answer chosen at each turn] }
const clOf = () => EI.CL.find(c => c.id === S.cur.id), clHear = () => { const c = clOf(); if (c && cl) EI.audio.say((c.ts[cl.k] || c.end).en); };
const clBub = (en, vi, me) => '<div class="bub' + (me ? ' me' : '') + '"><span>' + esc(en) + '</span> <button class="btn icon ghost" data-a="say" data-t="' + esc(en) + '" aria-label="Hear this line">' + ic('phones') + '</button>' + (vi ? '<span class="vi">' + esc(vi) + '</span>' : '') + '</div>';
// short lines for talking at work: tap to hear, then say it
const talkH = () => '<section class="plain" id="talk"><h2>Lines for talking at work</h2><p class="vi">Câu ngắn để nói trong ngày làm việc: họp, dời lịch, hỏi lại, bên máy đo, thử khuôn, khách tới. Bấm một câu để nghe rồi nói theo; phần trong [ngoặc vuông] thay bằng thông tin của bạn.</p><div class="phrs">' + EI.PH.filter(g => /^Talk/.test(g.title)).map(g => '<details class="card phr"><summary><b>' + esc(g.title.replace(/^Talk: (.)/, (m, b) => b.toUpperCase())) + '</b> <span class="vi">' + esc(g.vi) + '</span></summary>' + g.ls.map(l => '<div class="phl"><button data-a="say" data-t="' + esc(l[0].replace(/[[\]]/g, '')) + '"><b>' + esc(l[0]) + '</b><span class="vi">' + esc(l[1]) + '</span></button></div>').join('') + '</details>').join('') + '</div></section>';
function vCalls() {
  const c = S.cur.id && clOf();
  if (!c) { const card = x => '<button class="th" data-a="call" data-id="' + x.id + '"><small class="muted">' + esc(x.who[0].toUpperCase() + x.who.slice(1)) + '</small><b>' + esc(x.title) + '</b><span class="vi">' + esc(x.vi) + '</span>' + ((S.calls || {})[x.id] ? '<small class="ok">' + ic('check') + ' done</small>' : '') + '</button>', g = k => '<div class="ths">' + EI.CL.filter(x => x.k === k).map(card).join('') + '</div>';
    return '<div class="page wide"><div class="ph"><h1>Practice a call</h1></div><p class="vi">Người kia nói, bạn nghe rồi tự nói câu trả lời thành tiếng. Sau đó xem vài câu trả lời hay và chọn một câu để đi tiếp. Không chấm điểm. Người và công ty trong các cuộc gọi là tưởng tượng.</p><section class="plain"><h2>At work</h2>' + g('work') + '</section><section class="plain"><h2>In daily life</h2>' + g('life') + '</section>' + talkH() + '</div>'; }
  if (!cl || cl.id !== c.id) cl = { id: c.id, k: 0, ph: 'say', tx: false, vi: false, picks: [] };
  const end = cl.ph === 'end', t = end ? c.end : c.ts[cl.k];
  let h = '<button class="btn ghost small up" data-a="back">' + ic('back') + 'All calls</button><div class="ph"><p class="eyebrow">' + esc(c.who) + '</p><h1>' + esc(c.title) + '</h1><p class="vi">' + esc(c.vi) + '</p></div>'; const ch = h; h = '<div class="chat callc">';
  c.ts.slice(0, end ? c.ts.length : cl.k).forEach((x, i) => { h += clBub(x.en, end && cl.vi ? x.vi : '') + clBub(x.as[cl.picks[i]][0], end && cl.vi ? x.as[cl.picks[i]][1] : '', true); });
  h += '<div class="bub now">' + (cl.tx || end ? '<span>' + esc(t.en) + '</span> ' : '<span class="muted">Listen first…</span> ') + '<button class="btn icon ghost" data-a="clHear" aria-label="Hear the line again">' + ic('phones') + '</button>' + (cl.vi ? '<span class="vi">' + esc(t.vi) + '</span>' : '') + '</div></div>';
  h += '<div class="rowg">' + (cl.tx || end ? '' : '<button class="btn" data-a="clTx">Show the text</button>') + '<button class="btn' + (cl.vi ? ' on' : '') + '" data-a="clVi">Tiếng Việt</button></div>';
  const left = h; if (end) return wide(ch + duo(left, '<section class="card"><h2>The call is over</h2><p class="vi">Nghe lại cả cuộc gọi, hoặc gọi lại lần nữa và thử câu trả lời khác.</p><div class="rowg"><button class="btn primary" data-a="clAll">' + ic('play') + 'Hear the whole call</button><button class="btn" data-a="clAgain">Call again</button></div></section>'));
  const mic = '<div class="rowg"><button class="btn' + (rec.on ? ' primary' : '') + '" data-a="recToggle">' + ic('mic') + (rec.on ? 'Stop recording' : rec.url && rec.owner === 'call' ? 'Record again' : 'Record my answer') + '</button>' + (rec.url && rec.owner === 'call' && !rec.on ? '<button class="btn" data-a="rtPlay">' + ic('play') + 'Hear myself</button>' : '') + '</div>' + (rec.err && rec.owner === 'call' ? '<p class="small" style="color:var(--bad)">' + esc(rec.err) + '</p>' : '');
  h = '<section class="card" id="clturn"><p class="eyebrow">Your turn · ' + (cl.k + 1) + ' of ' + c.ts.length + '</p><p class="clask">' + esc(t.ask) + '</p>' + mic;
  h += cl.ph === 'say' ? '<div class="rowg"><button class="btn primary" data-a="clShow">I said it: show good answers</button></div><p class="vi small">Nói thành tiếng, chưa cần đúng hết. Thu giọng thì nghe lại được; bản thu không lưu, không gửi đi đâu.</p>'
    : '<div class="rowg" style="justify-content:space-between"><span class="small muted">Good answers. Say one, or tap one, to go on:</span>' + sayBtn('clSay') + '</div>' + t.as.map((a, i) => '<div class="clans"><button class="btn icon ghost" data-a="say" data-t="' + esc(a[0]) + '" aria-label="Hear this answer">' + ic('phones') + '</button><button class="clpick" data-a="clPick" data-i="' + i + '"><b>' + esc(a[0]) + '</b><span class="vi">' + esc(a[1]) + '</span></button></div>').join('');
  return wide(ch + duo(left, h + '</section>'));
}
const clDraw = turn => { keep(); if (turn) { const x = $('#clturn') || $('.callc .now'); if (x) x.scrollIntoView({ block: 'nearest' }); } };
A.calls = d => { cl = null; go({ v: 'calls', from: d.from || 'today' }); };
A.call = d => { cl = null; rec.url = null; rec.err = ''; go({ v: 'calls', id: d.id, from: S.cur.from }); clHear(); };
A.clHear = clHear; A.clTx = () => { cl.tx = true; clDraw(); }; A.clVi = () => { cl.vi = !cl.vi; clDraw(); };
A.clShow = () => { if (rec.on && rec.mr) rec.mr.stop(); cl.ph = 'shown'; clDraw(1); };
A.clPick = d => { const c = clOf(); cl.picks[cl.k] = +d.i; rec.url = null; cl.tx = false; if (cl.k + 1 < c.ts.length) { cl.k++; cl.ph = 'say'; } else { cl.ph = 'end'; (S.calls || (S.calls = {}))[c.id] = EI.today(); EI.save(); } clDraw(1); clHear(); };
A.clAgain = () => { cl = null; render(); $('#main').scrollTop = 0; clHear(); };
A.clAll = () => { const c = clOf(), xs = [...c.ts.flatMap((t, i) => [t.en, t.as[cl.picks[i]][0]]), c.end.en]; let i = 0; const me = cl, nx = () => { if (S.cur.v === 'calls' && cl === me && i < xs.length) EI.audio.say(xs[i++], { onend: ok => { if (ok) nx(); } }); }; nx(); };
const mailCard = () => '<section class="card mailc"><h2>Emails and calls</h2><p class="vi">Đọc một email nhận được, viết rồi kiểm tra lỗi, hoặc tập trả lời một cuộc gọi.</p><div class="rowg"><button class="btn" data-a="mail">Read an email</button><button class="btn" data-a="go" data-v="desk">Write and check</button><button class="btn" data-a="calls">Practice a call</button></div></section>';
const phrH = (t, f) => '<section class="plain"><h2>' + t + '</h2><p class="vi">Bấm một câu để đưa vào chỗ con trỏ trong bài; phần trong [ngoặc vuông] thay bằng số liệu của bạn.</p>' + EI.PH.map((g, i) => f(g) ? '<details class="card phr"' + (deskO.has(i) ? ' open' : '') + ' data-phr="' + i + '"><summary><b>' + esc(g.title.replace(/^(MSOP|FAI): (.)/, (m, a, b) => b.toUpperCase())) + '</b> <span class="vi">' + esc(g.vi) + '</span></summary>' + g.ls.map(l => '<div class="phl"><button data-a="deskAdd" data-t="' + esc(l[0]) + '"><b>' + esc(l[0]) + '</b><span class="vi">' + esc(l[1]) + '</span></button><button class="btn icon ghost wsay" data-a="say" data-t="' + esc(l[0].replace(/[[\]]/g, '')) + '" aria-label="Hear the sentence">' + ic('phones') + '</button></div>').join('') + '</details>' : '').join('') + '</section>';
function vDesk() {
  return wide('<div class="ph"><h1>Writing desk</h1><p class="vi">Dán hoặc viết một email, một đoạn báo cáo. Máy tìm các lỗi người Việt hay mắc và lỗi chính tả ngay trên thiết bị này: không gửi đi đâu, không lưu lại, không chấm điểm. Chỉ câu nào bạn bấm “Practice it later” mới được giữ, để ôn lại chỗ từng sai trong Review.</p></div>' + duo('<textarea id="deskt" rows="10" aria-label="Your text" placeholder="Dear Ms. Lee, …">' + esc(deskT) + '</textarea>' + ckBtn('deskt') +
    '<div class="rowg"><button class="btn" data-a="deskCopy">Copy the text</button><button class="btn ghost" data-a="deskClear">Clear</button></div><div class="rowg"><span class="small muted">Other tools</span><button class="btn ghost small" data-a="ssq" data-from="desk">How do people say it?</button><button class="btn ghost small" data-a="mail">Read an email</button></div>',
    phrH('Lines for work emails', g => !/^(MSOP|FAI|Talk)/.test(g.title)) + phrH('Lines for a measuring report', g => /^(MSOP|FAI)/.test(g.title)), 'work') + backShelf());
}
A.deskCopy = () => { const t = $('#deskt').value; if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => toast('Copied.'), () => toast('Copy was blocked. Select the text and copy it yourself.')); };
A.deskClear = () => { deskT = ''; CK = null; render(); };
/* ----- write it back: a paragraph of a finished story, from its Vietnamese translation into English again, then beside the original ----- */
const backShelf = () => { const rs = EI.R.filter(r => EI.lessonDone(r.id)).sort((a, b) => EI.dayOf(b.id) - EI.dayOf(a.id)).slice(0, 3);
  return '<section class="shelf"><h2>Write it back</h2><p class="vi">Đọc bản dịch tiếng Việt của một đoạn bạn đã học, tự viết lại bằng tiếng Anh, rồi đặt cạnh câu gốc để thấy chỗ khác.</p>' + (rs.length ? '<div class="covs">' + rs.map(r => { const n = Object.keys((S.lessons[r.id] || {}).back || {}).length; return cover(r, { act: 'backGo', text: n ? n + (n > 1 ? ' paragraphs' : ' paragraph') + ' written back' : r.fact.card }); }).join('') + '</div>' : '<p class="vi">Học xong một chuyện thì phần này mở ra.</p>') + '</section>'; };
const paras = r => { const o = []; r.S.forEach(x => (o[x.p] = o[x.p] || []).push(x)); return o; };
A.backGo = d => { const r = EI.rById(d.id), B = (S.lessons[r.id] || {}).back || {}, ps = paras(r); let p = d.p != null ? +d.p : ps.findIndex((x, i) => !B[i] && x.length <= 7); if (p < 0) p = 0; go({ v: 'back', rid: r.id, p, from: S.cur.v === 'back' ? S.cur.from : S.cur.v }); };
let bkD = {};   // what is being typed: { 'rid|p': { t: [...], show } }
function vBack() {
  const c = S.cur, r = EI.rById(c.rid), ps = paras(r), xs = ps[c.p] || ps[0], k = r.id + '|' + c.p, sv = ((S.lessons[r.id] || {}).back || {})[c.p], D = bkD[k] || (bkD[k] = { t: sv ? sv.t.slice() : [], show: false }), use = [...new Set(xs.flatMap(o => o.tk.filter(t => t.tg && t.lem && EI.W[t.lem]).map(t => t.lem)))];
  let h = '<button class="btn ghost small up" data-a="back">' + ic('back') + 'Back</button><div class="ph"><p class="eyebrow">Write it back · paragraph ' + (c.p + 1) + ' of ' + ps.length + '</p><h1>' + esc(r.title) + '</h1></div>' +
    '<p class="vi">Viết từng câu bằng tiếng Anh. Không cần giống hệt câu gốc; câu nào chưa viết được thì để trống.</p>' + (use.length ? '<div class="rowg"><span class="small muted">Words in this paragraph:</span>' + use.map(w => '<button class="chip" data-a="say" data-t="' + esc(EI.hw(w)) + '">' + esc(EI.hw(w)) + '</button>').join('') + '</div>' : '') + '<section class="card bk">';
  h += xs.map((o, i) => { const v = D.t[i] || ''; let x = '<div class="bks"><p>' + esc(o.vi) + '</p>';
    if (!D.show) return x + '<textarea data-bk="' + i + '" rows="2" spellcheck="false" autocapitalize="sentences" aria-label="Sentence ' + (i + 1) + ' in English">' + esc(v) + '</textarea></div>';
    const d = v.trim() ? diff(o.plain, v) : null; x += '<p class="bko"><small>Original</small>' + (d ? d[0] : esc(o.plain)) + ' <button class="btn icon ghost wsay" data-a="say" data-t="' + esc(o.plain) + '" aria-label="Hear the sentence">' + ic('phones') + '</button></p>';
    if (d) { x += '<p class="bky"><small>You</small>' + d[1] + '</p>'; if (EI.check) x += EI.check(v).filter(q => q.n).slice(0, 4).map(q => '<p class="vi small">• <s>' + esc(v.slice(q.i, q.i + q.n)) + '</s>' + (q.fix ? ' → <b>' + esc(q.fix) + '</b>' : '') + ' · ' + esc(q.vi) + '</p>').join(''); }
    return x + '</div>'; }).join('') + '</section>';
  h += D.show ? '<p class="vi">Chỗ gạch dưới là chỗ hai câu khác nhau. Khác không có nghĩa là sai: nhiều cách viết cùng đúng.</p><div class="rowg">' + (c.p + 1 < ps.length ? '<button class="btn primary" data-a="backGo" data-id="' + r.id + '" data-p="' + (c.p + 1) + '">Next paragraph</button>' : '') + '<button class="btn" data-a="bkAgain">Write it again</button></div>'
    : '<div class="rowg"><button class="btn primary" data-a="bkShow">Compare with the original</button>' + (c.p + 1 < ps.length ? '<button class="btn ghost" data-a="backGo" data-id="' + r.id + '" data-p="' + (c.p + 1) + '">Another paragraph</button>' : '') + '</div>';
  return page(h);
}
// two sentences with their differences underlined (longest common run of words)
function diff(a, b) {
  const W = t => t.match(/\S+/g) || [], A1 = W(a), B1 = W(b), n = A1.length, m = B1.length, eq = (x, y) => norm(x) === norm(y), L = Array.from({ length: n + 1 }, () => new Int16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = eq(A1[i], B1[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const oa = [], ob = []; let i = 0, j = 0; const put = (o, w, same) => o.push(same ? esc(w) : '<u>' + esc(w) + '</u>');
  while (i < n || j < m) { if (i < n && j < m && eq(A1[i], B1[j])) { put(oa, A1[i++], 1); put(ob, B1[j++], 1); } else if (j >= m || (i < n && L[i + 1][j] >= L[i][j + 1])) put(oa, A1[i++], 0); else put(ob, B1[j++], 0); }
  return [oa.join(' '), ob.join(' ')];
}
const bkRead = () => { const D = bkD[S.cur.rid + '|' + S.cur.p]; document.querySelectorAll('[data-bk]').forEach(x => { D.t[+x.dataset.bk] = x.value; }); return D; };
A.bkShow = () => {
  const c = S.cur, D = bkRead(); if (!D.t.some(x => (x || '').trim())) { toast('Write at least one sentence first.'); return; }
  const L = S.lessons[c.rid] || (S.lessons[c.rid] = {}); (L.back || (L.back = {}))[c.p] = { t: D.t.map(x => (x || '').trim()), d: EI.today() }; D.show = true; EI.save();
  const fin = () => { render(); const m = $('#main'); if (m) m.scrollTop = 0; }; ckLoad().then(fin, fin);
};
A.bkAgain = () => { const D = bkD[S.cur.rid + '|' + S.cur.p]; D.show = false; render(); };

/* ================= Progress ================= */
const PTABS = [['overview', 'Overview'], ['collection', 'Collection'], ['grammar', 'Grammar'], ['words', 'Words'], ['writing', 'My writing']];
function vProgress() {
  const tab = S.cur.tab || 'overview';
  return '<div class="page wide"><div class="ph"><h1>Progress</h1></div><div class="ltabs" role="tablist">' + PTABS.map(x => '<button role="tab" aria-selected="' + (tab === x[0]) + '" class="' + (tab === x[0] ? 'on' : '') + '" data-a="proTab" data-t="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>' +
    ({ overview: () => '<div class="dash">' + overHTML() + '</div>', collection: collHTML, grammar: () => gramMap() + errHTML(), words: () => '<div class="dash">' + wordsHTML() + '</div>', writing: () => '<div class="panels c2">' + writeHTML() + '</div>' }[tab] || overHTML)() + '</div>';
}
A.proTab = d => go({ v: 'progress', tab: d.t });
A.aside = d => { const L = S.lessons[d.id]; if (L) { L.aside = L.stage; L.stage = 'predict'; EI.save(); render(); toast('Put aside. It will go on where you stopped.'); } };
A.pathSet = d => { S.settings.path = d.p; EI.save(); render(); toast('Today now takes stories from ' + d.p.replace('+', ' and ') + ' in turn. You can change this in Settings.'); };
A.upLater = d => { S.settings.upAsk = +d.n; EI.save(); render(); };
function overHTML() {
  const t = EI.today(), D = S.days, cov = EI.cover().filter(c => c.readings), wk = { days: 0, t: 0, r: 0, l: 0, w: 0, a: 0 }, all = { w: 0, a: 0, t: 0 }, mins = s => Math.round(s / 60);
  for (const d in D) { all.w += D[d].w; all.a += D[d].a; all.t += D[d].t; if (d > t - 7) { if (D[d].r || D[d].l || D[d].t > 60) wk.days++; for (const k of ['t', 'r', 'l', 'w', 'a']) wk[k] += D[d][k]; } }
  let h = '<section class="plain" id="p-week"><h2>Last seven days</h2><div class="stats"><div class="stat"><b>' + wk.days + '</b><span>days studied</span></div><div class="stat"><b>' + wk.l + '</b><span>lessons finished</span></div><div class="stat"><b>' + wk.w + '</b><span>words read</span></div><div class="stat"><b>' + mins(wk.a) + '</b><span>minutes of listening</span></div></div></section>';
  h += '<section class="plain" id="p-cover"><h2>The way through the levels</h2>' + ['A2', 'B1', 'B2'].map(l => { const cs = cov.filter(c => c.level === l), n = cs.reduce((a, c) => a + c.readings, 0), d = cs.reduce((a, c) => a + c.done, 0);
    return '<div class="lvp l-' + l + '"><b>' + l + '</b><div class="segs">' + cs.map(c => '<span style="flex:' + c.readings + '" title="Pass ' + c.pass + '"><i style="width:' + (c.done / c.readings * 100) + '%"></i></span>').join('') + '</div><span class="small muted num">' + d + ' / ' + n + ' stories</span></div>'; }).join('') + '<p class="vi">Mỗi thanh chia theo Pass 1 (từ mới), Pass 2 (gặp lại từ) và Pass 3 (chuyện dài).</p></section>';
  h += '<section class="plain" id="p-cal"><h2>Study days</h2>' + calHTML(35) + '<p class="small muted num">In total: ' + all.w.toLocaleString('en-US') + ' words read · ' + mins(all.a) + ' minutes of listening · ' + mins(all.t) + ' minutes in the app</p></section>';
  const scored = EI.R.filter(r => S.scores[r.id]).sort((a, b) => S.scores[b.id].d - S.scores[a.id].d);
  h += '<section class="plain" id="p-score"><h2>Practice scores</h2>' + (scored.length ? '<div class="scrollx"><table class="gtable"><tr><th>Story</th><td class="small muted">Last · best · attempts · understanding / vocabulary / grammar</td></tr>' + scored.map(r => { const x = S.scores[r.id], pc = k => x.parts[k][1] ? Math.round(x.parts[k][0] / x.parts[k][1] * 100) + '%' : '–';
    return '<tr><th><a href="#" data-a="openR" data-id="' + r.id + '">' + esc(r.title) + '</a></th><td class="num"><b>' + x.last + '%</b> · ' + x.best + '% · ' + x.n + ' · ' + pc('c') + ' / ' + pc('w') + ' / ' + pc('g') + '</td></tr>'; }).join('') + '</table></div>' : '<p class="vi">Điểm phần Practice của từng bài sẽ hiện ở đây.</p>') + '</section>';
  return h;
}
// what the learner now knows: one card per finished story, on a line of time
/* My book: the stories that were read, told in short, with the learner's own words beside them; made for paper or a PDF */
function vBook() {
  const B = S.settings.book || (S.settings.book = { by: '', vi: 0, n: 0 }), all = EI.R.filter(r => EI.lessonDone(r.id)).sort((a, b) => EI.dayOf(a.id) - EI.dayOf(b.id) || a.n - b.n);
  if (!all.length) return page('<div class="ph"><h1>My book</h1></div><p class="vi">Đọc xong chuyện đầu tiên thì cuốn sách có chương đầu tiên.</p>');
  const rs = B.n ? all.slice(-B.n) : all, wc = rs.reduce((n, r) => n + r.wc, 0), yr = rs.map(r => r.year).filter(Boolean), mine = {}; S.sentences.forEach(x => { if (x.kind === 'written') (mine[x.src] = mine[x.src] || []).push(x); });
  const d0 = EI.fmtDay(EI.dayOf(rs[0].id)), d1 = EI.fmtDay(EI.dayOf(rs[rs.length - 1].id)), saved = S.sentences.filter(x => x.kind === 'saved').slice(-24), my = r => (mine[r.title] || []).slice(-1)[0];
  let h = '<div class="bui"><div class="ph"><h1>My book</h1><p class="vi">Các chuyện bạn đã đọc, kể gọn lại, bên cạnh là bài bạn tự viết. In ra giấy hoặc lưu thành PDF để đọc lại.</p></div><label class="f">Your name on the cover<input id="bkby" value="' + esc(B.by) + '" placeholder="Kai" autocomplete="off"></label><div class="rowg">' + [[0, 'All ' + all.length], [10, 'Last 10'], [20, 'Last 20']].filter(x => !x[0] || all.length > x[0]).map(x => '<button class="chip' + (B.n === x[0] ? ' on' : '') + '" data-a="bk" data-k="n" data-x="' + x[0] + '">' + x[1] + (x[0] ? '' : all.length > 1 ? ' stories' : ' story') + '</button>').join('') + '<button class="chip' + (B.vi ? ' on' : '') + '" data-a="bk" data-k="vi" data-x="' + (B.vi ? 0 : 1) + '">Tiếng Việt</button></div><div><button class="btn primary" data-a="bkPrint">Print, or save as PDF</button></div></div>';
  h += '<article class="book" id="book"><header class="bcov"><p class="eyebrow">True stories in easy English</p><h1>What I Read in English</h1>' + (B.by ? '<p class="bby">' + esc(B.by) + '</p>' : '') + '<p>' + rs.length + (rs.length > 1 ? ' stories' : ' story') + ' · ' + wc.toLocaleString('en-US') + ' words' + (yr.length > 1 ? ' · from ' + yearOf(Math.min(...yr)) + ' to ' + yearOf(Math.max(...yr)) : '') + '</p><p class="muted">' + (d0 === d1 ? d0 : d0 + ' – ' + d1) + '</p></header>';
  h += '<nav class="btoc"><h2>Contents</h2><ol>' + rs.map(r => '<li><span>' + esc(r.title) + '</span><small>' + esc(r.region) + (r.year ? ', ' + yearOf(r.year) : '') + '</small></li>').join('') + '</ol></nav>';
  rs.forEach((r, i) => { const T = EI.ms(r).tell, w = my(r), fw = EI.focus(r).map(x => EI.W[x]).filter(Boolean).slice(0, 8);
    h += '<section class="bch"><p class="eyebrow">' + (i + 1) + ' · ' + esc(r.region) + (r.year ? ' · ' + yearOf(r.year) : '') + '</p><h2>' + esc(r.title) + '</h2>' + big(r) + (T ? '<p class="bt">' + T.map(o => esc(o.plain)).join(' ') + '</p>' + (B.vi ? '<p class="vi">' + T.map(o => esc(o.vi)).join(' ') + '</p>' : '') : '') + (w ? '<div class="bme"><p class="eyebrow">In my words</p><p>' + esc(w.en) + '</p></div>' : '<div class="bme"><p class="eyebrow">In my words</p><p class="bln"></p><p class="bln"></p><p class="bln"></p></div>') + (fw.length ? '<p class="bw"><span class="eyebrow">Words</span> ' + fw.map(e => '<b>' + esc(e.hw) + '</b> ' + esc(e.vi)).join(' · ') + '</p>' : '') + '</section>'; });
  if (saved.length) h += '<section class="bch"><h2>Sentences I kept</h2><ul>' + saved.map(x => '<li>' + esc(x.en) + (B.vi && x.vi ? '<br><span class="vi">' + esc(x.vi) + '</span>' : '') + '</li>').join('') + '</ul></section>';
  return page(h + '</article>');
}
A.bk = d => { S.settings.book[d.k] = +d.x; EI.save(); keep(); };
A.bkPrint = () => window.print();
function collHTML() {
  const fs = S.facts.map(id => EI.rById(id)).filter(Boolean).sort((a, b) => (a.year == null) - (b.year == null) || a.year - b.year); let age = null;
  const ag = r => r.year == null ? 'Any time' : (AGES.slice(1).find(x => { const [a, b] = x[0].split(',').map(Number); return r.year >= a && r.year < b; }) || ['', ''])[1];
  if (!fs.length) return '<p class="vi" id="p-facts">Mỗi bài học xong để lại một tấm thẻ ở đây: hình, năm và sự thật chính, xếp theo thời gian.</p>';
  return '<div id="p-facts" class="plain">' + bookCard() + '<p class="vi">' + fs.length + ' điều có thật bạn đã biết thêm, xếp theo thời gian.</p>' + fs.map(r => { const a = ag(r), hd = a !== age ? (age === null ? '' : '</div>') + '<h2 class="agh">' + a + '</h2><div class="covs">' : ''; age = a; return hd + cover(r, { text: r.fact.card, over: (EI.placeOf(r.id) || { name: r.region }).name }); }).join('') + '</div></div>';
}
function errHTML() {
  const grp = {}; S.errors.forEach(e => { const k = e.kind === 'grammar' ? 'Grammar · ' + ((EI.gById(e.id) || {}).title || e.id) : e.k.startsWith('w:') ? 'Story · word in context' : e.k.startsWith('g:') ? 'Story · grammar · ' + ((EI.gById(e.k.slice(2)) || {}).title || e.k.slice(2)) : 'Story · understanding'; (grp[k] = grp[k] || []).push(e); });
  return '<section class="plain" id="p-err"><h2>Mistakes</h2>' + (Object.keys(grp).length ? Object.keys(grp).sort((a, b) => grp[b].length - grp[a].length).map(k => '<details class="card"><summary><b>' + esc(k) + '</b> · ' + grp[k].length + '</summary>' + grp[k].slice(-8).reverse().map(e => '<p class="small">' + EI.fmtDay(e.d) + ' · ' + esc(e.k.startsWith('w:') ? e.k.slice(2) + ' — ' : '') + esc(e.q) + '</p>').join('') + '</details>').join('') : '<p class="vi">Chưa có lỗi nào được ghi. Lỗi được gom theo loại để bạn thấy mình hay sai ở đâu.</p>') + '</section>';
}
function wordsHTML() {
  const t = EI.today(), fc = EI.forecast(), cnt = { New: 0, Learning: 0, Familiar: 0, Strong: 0, Mastered: 0, Known: 0 }; Object.keys(EI.W).forEach(w => cnt[EI.status(w)]++);
  const hard = Object.keys(S.words).filter(w => EI.W[w] && S.words[w].s === 'srs' && S.words[w].lap >= 2).sort((a, b) => S.words[b].lap - S.words[a].lap).slice(0, 24), mine = Object.keys(S.mine || {}), kn = Object.keys(S.words).filter(w => EI.W[w] && S.words[w].s === 'known').reverse().sort((a, b) => (S.words[b].kt || 0) - (S.words[a].kt || 0));
  const mm = EI.memory(), mn = mm.reduce((a, x) => a + x.n, 0), GN = ['1 day', '2–4 days', '5–10 days', '11–21 days', '3–6 weeks', '7–13 weeks', 'over 3 months'];
  const mem = '<section class="plain" id="p-keep"><h2>What stays in memory</h2>' + (mn ? '<div class="kept">' + mm.map((x, i) => x.n ? '<div><span>after ' + GN[i] + '</span><div class="meter"><i style="width:' + Math.round(x.ok / x.n * 100) + '%"></i></div><b class="num">' + Math.round(x.ok / x.n * 100) + '%</b><span class="small muted num">' + x.ok + ' / ' + x.n + '</span></div>' : '').join('') + '</div><p class="vi">Tỉ lệ nhớ được sau mỗi khoảng nghỉ. Khi một khoảng có từ 40 câu trả lời, lịch ôn tự chỉnh theo bạn: nhớ từ 95% thì giãn ra, dưới 80% thì rút ngắn.</p>' : '<p class="vi">Sau vài ngày ôn, phần này cho biết bạn còn nhớ bao nhiêu từ sau 1 ngày, 3 ngày, 1 tuần… Lịch ôn sẽ tự chỉnh theo số đó.</p>') + '</section>';
  return mem + '<section class="plain" id="p-mem"><h2>Memory</h2><div class="stats">' + [...EI.STATES, 'Known'].map(s => '<div class="stat"><b>' + cnt[s] + '</b><span><i class="st ' + s + '"></i> ' + s + '</span></div>').join('') + '</div>' +
    '<h3>Reviews in the next 7 days</h3><div class="bars">' + fc.map((n, i) => '<div><span class="num">' + n + '</span><i style="height:' + Math.round(n / Math.max(1, ...fc) * 100) + '%"></i><span>' + (i === 0 ? 'today' : EI.dayDate(t + i).toLocaleDateString('en-US', { weekday: 'short' })) + '</span></div>').join('') + '</div></section>' +
    '<div class="dcol">' + (hard.length ? '<section class="plain" id="p-hard"><h2>Hard words</h2><p class="vi">Những từ bạn sai nhiều lần nhất. Bấm để xem lại các câu bạn đã gặp.</p><div class="rowg">' + hard.map(w => '<button class="chip" data-a="word" data-w="' + esc(w) + '">' + esc(EI.hw(w)) + '</button>').join('') + '</div></section>' : '') +
    (kn.length ? '<section class="plain" id="p-known"><h2>Known</h2><p class="vi">' + kn.length + ' từ bạn đã đánh dấu Known, mới nhất đứng trước. Bấm để xem lại hoặc bỏ dấu.</p><div class="rowg">' + kn.slice(0, 40).map(w => '<button class="chip" data-a="peek" data-w="' + esc(w) + '">' + esc(EI.hw(w)) + '</button>').join('') + '</div>' + (kn.length > 40 ? '<p class="small muted">Xem hết: Vocabulary, chọn cấp rồi chọn Known ở ô All states.</p>' : '') + '</section>' : '') +
    '<section class="plain" id="p-mine"><h2>My words</h2>' + (mine.length ? mine.map(k => { const m = S.mine[k], x = EI.mineSent(m); return '<div class="sent"><b>' + esc(m.surf) + '</b>' + (m.vi ? ' — <span class="vi">' + esc(m.vi) + '</span>' : '') + (x ? '<small>' + esc(x.o.plain) + '</small>' : '') + '<small>from ' + esc(x ? x.r.title : m.rid) + ' · next review ' + (m.due <= t ? 'due now' : EI.fmtDay(m.due)) + ' · <a href="#" data-a="mineRm" data-k="' + esc(k) + '">remove</a></small></div>'; }).join('') : '<p class="vi">Khi đọc, bấm vào bất kỳ từ nào rồi chọn “Add to my review”. Từ đó sẽ được ôn trong chính câu của bài đọc.</p>') + '</section></div>';
}
const bookCard = () => EI.R.some(r => EI.lessonDone(r.id)) ? '<section class="card"><h2>My book</h2><p class="vi">Các chuyện đã đọc, kể gọn, kèm bài bạn tự viết, dàn trang sẵn để in hoặc lưu PDF.</p><div><button class="btn" data-a="go" data-v="book">Open my book</button></div></section>' : '';
const deskCard = () => '<section class="card"><h2>Check a text of yours</h2><p class="vi">Email công việc, đoạn báo cáo, bài viết: tìm lỗi người Việt hay mắc và lỗi chính tả, ngay trên máy, không gửi đi đâu.</p><div><button class="btn primary" data-a="go" data-v="desk">Open the writing desk</button></div></section>';
function writeHTML() {
  const ta = Object.keys(S.trail || {}).filter(id => EI.tById(id)).sort((a, b) => S.trail[b].at - S.trail[a].at);
  return deskCard() + bookCard() + thenNow() + slipHTML() + ownHTML() + backShelf() + (ta.length ? '<section class="plain" id="p-trail"><h2>Answers to the big questions</h2>' + ta.map(id => { const t = EI.tById(id), a = S.trail[id]; return '<section class="card"><p class="def"><b>' + esc(t.q) + '</b></p><p class="reader">' + esc(a.t) + '</p><p class="small muted">' + EI.fmtDay(a.d) + ' · <a href="#" data-a="trail" data-id="' + id + '">open the trail</a></p></section>'; }).join('') + '</section>' : '') +
    '<section class="plain" id="p-sent"><h2>My sentences</h2>' + (S.sentences.length ? S.sentences.slice().reverse().map((x, i) => '<div class="sent">' + esc(x.en) + (x.vi ? '<small>' + esc(x.vi) + '</small>' : '') + '<small>' + (x.kind === 'saved' ? 'saved from' : 'written for') + ' ' + esc(x.src || '') + ' · ' + EI.fmtDay(x.d) + ' · <a href="#" data-a="delSent" data-i="' + (S.sentences.length - 1 - i) + '">remove</a></small></div>').join('') : '<p class="vi">Câu bạn lưu khi đọc và câu bạn tự viết sẽ nằm ở đây.</p>') + '</section>';
}
/* ----- then and now: the learner's first three texts beside the latest three (only what can be counted; no mark) ----- */
const myTexts = () => S.sentences.filter(x => x.kind === 'written' && (x.en.match(/[A-Za-z’']+/g) || []).length >= 15);
function thenNow() {
  const xs = myTexts(); if (xs.length < 6) return '';
  if (!EI.check || !EI.forms) { ckLoad().then(() => { if (S.cur.v === 'progress' && $('#p-then')) keep(); }, () => 0); return '<section class="plain" id="p-then"></section>'; }
  const G = [xs.slice(0, 3), xs.slice(-3)], f1 = x => (Math.round(x * 10) / 10).toLocaleString('en-US');
  const st = G.map(g => { let w = 0, sn = 0, bad = 0; const lem = new Set(); g.forEach(x => { const ws = x.en.match(/[A-Za-z’']+/g); w += ws.length; sn += Math.max(1, x.en.split(/[.!?]+(?=\s|$)/).filter(y => /[a-z]/i.test(y)).length); bad += EI.check(x.en).filter(q => q.n).length; ws.forEach(y => lem.add(EI.lem1(y.toLowerCase()) || y.toLowerCase())); }); return [w / g.length, w / sn, lem.size, bad / w * 100]; });
  const row = (n, vi, i) => '<tr><th>' + n + '<br><span class="vi small">' + vi + '</span></th>' + st.map(a => '<td class="num">' + f1(a[i]) + '</td>').join('') + '</tr>', txt = x => '<div><p class="eyebrow">' + EI.fmtDay(x.d) + (x.src ? ' · ' + esc(x.src) : '') + '</p><p class="reader">' + esc(x.en) + '</p></div>';
  return '<section class="plain" id="p-then"><h2>Then and now</h2><p class="vi">Ba bài đầu tiên bạn viết trong web, đặt cạnh ba bài mới nhất. Đây là số đếm, không phải điểm: bài dài hơn không tự nhiên là hay hơn, và Check my text chỉ thấy một phần lỗi.</p><div class="scrollx"><table class="gtable tn"><tr><th></th><td><b>First three</b></td><td><b>Latest three</b></td></tr>' +
    row('Words in a text', 'số từ mỗi bài', 0) + row('Words in a sentence', 'số từ mỗi câu', 1) + row('Different words', 'số từ khác nhau trong ba bài', 2) + row('Marks per 100 words', 'chỗ Check my text gạch dưới, trên 100 từ', 3) + '</table></div><details class="card"><summary><b>Read them side by side</b></summary><div class="two">' + txt(xs[0]) + txt(xs[xs.length - 1]) + '</div></details></section>';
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
  let h = '';
  h += '<section class="card" id="s-look"><h2>Display</h2><div class="swz" role="group" aria-label="Theme">' + [['light', 'Light'], ['dark', 'Dark'], ['sepia', 'Paper'], ['system', 'Follow the device']].map(x => '<button data-a="setTheme" data-v="' + x[0] + '" aria-pressed="' + (st.theme === x[0]) + '"><span class="swp sw-' + x[0] + '" aria-hidden="true"><i></i><b></b><u></u><s></s></span>' + x[1] + '</button>').join('') + '</div><div class="szs" role="group" aria-label="Text size">' + [[0.9, 'Small'], [1, 'Normal'], [1.15, 'Large'], [1.3, 'Extra large']].map(x => '<button data-a="setFs" data-v="' + x[0] + '" aria-pressed="' + (+st.fs === x[0]) + '"><b style="font-size:' + x[0] * 1.35 + 'rem" aria-hidden="true">Aa</b>' + x[1] + '</button>').join('') + '</div><p class="vi">Chế độ đọc tập trung (Focus) bật ngay trong bài đọc.</p></section>';
  h += '<section class="card" id="s-study"><h2>Study</h2><label class="f">Stories on Today' + sel('set-path', [['', 'The whole path, A2 first'], ['A2', 'Only A2'], ['A2+B1', 'A2 and B1 in turn'], ['B1', 'Only B1'], ['B1+B2', 'B1 and B2 in turn'], ['B2', 'Only B2']], st.path || '') + '</label><p class="vi">Chọn cấp của chuyện được gợi ý mỗi ngày. Trong Reading bạn vẫn mở được mọi chuyện ở mọi cấp.</p><label class="f">Reviews per day, at most' + sel('set-cap', [[8, '8 (about 2 min)'], [15, '15 (about 5 min)'], [20, '20 (about 6 min)'], [25, '25 (about 8 min)'], [40, '40 (about 12 min)'], [9999, 'No limit']], st.cap) + '</label><p class="vi">Giới hạn này giữ cho lượt ôn không lấn bài học. Khi nghỉ lâu, lượng ôn dồn lại được chia ra nhiều ngày, ưu tiên từ sắp quên nhất.</p><label class="f">Practicing words' + sel('set-wtap', [[1, 'Step by step: tap first, type later'], [0, 'Type from the start']], EI.tapOn() ? 1 : 0) + '</label><p class="vi">Step by step: nhận ra nghĩa → chọn từ cho câu → nghe rồi chọn → ghép từ từ các mảnh → sau khoảng hai tuần mới phải gõ. Áp dụng khi ôn từ ở mọi cấp; Learn words của B1 và B2 vẫn có bước viết.</p></section>';
  h += '<section class="card" id="s-audio"><h2>Audio</h2><p class="audiolabel">Current source: ' + esc(EI.audio.label()) + '</p>' + (EI.audioIndex && !EI.inlined ? '<label class="f">Voice source' + sel('set-vsrc', [['ai', 'AI voices: Kokoro (recommended)'], ['browser', 'Browser voice of this device']], st.vsrc || 'ai') + '</label><p class="vi">Mỗi chuyện có một người kể riêng: Heart, Bella (nữ), Michael hoặc Fenrir (nam). Giọng AI là file âm thanh tạo sẵn bằng mô hình Kokoro-82M, giống nhau trên mọi máy và nghe được khi mất mạng sau lần nghe đầu. Đây là giọng máy, không phải người thật. Câu bạn tự viết vẫn dùng giọng của trình duyệt.</p>' : '') + '<label class="f">Browser voice (en-US voices on this device)' + sel('set-voice', [['', 'Automatic'], ...EI.audio.voices.map(v => [v.name, v.name])], st.voice) + '</label>' + (EI.inlined || !('caches' in window) ? '' : '<h3>Saved for offline</h3><div class="rowg"><span class="num" id="vsaved"></span><button class="btn small" id="vdel" data-a="voiceDel" hidden>Remove them</button></div><p class="vi">Mỗi câu đã nghe được giữ lại trên máy. Xóa đi thì lần sau tải lại; tiến độ học không bị ảnh hưởng.</p>') + '<h3>Keyboard shortcuts (while reading)</h3><p class="vi">Bấm “Set key” rồi nhấn phím bạn muốn (có thể kèm Ctrl, Alt, Shift). Esc để hủy. Phím chỉ có tác dụng ở bước Read &amp; listen, khi bạn không gõ chữ vào ô nào. Số giây lùi/tiến chọn ngay trên thanh phát.</p>' +
    KEYACT.map(([k, t]) => { const v = (st.keys || {})[k]; return '<div class="mrow keyrow"><span>' + esc(t) + '</span><span class="rowg"><span class="chip num">' + (keyCap === k ? 'Press a key…' : v ? esc(v.label) : 'none') + '</span><button class="btn small' + (keyCap === k ? ' on' : '') + '" data-a="keySet" data-k="' + k + '">Set key</button>' + (v ? '<button class="btn ghost small" data-a="keyClear" data-k="' + k + '">Clear</button>' : '') + '</span></div>'; }).join('') + '<div class="rowg"><button class="btn" data-a="say" data-t="This is the voice you will hear in English Improve.">' + ic('phones') + 'Test the voice</button></div></section>';
  h += '<section class="card" id="s-topics"><h2>Topic mix</h2><p class="vi">Số càng lớn, chủ đề đó càng được gợi ý nhiều. Mặc định: lịch sử 2, mỗi chủ đề khác 1 (lịch sử nhỉnh hơn một chút). Đặt 0 để tạm không gợi ý một chủ đề.</p>' + Object.keys(EI.TOPICS).map(k => '<div class="mrow tpr"><span>' + EI.TOPICS[k] + '</span><input type="number" min="0" max="10" data-topic="' + k + '" value="' + st.topics[k] + '" aria-label="' + EI.TOPICS[k] + ' weight"></div>').join('') + '</section>';
  if (EI.acct.on() && EI.acct.who()) h = accCard() + h; else if (EI.sync.available()) h += syncCard();
  h += '<section class="card" id="s-data"><h2>Backup file</h2><p class="vi">' + (EI.sync.on() ? 'Đồng bộ đang bật nên tiến độ đã có bản trên mạng; file sao lưu không bắt buộc. Nên xuất một file trước khi làm việc lớn (xóa dữ liệu, dùng thử Replace): đồng bộ chép cả lỗi sang mọi máy, còn file thì không đổi.' : 'Tiến độ chỉ lưu trong trình duyệt này. Hãy bật Sync ở trên, hoặc xuất file định kỳ, nhất là trước khi đổi máy hoặc xóa dữ liệu trình duyệt.') + (S.lastExport != null ? ' Lần xuất gần nhất: ' + EI.fmtDay(S.lastExport) + '.' : ' Bạn chưa xuất lần nào.') + '</p><div class="rowg"><button class="btn primary" data-a="export">Export progress</button><button class="btn" data-a="importOpen">Import progress</button><button class="btn" data-a="resetAsk">Erase all progress</button></div>' +
    '<p class="vi">Cài lên màn hình chính: mở web bằng Chrome/Edge/Safari qua địa chỉ https, chọn “Add to Home screen / Install app”. Sau lần tải đầu, web mở được khi mất mạng.</p></section>';
  return wide('<div class="ph"><h1>Settings</h1></div><div class="panels">' + h + '</div>');
}
function modal(h) { const m = $('#modal'); m.innerHTML = '<div class="dialog" role="dialog">' + h + '</div>'; m.hidden = false; }
A.closeModal = () => { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; };

/* ---------- accounts: signing in, the account card in Settings ---------- */
const ACC_ERR = { wrong: 'Sai ID hoặc mật khẩu.', network: 'Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.' }, accErr = r => r.why === 'locked' ? 'Nhập sai quá nhiều lần. Hãy thử lại sau ' + (r.wait || 15) + ' phút.' : ACC_ERR[r.why] || ACC_ERR.network;
function gate() {   // the whole page until somebody signs in; S stays empty, so nothing on this page can write progress
  try { const s0 = JSON.parse(localStorage.getItem('ei.v1')).settings || {}, th = s0.theme === 'sepia' && s0.paper !== 2 ? 'light' : s0.theme; if (th === 'system') document.documentElement.removeAttribute('data-theme'); else if (th) document.documentElement.setAttribute('data-theme', th); } catch (e) { /* no progress in this browser yet */ }
  $('#app').innerHTML = '<div class="gate"><main class="gin"><h1>English <span>Improve</span></h1><p class="gsub">True stories, one at a time.</p><form id="gform" class="gform"><label class="f">ID<input type="text" id="gid" name="username" inputmode="numeric" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="12" required></label><label class="f">Password<span class="gpw"><input id="gpass" name="password" type="password" autocomplete="current-password" maxlength="60" required><button type="button" class="btn ghost small" data-a="gShow" aria-pressed="false">Show</button></span></label><p id="gerr" class="vi" role="alert"></p><button class="btn primary" id="gbtn">Sign in</button><p class="vi">Dùng ID và mật khẩu bạn được cấp. Mỗi máy chỉ cần đăng nhập một lần.</p></form></main></div>';
  $('#gform').addEventListener('submit', async e => {
    e.preventDefault(); const b = $('#gbtn'), er = $('#gerr'); if (b.disabled) return; b.disabled = true; b.textContent = 'Signing in…'; er.textContent = ''; let r; try { r = await EI.acct.enter($('#gid').value, $('#gpass').value); } catch (x) { r = { why: 'network' }; }
    if (r.ok) { location.reload(); return; }
    if (r.ask) { $('#gform').innerHTML = '<h2>Is this progress yours?</h2><p class="vi">Trình duyệt này đang có sẵn tiến độ học: <b>' + r.ask.n + '</b> chuyện đã mở và <b>' + r.ask.w + '</b> từ. Nếu là của bạn, nó sẽ được gộp vào tài khoản. Nếu của người khác, nó được giữ riêng cho người đó đăng nhập sau.</p><div class="rowg"><button type="button" class="btn primary" data-a="gMine" data-y="1">Yes, it is mine</button><button type="button" class="btn" data-a="gMine">No, not mine</button></div>'; return; }
    b.disabled = false; b.textContent = 'Sign in'; er.textContent = accErr(r); $('#gpass').select();
  });
  $('#gid').focus();
}
A.gShow = (d, b) => { const p = $('#gpass'), on = p.type === 'password'; p.type = on ? 'text' : 'password'; b.textContent = on ? 'Hide' : 'Show'; b.setAttribute('aria-pressed', on); };
A.gMine = d => { document.querySelectorAll('#gform .btn').forEach(b => { b.disabled = true; }); EI.acct.settle(!!d.y).then(() => location.reload()); };
const freeze = () => { EI.saveNow(); EI.dropSave(); EI.save = () => true; };   // from here on this page writes nothing more: it is about to be loaded again
function accCard() {
  const w = EI.acct.who(), c = EI.sync.cfg();
  return '<section class="card" id="s-acc"><h2>Account</h2><p>Signed in as <b class="num">' + esc(w.id) + '</b>' + (w.name ? ' (' + esc(w.name) + ')' : '') + '.</p><p class="vi">' + (c.err ? '<span style="color:var(--bad)">' + esc(SYNC_ERR[c.err] || SYNC_ERR.error) + '</span> ' : '') + 'Tiến độ đi theo tài khoản: đăng nhập trên máy khác là học tiếp được. ' + (c.at ? 'Lần lưu lên mạng gần nhất: ' + syncWhen(c.at) + '.' : 'Chưa lưu lên mạng lần nào.') + '</p>' +
    '<label class="f">Name shown to the others on Today<span class="gpw"><input type="text" id="acname" maxlength="24" autocomplete="off" value="' + esc(w.name || '') + '"><button class="btn" data-a="accName">Save</button></span></label>' +
    '<div class="rowg"><button class="btn primary" data-a="syncNow">Sync now</button><button class="btn" data-a="accPassOpen">Change password</button><button class="btn" data-a="accOut">Sign out</button></div></section>';
}
A.accName = () => EI.acct.rename($('#acname').value).then(ok => { if (ok) { boardT = 0; keep(); } toast(ok ? 'Name saved.' : 'Could not reach the server. Nothing was changed.'); });
A.accPassOpen = () => modal('<h2>Change password</h2><p class="vi">Mật khẩu mới có ít nhất 6 ký tự. Các máy khác đang dùng tài khoản này sẽ phải đăng nhập lại.</p><form id="pform" class="gform"><label class="f">Current password<input id="pold" type="password" autocomplete="current-password" maxlength="60"></label><label class="f">New password<input id="pnew" type="password" autocomplete="new-password" maxlength="60"></label><p id="perr" class="small" style="color:var(--bad)" role="alert"></p><div class="rowg"><button type="button" class="btn primary" data-a="accPass">Change password</button><button type="button" class="btn" data-a="closeModal">Cancel</button></div></form>');
A.accPass = async (d, b) => { const n = $('#pnew').value.trim().replace(/[.\s]+$/, ''), e = $('#perr'); if (n.length < 6) { e.textContent = 'Mật khẩu mới cần ít nhất 6 ký tự.'; return; } b.disabled = true; const r = await EI.acct.pass($('#pold').value, n); if (r === 'ok') { A.closeModal(); toast('Password changed.'); } else { b.disabled = false; e.textContent = r === 'wrong' ? 'Mật khẩu hiện tại không đúng.' : accErr({ why: r }); } };
A.accOut = async (d, b) => { b.disabled = true; EI.saveNow(); const r = await EI.sync.run(); if (!r.ok && EI.sync.dirty()) { modal('<h2>Sign out without saving online?</h2><p class="vi">Chưa lưu được tiến độ mới nhất lên mạng. Tiến độ vẫn nằm trong trình duyệt này và sẽ được lưu khi bạn đăng nhập lại ở đây.</p><div class="rowg"><button class="btn" data-a="accOutDo">Sign out</button><button class="btn primary" data-a="closeModal">Stay signed in</button></div>'); b.disabled = false; return; } A.accOutDo(); };
A.accOutDo = async () => { await EI.acct.push(); freeze(); await EI.acct.leave(); location.reload(); };

/* ---------- sync between devices ---------- */
const SYNC_ERR = { offline: 'Máy đang mất mạng. Sẽ đồng bộ khi có mạng lại.', network: 'Không kết nối được máy chủ đồng bộ. Sẽ thử lại sau.', not_found: 'Không tìm thấy mã này. Kiểm tra lại từng ký tự.', busy: 'Hai máy vừa đồng bộ cùng lúc. Bấm Sync now để thử lại.', error: 'Máy chủ đồng bộ báo lỗi.', deleted: 'Bản trực tuyến đã bị xóa từ một máy khác, nên máy này đã ngừng đồng bộ. Tiến độ trên máy này vẫn còn.' };
const syncWhen = ms => new Date(ms).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
A.setTheme = d => { S.settings.theme = d.v; EI.save(); keep(); };
A.setFs = d => { S.settings.fs = +d.v; EI.save(); keep(); };
function syncCard() {
  const c = EI.sync.cfg();
  let h = '<section class="card" id="s-sync"><h2>Sync between devices</h2>';
  if (!c.code) return h + '<p class="vi">Học trên nhiều máy (điện thoại, máy tính công ty, máy ở nhà) mà tiến độ vẫn là một. Không cần tài khoản hay email: máy đầu tiên tạo một <b>mã đồng bộ</b>, các máy khác nhập mã đó.</p><p class="vi">Ai có mã thì xem và sửa được tiến độ học của bạn, nên đừng gửi mã cho người khác. Mỗi người học dùng một mã riêng.</p><div class="rowg"><button class="btn primary" data-a="syncCreate">Create a sync code</button><button class="btn" data-a="syncJoinOpen">I have a code</button></div></section>';
  h += '<p>Sync code: <code class="num" id="sycode">' + esc(c.short || EI.sync.show(c.code)) + '</code> <button class="btn ghost" data-a="syncCopy">Copy</button></p>';
  h += '<p class="vi">' + (c.err ? '<span style="color:var(--bad)">' + esc(SYNC_ERR[c.err] || SYNC_ERR.error) + (c.errStatus ? ' (HTTP ' + c.errStatus + ')' : '') + '</span> ' : '') + (c.at ? 'Lần đồng bộ gần nhất: ' + syncWhen(c.at) + '.' : 'Chưa đồng bộ lần nào.') + ' Máy tự đồng bộ khi mở web, khi quay lại web và khoảng 5 phút một lần nếu có thay đổi. Nhập mã này ở máy khác để học tiếp ở đó.</p>';
  return h + '<div class="rowg"><button class="btn primary" data-a="syncNow">Sync now</button><button class="btn" data-a="syncJoinOpen">Use another code</button><button class="btn" data-a="syncStopAsk">Stop syncing on this device</button><button class="btn" data-a="syncDelAsk">Delete the online copy</button></div></section>';
}
const syncShow = (r, okMsg) => { if (S.cur.v === 'settings' || S.cur.v === 'today' || S.cur.v === 'progress') render(); if (r.ok) toast(okMsg); else if (r.why !== 'off') toast(r.why === 'deleted' ? 'The online copy was deleted.' : 'Sync failed — see Settings.'); };
A.syncCreate = d => { toast('Creating a sync code…'); EI.sync.create().then(r => syncShow(r, 'Sync code created. Enter it on your other devices.')); };
A.syncJoinOpen = () => modal('<h2>Use a sync code</h2><p class="vi">Nhập mã 16 ký tự đã tạo trên máy khác, hoặc mã số riêng của bạn. Tiến độ trên máy này sẽ được <b>gộp</b> với bản trực tuyến, không mất gì.</p><input id="sycin" autocomplete="off" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX" maxlength="24"><p id="syce" class="small" style="color:var(--bad)" role="status"></p><div class="rowg"><button class="btn primary" data-a="syncJoin">Connect</button><button class="btn" data-a="closeModal">Cancel</button></div>');
A.syncJoin = async () => {
  const raw = $('#sycin').value, e = $('#syce'), own = EI.sync.short(raw), done = r => { if (!r.ok) { if ($('#syce')) $('#syce').textContent = SYNC_ERR[r.why] || SYNC_ERR.error; return; } A.closeModal(); syncShow(r, 'Connected. Progress from both devices is merged.'); };
  if (!own && !EI.sync.valid(EI.sync.clean(raw))) { e.textContent = 'Mã gồm 16 ký tự chữ và số (không có I, L, O, U). Kiểm tra lại.'; return; }
  e.textContent = 'Connecting…'; const code = own ? await EI.sync.stretch(own) : EI.sync.clean(raw), r = await EI.sync.join(code, own);
  if (own && !r.ok && r.why === 'not_found') {   // nobody uses these digits yet
    ownC = { code, short: own };
    modal('<h2>Nothing is saved under this code yet</h2><p class="vi">Nếu bạn gõ đúng mã của mình, hãy bắt đầu dùng mã này với tiến độ đang có trên máy này. Sau đó chỉ cần nhập mã này ở máy khác.</p><p class="vi">Mã toàn số dễ nhớ nhưng cũng dễ đoán: ai gõ đúng dãy số này sẽ xem và sửa được tiến độ học của bạn.</p><p id="syce" class="small" style="color:var(--bad)" role="status"></p><div class="rowg"><button class="btn primary" data-a="syncOwn">Start using this code</button><button class="btn" data-a="syncJoinOpen">Type it again</button></div>'); return;
  }
  done(r);
};
let ownC = null;
A.syncOwn = () => { if (!ownC) return; const prev = EI.sync.cfg(); $('#syce').textContent = 'Connecting…'; EI.sync.create(ownC).then(r => { if (!r.ok) { EI.sync.setCfg(prev.code ? prev : null); if ($('#syce')) $('#syce').textContent = SYNC_ERR[r.why] || SYNC_ERR.error; return; } ownC = null; A.closeModal(); syncShow(r, 'This code now opens your progress. Enter it on your other devices.'); }); };
A.syncNow = () => { toast('Syncing…'); EI.sync.run().then(r => syncShow(r, 'Synced.')); };
A.syncCopy = () => { const t = EI.sync.cfg().short || EI.sync.show(EI.sync.cfg().code); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Code copied.'), () => toast('Select the code and copy it by hand.')); };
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
    pending = EI.parseBackup(txt); const st = pending.state, n = Object.keys(st.words).length, l = Object.values(st.lessons || {}).filter(x => x.doneDay || x.rd).length;
    modal('<h2>Import this backup?</h2><p>Saved on <b>' + esc(new Date(pending.at).toLocaleString()) + '</b> · ' + n + ' words with memory data · ' + l + ' stories finished.</p>' +
      '<div class="note"><b>Merge</b><p class="vi">Gộp với tiến độ đang có trên máy này. Với mỗi từ, mỗi bài, giữ bản có nhiều lịch sử học hơn. Không có gì bị xóa. Nên chọn khi bạn học trên hai máy.</p><button class="btn primary" data-a="importDo" data-m="merge">Merge</button></div>' +
      '<div class="note"><b>Replace</b><p class="vi">Xóa toàn bộ tiến độ đang có trên máy này và thay bằng nội dung file, kể cả lịch ôn và cài đặt. Không hoàn tác được. Nên chọn khi khôi phục sau khi mất dữ liệu.</p><button class="btn" data-a="importDo" data-m="replace">Replace</button></div><button class="btn ghost" data-a="closeModal">Cancel</button>');
  } catch (e) { const el = $('#ime'); if (el) el.textContent = e.message || 'This file could not be read.'; }
};
A.importDo = d => { EI.importState(pending, d.m); S = EI.S; pending = null; EI.save(); A.closeModal(); go({ v: 'progress' }); toast(d.m === 'merge' ? 'Backup merged.' : 'Progress replaced from the backup.'); };
A.resetAsk = () => modal('<h2>Erase all progress?</h2><p class="vi">Xóa toàn bộ tiến độ, lịch ôn, câu đã lưu và cài đặt trên trình duyệt này. Không hoàn tác được. Hãy Export trước nếu bạn còn muốn giữ.' + (EI.acct.on() && EI.acct.who() ? ' Tiến độ của tài khoản này trên mạng và trên các máy khác cũng mất.' : EI.sync.on() ? ' Máy này cũng ngừng đồng bộ; bản trực tuyến và các máy khác không bị xóa.' : '') + '</p><div class="rowg"><button class="btn" data-a="resetDo">Erase everything</button><button class="btn primary" data-a="closeModal">Keep my progress</button></div>');
A.resetDo = async () => { const ac = EI.acct.on() && EI.acct.who(); if (ac && !(await EI.acct.fresh())) { toast('Could not reach the server. Nothing was erased.'); return; } EI.dropSave(); try { localStorage.removeItem('ei.v1'); } catch (e) { /* ignore */ } if (!ac) EI.sync.stop(); EI.load(); S = EI.S; A.closeModal(); go({ v: 'today' }); toast('All progress erased.'); };

/* ================= Info ================= */
function vInfo() {
  const lv = Object.keys(EI.meta);
  let h = '<div class="ph"><h1>Info</h1></div><div class="ijump">' + INFOJ.map(x => '<button class="chip" data-a="jump" data-id="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
  h += '<section class="plain" id="i-how"><h2>How to use</h2><ul class="steps vi"><li><b>Today</b>: bấm Start để vào chuyện của hôm nay, hoặc chọn chuyện khác. Thoát giữa chừng vẫn được lưu đúng bước; bài đang dở mà chưa muốn học tiếp thì bấm <b>Để sau</b>. Muốn đổi cấp của chuyện mỗi ngày (chỉ A2, A2 và B1 xen kẽ…): Settings → Study.</li><li>Một bài gồm bốn bước: <b>Learn words → Read &amp; listen → Grammar → Practice</b>. Bước nào cũng bỏ qua được: <b>đọc hết bài, nghe hết hoặc xem hết phim là từ của bài vào lịch ôn</b>, Grammar và Practice làm thêm nếu muốn. Trước khi đọc, web hỏi nhanh tối đa năm từ cũ có trong chuyện đó. Từ cũ còn đang ôn có gạch chấm dưới chân. Từ nào bạn mở nghĩa khi đọc thì tự được giữ ở Vocabulary → Looked up và được hỏi lại. Learn words ở cấp A2: chọn các từ đã biết, rồi học từ mới theo nhóm năm từ: nhìn, nghe, đặt vào câu, ghép từ; chỉ cần bấm, chưa phải gõ. Ở B1 và B2: nhìn, nghe rồi viết. Khi ôn, từ ở mọi cấp đều bắt đầu bằng bấm chọn, khoảng hai tuần sau mới gõ. Muốn gõ ngay từ đầu: Settings → Study.</li><li><b>Say it, see the text</b> (cuối Practice): bạn nói, trình duyệt gõ lại thành chữ, rồi kiểm tra được câu như bài viết. Có trên Chrome, Edge và Safari.</li><li>Mỗi chuyện có một bản kể trong nửa phút bằng tiếng Anh dễ: ở cuối Practice (See one way to tell it), trước bài B1 và B2, và trong <b>Reading → One-minute stories</b> để nghe lại các chuyện đã đọc.</li><li><b>Half-minute reads</b> (Reading, hoặc Today): lướt từng chuyện trong sáu câu dễ có tiếng đọc; chuyện nào hay thì mở đọc cả bài.</li><li><b>Reading</b>: Stories (tìm và lọc theo cấp, chủ đề, đã đọc hay chưa), Trails (' + EI.T.length + ' mạch chuyện, mỗi mạch quanh một câu hỏi; đọc ba chuyện thì câu hỏi mở ra để bạn viết câu trả lời) Map (chuyện xảy ra ở đâu) và Time (mọi chuyện theo thứ tự lịch sử).</li><li><b>Grammar</b>: mỗi chủ điểm có một hình; bốn chấm cho biết bạn đang ở đâu (đã gặp trong chuyện, đang luyện, đúng phần lớn, vững). <b>The verb machine</b> dựng câu đúng cho 35 động từ ở 12 thì, kèm trục thời gian; <b>Irregular verbs</b> xếp động từ bất quy tắc theo cách biến đổi. Khi đọc, bấm một câu rồi bật <b>Verbs</b> để biết từng động từ ở thì nào và vì sao.</li><li><b>Sentence frames</b> (trong Vocabulary): ' + EI.FR.reduce((n, g) => n + g.ls.length, 0) + ' khung câu hay dùng kèm câu thật; cuối mỗi bài, <b>Borrow a sentence from the story</b> đưa một khung của chính chuyện đó vào bài viết.</li><li><b>Search</b> (kính lúp, hoặc Ctrl K): tìm chuyện, từ và ngữ pháp bằng tiếng Anh hoặc tiếng Việt không dấu.</li><li>Khi đọc: bấm một từ để xem nghĩa và câu bạn đã gặp từ đó trong chuyện cũ; bấm một câu để nghe và xem bản dịch (câu dài: <b>Pieces</b> chia thành từng cụm); nút <b>Say it</b> cho bạn nói sáu câu ngắn của chuyện, thu giọng và so nhịp nói với mẫu; nút <b>Text</b> đổi cỡ chữ, giãn dòng và màu giấy; bấm vào ảnh để phóng to.</li><li><b>Sounds</b> (bấm một câu khi đọc): câu đó nghe ra sao khi nói liền, từ nào đọc nhẹ, từ nào dính vào nhau. Tám điểm giải thích kỹ nằm ở Vocabulary → <b>Sounds</b> → When words meet.</li><li><b>Practice có chấm điểm</b>; dùng gợi ý được nửa điểm. Sau đó kể lại chuyện theo sáu hình, bằng chữ hoặc bằng giọng nói, không chấm.</li><li><b>My words</b> (Vocabulary): bảng các từ đang học, mỗi từ đã gặp mấy lần, đúng bao nhiêu phần trăm, nhớ được mấy ngày, lần ôn sau là khi nào. <b>Known words</b>: bảng các từ bạn đã bấm Known, bấm Ask me again để ôn lại.</li><li><b>Chuyện ở chỗ làm</b>: 20 bài về nghề đo lường và giao tiếp nằm trong A2 và B1; lọc bằng <b>At work</b> trong Reading.</li><li><b>Read an email</b> (Today): dán email tiếng Anh nhận được để xem người ta nhờ gì, hạn chót khi nào, nghĩa từng từ; chọn câu trả lời mẫu rồi sửa ở Writing desk.</li><li><b>Practice a call</b> (Today hoặc Vocabulary): nghe người kia nói, tự nói câu trả lời, rồi xem câu trả lời hay; ' + EI.CL.length + ' cuộc gọi ở chỗ làm và ngoài đời. Cuối trang có <b>Lines for talking at work</b>: câu ngắn để nói khi họp, dời lịch, hỏi lại, bên máy đo, khi khách tới.</li><li><b>How do people say it?</b> (Vocabulary hoặc Writing desk): gõ tiếng Việt hoặc tiếng Anh để tìm câu trong mọi bài; không có câu khớp hẳn thì trang đưa ra những câu gần nhất.</li><li>Bấm một từ trong bài: nếu từ đó nằm trong một cụm (gave up, in front of) thì nghĩa của cả cụm hiện trước. <b>Words you looked up</b> ở cuối bài liệt kê các từ bạn đã bấm.</li><li><b>Check my text</b> có ở mọi chỗ viết và ở <b>Writing desk</b> (Today, hoặc Progress → My writing): tìm lỗi người Việt hay mắc và lỗi chính tả ngay trên máy; dán email công việc vào cũng được, chữ không gửi đi đâu và không lưu lại. <b>Practice it later</b> giữ riêng một câu đã sửa (nếu bạn bật đồng bộ thì câu ấy cũng được đồng bộ); hôm sau câu quay lại trong Review với chỗ từng sai để trống. <b>Write it back</b>: dịch ngược một đoạn đã học rồi so với câu gốc.</li><li><b>Vocabulary → Picture dictionary</b>: từ xếp theo chủ đề, có hình. <b>Word roots</b>: ' + EI.RT.length + ' gốc Latin, mỗi gốc một hình; đọc câu trước, rồi tách từ thành tiền tố và gốc (report = re- + port). <b>Word families</b>: các dạng của một từ (approve → approval) và chỗ đứng của từng dạng trong câu. <b>Sounds</b>: ' + EI.SO.length + ' điểm phát âm người Việt hay vướng, có cặp từ để nghe chỗ khác.</li><li><b>Progress</b>: Collection giữ sự thật chính của mỗi chuyện đã học, xếp theo thời gian.</li></ul></section>';
  h += '<section class="plain" id="i-srs"><h2>How review works</h2><p class="vi">Lịch ôn dựa trên năm kết quả nghiên cứu về trí nhớ:</p><ul class="steps vi"><li><b>Đường cong quên lãng</b> (Ebbinghaus, 1885): ta quên nhanh nhất trong khoảng một ngày đầu, nên lần ôn đầu đến ngay cuối buổi học và lần hai sau 1 ngày.</li><li><b>Hiệu ứng giãn cách</b> (Cepeda và cộng sự, 2006): ôn rải ra nhiều ngày nhớ lâu hơn ôn dồn một lúc.</li><li><b>Luyện truy xuất</b> (Roediger &amp; Karpicke, 2006): tự nhớ lại rồi mới xem đáp án hiệu quả hơn đọc lại, nên mọi lần ôn đều hỏi trước, cho đáp án sau.</li><li><b>Khó vừa phải</b> (Bjork, “desirable difficulties”): ôn đúng lúc sắp quên; dạng ôn khó dần.</li><li><b>Gặp lại trong nhiều ngữ cảnh</b> (nghiên cứu từ vựng của Nation, Webb): một từ cần được gặp nhiều lần ở các câu khác nhau, nên mỗi lần ôn dùng một câu khác.</li></ul>' +
    '<p class="vi"><b>Lịch:</b> cuối buổi học → 1 → 3 → 7 → 14 → 30 → 60 → 120 ngày. Nhớ đúng, không cần gợi ý: sang mốc kế. Đúng nhưng cần gợi ý: lặp lại mốc. Sai: về mốc 1 ngày và lần sau dùng câu khác. <b>Việc làm trong bài học cũng được tính:</b> từ mới làm đúng ngay lần đầu ở Learn words thì quay lại sau 1–3 ngày; ở Pass 2, viết đúng một từ cũ là một lần ôn; chỉ đọc gặp trong chuyện thì được ghi lại nhưng không thay cho một lần ôn; từ phải mở nghĩa thì ngày mai được hỏi. <b>Gõ một từ khác cùng nghĩa</b> (large thay vì huge) hoặc cùng gốc không bị tính là quên: bạn được thử lại. Khoảng cách được nhân hệ số riêng cho từng từ (từ khó ngắn hơn, từ dễ dài hơn và bỏ bớt hai mốc; mỗi lần sai rút ngắn 15%).</p>' +
    '<p class="vi"><b>Từ sai quay lại ngay cuối buổi ôn</b>, tới khi đúng một lần, và ngày mai vẫn được hỏi. Từ chưa nhớ đúng đủ ba ngày khác nhau được hỏi trước: nhớ đúng một lần ở ba buổi cách nhau giữ được nhiều hơn hẳn ba lần trong một buổi (Rawson &amp; Dunlosky, 2022). Từ lần gặp thứ hai, khung từ đóng lúc đầu để bạn tự nhớ trước. Từ nhớ chắc thì bấm <b>Easy</b>: khoảng một tháng nữa mới hỏi lại một lần. Progress → Words cho biết bạn nhớ được bao nhiêu sau mỗi khoảng nghỉ; khi đủ 40 câu trả lời, khoảng nghỉ đó tự dài ra hoặc ngắn lại theo bạn. Các từ đến hạn được hỏi theo trang, mỗi trang tối đa năm câu. <b>Từ A2, đi từng bước:</b> nhận ra nghĩa của từ trong câu → chọn từ cho câu → nghe câu rồi chọn từ → ghép từ từ các mảnh → sau khoảng hai tuần mới gõ, có sẵn chữ cái đầu. Sai ở bước nào thì lùi về bước dễ. Lý do: ở giai đoạn đầu, bắt viết từ mới có thể làm giảm việc ghi nhớ từ đó (Barcroft, 2007; một nghiên cứu làm lại không thấy hại, và khi có nhiều thời gian thì viết còn có lợi, nên ở đây việc gõ chỉ lùi lại chứ không bỏ), còn tự nhớ lại với gợi ý bớt dần thì giúp nhớ lâu cả khi kiểm tra thông thường không có tác dụng (Fiechter &amp; Benjamin, 2018, 2019). <b>Từ B1, B2, khó dần:</b> câu gốc trong bài với từ bị che → nghe câu, gõ từ → nhìn nghĩa tiếng Việt, gõ từ tiếng Anh → câu mới, gõ từ còn thiếu → tự viết một câu. Không lặp một dạng hai lần liên tiếp cho cùng một từ. Từ sai từ 3 lần trở lên được đánh dấu <b>từ khó</b> và đổi cách hỏi, kèm cụm từ đi kèm và ghi chú.</p>' +
    '<p class="vi"><b>Năm trạng thái:</b> New → Learning (mốc 0–1 ngày) → Familiar (3–7 ngày) → Strong (14–30 ngày) → Mastered (60–120 ngày). Gặp lại một từ đúng nghĩa trong bài đọc khác được ghi là một lần gặp lại nhẹ, không làm từ lên bậc.</p></section>';
  h += '<section class="plain" id="i-data"><h2>Data sources</h2>' + lv.map(l => '<p class="vi"><b>' + l + ':</b> ' + esc(EI.meta[l].note) + '</p>').join('') + '<p class="vi">Định nghĩa, ví dụ, cụm từ, nghĩa tiếng Việt, ghi chú và mức độ khó do Claude (AI của Anthropic) soạn mới cho ứng dụng này; không sao chép từ từ điển nào. <b>Mức độ khó là ước tính, chưa được kiểm chứng.</b> Bản dịch tiếng Việt của các câu trong bài đọc cũng do AI soạn và chưa qua người hiệu đính.</p><p class="vi"><b>Ảnh của bài đọc:</b> lấy từ Wikimedia Commons, chỉ dùng ảnh phạm vi công cộng hoặc giấy phép CC0, CC BY, CC BY-SA. Dưới mỗi ảnh có tên tác giả (nếu Commons ghi), giấy phép và liên kết tới trang của ảnh. Ảnh được thu nhỏ và đổi sang định dạng WebP, ngoài ra không sửa.</p><p class="vi"><b>Hình của từ:</b> do Claude ghép từ các biểu tượng Fluent Emoji (Microsoft, MIT), Noto Emoji (Google, Apache 2.0), Material Design Icons (Pictogrammers, Apache 2.0), Tabler Icons (MIT) và game-icons.net (CC BY 3.0); hình kỹ thuật được vẽ riêng cho trang này. Với từ trừu tượng, hình chỉ là gợi ý: nghĩa đúng nằm ở định nghĩa. <a href="img/w/LICENSES.txt" target="_blank" rel="noopener">Giấy phép đầy đủ</a></p><p><b>Font chữ:</b> Literata, Be Vietnam Pro và Inter (chỉ cho phiên âm), giấy phép SIL Open Font License.</p></section>';
  h += '<section class="plain" id="i-src"><h2>Sources for each story</h2><p class="vi">Bài 1–26: chi tiết chính được đối chiếu với ít nhất hai nguồn. Từ bài 27: mỗi bài dựa trên ít nhất một nguồn đã đọc hoặc kiến thức phổ thông; phần ghi chú của từng bài nói rõ chi tiết nào lấy từ đâu. Bài có dòng “sources not opened yet” được viết khi chưa mở được nguồn và cần kiểm tra lại. Mọi bài đều được viết lại bằng lời mới.</p>' + (PH() ? '<details class="srcs"><summary>' + EI.R.length + ' stories</summary>' : '') + EI.R.map(r => '<details class="card" data-src="' + r.id + '"><summary><b>' + esc(r.title) + '</b> <span class="small muted">' + lvName(r.level) + '</span></summary></details>').join('') + (PH() ? '</details>' : '') + '</section>';
  h += '<section class="plain" id="i-ver"><h2>Version ' + EI.VERSION + '</h2><p class="vi">' + ['A2', 'B1', 'B2'].map(l => l + ': ' + Object.values(EI.W).filter(w => w.level === l).length + ' từ, ' + EI.R.filter(r => r.level === l).length + ' chuyện').join(' · ') + ' · ' + EI.G.length + ' bài ngữ pháp.</p></section>';
  h += '<section class="plain" id="i-audio"><h2>Audio</h2><p class="vi">Nguồn âm thanh đang dùng trên máy này: <b>' + esc(EI.audio.label()) + '</b>.</p><ul class="steps vi"><li><b>Bài đọc và từ vựng:</b> giọng AI tạo sẵn bằng Kokoro-82M (giấy phép Apache-2.0), bốn giọng Mỹ: Heart, Bella (nữ), Michael, Fenrir (nam). Mỗi chuyện một giọng cố định; từ vựng và câu ví dụ dùng giọng Heart. Đây là giọng máy, không phải người thật. Ngắt dài hơn ở dấu phẩy và cuối câu để dễ nghe. Đổi sang giọng trình duyệt trong Settings → Audio.</li><li><b>Phát âm người thật:</b> âm thanh của Cambridge Dictionary có bản quyền và điều khoản không cho lưu bản sao, nên ứng dụng chỉ kèm liên kết mở đúng mục từ trên Cambridge.</li><li><b>Câu bạn tự viết, câu không có file:</b> dùng giọng máy en-US của trình duyệt; chất lượng phụ thuộc thiết bị.</li><li><b>Speak along:</b> bản thu giọng bạn chỉ nằm trong bộ nhớ của trang, mất khi đóng bảng; cần trình duyệt cho phép micro (trang chạy qua https hoặc localhost).</li></ul></section>';
  return wide(h, 'infop');
}

// the sources of a story are written into the page when its line is opened
const srcHTML = r => '<p class="small muted">' + (r.unchecked ? 'written ' + esc(r.verified) + ' · sources not opened yet' : 'checked ' + esc(r.verified)) + '</p>' + r.sources.map(s => '<p class="small"><a href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.t) + '</a></p>').join('') + (r.note ? '<p class="vi">' + esc(r.note) + '</p>' : '') + (r.fact.bonusSrc ? '<p class="vi">Chi tiết thêm sau bài: ' + esc(r.fact.bonusSrc) + '</p>' : '') + (r.practiceNote ? '<p class="vi">Lượng luyện tập: ' + esc(r.practiceNote) + '</p>' : '');
document.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.src && d.open && d.children.length === 1) act(() => d.insertAdjacentHTML('beforeend', srcHTML(EI.rById(d.dataset.src)))); }, true);

/* ================= search: stories, words and grammar in one box ================= */
A.search = () => { modal('<label class="fq">' + ic('search') + '<input type="search" id="sq" placeholder="Search: cầu, bridge, 1911, present perfect…" autocomplete="off" aria-label="Search everything"></label><div id="sres"><p class="vi">Tìm chuyện, từ và ngữ pháp, bằng tiếng Anh hoặc tiếng Việt (không cần dấu).</p></div>'); $('#modal').firstElementChild.classList.add('find'); $('#sq').focus(); };
function paintSearch(q) {
  const x = EI.search(q), b = $('#sres'); if (!b) return;
  if (!x) { b.innerHTML = '<p class="vi">Gõ ít nhất hai chữ cái.</p>'; return; }
  const sec = (t, xs, f, n) => xs.length ? '<section><h3>' + t + ' <span class="muted small num">' + xs.length + '</span></h3>' + xs.slice(0, n).map(f).join('') + '</section>' : '';
  b.innerHTML = (sec('Stories', x.st, r => '<button class="sr" data-a="sGo" data-k="r" data-id="' + r.id + '">' + thumb(r) + '<span><b>' + esc(r.title) + '</b><small>' + lvName(r.level) + ' · ' + esc(r.era) + (EI.lessonDone(r.id) ? ' · read ✓' : '') + '</small></span></button>', 8) +
    sec('Words', x.ws, e => '<button class="sr" data-a="sGo" data-k="w" data-id="' + esc(e.w) + '"><span><b>' + esc(e.hw) + '</b> <span class="vi">' + esc(e.vi) + '</span><small>' + lvName(e.level) + ' · ' + esc(e.pos) + '</small></span></button>', 8) +
    sec('Grammar', x.gs, g => '<button class="sr" data-a="sGo" data-k="g" data-id="' + g.id + '"><span><b>' + esc(g.title) + '</b><small>' + g.level + ' · ' + esc(g.vi) + '</small></span></button>', 6)) || '<p class="vi">Không tìm thấy gì.</p>';
  b.innerHTML += '<div class="rowg"><button class="btn small" data-a="ssq" data-q="' + esc(q.trim()) + '">Sentences with “' + esc(q.trim()) + '”</button></div>';
}
A.sGo = d => { A.closeModal(); if (d.k === 'r') A.openR({ id: d.id }); else if (d.k === 'w') go({ v: 'vocab', lv: EI.W[d.id].level, per: 20, pg: 1, w: d.id }); else go({ v: 'grammar', gid: d.id }); };

/* ================= events ================= */
const vLv = () => ((S.cur.v === 'vocab' || S.cur.v === 'scan') && S.cur.lv) || lastLv || 'A2';
A.go = d => go(d.v === 'vocab' ? { v: 'vocab', lv: vLv(), per: 20, pg: 1 } : d.v === 'scan' ? { v: 'scan', lv: vLv() } : d.v === 'reading' ? { v: 'reading' } : { v: d.v });
A.back = () => { const c = S.cur; if (c.v === 'vocab') go(Object.assign({}, c, { w: null })); else if (c.v === 'grammar') go({ v: 'grammar' }); else if (c.v === 'reading') c.tr && c.rid ? A.trail({ id: c.tr }) : c.tid ? A.libTab({ t: 'trails' }) : (go({ v: 'reading', tab: c.from || 'stories' }), ($('#main').scrollTop = libPos[c.from || 'stories'] || 0)); else if (c.v === 'listen' && c.tr) A.trail({ id: c.tr }); else if (c.v === 'sounds') go(c.s ? { v: 'sounds' } : { v: 'vocab', lv: vLv(), per: 20, pg: 1 }); else if (c.v === 'sents' && c.from) go(c.from); else if (c.v === 'mail') { if (mlX) { mlX = mlS = null; render(); $('#main').scrollTop = 0; } else go({ v: c.from === 'desk' ? 'desk' : 'today' }); } else if (c.v === 'desk' && c.from === 'mail') go({ v: 'mail' }); else if (c.v === 'learned' || c.v === 'known' || c.v === 'nums' || c.v === 'sents') go({ v: 'vocab', lv: vLv(), per: 20, pg: 1 }); else if (c.v === 'calls') { rec.url = null; if (rec.on && rec.mr) rec.mr.stop(); go(c.id ? { v: 'calls', from: c.from } : c.from === 'vocab' ? { v: 'vocab', lv: vLv(), per: 20, pg: 1 } : { v: 'today' }); } else if (c.v === 'roots') go(c.rid ? { v: 'reading', level: EI.rById(c.rid).level, rid: c.rid } : c.r || c.p || c.tb ? { v: 'roots' } : { v: 'vocab', lv: vLv(), per: 20, pg: 1 }); else if (c.v === 'fam') go(c.f ? { v: 'fam' } : { v: 'vocab', lv: vLv(), per: 20, pg: 1 }); else if (c.v === 'mix') go(c.g ? { v: 'mix' } : { v: 'vocab', lv: vLv(), per: 20, pg: 1 }); else if (c.v === 'themes') go(c.t ? { v: 'themes' } : { v: 'vocab', lv: vLv(), per: 20, pg: 1 }); else if (c.v === 'desk') go({ v: 'today' }); else if (c.v === 'back') go(c.from === 'reading' ? { v: 'reading', level: EI.rById(c.rid).level, rid: c.rid } : c.from === 'desk' ? { v: 'desk' } : { v: 'progress', tab: 'writing' }); else if (c.v === 'scan') go({ v: 'vocab', lv: vLv(), per: 20, pg: 1 }); else go({ v: 'today' }); };
{ const up = A.back; A.back = () => { BACK = true; try { const c = S.cur; if (c.ret && ((c.v === 'vocab' && c.w) || (c.v === 'grammar' && c.gid))) go(c.ret); else up(); } finally { BACK = false; } }; }   // one step up, to the place on that page where it was left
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
    act(() => f(el.dataset, el)); return;
  }
  const tk = e.target.closest('.tk'), sn = e.target.closest('.sn');
  if (sn && sn.closest('.film')) { EI.film.stop(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); if (document.documentElement.classList.contains('fsx')) fsx(false); }   // a tap on a word stops the film and shows the word
  if (sn && sn.closest('#reader, .film')) openSheet(+sn.dataset.si, tk ? +tk.dataset.j : null);
});
// press and hold a sentence -> Vietnamese translation
document.addEventListener('pointerdown', e => { const sn = e.target.closest && e.target.closest('#reader .sn'); if (!sn) return; clearTimeout(lp.t); lp.x = e.clientX; lp.y = e.clientY; lp.t = setTimeout(() => { lp.fired = true; toggleVi(sn); }, 480); });
document.addEventListener('pointermove', e => { if (Math.abs(e.clientX - lp.x) + Math.abs(e.clientY - lp.y) > 12) clearTimeout(lp.t); });
['pointerup', 'pointercancel'].forEach(n => document.addEventListener(n, () => { clearTimeout(lp.t); setTimeout(() => { lp.fired = false; }, 350); }));
document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('#reader .sn')) e.preventDefault(); });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'lq') { lib().q = t.value; libN = LIBN; $('#libg').innerHTML = libGrid(); EI.save(); }
  else if (t.id === 'deskt') deskT = t.value; else if (t.id === 'mailt') mlT = t.value;
  else if (t.dataset.bk != null) bkRead();
  else if (t.id === 'lrq') { S.cur.q = t.value; S.cur.n = 50; $('#lrows').innerHTML = S.cur.v === 'known' ? knwRows() : lrnRows(); }
  else if (t.id === 'sq') paintSearch(t.value);
  else if (t.id === 'ssq') { S.cur.q = t.value; sentN = 20; clearTimeout(ssT); ssT = setTimeout(() => ssPaint(true), 220); }
  else if (t.dataset.rv != null) { if (rvm) rvm.val[t.dataset.rv] = t.value; }
  else if (t.dataset.ws != null) { const W = wsOf(); if (W) (W.val || (W.val = {}))[t.dataset.ws] = t.value; }
  else if (t.id === 'vq') { S.cur.q = t.value; S.cur.pg = 1; $('#vrows').innerHTML = vRows(); if (t.value.trim()) { const b = $('.vbody'); if (b) b.dataset.vt = 'words'; document.querySelectorAll('.vseg button').forEach(x => x.classList.toggle('on', x.dataset.t === 'words')); } }
  else if (t.id === 'wr') { const L = S.lessons[S.cur.rid]; if (L) { L.text = t.value; EI.save(); } }
  else if (t.id === 'said') { const L = S.lessons[S.cur.rid]; if (L) { L.said = t.value; EI.save(); } }
  else if (t.id === 'ans' && run) run.val = t.value;
});
document.addEventListener('input', e => { if (e.target.id === 'pseek') { P.drag = +e.target.value; paintTime(); } });
document.addEventListener('change', e => {
  if (!S || e.target.closest('.gform')) return;
  if (e.target.id === 'vmv') { VM.v = e.target.value; if (!vmV().ps) VM.p = 0; EI.audio.stop(); keep(); return; }
  const t = e.target, st = S.settings;
  if (t.id === 'bkby') { st.book.by = t.value.trim().slice(0, 60); EI.save(); keep(); return; }
  if (t.id === 'ltp') { lib().tp = t.value; libN = LIBN; EI.save(); keep(); return; }
  else if (t.id === 'lps') { lib().ps = t.value; libN = LIBN; EI.save(); keep(); return; }
  else if (t.id === 'vpg') { S.cur.pg = +t.value || 1; $('#vrows').innerHTML = vRows(); }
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
  else if (t.id === 'set-wtap') { st.wtap = +t.value; rvm = null; }
  else if (t.id === 'set-path') st.path = t.value;
  else if (t.id === 'set-voice') st.voice = t.value;
  else if (t.id === 'set-vsrc') { st.vsrc = t.value; EI.save(); render(); return; }
  else if (t.id === 'pstep') { st.seek = +t.value; const b = $('[data-a=pBack]'), f = $('[data-a=pFwd]'); secBtns(b, f, st.seek); }
  else if (t.dataset.topic) st.topics[t.dataset.topic] = Math.max(0, Math.min(10, +t.value || 0));
  else return;
  EI.save();
});
document.addEventListener('keydown', e => {
  if (!S) return;   // the page for signing in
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
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); A.search(); return; }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('pin')) { e.preventDefault(); const b = e.target.getBoundingClientRect(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: b.x + b.width / 2, clientY: b.y + b.height / 2 })); return; }
  if (e.key === 'Enter' && e.target.id === 'sq') { const x = $('#sres .sr'); if (x) x.click(); return; }
  if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-ws],[data-rv]')) { e.preventDefault(); const xs = [...document.querySelectorAll('[data-ws],[data-rv]')], i = xs.indexOf(e.target); if (i < xs.length - 1) xs[i + 1].focus(); else if (e.target.dataset.rv != null) A.rvCheck(); else A.wsCheck(); return; }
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
  e.preventDefault(); const fm = EI.film && EI.film.on();   // while the film plays, the keys belong to it
  if (fm && act !== 'play') EI.film.sentence(act === 'back' ? -1 : act === 'fwd' ? 1 : 0); else if (fm) EI.film.stop();
  else if (act === 'play') A.pPlay(); else if (act === 'back') A.pBack(); else if (act === 'fwd') A.pFwd(); else speakIdx(P.on);
});
setInterval(() => { if (document.visibilityState === 'visible' && S) { EI.log('t', 15); EI.save(); } }, 15000);

/* ================= boot ================= */
// All files download at the same time; async = false keeps them running in list order (words before the stories that use them).
// On the published site, EI.bundle (added by tools/bundle.js) replaces the long file list with one file.
function loadScripts(files) { return Promise.all(files.map(f => new Promise((res, rej) => { const s = document.createElement('script'); s.src = f; s.async = false; s.onload = res; s.onerror = () => (f.startsWith('audio/') || f.startsWith('img/')) ? res() : rej(new Error('Could not load ' + f)); /* the voice list is optional */ document.head.appendChild(s); }))); }
const AUDIO_LIST = 'audio/index.js', IMG_LIST = 'img/index.js', dataFiles = () => EI.bundle ? [EI.bundle] : (EI.files || []).filter(f => f !== AUDIO_LIST);
/* The text of the stories comes in part files (EI.parts, see tools/bundle.js). The part of the open story is loaded first, the others quietly after the first page is on screen. */
const partP = new Map(); let partErr = false;
const loadPart = x => { if (!partP.has(x.f)) { const q = loadScripts([x.f]); partP.set(x.f, q); q.catch(() => partP.delete(x.f)); } return partP.get(x.f); };
function partOf(id) { const x = (EI.parts || []).find(x => x.ids.includes(id)); return !x || EI.has(id) ? Promise.resolve() : loadPart(x).then(() => { if (!EI.has(id)) throw new Error('story missing'); }); }
const act = f => { try { f(); } catch (e) { if (e !== EI.WAIT) throw e; toast('Đang tải nội dung…'); partOf(EI.waitId).then(() => act(f), () => toast('Không tải được. Kiểm tra mạng rồi thử lại.')); } };
const loadRest = async () => { for (const x of EI.parts || []) await loadPart(x).catch(() => {}); EI.allIn = true; if (S.cur.v === 'sents') ssPaint(); else if (S.cur.v === 'frames' && !($('#frt') && $('#frt').value)) keep(); };
function boot() {
  EI.index(); if (EI.acct.need()) { gate(); return; } EI.load(); S = EI.S; if (EI.dropOldLessons() + EI.mendTold() + EI.lean()) EI.save();
  let warned = 0; EI.onSaveFail = () => { if (!warned++) toast('Không lưu được tiến độ trên máy này: bộ nhớ của trình duyệt đã đầy hoặc bị chặn. Hãy tạo bản sao lưu trong Settings.'); }; EI.audio.init();
  const c = S.cur || {}; // reopen exactly where the learner left off
  if (c.lv === 'CAREER') c.lv = 'A2'; if (c.level === 'CAREER') c.level = c.rid && EI.rById(c.rid) ? EI.rById(c.rid).level : undefined; delete S.msop; delete S.msl; if (!S.settings.cap20) { if (S.settings.cap === 15) S.settings.cap = 20; S.settings.cap20 = 1; EI.save(); }   // 20 a day keeps up with one story a day, 15 does not (DECISIONS §192). Career became part of A2 and B1, the MSOP and FAI tools were taken out (v1.11)
  if (/^(msop|fai)$/.test(c.v) || (c.v === 'reading' && c.rid && !EI.rById(c.rid)) || (c.v === 'grammar' && c.gid && !EI.gById(c.gid)) || (c.v === 'vocab' && c.w && !EI.W[c.w]) || (c.v === 'listen' && !EI.tById(c.tr)) || !c.v) S.cur = { v: 'today' };
  render(); loadRest();
  try { const hs = history.state; if (hs && hs.ei) { NAVI = hs.i || 0; NAVMAX = NAVI; history.replaceState({ ei: snap(), i: NAVI }, ''); } else history.replaceState({ ei: snap(), i: 0 }, ''); } catch (e) {}
  paintNav();
  const inTime = EI.acct.on() ? EI.acct.check() : Promise.resolve('');
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') EI.acct.push(true); });
  inTime.then(x => { if (x) { if (x === 'new') { EI.dropSave(); EI.save = () => true; } else freeze(); location.reload(); return; }
  EI.sync.start(r => { if (r.ok && EI.acct.on()) paintBoard(!boardT || r.changed); if (r.ok && r.changed && ['today', 'progress'].includes(S.cur.v)) keep(); else if (S.cur.v === 'settings') keep(); },
    () => { const L = S.cur.v === 'reading' && S.cur.rid && S.lessons[S.cur.rid]; return !!(L && !L.doneDay && !L.rd) || !!run; }); });
  setTimeout(() => { if (EI.audio.ok && $('#s-audio')) keep(); }, 700);   // voices load late in some browsers; keep() so the page does not jump to the top
  const typing = () => { const a = document.activeElement; return !!(a && /^(INPUT|TEXTAREA)$/.test(a.tagName) && a.value); };   // never draw the page again under somebody's hands
  // A voice file that was made again keeps its name and gets a new ?v=. The old one goes when the new one is stored too; until then it still plays with no network.
  const oldVoices = async () => { const c = await caches.open(VOICES), have = new Map(); (await c.keys()).forEach(r => { const m = r.url.match(/audio\/([0-9a-z]+)\.mp3\?v=(\w+)/); if (m) have.set(m[1], [...(have.get(m[1]) || []), [m[2], r]]); });
    for (const [k, l] of have) { const now = (EI.audioIndex[k] || '').split(':')[1]; if (l.length > 1 && l.some(x => x[0] === now)) for (const x of l) if (x[0] !== now) await c.delete(x[1]); } };
  A.oldVoices = oldVoices; setTimeout(() => { if (EI.audioIndex && 'caches' in window) oldVoices().catch(() => {}); }, 15000);
  if (!EI.inlined) loadScripts([AUDIO_LIST]).then(() => { if (EI.audioIndex && ($('#s-audio, #i-audio') || /^(listen|today)$/.test(S.cur.v))) { if (S.cur.v === 'listen' && !EI.radio.q.length) S.cur.m === 'tell' ? A.listenTell() : A.listen({ tr: S.cur.tr }); else if (!typing()) keep(); } });
  if (!EI.inlined) loadScripts([IMG_LIST]).then(() => { if (EI.imgIndex && /^(today|reading|progress|trail|listen)$/.test(S.cur.v) && !$('figure.hero') && !typing()) keep(); });   // pictures for readings (Wikimedia Commons); optional; the list arrives after the first page is shown
  if (!EI.inlined && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(reg => {
      const urls = ['./', 'index.html', 'css/app.css', ...['literata', 'literata-vi', 'bvp-400', 'bvp-400-vi', 'bvp-500', 'bvp-500-vi', 'bvp-600', 'bvp-600-vi', 'bvp-700', 'bvp-700-vi', 'ipa', 'ipa-base'].map(f => 'css/fonts/' + f + '.woff2'), 'js/core.js', 'js/ui.js', 'js/check.js', 'js/film.js', ...EI.FILMS.map(f => 'data/films/' + f + '.js'), 'data/forms.js', 'data/manifest.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', ...dataFiles(), ...(EI.parts || []).map(x => x.f), AUDIO_LIST, IMG_LIST];
      if (reg.active) reg.active.postMessage({ cache: urls });
    }).catch(() => {});
  }
}
const first = () => { try { const c = JSON.parse(localStorage.getItem('ei.v1')).cur; if (c.v === 'reading' && c.rid) partOf2(c.rid); } catch (e) { /* nothing saved yet */ } };
const partOf2 = id => { const x = (EI.parts || []).find(x => x.ids.includes(id)); if (x) loadPart(x).catch(() => {}); };
(EI.inlined ? Promise.resolve() : (() => { const q = loadScripts(dataFiles()); first(); return q; })()).then(boot).catch(e => { $('#app').innerHTML = '<p class="boot">' + esc(e.message) + '. Reload the page while online.</p>'; });
window.EIui = { sayWhich, go, render, A, rv: () => rvm, cur: () => run || [...runs.values()].find(x => !x.done) || null };
})();
