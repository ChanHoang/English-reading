#!/usr/bin/env node
/* English Improve — content checker.
   Usage:  node tools/check-content.js            (all readings, words, grammar)
           node tools/check-content.js a2-p1-03   (one reading, with detail)
   Reports for every reading: word count, target coverage (each target marked in its target sense,
   and how many times / in how many sentences), target density, share of above-level words.
   Exit code 1 when there is an ERROR. Warnings are things a writer should look at. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), only = process.argv[2];
const ctx = { window: {}, console }; ctx.window = ctx; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
run('js/core.js'); run('data/manifest.js');
const EI = ctx.EI;
EI.files.forEach(run); EI.index();
const REF = JSON.parse(fs.readFileSync(path.join(__dirname, 'cefr-reference.json'), 'utf8'));
const RANK = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
const low = w => { const o = REF[w]; return o ? Object.values(o).sort((a, b) => RANK[a] - RANK[b])[0] : null; };
const UNITS = new Set(['kilogram', 'kilograms', 'centimeter', 'centimeters', 'meter', 'meters', 'kilometer', 'kilometers', 'toward', 'ok']);
const LEN = { A2: [600, 820], B1: [800, 1050], B2: [1000, 1340], C1: [1300, 1600] }, JOB = [900, 1300];   // the work stories (car-…) keep their length in A2 and B1
const LEN3 = { A2: [1000, 1300], B1: [1300, 1600], B2: [1600, 2000] };   // Pass 3: long readings, no new words (tasks/v0.11.md)
const IRR = { was: 'be', were: 'be', is: 'be', are: 'be', am: 'be', been: 'be', had: 'have', has: 'have', did: 'do', does: 'do', done: 'do', went: 'go', gone: 'go', came: 'come', saw: 'see', seen: 'see', took: 'take', taken: 'take', made: 'make', gave: 'give', given: 'give', got: 'get', knew: 'know', known: 'know', found: 'find', left: 'leave', told: 'tell', said: 'say', put: 'put', kept: 'keep', sent: 'send', built: 'build', became: 'become', began: 'begin', begun: 'begin', wrote: 'write', written: 'write', thought: 'think', lost: 'lose', held: 'hold', met: 'meet', fell: 'fall', fallen: 'fall', grew: 'grow', grown: 'grow', led: 'lead', paid: 'pay', sold: 'sell', sat: 'sit', stood: 'stand', understood: 'understand', won: 'win', broke: 'break', chose: 'choose', drew: 'draw', ate: 'eat', flew: 'fly', flown: 'fly', heard: 'hear', bought: 'buy', brought: 'bring', taught: 'teach', slept: 'sleep', cut: 'cut', hurt: 'hurt', men: 'man', women: 'woman', children: 'child', people: 'person', feet: 'foot', lives: 'life', better: 'good', best: 'good', worse: 'bad', worst: 'bad', more: 'more', most: 'most', less: 'little', these: 'this', those: 'that', an: 'a', its: 'it', their: 'they', them: 'they', his: 'he', him: 'he', her: 'she', us: 'we', our: 'we', me: 'i', my: 'i', your: 'you', himself: 'he', themselves: 'they', itself: 'it', cannot: 'can', could: 'can', would: 'will', might: 'may', drove: 'drive', forgot: 'forget', forgotten: 'forget', fed: 'feed', woke: 'wake', spent: 'spend', felt: 'feel', meant: 'mean', read: 'read', shown: 'show', caught: 'catch', threw: 'throw', wore: 'wear', worn: 'wear', sang: 'sing', swam: 'swim', drank: 'drink', spoke: 'speak', stole: 'steal', froze: 'freeze', rode: 'ride', shook: 'shake', hung: 'hang', dug: 'dig', lay: 'lie', laid: 'lay', shot: 'shoot', struck: 'strike', bit: 'bite', blew: 'blow', burnt: 'burn', dealt: 'deal', forgave: 'forgive', leaves: 'leaf', knives: 'knife', teeth: 'tooth', geese: 'goose', ran: 'run', rose: 'rise', hid: 'hide', fought: 'fight', mice: 'mouse', nobody: 'nobody', centimeters: 'centimetre', meters: 'metre', kilometers: 'kilometre', kilometer: 'kilometre', kilograms: 'kilogram', meter: 'metre', centimeter: 'centimetre', color: 'colour', colors: 'colour', colorful: 'colourful', favorite: 'favourite', neighbor: 'neighbour', center: 'centre', meters: 'metre', liters: 'litre', gray: 'grey', traveled: 'travel', travelers: 'traveller', traveler: 'traveller', behavior: 'behaviour', jewelry: 'jewellery', math: 'maths', organisation: 'organization', anymore: 'any more', toward: 'towards', percent: 'per cent', realize: 'realise', realized: 'realise', recognize: 'recognise', analyze: 'analyse', analyzed: 'analyse', analyzing: 'analyse', colored: 'coloured', favor: 'favour', favors: 'favour', neighborhood: 'neighbourhood', neighborhoods: 'neighbourhood', tire: 'tyre', tires: 'tyre', centered: 'centre', centers: 'centre', defense: 'defence', inquiry: 'enquiry', inquiries: 'enquiry', flavor: 'flavour', flavors: 'flavour', fulfill: 'fulfil', fulfilled: 'fulfil', harbor: 'harbour', harbors: 'harbour', honor: 'honour', honored: 'honour', honors: 'honour', humor: 'humour', judgment: 'judgement', judgments: 'judgement', labor: 'labour', license: 'licence', licenses: 'licence', liter: 'litre', offense: 'offence', offenses: 'offence', favored: 'favour', favoring: 'favour' };
function levelOf(tok) {
  let s = tok.toLowerCase().replace(/’/g, "'").replace(/'s$|'$/, '');
  if (/^\d/.test(s) || UNITS.has(s) || s.length < 2 && s !== 'a' && s !== 'i') return 'A1';
  const c = [s, IRR[s]];
  if (/ies$|ied$/.test(s)) c.push(s.slice(0, -3) + 'y');
  if (/ier$/.test(s)) c.push(s.slice(0, -3) + 'y'); if (/iest$/.test(s)) c.push(s.slice(0, -4) + 'y');
  if (s.endsWith('es')) c.push(s.slice(0, -2));
  if (s.endsWith('s')) c.push(s.slice(0, -1));
  if (s.endsWith('ed')) c.push(s.slice(0, -2), s.slice(0, -1), s.slice(0, -3));
  if (s.endsWith('ing')) c.push(s.slice(0, -3), s.slice(0, -3) + 'e', s.slice(0, -4));
  if (s.endsWith('er')) c.push(s.slice(0, -2), s.slice(0, -1), s.slice(0, -3));
  if (s.endsWith('est')) c.push(s.slice(0, -3), s.slice(0, -2), s.slice(0, -4));
  if (s.endsWith('ly')) c.push(s.slice(0, -2), s.slice(0, -3) + 'le', s.slice(0, -3) + 'y');
  if (s.includes('-')) { const ps = s.split('-').map(levelOf); return ps.includes(null) ? null : ps.sort((a, b) => RANK[b] - RANK[a])[0]; }
  let best = null;
  for (const x of c) { const l = x && low(x); if (l && (!best || RANK[l] < RANK[best])) best = l; }
  return best;
}
let errors = 0, warns = 0;
const E = (w, m) => { errors++; console.log('  ERROR  ' + w + ': ' + m); };
const Wn = (w, m) => { warns++; console.log('  warn   ' + w + ': ' + m); };

/* ---------- practice tasks: data/missions-*.js and data/emails.js ---------- */
const segCheck = (id, ps, min) => {
  const bad = ps.flat().filter(x => typeof x !== 'string');
  if (bad.length < min) E(id, 'needs at least ' + min + ' mistakes in [ … ]');
  bad.forEach(x => {
    if (!x.w || !x.r || x.d.length !== 2 || !x.y) E(id, 'a mistake must be [wrong|right|other|other|why]: ' + JSON.stringify(x));
    else if (new Set([x.w, x.r, ...x.d]).size !== 4) E(id, 'two choices are the same: ' + JSON.stringify(x));
  });
};
Object.entries(EI.MS).forEach(([id, M]) => {
  if (!EI.rById(id)) { E(id, 'data/missions-*.js has a task for a story that does not exist'); return; }
  if (!M.fix && !M.chat) E(id, 'task without chat: or fix:');
  if (M.tell) {   // the one-minute retelling: short, easy, every line translated
    const n = M.tell.map(o => o.plain).join(' ').split(/\s+/).length; if (M.tell.length < 4 || M.tell.length > 8 || n < 40 || n > 95) E(id, 'retelling: needs 4–8 sentences and 40–95 words, has ' + M.tell.length + ' and ' + n);
    M.tell.forEach(o => { if (!o.vi) E(id, 'retelling: line without Vietnamese: ' + o.plain); else if (o.plain.split(/\s+/).length > 24) E(id, 'retelling: sentence too long: ' + o.plain); else if (!/[.?!…]”?$/.test(o.plain)) E(id, 'retelling: no full stop: ' + o.plain); });
  } else E(id, 'no one-minute retelling (data/tells-<level>.js)');
  if (M.ev && (M.ev.length < 4 || new Set(M.ev).size !== M.ev.length)) E(id, 'ev: needs 4–6 different events');
  if (M.fix) segCheck(id, M.fix, 3);
  if (M.fix && EI.rById(id)) {   // [wrong|right|…]: in most pairs the story itself says the right word more often; the other way round in many = the order is swapped
    const T = ' ' + EI.rById(id).S.map(o => o.plain).join(' ').toLowerCase().replace(/[^a-z0-9 ]/g, ' ') + ' ';
    const cnt = w => { const p = w.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(Boolean).map(x => x.replace(/(ing|ed|es|s|e)$/, '')); return p.length ? Math.min(...p.map(x => T.split(' ' + x).length - 1)) : 0; };
    const sw = M.fix.flat().filter(x => typeof x !== 'string' && cnt(x.w) > cnt(x.r)); if (sw.length > 3) E(id, 'fix: wrong word comes first, right word second; these look swapped: ' + sw.map(x => x.w + '|' + x.r).join(', '));
  }
  if (M.chat) { if (M.chat.turns.length < 2 || !M.chat.end) E(id, 'chat needs 2+ turns and a last message (=)');
    M.chat.turns.forEach((t, i) => { if (t.o.length !== 3 || t.a == null || t.o.some(o => !o[0] || !o[1])) E(id, 'chat turn ' + (i + 1) + ' needs three replies, one with +, each with a reason'); }); }
});
/* ask / num / note (data/tasks-*.js): the answers and numbers come from the story, the models follow their notes and pass the checker */
{
  run('js/check.js'); run('data/forms.js'); let n = 0; const low = s => String(s).toLowerCase().replace(/’/g, "'"), ws = s => low(s).match(/[a-z0-9]+(?:['.,-][a-z0-9]+)*/g) || [];
  const WN = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
  /* numbers written in words: "twenty-four hours", "three thousand", "a hundred", "sixteenth" */
  const U = { ...WN, a: 1, an: 1, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, half: 0.5, dozen: 12 };
  const inWords = T => { const out = new Set(); let v = null, tot = 0; const end = () => { if (v !== null || tot) out.add(String(tot + (v || 0))); v = null; tot = 0; };
    (T.match(/[a-z]+|\d+(?:[.,]\d+)*|\d+:\d+|[^\sa-z\d-]/g) || []).forEach(w => { const o = w.replace(/ieth$/, 'y').replace(/th$/, ''), x = U[w] !== undefined ? U[w] : U[o] !== undefined && o !== w ? U[o] : /^\d/.test(w) ? +w.replace(/,/g, '') : undefined;
      if (w === 'half' && v !== null) { v += 0.5; out.add(String(v)); } else if (w === 'a' && v) { /* two and a half */ } else if (w === 'hundred') v = (v || 1) * 100; else if (w === 'thousand' || w === 'million') { const m = w === 'million' ? 1e6 : 1e3; tot += (v || 1) * m; v = null; out.add(String(tot)); } else if (w === 'and' && (tot || v)) { /* a hundred and ten */ } else if (x !== undefined) { if (v !== null && !(v % 100 === 0 && v) && !(v % 10 === 0 && v % 100 >= 20 && x < 10)) end(); v = (v || 0) + x; out.add(String(x)); } else end(); }); end(); return out; };
  Object.entries(EI.MS).forEach(([id, M]) => {
    const r = EI.rById(id); if (!r) return; const T = low(r.S.map(o => o.plain).join(' ') + ' ' + r.fact.card + ' ' + r.fact.bonus + ' ' + r.title), W = new Set(ws(T)), IW = inWords(T), has = x => W.has(x) || IW.has(x.replace(/,/g, '')) || (WN[x] && W.has(String(WN[x]))) || Object.keys(WN).some(k => String(WN[k]) === x && W.has(k)), nums = (s, at) => (low(s).match(/\d+(?:[.,]\d+)*/g) || []).forEach(x => { if (!has(x) && !T.includes(x)) Wn(id, at + ': the number ' + x + ' is not in the story'); });
    if (M.ask) { n++; if (M.ask.qs.length < 3) E(id, 'ask: needs 3 questions'); M.ask.qs.forEach(q => { if (!/\?$/.test(q.q || '') || !q.a || !q.x.length) E(id, 'q: must be  question? | answer | one or two extra words'); else { nums(q.q + ' ' + q.a, 'ask'); const L = ws(q.q); q.x.forEach(x => { if (L.includes(low(x))) E(id, 'ask: the extra word is also in the question: ' + x); }); if (L.length < 4 || L.length > 12) Wn(id, 'ask: a question of ' + L.length + ' words'); EI.check(q.q + ' ' + q.a).forEach(x => Wn(id, 'ask: checker: ' + (q.q + ' ' + q.a).slice(x.i, x.i + x.n) + ' -> ' + x.fix)); } }); }
    if (M.num) { n++; if (M.num.length < 4 || M.num.length > 6) E(id, 'num: needs 4 to 6 pairs'); if (new Set(M.num.map(x => x[1])).size !== M.num.length || new Set(M.num.map(x => x[0])).size !== M.num.length) E(id, 'num: two are the same'); M.num.forEach(x => { if (!x[0] || !x[1]) E(id, 'num: must be  number = meaning'); nums(x[0], 'num'); if (!/\d/.test(x[0]) && !ws(x[0]).every(has)) Wn(id, 'num: not in the story: ' + x[0]); }); }
    if (M.note) { n++; if (M.note.ls.length !== 3) E(id, 'note: needs 3 lines'); M.note.ls.forEach(l => { if (!l.m.length || l.n.length < 3) { E(id, 'n: must be  note · note · note = Model sentence.'); return; } l.m.forEach(m => { nums(m, 'note'); const g = EI.noteCheck(m, { n: l.n, m: [m] }); if (g.res !== 'ok') E(id, 'note: the model does not follow its notes or has a mistake: ' + m + ' ' + JSON.stringify([g.miss, g.form, g.xs.map(x => x.fix)])); }); }); }
  });
  console.log('TASKS\n  ' + n + ' tasks: ask, num, note');
}
EI.R.forEach(r => { if (!EI.MS[r.id]) E(r.id, 'no practice task: add a block to data/missions-<level>.js (CONTENT_GUIDE.md 4b)'); });
/* ---------- story map: data/places.js — every story outside Career in exactly one place ---------- */
{
  const at = {};
  for (const p of EI.PL) {
    if (p.la != null && !(p.la >= -90 && p.la <= 90 && p.lo >= -180 && p.lo <= 180)) E('place ' + p.name, 'wrong latitude or longitude');
    for (const id of p.ids) { if (!EI.rById(id)) E('place ' + p.name, 'unknown reading ' + id); if (at[id]) E(id, 'is in two places: ' + at[id] + ', ' + p.name); at[id] = p.name; }
  }
  EI.R.filter(r => !at[r.id]).forEach(r => E(r.id, 'has no place on the story map (add it to data/places.js)'));
  console.log('MAP\n  ' + EI.PL.length + ' places');
}

EI.SO.forEach(x => (x.pairs ? x.pairs.split(' ') : []).forEach(p => p.split('/').forEach(w => { if (!EI.byHw(w)) E('sound ' + x.id, 'word of a pair is not in the word list: ' + w); })));
/* ---------- picture dictionary: data/themes.js ---------- */
{
  const at = {}; EI.TH.forEach(t => t.ws.forEach(w => { if (!EI.W[w]) E('theme ' + t.id, 'unknown word ' + w); if (at[w]) E('theme ' + t.id, w + ' is also in ' + at[w]); at[w] = t.id; }));
  console.log('THEMES\n  ' + EI.TH.length + ' themes, ' + Object.keys(at).length + ' words');
}

/* ---------- other orders: data/orders.js — the sentence is really asked, and every other order has exactly the same words ---------- */
{ const asked = new Set([...EI.R.flatMap(r => r.practice || []), ...EI.G.flatMap(g => g.q || [])].filter(it => it.t === 'order').map(it => EI.plainW(it.a))), bag = s => s.split(' ').sort().join(' ');
  for (const k in EI.ORD) { if (!asked.has(k)) E('orders.js', 'no question asks for: ' + k); EI.ORD[k].forEach(v => { if (bag(v) !== bag(k)) E('orders.js', 'not the same words: ' + v); if (v === k) E('orders.js', 'the same order: ' + v); }); } }

/* ---------- story trails: data/trails.js ---------- */
{ const seen = {}; EI.T.forEach(t => {
  const w = 'trail ' + t.id;
  if (!t.title || !t.q || !t.qvi || !t.intro || !t.model) E(w, 'needs title, question, Vietnamese question, "=" introduction and "!" model answer');
  if (t.S.length < 6 || t.S.length > 9) E(w, 'needs 6–9 stories, has ' + t.S.length);
  if (t.start.length < 3) E(w, 'needs three sentence starters');
  const n = t.model.split(/\s+/).length; if (n < 45 || n > 95) E(w, 'model answer has ' + n + ' words (45–95)');
  let last = 0; t.S.forEach(([id, hook]) => {
    const r = EI.rById(id); if (!r) { E(w, 'no such story: ' + id); return; }
    if (seen[id]) E(w, id + ' is already on the trail ' + seen[id]); seen[id] = t.id;
    if (!hook) E(w, id + ' has no line about why it is on the trail'); else if (hook.length > 95) E(w, id + ': line too long (' + hook.length + ')');
    const l = ['A2', 'B1', 'B2'].indexOf(r.level); if (l < last) E(w, id + ': stories go from easier to harder levels'); last = l;
  });
}); }
Object.entries(EI.EM).forEach(([g, es]) => { if (es.length < 3) E(g, 'fewer than three emails in data/emails*.js'); es.forEach((m, i) => { const n = m.ps.flat().filter(x => x.w).length; if (n < 2 || n > 5) E(g, 'email ' + (i + 1) + ' has ' + n + ' mistakes (2–5)'); }); if (!EI.gById(g)) E(g, 'data/emails.js: no such grammar lesson'); es.forEach((m, i) => { if (!m.who || !m.subj) E(g, 'email ' + (i + 1) + ' needs "@ sender | subject"'); segCheck(g + ' email ' + (i + 1), m.ps, 3); }); });
console.log('TASKS  ' + Object.keys(EI.MS).length + ' of ' + EI.R.length + ' stories, emails for ' + Object.keys(EI.EM).length + ' of ' + EI.G.length + ' grammar points');

/* ---------- words ---------- */
console.log('WORDS');
const W = EI.W, wl = Object.values(W);
Object.keys(EI.XV).filter(k => !W[k]).forEach(k => E(k, 'data/ex-vi-*.js has a translation for a word that does not exist'));
const picFiles = new Set(fs.readdirSync(path.join(__dirname, '../img/w')).filter(f => f.endsWith('.svg')).map(f => f.slice(0, -4))), picUsed = new Set();
Object.keys(EI.PIC).filter(k => !W[k]).forEach(k => E(k, 'data/pics.js has a picture for a word that does not exist'));
for (const e of wl) {
  if (!EI.PIC[e.w]) E(e.w, 'missing picture: add it to data/pics.js');
  else EI.PIC[e.w].split('|').forEach(t => { if (t[0] === '"') return; const f = t.replace(/^[+~-]/, ''); picUsed.add(f); if (!picFiles.has(f)) E(e.w, 'picture piece not found: img/w/' + f + '.svg'); });
  for (const k of ['pos', 'ipa', 'def', 'ex', 'vi']) if (!e[k]) E(e.w, 'missing field ' + k);
  if (!/^\/.+\/$/.test(e.ipa)) E(e.w, 'IPA must be written between slashes: ' + e.ipa);
  if (!/\{[^}]+\}/.test(e.ex)) E(e.w, 'example must mark the word with {…}');
  if (!e.exVi) E(e.w, 'missing Vietnamese translation of the example: add it to data/ex-vi-' + e.level.toLowerCase() + '.js');
  if (new RegExp('\\b' + e.hw + '\\b', 'i').test(e.def)) Wn(e.w, 'definition uses the word itself');
  const ro = (IRR[e.hw] && REF[IRR[e.hw]] && !(REF[e.hw] || {})[e.pos.split(',')[0].trim()] ? REF[IRR[e.hw]] : REF[e.hw] || REF[IRR[e.hw]]), poss = e.pos.split(',').map(x => x.trim());
  if (e.job) { /* job words: no CEFR level to compare */ }
  else if (!ro) Wn(e.w, 'not found in the CEFR reference list');
  else if (!poss.some(p => ro[p] === e.level)) Wn(e.w, 'level in data is ' + e.level + ' (' + e.pos + ') but the reference list says ' + JSON.stringify(ro));
  const hard = e.def.replace(/\b[A-Z][a-z]+/g, (m, i) => i ? '' : m).toLowerCase().match(/[a-z]+/g).filter(x => { const l = levelOf(x); return !l || RANK[l] > RANK[e.level]; });
  if (hard.length && !e.job) Wn(e.w, 'definition has words above ' + e.level + ': ' + [...new Set(hard)].join(', '));
  if (!e.rids.length) Wn(e.w, 'is not a marked target in any reading');
}
console.log('  ' + wl.length + ' words checked');

/* ---------- grammar ---------- */
console.log('GRAMMAR');
for (const g of EI.G) {
  for (const k of ['title', 'vi', 'use', 'forms', 'ex', 'errors', 'q']) if (!g[k] || !g[k].length) E(g.id, 'missing ' + k);
  (g.ex || []).forEach(x => { if (x[2]) { const r = EI.rById(x[2]); if (!r) E(g.id, 'example points to unknown reading ' + x[2]); else if (!r.S.some(o => o.plain.toLowerCase().includes(x[0].toLowerCase().replace(/[.?!]$/, '')))) E(g.id, 'example is not from a sentence of ' + x[2] + ': ' + x[0]); } });
  (g.q || []).forEach((it, i) => checkItem(g.id + ' q' + (i + 1), it, null, true));
}
console.log('  ' + EI.G.length + ' lessons: ' + EI.G.map(g => g.q.length).join(', ') + ' practice items');

/* ---------- readings ---------- */
function checkItem(where, it, r, grammar) {
  if (!['mc', 'gap', 'order', 'error', 'match', 'dict', 'write'].includes(it.t)) return E(where, 'unknown type ' + it.t);
  if (it.t === 'mc') {
    if (!(it.a >= 0 && it.a < it.o.length)) E(where, 'answer index out of range');
    // every option explains itself: the right one starts with “Đúng”, a wrong one says why it is wrong (CONTENT_GUIDE §4)
    if (!it.o.every(o => Array.isArray(o) && o[1] && String(o[1]).trim())) E(where, 'every option needs an explanation: [text, explanation]');
    else {
      if (it.a >= 0 && it.a < it.o.length && !/^Đúng/.test(it.o[it.a][1])) E(where, 'the right option’s explanation must start with “Đúng”');
      it.o.forEach((o, j) => { if (j !== it.a && /^Đúng/.test(o[1])) E(where, 'option ' + j + ' is wrong but its explanation starts with “Đúng”'); });
    }
    if (new Set(it.o.map(o => (Array.isArray(o) ? o[0] : o).trim().toLowerCase())).size !== it.o.length) E(where, 'two options have the same text');
  }
  if (it.t === 'gap' && !/_{3,}/.test(it.q)) E(where, 'gap question has no blank');
  if (it.t === 'error') { const n = it.q.split(' ').filter(w => w.replace(/[^\p{L}']/gu, '').toLowerCase() === it.wrong.toLowerCase()).length; if (n !== 1 && !it.head2) E(where, 'wrong word "' + it.wrong + '" must appear exactly once (found ' + n + ')'); if (n < 1) E(where, 'wrong word not in sentence'); }
  if (it.t === 'match' && new Set(it.pairs.map(p => p[1])).size !== it.pairs.length) E(where, 'match meanings must be different');
  if (r) {
    if (!it.k) E(where, 'needs a point key k (c:… / w:… / g:…)');
    if (it.ref && !r.S.some(o => o.plain.includes(it.ref))) E(where, 'ref not found in the text: ' + it.ref);
    if (it.k && it.k.startsWith('g:') && !EI.gById(it.k.slice(2))) E(where, 'unknown grammar id ' + it.k);
    if (!it.why && it.t !== 'write') Wn(where, 'no explanation (why)');
    if (it.t === 'mc' && !/^[gw]:/.test(it.k) && it.o.length > 2) { const L = it.o.map(o => o[0].length), mx = Math.max(...L.filter((x, j) => j !== it.a)); if (L[it.a] > 1.4 * mx && L[it.a] > 22) Wn(where, 'the right answer is much longer than the others (' + L[it.a] + ' and ' + mx + ' letters), so it can be guessed'); }
    if (/[{}]/.test([it.q, it.a, it.ref, ...(it.o || []).map(o => o[0])].join(' '))) E(where, 'a word mark {…} is left in a question or an option');
    if (it.t === 'dict' && !r.S.some(o => o.plain.toLowerCase().includes(it.a.toLowerCase().replace(/[.?!]$/, '')))) E(where, 'dictation text is not taken from the story');
  }
}
console.log('READINGS');
const rows = [];
for (const r of EI.R) {
  if (only && r.id !== only) continue;
  console.log(' ' + r.id + '  ' + r.title);
  const [lo0, hi] = r.job ? JOB : (r.pass === 3 && LEN3[r.level]) || LEN[r.level], lo = r.job ? lo0 : r.pass === 2 ? { A2: 590, B1: 650, B2: 700 }[r.level] || lo0 : lo0;   // Pass 2 may be shorter since v0.46
  if (r.wc < lo || r.wc > hi) Wn(r.id, 'length ' + r.wc + ' words, guide for ' + r.level + ' is ' + lo + '–' + hi);
  if (!r.sources || !r.sources.length) E(r.id, 'needs at least one source');
  if (!r.verified) E(r.id, 'missing verified date');
  for (const k of ['predict', 'write', 'fact', 'practice', 'gloss', 'grammar', 'practiceNote']) if (!r[k]) E(r.id, 'missing ' + k);
  // coverage
  const occ = {}, sents = {};
  let tgTok = 0; const above = {}, unknown = {}; let aboveN = 0, wordsN = 0; const glossCount = {};
  r.S.forEach(o => {
    { const n = o.plain.split(/\s+/).filter(w => /[\p{L}\d]/u.test(w)).length, mx = { A2: 24, B1: 33 }[r.level]; if (mx && n > mx && !r.job) Wn(r.id, 'a sentence of ' + n + ' words is too long for ' + r.level + ' (at most ' + mx + '): ' + o.plain.slice(0, 60) + '…'); }
    if (!o.vi) E(r.id, 'sentence without Vietnamese: ' + o.plain);
    if (o.vi && /[{}|]/.test(o.vi)) E(r.id, 'mark-up left in the Vietnamese: ' + o.vi);
    if (o.vi) { const V = (o.vi.match(/\d[\d.,]*\d|\d/g) || []).map(v => +v.replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')), yr = n => /^\d{2}00$/.test(n) && o.plain.includes(n + 's'), miss = (o.plain.match(/\d[\d,.]*\d|\d/g) || []).map(n => n.replace(/,/g, '')).filter(n => +n > 12 && !yr(n) && !V.includes(+n)); if (miss.length && !/mươi|mười|trăm|nghìn|ngàn/.test(o.vi)) Wn(r.id, 'number missing in the Vietnamese (' + miss.join(', ') + '): ' + o.plain); }
    o.tk.forEach((t, j) => {
      if (!t.w) return; wordsN++;
      if (t.tg) {
        if (!t.lem || !W[t.lem]) return E(r.id, 'marked word {' + t.t + '} has no entry in the word list');
        if (t.t.includes('~')) E(r.id, 'mark {' + t.t + '}: write {word=key}, the page would show the ~');
        occ[t.lem] = (occ[t.lem] || 0) + 1; (sents[t.lem] = sents[t.lem] || new Set()).add(o.i);
        if (r.targets.includes(t.lem)) tgTok++;
        return;
      }
      const cap = /^\p{Lu}/u.test(t.t), first = !o.tk.slice(0, j).some(x => x.w);
      if (cap && !first) return;                                  // proper noun
      const key = t.t.toLowerCase();
      if (r.gloss[key] || r.gloss[key.replace(/(es|s|ed|d|ing)$/, '')]) { above[key] = 1; aboveN++; glossCount[key] = (glossCount[key] || 0) + 1; return; }   // above level, but glossed
      const l = levelOf(t.t);
      if (!l) { if (!(cap && first)) { unknown[key] = 1; aboveN++; } } else if (RANK[l] > RANK[r.level]) { above[key + ' (' + l + ', no gloss)'] = 1; aboveN++; }
      const lem = EI.lemma(t.t); if (lem && W[lem] && r.targets.includes(lem)) Wn(r.id, 'target "' + lem + '" appears unmarked in: ' + o.plain);
    });
  });
  for (const w of r.targets) {
    if (!W[w]) { E(r.id, 'target ' + w + ' is not in the word list'); continue; }
    if (!occ[w]) E(r.id, 'target "' + w + '" never appears (marked) in the text');
    else if (sents[w].size < 2) Wn(r.id, 'target "' + w + '" appears in only one sentence');
  }
  const dup = r.targets.filter((w, i) => r.targets.indexOf(w) !== i); if (dup.length) E(r.id, 'duplicate targets: ' + dup);
  EI.R.filter(x => x !== r && x.level === r.level && x.pass === r.pass).forEach(x => { const sh = x.targets.filter(w => r.targets.includes(w)); if (sh.length && x.id < r.id) E(r.id, 'targets also used in ' + x.id + ': ' + sh); });
  if (!EI.TOPICS[r.topic]) E(r.id, 'topic not in EI.TOPICS: ' + r.topic);
  (r.grammar || []).forEach(([gid, ph]) => { if (!EI.gById(gid)) E(r.id, 'grammar id not found: ' + gid); if (!r.S.some(o => o.plain.toLowerCase().includes(ph.toLowerCase()))) E(r.id, 'grammar phrase not in text: ' + ph); });
  r.practice.forEach((it, i) => checkItem(r.id + ' practice ' + (i + 1), it, r));
  (r.extra || []).forEach((it, i) => checkItem(r.id + ' extra ' + (i + 1), it, r));
  const Q = EI.practiceQueue(r), secOf = x => x[0] === 'z' ? 'w' : x[0] === 'g' ? 'g' : EI.sec(x[0] === 'p' ? r.practice[+x.slice(1)] : r.extra[+x.slice(1)]);
  const parts = { c: 0, w: 0, g: 0 }; Q.forEach(x => parts[secOf(x)]++);
  const nC = [...r.practice, ...(r.extra || [])].filter(it => EI.sec(it) === 'c').length;   // written items; the app picks 5 of them (v0.10.5)
  if (nC < 6) Wn(r.id, 'only ' + nC + ' comprehension items written (aim for 6 or more)');
  if (parts.g < 3) Wn(r.id, 'only ' + parts.g + ' grammar items on the main point (aim for 3 or more)');
  if (Object.keys(unknown).length) Wn(r.id, 'words not in the reference list and not glossed: ' + Object.keys(unknown).join(', '));
  const dens = tgTok / r.wc * 100, ab = aboveN / wordsN * 100;
  // topic words = glossed words that the story is about (used 3+ times); the rest are incidental
  const topicN = Object.values(glossCount).filter(n => n >= 3).reduce((a, b) => a + b, 0), inc = (aboveN - topicN) / wordsN * 100;
  if (inc > 5 && !r.job) Wn(r.id, 'incidental above-level words are ' + inc.toFixed(1) + '% of the text (guide: under 5%)');
  if (only) console.log('  topic words (glossed, 3+ uses): ' + Object.keys(glossCount).filter(k => glossCount[k] >= 3).map(k => k + '×' + glossCount[k]).join(', '));
  rows.push([r.id, r.wc, r.targets.length, (r.targets.length / r.wc * 100).toFixed(1) + '%', dens.toFixed(1) + '%', r.targets.filter(w => occ[w] && sents[w].size >= 2).length + '/' + r.targets.length, ab.toFixed(1) + '%', inc.toFixed(1) + '%', Q.length + ' (' + parts.c + '/' + parts.w + '/' + parts.g + ')', r.est + ' min']);
  if (only) console.log('  above level (glossed unless noted): ' + Object.keys(above).join(', '));
}
EI.FR.forEach(g => g.ls.forEach(f => { if (!f.re.test(f.ex)) E('frame ' + f.f, 'its own example does not match the pattern'); const n = EI.R.reduce((n, r) => n + r.S.filter(o => f.re.test(o.plain)).length, 0); if (n < 5) E('frame ' + f.f, 'only ' + n + ' sentences of the stories'); }));
// answers that give themselves away (v0.72): over a level, True and False must be mixed, and the right guess before a story must not usually be the longest line
if (!only) ['A2', 'B1', 'B2'].forEach(l => {
  const rs = EI.R.filter(r => r.level === l), tx = o => Array.isArray(o) ? o[0] : o;
  [1, 2, 3].forEach(p => { const q = rs.filter(r => r.pass === p).flatMap(r => [...r.practice, ...(r.extra || [])]).filter(i => i.t === 'mc' && i.o.length === 2 && i.o.some(o => tx(o) === 'True')), t = q.filter(i => tx(i.o[i.a]) === 'True').length / (q.length || 1);
    if (q.length > 9 && (t < .35 || t > .65)) Wn(l + ' pass ' + p, 'true-or-false questions: ' + Math.round(t * 100) + '% are True (keep it between 35% and 65%)'); });
  const g = rs.filter(r => { const n = r.predict.o.map(o => tx(o).length); return n[r.predict.a || 0] === Math.max(...n); }).length / (rs.length || 1);
  if (g > .5) Wn(l, 'the right guess before the story is the longest option in ' + Math.round(g * 100) + '% of the stories (keep it under 50%)');
});
// word roots (v1.17–v1.21): no word stands twice, every word is explained, has a sentence and a picture; the pieces give the word; every prefix is known
if (!only) {
  const seen = {}, st = s => String(s || '').replace(/[-()]/g, ''), full = (id, w, x) => { if (!x.ipa || !x.vi || !x.en || !x.evi) E(id, w + ': sound, meaning, sentence or translation is missing'); else if (!new RegExp('\\b' + w.slice(0, Math.max(3, w.length - 1)), 'i').test(x.en)) E(id, w + ' is not in its sentence'); };
  EI.RPX.forEach(x => { if (!x.known.includes(': ') || !x.vi) E('prefix ' + x.id, 'meaning or known word is missing'); if (!picFiles.has(x.pic)) E('prefix ' + x.id, 'picture not found: ' + x.pic); });
  const inW = {}; Object.values(EI.W).forEach(e => (inW[e.hw] = inW[e.hw] || []).push(e));
  Object.keys(EI.PP).forEach(k => { if (!picFiles.has(EI.PP[k])) E('word parts', 'picture of “' + k + '” not found: ' + EI.PP[k]); });
  EI.RT.filter(g => g.en).forEach(g => { const id = 'parts ' + g.id; if (!EI.RTP.some(p => p.n === g.part) || !g.vi || !g.gpic || !(g.sm ? /^s-/ : /^e-/).test(g.id)) E(id, 'part, meaning or picture is missing');
    g.gpic.split(' ').forEach(q => { const m = q.match(/^([a-z0-9-]+)@/); if (m && !picFiles.has(m[1])) E(id, 'picture not found: ' + m[1]); });
    g.rows.forEach(r => { if (seen[r.w]) E(id, r.w + ' stands twice (also in ' + seen[r.w] + ')'); seen[r.w] = g.id; const es = inW[r.w]; if (!es) E(id, r.w + ' is not in the word lists'); else if (!es.some(e => e.sents.length)) E(id, r.w + ' stands in no story'); else if (!es.some(e => EI.PIC[e.w])) E(id, r.w + ' has no picture');
      if (g.sm && (r.src.length < 6 || r.ps.filter(p => p[2]).length !== 1 || r.ps.some(p => !p[2] && !p[1] && !/^-/.test(p[0])))) E(id, r.w + ': no origin, or not exactly one root with a star'); if (r.ps.length < (g.sm ? 1 : 2) || !r.lit[0] || /undefined/.test(r.lit.join())) E(id, r.w + ': pieces or meaning missing'); r.ps.forEach(p => { if (!p[1] && !g.vi) E(id, r.w + ': ' + p[0] + ' has no meaning'); });
      const a = st(r.ps.map(p => p[0]).join('')), b = r.w.replace(/[^a-z]/g, ''); let k = 0; const left = a.split(''); for (const c of b) { const i = left.indexOf(c); if (i >= 0) { left.splice(i, 1); k++; } } if (k < b.length - 4) E(id, r.w + ': the pieces give “' + a + '”'); }); });
  EI.RT.filter(g => !g.en).forEach(g => {
    const id = 'root ' + g.id; if (!(EI.rootPics || {})[g.id] && !g.gpic) E(id, 'no picture (last cell of its line, or data/rootpics.js)'); (g.gpic || '').split(' ').forEach(q => { const m = q.match(/^([a-z0-9-]+)@/); if (m && !picFiles.has(m[1])) E(id, 'picture not found: ' + m[1]); }); if (!EI.RTP.some(p => p.n === g.part)) E(id, 'part ' + g.part + ' does not exist'); if (!g.vi || !g.latin || !g.cap || !g.note) E(id, 'meaning, Latin word, caption or note is missing');
    g.rows.forEach(r => { if (r.lit.length < 2 && r.w !== 'close') E(id, r.w + ': literal meaning → today’s meaning is missing'); if (!r.how) E(id, r.w + ': no explanation'); if (!/^[A-Za-z0-9.() ]+/.test(r.src) || r.src.length < 12) E(id, r.w + ': no source line (~)'); if (!r.pic) E(id, r.w + ': no picture');
      r.pic.split(' ').forEach(q => { const m = q.match(/^([a-z0-9-]+)@(-?[\d.]+,){2}[\d.]+(,r-?\d+)?(<-?[\d.]+,-?[\d.]+)?$/); if (m) { if (!picFiles.has(m[1])) E(id, r.w + ': picture piece not found: ' + m[1]); } else if (!/^(_|[~|[>"-].+)$/.test(q)) E(id, r.w + ': unknown sign ' + q); });
      if (r.ps.length > 1 && r.ps.filter(p => !p[1] && !/^-|-$/.test(p[0])).length !== 1) E(id, r.w + ': the pieces must hold the root exactly once'); r.ps.forEach(p => { if (/-$/.test(p[0]) && !EI.rootPre(p)) E(id, r.w + ': unknown prefix ' + p[0]); });
      const glue = r.ps.map(p => st(p[0])).join(''); if (glue !== r.w && r.ps.map(p => st(p[0].replace(/\([a-z]\)/, ''))).join('') !== r.w) E(id, r.w + ': the pieces give “' + glue + '”');
      if (r.x) full(id, r.w, r.x);
      [[r.w, r.x], ...r.ds.map(d => [d.w, d.x])].forEach(([w, x]) => { if (seen[w]) E(id, w + ' stands twice (also in ' + seen[w] + ')'); seen[w] = g.id; const es = Object.values(EI.W).filter(e => e.hw === w); if (x) { if (es.length) E(id, w + ' is in the word lists: use a plain line'); full(id, w, x); if (x.pic && !picFiles.has(x.pic)) E(id, w + ': picture not found: ' + x.pic); } else if (!es.length) E(id, w + ' is not in the word lists'); else if (!es.some(e => e.sents.length)) E(id, w + ' stands in no story'); }); });
  });
}
// films drawn in the page (v1.00): the sentences they speak must still be the sentences of the story
if (!only) (EI.FILMS || []).forEach(id => {
  const r = EI.rById(id), f = 'data/films/' + id + '.js'; if (!r || !fs.existsSync(path.join(root, f))) { E(id, 'EI.FILMS names it, but the story or ' + f + ' is missing'); return; }
  let D = null; ctx.Path2D = class {}; EI.film = { add: (i, make) => { if (i === id) D = EI.filmRows(make(new Proxy({}, { get: () => () => 0 }))); } }; run(f); delete EI.film;
  if (!D) { E(id, f + ' does not add a film for this story'); return; }
  if ((EI.FSAY || {})[id] !== D.say.map(x => x[0]).join(' ')) E(id, 'EI.FSAY is out of date: run node tools/film-index.js');
  D.say.forEach(([i, , t]) => { if (!r.S[i] || !r.S[i].plain.startsWith(t)) E(id, 'film: sentence ' + i + ' does not begin with “' + t + '”'); });
  const at = D.say.map(x => x[0]); if (EI.fullFilm(id) !== (at.length === r.S.length)) E(id, 'film: it stops before the last sentence of the story'); if (at.some((x, i) => D.more && i && x <= at[i - 1])) E(id, 'film: a sentence stands twice'); D.scenes.forEach(([n, a, b]) => { if (!D.draw[n] || (a != null && !(at.includes(a) && at.includes(b)))) E(id, 'film: scene ' + n + ' has no picture or names a sentence the film does not speak'); });
});
console.log('\n id          words  targets  new/words  target-tokens  in≥2 sent.  above-level  (incidental)  test items (c/w/g)  lesson');
rows.forEach(x => console.log(' ' + x[0].padEnd(11) + String(x[1]).padStart(6) + String(x[2]).padStart(9) + x[3].padStart(11) + x[4].padStart(15) + x[5].padStart(12) + x[6].padStart(13) + x[7].padStart(14) + String(x[8]).padStart(20) + x[9].padStart(9)));
console.log('\n' + errors + ' error(s), ' + warns + ' warning(s)');
process.exit(errors ? 1 : 0);
