/* English Improve — core: data registry, storage, spaced repetition, audio. No UI here. */
(function () {
'use strict';
const EI = window.EI = { W: {}, R: [], G: [], files: [], meta: {}, XV: {}, PIC: {}, MS: {}, EM: {} };
// version: v0.<roadmap stage>.<small fix> — see ROADMAP.md (stage 1 = A2 Pass 1)
EI.VERSION = 'v1.26';

/* ---------- data registry (data files call these) ---------- */
// Word table: one word per line, fields separated by "|":
// word | pos | ipa (US) | English definition | example with {word} marked | collocations; separated; by ; | Vietnamese | difficulty 1-3 | note (vi) | family
// A second sense of a word that already has an entry (or of an A1 word) uses a sense key: “award~v”, “that~adv”.
// The key is used for marking ({awarded=award~v}), progress and targets; the headword shown to the learner is the part before “~”.
EI.hw = w => String(w).split('~')[0];
// What is worked out from the rest is only worked out when it is asked for (v0.22): the example sentence in pieces, and the stories the word is in.
const once = (o, k, v) => { Object.defineProperty(o, k, { value: v, writable: true, enumerable: true, configurable: true }); return v; };
const lazy = (proto, k, f) => Object.defineProperty(proto, k, { configurable: true, get() { return once(this, k, f(this)); } });
const WORD = {};
lazy(WORD, 'exTk', e => EI.toks(e.ex || ''));
lazy(WORD, 'exPlain', e => e.exTk.map(t => t.t).join(''));
lazy(WORD, 'exSurf', e => (e.exTk.find(t => t.tg) || { t: e.hw }).t);
lazy(WORD, 'exCloze', e => clozeOf(e.exTk));
lazy(WORD, 'exVi', e => EI.XV[e.w] || '');
lazy(WORD, 'sents', e => (links(), EI._sx[e.w] || []));
lazy(WORD, 'rids', e => [...new Set(e.sents.map(x => x.rid))]);
let linked = false;
const links = () => {   // word -> the sentences it is a target word in, in story order
  if (linked) return; linked = true; EI._sx = {};
  const put = (w, x) => (EI._sx[w] = EI._sx[w] || []).push(x);
  for (const r of EI.R) if (r.sx) r.sx.split(';').forEach(t => { if (t) { const [w, si, surf] = t.split(':'); if (EI.W[w]) put(w, { rid: r.id, si: +si, surf }); } });
    else r.S.forEach(o => o.tk.forEach(t => { if (t.tg && t.lem && EI.W[t.lem]) put(t.lem, { rid: r.id, si: o.i, surf: t.t }); }));
};
EI.words = (level, table, meta) => {
  const job = /\+job$/.test(level); level = level.replace('+job', '');   // words of the work stories: they have the level of their story, whatever the CEFR list says
  table.split('\n').forEach(line => {
    line = line.trim();
    if (!line || line[0] === '#') return;
    const [w, pos, ipa, def, ex, col, vi, diff, note, fam] = line.split('|').map(x => x.trim());
    EI.W[w] = Object.assign(Object.create(WORD), { w, hw: EI.hw(w), pos, ipa, def, ex, vi, level, diff: +diff || 2, note: note || '', fam: fam || '', job: job ? 1 : 0,
      col: col ? col.split(';').map(x => x.trim()).filter(Boolean) : [] });
  });
  if (meta) EI.meta[level] = meta;
};
EI.senses = t => t.trim().split('\n').forEach(l => { const [w, p, vi, def] = l.split('|').map(x => x.trim()), e = EI.W[w]; if (!e) throw new Error('data/senses.js: no word ' + w); if (p !== '-' && !e.pos.split(',').map(x => x.trim()).includes(p)) e.pos += ', ' + p; e.vi += '; ' + vi; e.def += '; ' + (p === '-' ? 'also ' : '') + def; });
// Vietnamese translation of each word's example sentence: data/ex-vi-*.js call EI.exVi({ 'word key': 'câu dịch', … }).
EI.exVi = map => Object.assign(EI.XV, map);
// A small picture for every word: data/pics.js calls EI.pics(version, { 'word key': 'piece|piece' }); the pieces are files in img/w/.
EI.pics = (v, map) => { EI.picV = v; Object.assign(EI.PIC, map); };
/* Practice tasks, written as plain text (CONTENT_GUIDE.md section 4b).
   EI.missions: one block per story, '# <reading id>', with  ev: a / b / c / d / e   (five events in order)
     chat: Name, then '> message', '+ best reply | why', '- other reply | why', '= last message'
     fix: a short retelling with mistakes written [wrong|right|other|other|why]
     ~ English | Vietnamese   one sentence of the one-minute retelling (data/tells-*.js)
   EI.emails: one block per email, '# <grammar id>', '@ sender | subject', then the text with the same [ … ] mistakes. */
const segs = txt => txt.split(/(\[[^\]]+\])/).filter(Boolean).map(x => { if (x[0] !== '[') return x; const p = x.slice(1, -1).split('|').map(y => y.trim()); return { w: p[0], r: p[1], d: p.slice(2, -1), y: p[p.length - 1] }; });
const blocks = txt => txt.split(/^# /m).slice(1).map(b => { const i = b.indexOf('\n'); return [b.slice(0, i).trim(), b.slice(i + 1).trim().split('\n').map(l => l.trim()).filter(Boolean)]; });
/* Story trails: data/trails.js. One question, seven to nine stories from different levels; the question opens after three stories. */
EI.T = []; EI.TRAIL_OPEN = 3;
EI.trails = txt => blocks(txt).forEach(([hd, ls]) => {
  const [id, title, q, qvi] = hd.split('|').map(x => x.trim()), t = { id, title, q, qvi, intro: '', S: [], start: [], model: '' };
  ls.forEach(l => {
    if (l[0] === '=') t.intro = l.slice(1).trim();
    else if (l[0] === '?') t.start = l.slice(1).split(' ; ').map(x => x.trim());
    else if (l[0] === '!') t.model = l.slice(1).trim();
    else { const [rid, hook] = l.split('|').map(x => x.trim()); t.S.push([rid, hook]); }
  });
  EI.T.push(t);
});
/* Story map: data/places.js (where each story happens) and data/map.js (outline of the land, Miller projection). */
EI.PL = [];
EI.places = txt => txt.trim().split('\n').forEach(l => { const [name, la, lo, ids] = l.split('|').map(x => x.trim()); EI.PL.push({ name, la: la === '' ? null : +la, lo: lo === '' ? null : +lo, ids: ids.split(/\s+/) }); });
EI.map = m => { EI.MAP = m; };
/* Picture dictionary: data/themes.js. The words of the work stories are one more theme. */
/* Lines for work emails: data/phrases.js */
EI.PH = []; EI.phrases = txt => blocks(txt).forEach(([hd, ls]) => { const [title, vi] = hd.split('|').map(x => x.trim()); EI.PH.push({ title, vi, ls: ls.map(l => l.split('|').map(x => x.trim())) }); });
/* Sounds: data/sounds.js */
EI.SO = []; EI.sounds = xs => { EI.SO = xs; };
/* Mix-ups: data/mixups.js; Numbers: data/numbers.js */
const cells = l => l.split('|').map(x => x.trim());
EI.CL = []; EI.callsAdd = txt => blocks(txt).forEach(([hd, ls]) => { const [id, title, who, vi, k] = hd.split(' | '), c = { id, title, who, vi, k, ts: [], end: null };   // ts: turns { en, vi, ask, as: [[en, vi]] }
  ls.forEach(l => { const [en, v] = l.slice(2).split(' | '); if (l[0] === '>') c.ts.push({ en, vi: v, ask: '', as: [] }); else if (l[0] === '?') c.ts[c.ts.length - 1].ask = l.slice(2); else if (l[0] === '+') c.ts[c.ts.length - 1].as.push([en, v]); });
  c.end = c.ts.pop(); EI.CL.push(c); });
EI.FA = []; EI.FV = {}; EI.families = (txt, vi) => {
  txt.trim().split('\n').forEach(l => { const [id, title, ft, end, how, x, y] = l.split(' | ').map(t => t.replace(/\s*\|?$/, '').trim()), [f, t] = (ft || '').split(' '); EI.FA.push({ id, title, from: f || '', to: t || '', re: end && end !== '-' ? new RegExp(end) : null, vi: how, x: x ? [x, y] : null }); });
  vi.split(/;(?! )/).forEach(l => { const i = l.indexOf('='); EI.FV[l.slice(0, i)] = l.slice(i + 1); });
};
EI.RTP = []; EI.RPX = []; EI.RT = []; EI.rootPics = {}; EI.roots = (parts, pre, txt) => {   // word roots (data/roots.js): rows { w, ps: [[piece, meaning]], lit: [literal, …, today], how, src: its origin in the dictionary, pic, x: a word outside the lists, ds: [{ w, why, x }] }
  const ex = (w, c) => ({ w, ipa: c[0], vi: c[1], en: c[2], evi: c[3] });
  EI.RTP = parts.trim().split('\n').map(l => { const [n, title, vi] = cells(l); return { n: +n, title, vi }; });
  EI.RPX = pre.trim().split('\n').map(l => { const [id, sp, vi, known, pic] = cells(l); return { id, sp: sp.split(' '), vi, known, pic: pic.slice(1) }; });
  EI.RT = txt.trim().split(/\n\s*\n/).map(b => { const ls = b.split('\n'), [id, part, root, vi, forms, latin, cap] = cells(ls[0].slice(2)), gpic = ls[0].split(' | ').slice(7).join(' | '), g = { id, part: +part, root, vi, forms: forms.split(', '), latin, cap, gpic, note: '', qs: [], rows: [], no: [] };
    ls.slice(1).forEach(l => { const k = l.slice(0, 2), t = l.slice(2), r = g.rows[g.rows.length - 1];
      if (k === '! ') g.note = t; else if (k === '? ') g.qs.push(cells(t)); else if (k === 'x ') g.no.push(cells(t)); else if (k === '= ') r.how = t; else if (k === '% ') r.pic = t; else if (k === '~ ') r.src = t;
      else if (k === '@ ') { const c = cells(t); r.x = Object.assign(ex(r.w, c), { k: +c[4] }); } else if (k === '+ ') { const [w, why] = cells(t); r.ds.push({ w, why: why || '' }); }
      else if (k === '* ') { const [w, ipa, v, why, en, evi, pic] = cells(t); r.ds.push({ w, why, x: Object.assign(ex(w, [ipa, v, en, evi]), { pic }) }); }
      else { const [w, ps, lit] = cells(l); g.rows.push({ w, ps: ps.split(' + ').map(x => { const i = x.indexOf(':'); return i < 0 ? [x, ''] : [x.slice(0, i), x.slice(i + 1)]; }), lit: lit.split(' → '), how: '', src: '', pic: '', x: null, ds: [] }); } });
    return g; });
};
// word parts in English (data/parts.js): the same groups and rows as the Latin roots, with en: 1; a piece without a meaning is the part the group is about; pp = pictures of the pieces
EI.PP = {}; EI.wordParts = (pics, txt) => {
  pics.trim().split(/\s+/).forEach(x => { const i = x.indexOf('='); EI.PP[x.slice(0, i)] = x.slice(i + 1); });
  txt.trim().split(/\n\s*\n/).forEach(b => { const ls = b.split('\n'), [id, part, root, vi, pic] = cells(ls[0].slice(2)), g = { en: 1, id, part: +part, root, vi, gpic: pic, forms: [], note: '', qs: [], rows: [], no: [] };
    ls.slice(1).forEach(l => { if (l.startsWith('! ')) { g.note = l.slice(2); return; } const [w, ps, lit, how] = cells(l), li = lit.split(' → ');
      g.rows.push({ w, ps: ps.split(' + ').map(x => { const i = x.indexOf(':'); return i < 0 ? [x.trim(), ''] : [x.slice(0, i).trim(), x.slice(i + 1).trim()]; }), lit: li[0] === li[1] ? [li[1]] : li, how: how || '', src: '', pic: '', x: null, ds: [] }); });
    EI.RT.push(g); });
};
// small Latin and Greek roots (data/smallroots.js): many roots on one page, so every piece has its own meaning and the root is marked with a star (p[2] = 1); every row has its origin
EI.smallRoots = txt => txt.trim().split(/\n\s*\n/).forEach(b => { const ls = b.split('\n'), [id, part, root, vi, pic] = cells(ls[0].slice(2));
  EI.RT.push({ en: 1, sm: 1, id, part: +part, root, vi, gpic: pic, forms: [], note: '', qs: [], no: [], rows: ls.slice(1).map(l => { const [w, ps, lit, how, src] = cells(l), li = lit.split(' → ');
    return { w, ps: ps.split(' + ').map(x => { const i = x.indexOf(':'), k = x[0] === '*' ? 1 : 0; return [(i < 0 ? x : x.slice(0, i)).slice(k).trim(), i < 0 ? '' : x.slice(i + 1).trim(), k]; }), lit: li[0] === li[1] ? [li[1]] : li, how: how || '', src: src || '', pic: '', x: null, ds: [] }; }) }); });
let RTW = null; EI.rootOf = hw => { if (!RTW) { RTW = {}; EI.RT.forEach(g => g.rows.forEach(r => [r.w, ...r.ds.map(d => d.w)].forEach(w => { RTW[w] = { g, r }; }))); } return RTW[String(hw || '').toLowerCase()] || null; };
EI.rootPre = p => { const t = p[0]; if (!/^[a-z]+-$/.test(t)) return null; const xs = EI.RPX.filter(x => (x.id === 'no') === /^không$/.test(p[1]) && x.sp.includes(t)); return xs.find(x => x.vi.includes(p[1])) || xs[0] || null; };   // the prefix behind a piece: "sup-" → sub-
EI.MX = []; EI.mixups = txt => blocks(txt).forEach(([hd, ls]) => { const ws = hd.split(' · '), g = { id: ws.join('-').replace(/[^a-z]+/g, '-'), title: hd, ws, vi: '', items: [], x: null };
  ls.forEach(l => { if (l[0] === '!') g.vi = l.slice(1).trim(); else if (/^x /.test(l)) g.x = cells(l.slice(2)); else { const [f, use, ex, vi, no] = cells(l), fs = f.split(',').map(x => x.trim()); g.items.push({ w: fs[0], fs, use, ex, vi, no: no === '-' }); } }); EI.MX.push(g); });
EI.mixOf = id => EI.MX.find(g => g.id === id); EI.mixFor = hw => EI.MX.filter(g => g.ws.includes(hw));
EI.NU = []; EI.numbers = txt => blocks(txt).forEach(([hd, ls]) => { const [title, vi] = cells(hd), g = { title, vi: vi || '', note: '', ls: [] }; ls.forEach(l => { if (l[0] === '!') g.note = l.slice(1).trim(); else g.ls.push(cells(l)); }); EI.NU.push(g); });
EI.byHw = h => EI.W[h] || Object.values(EI.W).find(e => e.hw === EI.hw(h));   // a word by its headword, whatever its sense key
EI.soundOf = id => EI.SO.find(x => x.id === id);
EI.ipaOf = w => { const e = EI.W[w] || EI.W[EI.lemma(w)]; return e ? e.ipa : ''; };
// syllables and stressed syllable of a phonetic spelling: /ɪnˈspekʃn/ -> [3, 1]
EI.syll = ipa => { const s = ipa.replace(/\(.*?\)/g, ''), V = /(aɪ|aʊ|eɪ|oʊ|ɔɪ|[iɪeæʌɑɔʊuəɜ])ː?|(?<=[tdsʃzʒfkpbnvɡ])[ln](?=[^iɪeæʌɑɔʊuəɜaoː]|$)/g; const n = (s.replace(/[/ˈˌ]/g, '').match(V) || []).length, k = s.indexOf('ˈ'); return [n, k < 0 ? 0 : (s.slice(0, k).replace(/[/ˈˌ]/g, '').match(V) || []).length]; };
EI.TH = [];
EI.themes = txt => { txt.trim().split('\n').forEach(l => { const [id, title, vi, ws] = l.split(' | '); EI.TH.push({ id, title, vi, ws: ws.trim().split(/\s+/) }); }); };
EI.theme = id => id === 'career' ? { id, title: 'Measuring parts', vi: 'nghề đo lường', ws: Object.values(EI.W).filter(e => e.job).map(e => e.w) } : EI.TH.find(t => t.id === id);
EI.placeOf = rid => EI.PL.find(p => p.ids.includes(rid));
EI.xy = p => { const M = EI.MAP, k = M.w / (2 * Math.PI), y = (M.top - 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * p.la * Math.PI / 180))) * k; return [(p.lo + 180) / 360 * M.w, Math.min(M.h - 6, y)]; };
EI.tById = id => EI.T.find(t => t.id === id);
EI.trailOf = rid => EI.T.find(t => t.S.some(x => x[0] === rid));
EI.trailDone = t => t.S.filter(x => EI.lessonDone(x[0])).length;
EI.trailNext = t => { const x = t.S.find(x => !EI.lessonDone(x[0]) && !EI.skipped(x[0])); return x ? EI.rById(x[0]) : null; };
// the trail the learner is following: a story opened from the trail has been finished, and there are stories left
EI.curTrail = () => {
  const L = EI.S.lessons, last = t => Math.max(...t.S.map(x => { const l = L[x[0]] || {}; return l.tr === t.id ? l.doneDay || l.rd || 0 : 0; })), ts = EI.T.filter(t => last(t) > 0 && EI.trailNext(t));
  return ts.sort((a, b) => last(b) - last(a))[0] || null;
};
EI.missions = txt => blocks(txt).forEach(([id, ls]) => {
  const M = EI.MS[id] || (EI.MS[id] = {}); let T = null, fx = null;   // a story can have blocks in two files: missions-a2.js and tasks-a2.js
  ls.forEach(l => {
    const cut = s => s.split('|').map(x => x.trim());
    if (l.startsWith('ask:')) { M.ask = { who: l.slice(4).trim(), qs: [] }; fx = null; }
    else if (l.startsWith('q:')) { const [q, a, x] = cut(l.slice(2)); M.ask.qs.push({ q, a, x: x ? x.split(' ') : [] }); }
    else if (l.startsWith('num:')) { fx = null; M.num = cut(l.slice(4)).map(x => { const i = x.indexOf(' = '); return [x.slice(0, i).trim(), x.slice(i + 3).trim()]; }); }
    else if (l.startsWith('note:')) { M.note = { to: l.slice(5).trim(), ls: [] }; fx = null; }
    else if (l.startsWith('n:')) { const [n, ...m] = l.slice(2).split(' = ').map(x => x.trim()); M.note.ls.push({ n: n.split(' · '), m }); }
    else if (l[0] === '~') { const [en, vi] = cut(l.slice(1)); (M.tell || (M.tell = [])).push({ plain: en, vi }); fx = null; }
    else if (l.startsWith('ev:')) M.ev = l.slice(3).split(' / ').map(x => x.trim());
    else if (l.startsWith('chat:')) M.chat = { who: l.slice(5).trim(), turns: [], end: '' };
    else if (l.startsWith('fix:')) { fx = [l.slice(4).trim()]; M.fix = fx; }
    else if (l[0] === '>') M.chat.turns.push(T = { m: l.slice(1).trim(), o: [] });
    else if (l[0] === '+' || l[0] === '-') { const [t, y] = l.slice(1).split('|').map(x => x.trim()); if (l[0] === '+') T.a = T.o.length; T.o.push([t, y]); }
    else if (l[0] === '=') M.chat.end = l.slice(1).trim();
    else if (fx) fx.push(l);
  });
  if (M.fix && typeof M.fix[0] === 'string') M.fix = M.fix.map(segs);
});
EI.emails = txt => blocks(txt).forEach(([id, ls]) => {   // several emails under one grammar point; each starts with its '@' line
  const E = EI.EM[id] = EI.EM[id] || [];
  ls.forEach(l => { if (l[0] === '@') { const [who, subj] = l.slice(1).split('|').map(x => x.trim()); E.push({ who, subj, ps: [] }); } else E[E.length - 1].ps.push(segs(l)); });
});
EI.reading = r => EI.R.push(r);
/* ---------- stories on the published site (v0.22) ----------
   tools/bundle.js writes a short record of every story (title, question, place in the course, which words are where) into the first file,
   and the text, questions and sources into part files of about 20 stories. The page starts with the short records; a story is opened
   (EI.open) the first time something asks for its text. If its part has not arrived yet, EI.WAIT is thrown and the page tries again
   when it is there. Without the bundle, all stories are complete from the start and none of this happens. */
EI.LIGHT = ['job', 'id', 'level', 'pass', 'n', 'rev', 'told', 'title', 'topic', 'era', 'year', 'region', 'predict', 'targets', 'fact', 'image', 'wc', 'est', 'gs', 'sx'];
EI.HEAVY = ['text', 'gloss', 'grammar', 'practice', 'extra', 'write', 'sources', 'note', 'verified', 'unchecked', 'practiceNote', 'S'];
EI.WAIT = { wait: true }; EI.BODY = {};
const STORY = {};
EI.HEAVY.forEach(k => Object.defineProperty(STORY, k, { configurable: true, get() { EI.open(this); return this[k]; } }));
EI.story = o => EI.R.push(Object.assign(Object.create(STORY), o));
EI.body = (id, f) => { EI.BODY[id] = f; };
EI.has = id => { const r = EI.rById(id); return !!r && (Object.prototype.hasOwnProperty.call(r, 'S') || !!EI.BODY[id]); };
EI.open = r => {
  const f = EI.BODY[r.id]; if (!f) { EI.waitId = r.id; throw EI.WAIT; }
  const b = f(); EI.HEAVY.forEach(k => once(r, k, b[k])); delete EI.BODY[r.id];
  if (b.ms) EI.missions(b.ms); EI.prep(r); return r;
};
EI.ms = r => (r.S, EI.MS[r.id] || {});
/* Basic words without an entry of their own: data/basic.js. Expressions and practice emails for "Read an email": data/mail.js */
EI.BF = {}; EI.basicForms = txt => txt.trim().split(/(?:; |\n)(?=[a-z'-]+=)/).forEach(x => { const i = x.indexOf('='); EI.BF[x.slice(0, i).trim()] = x.slice(i + 1).trim(); });   // the meaning of one form of a word: minutes, lasted
EI.BA = {}; EI.basic = txt => txt.trim().split(/(?:; |\n)(?=[a-z0-9'-]+=)/).forEach(x => { const i = x.indexOf('='); EI.BA[x.slice(0, i).trim()] = x.slice(i + 1).trim(); });
EI.ML = []; EI.mail = txt => blocks(txt).forEach(([hd, ls]) => { const [title, vi] = cells(hd); ls.forEach(l => { const [f, m, note] = cells(l), fs = f.split(/, /).map(x => x.trim()); EI.ML.push({ w: fs[0], fs, vi: m, note: note || '', title, tvi: vi }); }); });
EI.MS2 = []; EI.mailSamples = txt => blocks(txt).forEach(([hd, ls]) => { const [title, vi] = cells(hd), ps = [[]]; ls.forEach(l => { if (l === '-') ps.push([]); else ps[ps.length - 1].push(cells(l)); }); EI.MS2.push({ title, vi, ps }); });
EI.RP = []; EI.mailReplies = txt => blocks(txt).forEach(([hd, ls]) => EI.RP.push({ ks: hd === '*' ? null : hd.split(/, /).map(x => x.trim()), ls: ls.map(cells) }));
// answers that fit a question of an email: the blocks whose words stand in it; an expression counts more than a word, a word near the start more than a later one, and words like "send" least
const RGEN = /^(send|provide|share|submit|missing|file|document|call|can the|think|when|possible|data|update)$/;
EI.replyFor = t => {
  const l = ' ' + String(t).toLowerCase().replace(/[^\p{L}\d'&]+/gu, ' ') + ' ', xs = [];
  EI.RP.forEach(b => { let n = 0; (b.ks || []).forEach(k => { let i = l.indexOf(' ' + k + ' '); if (i < 0) i = l.indexOf(' ' + k + 's '); if (i >= 0) n = Math.max(n, (RGEN.test(k) ? 10 : k.includes(' ') ? 200 : 100) + 50 * (1 - i / l.length)); }); if (n) xs.push([n, b]); });
  xs.sort((a, b) => b[0] - a[0]); if (!xs.length) return EI.RP.find(b => !b.ks).ls;
  return xs[0][1].ls.concat(xs.slice(1).filter(x => x[0] >= 100).slice(0, 1).map(x => x[1].ls[0]));
};
EI.grammar = g => EI.G.push(g);
EI.rById = id => EI.R.find(r => r.id === id);
EI.gById = id => EI.G.find(g => g.id === id);

/* ---------- text parsing ---------- */
EI.lemma = s => {
  s = String(s).toLowerCase().replace(/’/g, "'");
  const W = EI.W;
  if (W[s]) return s;
  const c = [];
  if (/ies$|ied$/.test(s)) c.push(s.slice(0, -3) + 'y');
  if (s.endsWith('s')) c.push(s.slice(0, -1));
  if (/(s|x|z|ch|sh|o)es$/.test(s) && s.length > 4) c.push(s.slice(0, -2));
  const B = EI.BA || {}, end = (q, n) => { if (!q.test(s)) return; const a = s.slice(0, -n); if (B[a + 'e'] && !W[a + 'e'] && !B[a] && !W[a.slice(0, -1)]) return; if (/^[^aeiou]*[aeiou][bdgmnprt]$/.test(a) && W[a + 'e']) c.push(a + 'e'); c.push(a, a + 'e'); if (/([b-df-hj-np-tv-z])\1$/.test(a) && !B[a]) c.push(a.slice(0, -1)); if (/ck$/.test(a)) c.push(a.slice(0, -1)); };   // stopped: stop; but asked is not “as”, added is not “ad”
  end(/ed$/, 2); end(/ing$/, 3);
  return c.find(x => W[x]) || null;
};
// {word} marks a target word used in its target sense; {surface=lemma} for irregular forms.
EI.lem1 = s => { const x = String(s).toLowerCase().replace(/’/g, "'"); return !EI.W[x] && EI.BA[x] ? null : EI.lemma(x); };   // for a word that is not marked in the text
EI.toks = raw => {
  const out = [], re = /\{([^}=]+)(?:=([^}]+))?\}([\p{L}']*)|(\p{L}[\p{L}'’-]*)|(\d[\d,.]*\d|\d)|([^\p{L}\d{]+)/gu;
  let m;
  while ((m = re.exec(raw))) {
    if (m[1]) out.push({ t: m[1] + (m[3] || ''), w: 1, tg: 1, lem: m[2] || EI.lemma(m[1]) });
    else if (m[4]) out.push({ t: m[4], w: 1 });
    else if (m[5]) out.push({ t: m[5], w: 0, n: 1 });
    else out.push({ t: m[6], w: 0 });
  }
  return out;
};
EI.unbrace = s => String(s).replace(/\{([^}=]+)(?:=[^}]+)?\}/g, '$1');
const clozeOf = (tk, w) => { let done = false; return tk.map(t => (!done && t.tg && (!w || t.lem === w)) ? (done = true, '_____') : t.t).join(''); };

// sentences and marked words of one story
EI.prep = r => {
  r.S = []; let wc = 0;
  r.text.forEach((para, p) => para.forEach(([en, vi], s) => {
    const tk = EI.toks(en), o = { i: r.S.length, p, s, vi, tk, plain: tk.map(t => t.t).join('') };
    r.S.push(o); wc += tk.reduce((n, t) => n + (t.w || t.n ? 1 : 0), 0);
  }));
  (r.grammar || []).forEach(([gid, phrase]) => {   // grammar phrases -> mark tokens
    const want = phrase.toLowerCase().split(' ');
    r.S.forEach(o => {
      const ws = o.tk.filter(t => t.w);
      for (let i = 0; i + want.length <= ws.length; i++)
        if (want.every((x, j) => ws[i + j].t.toLowerCase() === x)) want.forEach((x, j) => { ws[i + j].g = gid; });
    });
  });
  [...(r.practice || []), ...(r.extra || [])].forEach(it => { if (it.ref) it.ref = EI.unbrace(it.ref); });
  return wc;
};
EI.index = () => {
  EI.R.sort((a, b) => a.level.localeCompare(b.level) || a.pass - b.pass || a.n - b.n);
  EI.G.sort((a, b) => a.level.localeCompare(b.level) || a.n - b.n);
  if (EI.R.length && EI.R[0].sx != null) return;   // published form: worked out when the site was published
  for (const r of EI.R) {
    r.wc = EI.prep(r); r.gs = [...new Set((r.grammar || []).map(x => x[0]))];
    const q = EI.practiceQueue(r), nz = q.filter(x => x[0] === 'z').length;
    r.est = Math.round((r.targets.length * 8 + r.wc / 85 * 60 + 60 + nz * 50 + (q.length - nz) * 28 + 120) / 60);
  }
};

/* ---------- time ---------- */
EI.today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); };
EI.dayDate = n => new Date(n * 864e5 + new Date().getTimezoneOffset() * 6e4 + 432e5);
EI.fmtDay = n => EI.dayDate(n).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

/* ---------- storage ---------- */
const KEY = 'ei.v1';
EI.TOPICS = { history: 'History', science: 'Science', engineering: 'Engineering & making', nature: 'Nature', body: 'Human body & health', space: 'Space', life: 'Everyday life', work: 'Work & money', travel: 'Places & travel', food: 'Food & cooking', culture: 'Arts & media', sport: 'Sport', language: 'Words & language' };
EI.blank = () => ({
  v: 1, created: EI.today(), lastExport: null, lastKind: null,
  settings: { theme: 'light', paper: 2, fs: 1, cap: 20, replayKey: 'Alt+R', keys: null, seek: 5, voice: '', vsrc: 'ai', rate: 1, hl: true,
    topics: { history: 2, science: 1, engineering: 1, nature: 1, body: 1, space: 1, life: 1, work: 1, travel: 1, food: 1, culture: 1, sport: 1, language: 1 } },
  words: {}, gq: {}, lessons: {}, gram: {}, days: {}, errors: [], facts: [], sentences: [], scanned: {}, scores: {}, mine: {}, gstat: {}, skip: {}, trail: {}, calls: {}, slips: {}, own: {}, roots: {},
  cur: { v: 'today' }
});
EI.load = () => {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
  const b = EI.blank();
  EI.S = Object.assign(b, s || {});
  EI.S.settings = Object.assign(EI.blank().settings, (s && s.settings) || {});
  EI.S.settings.topics = Object.assign(EI.blank().settings.topics, (s && s.settings && s.settings.topics) || {});
  if (EI.S.settings.rate < 0.75) EI.S.settings.rate = 0.75;   // 0.5 is no longer offered
  const p0 = s && (s.settings || {}).paper; if (s && p0 !== 2 && (EI.S.settings.theme === 'sepia' || (!p0 && EI.S.settings.theme === 'system'))) EI.S.settings.theme = 'light'; EI.S.settings.paper = 2;   // v1.26: the CAD look is the default; Paper was only the old default. A chosen Dark or “Follow the device” stays, and so does Paper chosen from now on
  if (!EI.S.settings.keys) {   // keyboard shortcuts are chosen by the learner; the old fixed "hear again" key carries over
    const k = EI.S.settings.replayKey;
    EI.S.settings.keys = k === 'Alt+R' ? { again: { code: 'KeyR', alt: 1, label: 'Alt+R' } } : k === 'R' ? { again: { code: 'KeyR', label: 'R' } } : k === 'Space' ? { again: { code: 'Space', label: 'Space' } } : {};
  }
};
/* Writing the whole progress takes time after a year of study (0.2 s on a slow phone), and nearly every tap saves something.
   So a save only marks the progress as changed; it is written a moment later, and at once when the page is hidden or closed. */
let dirty = false, saveT = 0;
/* the open lesson gets the time of its last change, so that two devices can tell whose copy is newer; the place on the page (scroll, rp) is no change: looking at a story must not win over work done on another device */
let seenL = {};
EI.stamp = () => {
  const c = EI.S.cur || {}, L = c.v === 'reading' && c.rid && EI.S.lessons[c.rid]; if (!L) return;
  const at = L.at, sc = L.scroll, rp = L.rp; delete L.at; delete L.scroll; delete L.rp; const j = JSON.stringify(L); if (sc != null) L.scroll = sc; if (rp) L.rp = rp; L.at = at && (seenL.L !== L || seenL.j === j) ? at : Date.now(); seenL = { L, j };
};
EI.saveNow = () => { clearTimeout(saveT); saveT = 0; if (!dirty) return true; dirty = false; EI.stamp();
  try { localStorage.setItem(KEY, JSON.stringify(EI.S)); return true; } catch (e) { if (EI.onSaveFail) EI.onSaveFail(e); return false; } };
EI.save = () => { dirty = true; if (!saveT) saveT = setTimeout(EI.saveNow, 400); return true; };
EI.dropSave = () => { clearTimeout(saveT); saveT = 0; dirty = false; };
if (typeof document !== 'undefined' && document.addEventListener) { document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') EI.saveNow(); }); window.addEventListener('pagehide', () => EI.saveNow()); }
EI.day = () => { const t = EI.today(), D = EI.S.days; return D[t] || (D[t] = { t: 0, r: 0, l: 0, w: 0, a: 0 }); };
EI.log = (k, n) => { EI.day()[k] += n; };
EI.streak = () => {
  const D = EI.S.days, act = d => D[d] && (D[d].r || D[d].l || D[d].t > 60);
  let t = EI.today(), n = 0;
  if (!act(t)) t--;
  while (act(t)) { n++; t--; }
  return { n, total: Object.keys(D).filter(d => act(d)).length, today: !!act(EI.today()) };
};

/* ---------- spaced repetition ---------- */
// Reference schedule (days): end of session, 1, 3, 7, 14, 30, 60, 120.
EI.IV = [0, 1, 3, 7, 14, 30, 60, 120];
EI.status = w => {
  const r = EI.S.words[w];
  if (!r || r.s === 'new') return 'New';
  if (r.s === 'known') return 'Known';
  return r.step <= 1 ? 'Learning' : r.step <= 3 ? 'Familiar' : r.step <= 5 ? 'Strong' : 'Mastered';
};
EI.STATES = ['New', 'Learning', 'Familiar', 'Strong', 'Mastered'];
const newRec = (w, due) => {
  const e = EI.W[w] || { diff: 2 };
  return { s: 'srs', step: 0, due, m: e.diff === 1 ? 1.25 : e.diff === 3 ? 0.8 : 1, lap: 0, lt: '', ls: -1, h: [], enc: 0, first: EI.today() };
};
EI.enroll = (w, due) => { const S = EI.S, o = S.words[w]; if (!o || o.s !== 'srs') { S.words[w] = newRec(w, due == null ? EI.today() : due); if (o) S.words[w].kt = Date.now(); } return S.words[w]; };
// Known and back again. kt = when it was changed, so that the newest choice wins between two devices; nw = the word had no place in the plan before, so it goes back to New
EI.setKnown = (w, on) => {
  const S = EI.S, o = S.words[w], kt = Date.now();
  if (on) S.words[w] = Object.assign(o || newRec(w, 0), { s: 'known', kt, nw: o && o.s === 'srs' ? 0 : 1 });
  else if (o && o.s === 'known') { o.s = o.nw && !(o.h || []).length ? 'new' : 'srs'; o.due = EI.today(); o.kt = kt; delete o.nw; }
};
// res: 'ok' (recalled, no hint) | 'hint' (needed a hint) | 'bad'
EI.schedule = (r, res, easy) => {
  const t = EI.today();
  if (res === 'ok') {
    r.step = Math.min(7, r.step + (easy && (r.step === 0 || r.step === 2) ? 2 : 1));
    r.m = Math.min(1.6, r.m * 1.03);
    r.due = t + Math.max(1, Math.round(EI.IV[r.step] * r.m * EI.fit(r.step)));
  } else if (res === 'hint') {
    r.step = Math.max(1, r.step);
    r.due = t + Math.max(1, Math.round(EI.IV[r.step] * r.m * EI.fit(r.step)));
  } else {
    r.lap++; r.m = Math.max(0.5, r.m * 0.85); r.step = 1; r.due = t + 1;
  }
};
/* "I know this one well": the word leaves the short steps and is asked once more in about a month. It does not become Known:
   how sure a learner feels says little about what is remembered later (Karpicke & Roediger 2008), so it is checked one time. */
EI.easy = (key, on) => {
  const w = key.slice(2), r = key[0] === 'w' ? EI.S.words[w] : key[0] === 'm' ? EI.S.mine[w] : null, t = EI.today(); if (!r) return;
  if (on === false) { if (r.ez) { r.step = r.ez[0]; r.due = r.ez[1]; delete r.ez; if ((r.h[r.h.length - 1] || [])[1] === 'Z') { r.h.pop(); r.n--; } } return; }
  if (r.ez && r.ez[2] === t) return; r.ez = [r.step, r.due, t]; r.step = Math.max(5, r.step); r.due = t + EI.IV[r.step] + EI.hash(w) % 7; EI.met(r, [t, 'Z', 'easy']);
};
EI.isEasy = key => { const r = key[0] === 'w' ? EI.S.words[key.slice(2)] : EI.S.mine[key.slice(2)]; return !!(r && r.ez && r.ez[2] === EI.today()); };
/* on how many different days the word was recalled (reading it again does not count) */
EI.okDays = r => new Set((r.h || []).filter(x => x[2] === 'ok' && x[1] !== 'seen').map(x => x[0])).size;
/* the learner's own memory: how often a word was right after a pause of about n days */
EI.GAPS = [[1, 1, 1], [3, 2, 4], [7, 5, 10], [14, 11, 21], [30, 22, 45], [60, 46, 90], [120, 91, 999]];
let memC = null;
EI.memory = () => {
  const S = EI.S, k = EI.today() + '|' + Object.keys(S.words).length + '|' + ((S.days[EI.today()] || {}).r || 0); if (memC && memC.k === k && memC.S === S) return memC.v;
  const v = EI.GAPS.map(g => ({ d: g[0], n: 0, ok: 0 }));
  for (const w in S.words) { const h = (S.words[w].h || []).filter(x => !/^(seen|R|Z|Q)$/.test(x[1])); for (let i = 1; i < h.length; i++) { const g = h[i][0] - h[i - 1][0], j = EI.GAPS.findIndex(x => g >= x[1] && g <= x[2]); if (j >= 0) { v[j].n++; if (h[i][2] !== 'bad') v[j].ok++; } } }
  memC = { k, S, v }; return v;
};
/* enough answers after such a pause: nearly all right = the pause may be longer, many wrong = shorter (Lindsey et al. 2014 found that review fitted to the learner beats one plan for all) */
EI.fit = step => { const x = EI.memory()[step - 1]; if (!x || x.n < 40) return 1; const p = x.ok / x.n; return p >= 0.95 ? 1.3 : p < 0.65 ? 0.6 : p < 0.8 ? 0.8 : 1; };
// one more meeting with a word or a question: the last 24 are kept with their day, n counts them all
EI.met = (r, x) => { r.n = EI.times(r) + 1; r.h.push(x); if (r.h.length > 24) r.h.splice(0, r.h.length - 24); };
EI.times = r => Math.max(r.n || 0, (r.h || []).length);
/* Work inside a lesson counts for the memory plan, so the plan does not ask again tomorrow what the learner has just done.
   res: the first try in Learn words ('ok', 'hint', 'bad'), or 'seen' when the word was only read in the story.
   A word met long before its day keeps its step: only a meeting near the day says something about memory. */
EI.meet = (w, res) => {
  const r = EI.S.words[w], t = EI.today(); if (!r || r.s !== 'srs') return;
  const iv = Math.max(1, EI.IV[r.step] * r.m), near = r.due - t < iv * 0.5;
  if (res === 'seen') { r.enc = (r.enc || 0) + 1; r.sn = t; return; }   // from v1.10: reading a word again is noted, but does not take the place of recalling it
  else if (res === 'ok' && !near) r.due = Math.max(r.due, t + Math.round(iv * 0.7));
  else EI.schedule(r, res, false);
  EI.met(r, [t, 'L', res]);
};
EI.lessonWords = (r, L, read) => {
  const S = EI.S, t = EI.today(), q = read && L.rp ? new Set(EI.FSAY[r.id].split(' ').map(Number)) : null, fo = EI.focus(r).filter(w => !q || EI.W[w].sents.some(x => x.rid === r.id && q.has(x.si))), f = (L.dr && L.dr.first) || {}, miss = L.miss || {}, tap = new Set(); let k = 0;
  (L.tp || []).forEach(([i, j]) => { const x = r.S[i] && r.S[i].tk[j]; if (x) tap.add(x.lem || EI.lem1(x.t)); });
  const again = !read && L.rd && !L.rp ? new Set(L.rf || []) : null; if (!read) delete L.rp; if (read) L.rf = Object.keys(f);   // already counted when the story was read
  fo.forEach(w => {
    const st = EI.status(w), res = f['V|' + w]; if (again && !miss[w] && (again.has('V|' + w) || !res)) return; if (again && again.has('V|' + w) && f['V|' + w] !== 'ok') return;
    if (st === 'New') {   // only focus words go into the review schedule; a word right at the first try comes back in one to three days, the others today
      const c = EI.enroll(w, read ? t + 1 : t); if (res === 'ok' && !miss[w]) { const kn = (L.kn || []).includes(w); c.step = kn ? 2 : 1; c.due = t + (kn ? 3 : 1) + k++ % 3; EI.met(c, [t, 'L', 'ok']); }
    } else if (st !== 'Known') EI.meet(w, miss[w] && res === 'ok' ? 'hint' : res || 'seen');
  });
  if (!read && L.rd) return;   // the old words of the story were noted when it was read
  EI.inStory(r).forEach(w => { if (!fo.includes(w) && S.words[w]) EI.meet(w, 'seen'); });   // words from earlier stories met again here
};
/* the words of the lists that stand in the text of a story, marked or not */
EI.inStory = r => { if (r._in && r._in.n === r.S.length) return r._in.s; const s = new Set(); r.S.forEach(o => o.tk.forEach(x => { if (!x.w) return; const l = x.lem || EI.lem1(x.t); if (l && EI.W[l]) s.add(l); })); r._in = { n: r.S.length, s }; return s; };
/* The story was read to its end (or its film was watched): from v1.10 this is enough. The words go into the review plan and the next story can come;
   grammar and practice stay open for who wants them. */
EI.fullFilm = id => { const q = (EI.FSAY[id] || '').split(' '); return q.length > 1 && +q[q.length - 1] === q.length - 1; };   // the film tells every sentence of the story: 0, 1, 2 … without a gap (asked before the text of the story has arrived, so without r.S)
EI.readDone = (r, film) => {   // film: only its film was watched. A short film leaves sentences out: the words of those wait until the text is read to its end (L.rp)
  const S = EI.S, L = S.lessons[r.id], t = EI.today(), part = film && !EI.fullFilm(r.id); if (!L || L.doneDay || !r.S.length) return false;
  if (L.rd) { if (!L.rp || part) return false; delete L.rp; EI.lessonWords(r, L, 1); return true; }
  if (part) L.rp = 1; L.rd = t; L.fin = Date.now(); EI.lessonWords(r, L, 1); S.lastKind = 'reading'; if (!S.facts.includes(r.id)) S.facts.push(r.id); EI.log('l', 1); EI.log('w', r.wc); return true;
};
/* a word whose meaning was opened while reading: kept in the list "Looked up", and asked from tomorrow */
EI.lookedUp = (r, si, j, other) => {   // other: the meaning here, when it is not the one in the word list (fair in World’s Fair)
  const S = EI.S, x = r.S[si].tk[j], t = EI.today(), w = x.lem || EI.lem1(x.t), e = w && EI.W[w];
  if (e && !other) { const o = S.words[w]; if (o && o.s === 'known') { o.lk = t; return 'known'; } const c = o && o.s === 'srs' ? o : EI.enroll(w, t + 1); if (c.lk !== t) { c.lk = t; c.due = Math.min(c.due, t + 1); EI.met(c, [t, 'Q', 'look']); } return 'w'; }
  if (!/\p{L}{2}/u.test(x.t)) return ''; const k = x.t.toLowerCase(), had = S.mine[k]; EI.addMine(r, si, j); if (!had) { S.mine[k].due = t + 1; if (other) S.mine[k].vi = other; } S.mine[k].lk = t; return 'm';
};
/* old words that are due and stand in this story: asked just before reading, then met again in the text */
EI.warm = (r, n) => {
  const S = EI.S, t = EI.today(), here = EI.inStory(r), f = ((S.lessons[r.id] || {}).dr || {}).first || {};
  return EI.due().filter(k => k[0] === 'w').map(k => k.slice(2)).filter(w => here.has(w) && !(('V|' + w) in f) && S.words[w].first < t).slice(0, n || 5);
};
/* one sentence with a gap for such a word, never from the story that is about to be read */
EI.warmX = (w, rid) => {
  const all = EI.sentsOf(w), rec = EI.S.words[w] || {}, i = all.map((s, k) => [s, k]).filter(([s]) => s.rid !== rid && (s.kind === 'x' || EI.lessonDone(s.rid) && EI.has(s.rid))), p = i.length ? i[EI.times(rec) % i.length] : [all[all.length - 1], all.length - 1], s = p[0];
  return { id: 'w|' + w, w, q: s.cloze, surf: s.surf, sv: s.vi, vi: EI.W[w].vi, full: s.plain, si: p[1] };
};
EI.answer = (key, res, ty, si) => {
  const S = EI.S, t = EI.today();
  if (key[0] === 'm') {
    const r = S.mine[key.slice(2)]; if (!r) return;
    EI.schedule(r, res, false); r.lt = ty; EI.met(r, [t, ty, res]);
  } else if (key[0] === 'o') {
    const r = (S.own || {})[key.slice(2)]; if (!r) return;
    EI.schedule(r, res, false); EI.met(r, [t, 'O', res]);
    if (r.step >= 5) delete S.own[key.slice(2)]; // put right over a month apart: no need to ask again
  } else if (key[0] === 'w') {
    const w = key.slice(2), r = S.words[w]; if (!r || r.s !== 'srs') return;
    EI.schedule(r, res, EI.W[w] && EI.W[w].diff === 1);
    r.lt = ty; if (si != null) r.ls = si;
    EI.met(r, [t, ty, res]);
  } else {
    const r = S.gq[key]; if (!r) return;
    EI.schedule(r, res, false);
    EI.met(r, [t, 'G', res]);
    if (r.step >= 5) delete S.gq[key]; // a grammar question answered right over a month apart is retired
  }
  EI.log('r', 1);
};
EI.due = () => {
  const S = EI.S, t = EI.today(), out = [];
  /* Words recalled on fewer than three different days come first: one right answer on each of three days keeps far more than three in one sitting
     (Rawson & Dunlosky 2022). A word that has waited very long goes ahead of them, so that none is left behind. */
  const pri = r => { const p = (t - r.due + 1) / (EI.IV[r.step] || 0.5) * (1 + 0.15 * r.lap), n = r.h ? EI.okDays(r) : 3; return n >= 3 ? p : 1000 + (t - r.due > 10 ? 500 + (t - r.due) : 100 * n + Math.min(99, p)); };
  for (const w in S.words) { const r = S.words[w]; if (r.s === 'srs' && r.due <= t && EI.W[w]) out.push({ k: 'w|' + w, p: pri(r) }); }
  for (const k in S.gq) { const r = S.gq[k]; if (r.due <= t && EI.gItem(k)) out.push({ k, p: pri(r) }); }
  for (const k in S.mine) { const r = S.mine[k]; if (r.due <= t && (EI.has(r.rid) ? EI.mineSent(r) : EI.rById(r.rid))) out.push({ k: 'm|' + k, p: pri(r) }); }
  for (const k in S.own || {}) { const r = S.own[k]; if (r.due <= t) out.push({ k: 'o|' + k, p: pri(r) }); }
  const soon = EI.soon(); out.forEach(x => { if (soon.has(x.k)) x.p *= 0.4; });
  return out.sort((a, b) => b.p - a.p).map(x => x.k);
};
/* the words of the next unread stories can wait a little: those stories bring them back */
let soonC = null;
EI.soon = () => {
  const L = EI.S.lessons, n = Object.keys(L).length + '|' + Object.keys(L).filter(EI.lessonDone).length + '|' + EI.R.length; if (soonC && soonC.n === n && soonC.L === L) return soonC.s;
  const s = new Set(); EI.nextReadings().slice(0, 4).forEach(r => EI.focus(r).forEach(w => s.add('w|' + w))); soonC = { n, L, s }; return s;
};
EI.forecast = () => {
  const S = EI.S, t = EI.today(), out = [0, 0, 0, 0, 0, 0, 0];
  const add = r => { const d = Math.max(0, r.due - t); if (d < 7) out[d]++; };
  for (const w in S.words) if (S.words[w].s === 'srs') add(S.words[w]);
  for (const k in S.gq) add(S.gq[k]);
  for (const k in S.mine) add(S.mine[k]);
  for (const k in S.own || {}) add(S.own[k]);
  return out;
};
EI.gItem = key => { const [, gid, i] = key.split('|'), g = EI.gById(gid); return g && g.q[+i] ? { g, it: g.q[+i] } : null; };

EI.sentsOf = w => {
  const e = EI.W[w];
  const out = e.sents.map(s => { const r = EI.rById(s.rid), o = r.S[s.si]; return { kind: 'r', rid: s.rid, si: s.si, surf: s.surf, plain: o.plain, cloze: clozeOf(o.tk, w), title: r.title, vi: o.vi }; });
  if (e.ex) out.push({ kind: 'x', surf: e.exSurf, plain: e.exPlain, cloze: e.exCloze, vi: e.exVi });
  return out;
};
// Build one review item. Types get harder: A story sentence · B new sentence · C listening · D meaning in context · E write.
/* ---------- my words: any word the learner picked while reading, reviewed inside the story sentence it came from ---------- */
// Other right orders of an "order" question: EI.ORD[plain sentence] = [plain sentences]
EI.plainW = s => String(s).toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
EI.ORD = {};
EI.orders = t => t.trim().split('\n').forEach(l => { const [a, ...b] = l.split(' | ').map(EI.plainW); EI.ORD[a] = b; });
// A story's sentences can be cut or joined later: look for the word again, in the nearest sentence that still has it.
EI.mineSent = m => {
  const r = EI.rById(m.rid); if (!r) return null;
  const w = m.surf.toLowerCase(), is = (o, j) => o && o.tk[j] && o.tk[j].t.toLowerCase() === w;
  if (is(r.S[m.si], m.j)) return { r, o: r.S[m.si] };
  let best = null;
  r.S.forEach((o, si) => { const j = o.tk.findIndex((t, k) => is(o, k)); if (j >= 0 && (!best || Math.abs(si - m.si) < Math.abs(best.si - m.si))) best = { si, j, o }; });
  if (!best) return null;
  m.si = best.si; m.j = best.j;
  return { r, o: best.o };
};
EI.addMine = (r, si, j) => {
  const o = r.S[si], t = o.tk[j], key = t.t.toLowerCase(), S = EI.S;
  if (!S.mine[key]) { const g = r.gloss || {}; S.mine[key] = { surf: t.t, rid: r.id, si, j, vi: g[key] || g[key.replace(/(es|s|ed|d|ing)$/, '')] || (EI.look(t.t) || {}).vi || '', step: 0, due: EI.today(), m: 1, lap: 0, lt: '', h: [], first: EI.today() }; }
  return key;
};
EI.mineItem = key => {
  const m = EI.S.mine[key.slice(2)], x = m && EI.mineSent(m); if (!x) return null;
  const order = ['A', 'C', 'E'].filter(ty => ty !== 'C' || EI.audio.ok); let ty = order[EI.times(m) % order.length]; if (ty === m.lt) ty = order[(order.indexOf(ty) + 1) % order.length];
  const cloze = x.o.tk.map((t, i) => i === m.j ? '_____' : t.t).join(''), rv = { key, ty };
  const why = (m.vi ? m.surf + ': ' + m.vi + '. ' : '') + 'Cả câu: ' + x.o.vi;
  if (EI.tapOn() && m.step < 5) return { t: 'gap', tap: 1, mine: 1, q: cloze, sv: m.step === 2 && EI.audio.ok ? '' : x.o.vi, a: [m.surf], why, rv: { key, ty: 'A' }, audio: m.step === 2 && EI.audio.ok ? x.o.plain : null, head: 'Your word · choose it' };
  if (ty === 'E') return { t: 'write', q: 'Write your own sentence with “' + m.surf.toLowerCase() + '”.', model: x.o.plain, why, self: true, rv, head: 'Your word · use it' };
  return { t: 'gap', q: cloze, sv: ty === 'C' ? '' : x.o.vi, a: [m.surf], why, rv, audio: ty === 'C' ? x.o.plain : null, head: ty === 'A' ? 'Your word · from “' + x.r.title + '” · type the missing word' : 'Your word · listen, then type the missing word' };
};
/* A sentence of the learner that Check my text put right, kept only when the learner asks for it (v0.84): the corrected words are the gap.
   { s: the right sentence, i, n: place of the corrected words, b: what was written, vi: why, g: grammar lesson } */
EI.keepOwn = (text, x) => {
  if (!EI.check || !x || !x.fix || !x.n || x.fix.length > 48) return null;
  let a = Math.max(...['.', '!', '?', '\n'].map(c => { let k = x.i; while ((k = text.lastIndexOf(c, k - 1)) > 0 && c === '.' && /\d/.test(text[k + 1] || '')) ; return k; })) + 1, b = text.slice(x.i + x.n).search(/[.!?](?=\s|$)|\n/);
  b = b < 0 ? text.length : x.i + x.n + b + (text[x.i + x.n + b] === '\n' ? 0 : 1); while (/\s/.test(text[a] || '')) a++;
  let s = text.slice(a, x.i) + '\u0001' + x.fix + '\u0002' + text.slice(x.i + x.n, b);   // the other mistakes of the sentence are put right too, so it is a good sentence to remember
  for (let k = 0; k < 4; k++) {
    const p = s.indexOf('\u0001'), q = s.indexOf('\u0002') - 1, cl = s.replace(/[\u0001\u0002]/g, ''), ys = EI.check(cl).filter(y => y.n && y.fix != null); if (!ys.length) break;
    let t = cl, P = p, Q = q; ys.sort((m, n) => n.i - m.i).forEach(y => { const fx = EI.checkFix(t, y), d = fx.length - t.length; t = fx; if (y.i + y.n <= P) { P += d; Q += d; } else if (y.i < Q) { P = Math.min(P, y.i); Q = Math.max(Q, y.i + y.n) + d; } }); s = t.slice(0, P) + '\u0001' + t.slice(P, Q) + '\u0002' + t.slice(Q);
  }
  const i = s.indexOf('\u0001'), n = s.indexOf('\u0002') - i - 1; s = s.replace(/[\u0001\u0002]/g, '');
  return s.length > 260 || s.split(/\s+/).length < 3 ? null : { s, i, n, b: text.slice(x.i, x.i + x.n), vi: x.vi, g: x.g || null, step: 0, due: EI.today() + 1, m: 1, lap: 0, h: [], first: EI.today() };
};
EI.ownItem = key => {
  const o = (EI.S.own || {})[key.slice(2)]; if (!o) return null; const g = o.g && EI.gById(o.g);
  return { t: 'gap', q: o.s.slice(0, o.i) + '_____' + o.s.slice(o.i + o.n), sub: 'You wrote: “' + o.b + '”', a: [o.s.slice(o.i, o.i + o.n)], why: o.vi, rv: { key, ty: 'G' }, head: 'A sentence of yours' + (g ? ' · ' + g.title : '') };
};
EI.reviewItem = key => {
  if (key[0] === 'o') return EI.ownItem(key);
  if (key[0] === 'm') return EI.mineItem(key);
  if (key[0] === 'g') { const x = EI.gItem(key); return x ? Object.assign({}, x.it, { rv: { key, ty: 'G' }, head: 'Grammar · ' + x.g.title }) : null; }
  const w = key.slice(2), e = EI.W[w], rec = EI.S.words[w]; if (!e || !rec) return null;
  const tap = EI.tapW(w) && rec.step < 5, ss = EI.sentsOf(w), order = tap ? ['D', 'A', 'C', 'K', 'V'] : ['A', 'C', 'V', 'B', 'E'];   // step by step: meaning → choose the word → listen and choose → build it → type it with the first letter given   // from v0.10.5: story gap → listen → Vietnamese to English → new sentence → own sentence
  const avail = ty => ty === 'A' ? ss.some(s => s.kind === 'r') : ty === 'C' ? EI.audio.ok : ty === 'D' ? Object.keys(EI.W).length > 3 : ty === 'V' ? !!e.vi : true;
  let ty = tap ? (rec.lap >= 3 && rec.step < 2 && EI.times(rec) % 2 ? 'D' : order[rec.step]) : rec.lap >= 3 ? 'D' : rec.step >= 5 ? order[1 + EI.times(rec) % 4] : order[Math.min(4, rec.step)];
  for (let i = 0; i < 5 && (ty === rec.lt || !avail(ty)); i++) ty = order[(order.indexOf(ty) + 1) % 5];
  const read = i => ss[i].kind === 'r' && EI.lessonDone(ss[i].rid);   // prefer sentences from stories the learner has read
  let pool = ss.map((s, i) => i).filter(i => ty === 'A' ? read(i) : (ty === 'B' || ty === 'V' || ty === 'K') ? (ss[i].kind === 'x' || ss.length === 1) : (ss[i].kind === 'x' || read(i)));
  if (!pool.length && ty === 'A') pool = ss.map((s, i) => i).filter(i => ss[i].kind === 'r');
  const cands = pool.length ? pool : ss.map((s, i) => i);
  const fresh = cands.filter(i => i !== rec.ls), from = fresh.length ? fresh : cands; // after a miss, never the same sentence again
  const s = ss[from[EI.times(rec) % from.length]], rv = { key, ty, si: ss.indexOf(s), w };
  const hard = rec.lap >= 3;
  const vi = 'Tiếng Việt: ' + e.vi + ' (' + e.pos + ')';
  if (tap && ty === 'K') return { t: 'build', w, vi, q: s.cloze, sv: s.vi, a: [s.surf, e.hw], why: e.hw + ' — ' + e.def, rv, head: 'Build the word' };
  if (tap && (ty === 'A' || ty === 'C')) return { t: 'gap', tap: 1, w, q: s.cloze, sv: ty === 'C' ? '' : s.vi, a: [s.surf, e.hw], why: e.hw + ' — ' + e.def, rv, audio: ty === 'C' ? s.plain : null, head: ty === 'C' ? 'Listen, then choose the word' : 'Choose the word' };
  if (ty === 'V')   // production: the Vietnamese meaning is given, the learner recalls the English word
    return { t: 'gap', vi, lead: tap ? 1 : 0, q: s.cloze, a: [s.surf, e.hw], why: e.hw + ' — ' + e.def, rv, hard, head: 'Vietnamese → English · type the word' };
  if (ty === 'A' || ty === 'B' || ty === 'C')
    return { t: 'gap', q: s.cloze, sv: ty === 'C' ? '' : s.vi, a: [s.surf, e.hw], why: e.hw + ' — ' + e.def, rv, hard, audio: ty === 'C' ? s.plain : null,
      head: ty === 'A' ? 'From “' + s.title + '” · type the missing word' : ty === 'B' ? 'A new sentence · type the missing word' : 'Listen, then type the missing word' };
  if (ty === 'D') {
    // Wrong options are the meanings of words that could be confused with this one: same part of speech first,
    // then words from the same story, then words of the same level. Every option says whose meaning it is.
    const story = s.kind === 'r' ? (EI.rById(s.rid) || {}).targets || [] : [];
    const near = x => (x.pos === e.pos ? 4 : 0) + (story.includes(x.w) ? 2 : 0) + (x.level === e.level ? 1 : 0);
    const others = Object.values(EI.W).filter(x => x.hw !== e.hw && x.def !== e.def)
      .sort((a, b) => near(b) - near(a) || hash(a.w + w + EI.times(rec)) - hash(b.w + w + EI.times(rec))).slice(0, 2);
    const o = [[e.def, 'Đúng: ở câu này “' + s.surf + '” là ' + e.hw + ' (' + e.pos + ') = ' + e.vi + '.'],
      ...others.map(x => [x.def, 'Sai: đây là nghĩa của ' + x.hw + ' (' + x.pos + ') = ' + x.vi + ', không phải của “' + s.surf + '”.'])];
    const ord = [0, 1, 2].sort((a, b) => hash(o[a][0] + EI.times(rec)) - hash(o[b][0] + EI.times(rec)));
    return { t: 'mc', q: s.plain, mark: s.surf, sub: 'In this sentence, “' + s.surf + '” means…', o: ord.map(i => o[i]), a: ord.indexOf(0), why: e.hw + ' — ' + e.def, rv, hard, head: 'Meaning in context', fixed: true };
  }
  return { t: 'write', q: 'Write your own sentence with “' + e.hw + '”.', model: e.exPlain, self: true, rv, hard, head: 'Use the word' };
};
function hash(s) { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
EI.hash = hash;

/* ---------- what to study next ---------- */
EI.dayOf = id => { const L = EI.S.lessons[id] || {}; return L.doneDay || L.rd || 0; };   // the day the lesson was finished, or the story read
EI.lessonDone = id => EI.dayOf(id) > 0;
/* A story can be replaced under the same id (rev: 2, 3 … in the reading file). Progress on the old story does not belong to the new one:
   the lesson and its score start again; the words, grammar and mistakes the learner has collected stay. */
EI.dropOldLessons = () => {
  const S = EI.S; let n = 0;
  for (const r of EI.R) { const L = S.lessons[r.id]; if (r.rev && L && (L.rev || 1) < r.rev) { delete S.lessons[r.id]; delete S.scores[r.id]; S.facts = S.facts.filter(x => x !== r.id); n++; } }
  return n;
};
/* A story told again (told: 1 in the reading file) is the same story in new sentences: the lesson, its score and its fact stay.
   v0.58–v0.62 marked such stories with rev by mistake, so a finished lesson could be dropped. Its words show that it was finished
   (words enter the schedule only at the end of a lesson), so the lesson is marked as done again, on the day of the first word. */
EI.mendTold = () => {
  const S = EI.S; let n = 0;
  // the words tapped in the story are kept as places in the old text: drop them; a lesson still going on simply continues with the new text
  for (const r of EI.R) { const L = r.told && S.lessons[r.id]; if (L && (L.told || 0) < r.told) { if (L.tp) { delete L.tp; n++; } if (!L.doneDay) { L.told = r.told; n++; } } }
  if (S.settings.toldFix) return n; S.settings.toldFix = 1;
  for (const r of EI.R) {
    if (!r.told || r.pass !== 1 || S.lessons[r.id]) continue;   // in Pass 2 every word was met in another story before
    const ws = EI.focus(r).filter(w => EI.W[w]), rc = ws.map(w => S.words[w]), on = rc.filter(x => x && x.s === 'srs' && x.first);
    if (ws.length < 5 || rc.some(x => !x) || !on.length) continue;
    const cnt = {}; on.forEach(x => { cnt[x.first] = (cnt[x.first] || 0) + 1; }); const day = +Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
    if (cnt[day] < on.length / 2) continue;   // the words came from several other stories, not from this one
    S.lessons[r.id] = { stage: 'done', pst: 'done', doneDay: day, pi: 0, q: null, added: {}, miss: {}, start: day };
    if (!S.facts.includes(r.id)) S.facts.push(r.id); n++;
  }
  return n;
};
/* The learner knows an earlier telling of this story. */
/* The answers of a finished practice are only needed until the next day (the score is kept apart); older ones go, and so do long histories. */
EI.lean = () => {
  const S = EI.S, t = EI.today(); let n = 0;
  for (const id in S.lessons) { const L = S.lessons[id]; if (L.doneDay && L.doneDay < t && (L.stage === 'done' || L.pst === 'done')) for (const k of ['res', 'q', 'dr', 'sc', 'ws', 'cue', 'added', 'kw', 'ks', 'kn']) if (L[k] && (typeof L[k] !== 'object' || Object.keys(L[k]).length)) { if (k === 'added') L[k] = {}; else delete L[k]; n++; } }
  for (const w in S.words) { const r = S.words[w]; if (r.h && r.h.length > 24) { r.n = EI.times(r); r.h.splice(0, r.h.length - 24); n++; } }
  return n;
};
EI.oldTelling = r => { const L = EI.S.lessons[r.id]; return !!(r.told && L && L.doneDay && (L.told || 0) < r.told); };

/* ---------- practice: a scored test in three parts ---------- */
// Vocabulary part = "the story with gaps": every target word is blanked once, spread over the paragraphs.
EI.cloze = r => {
  if (r._cz) return r._cz;
  const occ = {}, perP = {}, perS = {}, pick = [];
  const fo = EI.focus(r);
  r.S.forEach(o => o.tk.forEach((t, j) => { if (t.tg && fo.includes(t.lem)) (occ[t.lem] = occ[t.lem] || []).push({ si: o.i, j, p: o.p, surf: t.t, lem: t.lem }); }));
  Object.keys(occ).sort((a, b) => occ[a].length - occ[b].length || a.localeCompare(b)).forEach(lem => {
    const best = occ[lem].slice().sort((a, b) => (perS[a.si] || 0) - (perS[b.si] || 0) || (perP[a.p] || 0) - (perP[b.p] || 0) || a.si - b.si)[0];
    perP[best.p] = (perP[best.p] || 0) + 1; perS[best.si] = (perS[best.si] || 0) + 1; pick.push(best);
  });
  // v0.10.5: only the sentences that hold a gap, in story order, about 4 gaps per question (10–12 focus words → 3 questions)
  const chunks = [], bl = pick.sort((a, b) => a.si - b.si || a.j - b.j), per = Math.ceil(bl.length / Math.max(1, Math.round(bl.length / 4)));
  for (let i = 0; i < bl.length; i += per) { const part = bl.slice(i, i + per); chunks.push({ sents: [...new Set(part.map(x => x.si))], blanks: part }); }
  return (r._cz = chunks);
};
EI.sec = it => (it.k && it.k[0] === 'g') ? 'g' : (it.k && it.k[0] === 'w') ? 'w' : 'c';

/* ---------- the words a story teaches ----------
   v0.10.5 taught only 10–12 "focus words" per story; the owner wanted every target word kept (v0.10.6), so this is
   every target word again. Fewer new words per text comes from Pass 3 (new stories, no new words), not from hiding words. */
EI.focus = r => r._fo || (r._fo = r.targets.filter(w => EI.W[w]));
EI.isFocus = (r, w) => EI.focus(r).includes(w);

/* ---------- Learn words in small sets (v0.21) ----------
   The words of a story are taught five or six at a time: look at them, hear and find them, write them into sentences.
   A word that was missed comes back in the writing step of the next set. Results go to L.dr.first ('V|word' -> ok / hint / bad),
   which Practice uses to ask only the words that were not right. */
EI.wordSets = (r, only, m0) => {
  const ws = only || EI.focus(r).filter(w => EI.status(w) !== 'Known'), n = Math.max(1, Math.ceil(ws.length / (m0 || 6))), out = [];
  for (let i = 0, k = 0; k < n; k++) { const m = Math.ceil((ws.length - i) / (n - k)); out.push(ws.slice(i, i + m)); i += m; }
  return out.filter(x => x.length);
};

/* ---------- A2 words step by step (v1.09): tap first, type later ----------
   The meaning first, then the word chosen for a sentence, then the word built from its pieces; it is typed only when it has stayed in memory
   for two weeks. Each step gives less help than the one before (diminishing cues). settings.wtap = 0: every step is typed, as before. */
EI.tapOn = () => EI.S.settings.wtap !== 0;
EI.tapW = w => EI.tapOn() && !!EI.W[w];   // from v1.11 at every level: words come into the plan by reading, so the first questions must not ask for spelling
EI.tapR = () => EI.tapOn();
EI.low1 = (surf, w) => { const e = EI.W[w]; return e && /[A-Z]/.test(e.hw) ? surf : surf.charAt(0).toLowerCase() + surf.slice(1); };   // a capital letter would show which word starts the sentence
EI.sameSense = (a, b) => { if (EI.hw(a) === EI.hw(b)) return true; if (!EI.W[a] || !EI.W[b]) return false; const A = senses(EI.W[a].vi), B = senses(EI.W[b].vi); return A.some(x => B.includes(x)); };
/* n other words that could stand beside this one: the same ending and part of speech when possible, never the same meaning */
EI.others = (ws, n, seed, pool) => {
  const e = EI.W[ws[0]], f = FORM(e.exSurf), ok = x => EI.W[x] && !ws.some(w => EI.sameSense(w, x)), k = x => (EI.W[x].pos.split(',')[0] === e.pos.split(',')[0] ? 0 : 2) + (FORM(EI.W[x].exSurf) === f ? 0 : 1);
  const xs = (pool || Object.keys(EI.W).filter(x => EI.W[x].level === e.level)).map(x => [x, k(x), EI.hash(x + seed)]).sort((a, b) => a[1] - b[1] || a[2] - b[2]), out = [];
  for (const [x] of xs) { if (out.length >= n) break; if (ok(x) && !out.some(y => EI.sameSense(x, y))) out.push(x); }
  return out;
};
/* The pieces of a word, in order, and a few pieces that do not belong: neigh + bor + hood (not: hoad, ner). */
const PREPS = ['up', 'out', 'off', 'on', 'in', 'at', 'for', 'to', 'of', 'with', 'over', 'down'];
const SWV = [['ea', 'ee'], ['ee', 'ea'], ['ai', 'ay'], ['ou', 'ow'], ['oa', 'ou'], ['ie', 'ei'], ['igh', 'ie'], ['tion', 'sion'], ['ph', 'f'], ['ck', 'k'], ['a', 'e'], ['e', 'i'], ['i', 'e'], ['o', 'u'], ['u', 'o'], ['y', 'i']];
EI.bits = hw => {
  const w = String(hw); let ps;
  if (/[ -]/.test(w)) ps = w.split(/(?<=[ -])/);
  else if (w.length <= 4) ps = [...w];
  else {
    // syllables: ch, sh, th … stay together; one consonant between two vowels begins the next piece, of two the first stays (win-dow), but li-brary, ta-ble
    const u = w.match(/^y|ch|sh|th|ph|wh|gh|ck|ng|qu|[aeiouy]+|./gi), V = x => /^[aeiouy]+$/i.test(x) && x !== u[0] || /^[aeiou]+$/i.test(x), at = u.map((x, i) => V(x) ? i : -1).filter(i => i >= 0); ps = []; let from = 0;
    for (let k = 0; k + 1 < at.length; k++) {
      const n = at[k + 1] - at[k] - 1, last = k + 2 === at.length && at[k + 1] === u.length - 1 && /^e$/i.test(u[at[k + 1]]); if (last && !/[^aeiouy]le$/i.test(w)) break;   // silent e at the end
      const on = u.slice(at[k + 1] - 2, at[k + 1]).join(''), cut = at[k + 1] - (n >= 2 ? (/^([bcdfgpt]r|[bcfgps]l|[bcdgkpt]le?)$/i.test(on) ? 2 : 1) : n);
      ps.push(u.slice(from, cut).join('')); from = cut;
    }
    ps.push(u.slice(from).join(''));
    if (ps.length === 1) { const m = w.match(/^([^aeiou]*)([aeiouy]+)(.*)$/i); ps = m ? [m[1], m[2], m[3]].filter(Boolean) : [...w]; if (ps.length < 3) ps = [...w]; }
    while (ps.length > 5) { let b = 0; for (let i = 1; i < ps.length - 1; i++) if ((ps[i] + ps[i + 1]).length < (ps[b] + ps[b + 1]).length) b = i; ps.splice(b, 2, ps[b] + ps[b + 1]); }
  }
  const bad = [], add = x => { if (x && !ps.includes(x) && !bad.includes(x)) bad.push(x); };
  if (/[ -]/.test(w)) PREPS.filter(x => EI.hash(x + w) % 3 === 0 && !w.split(/[ -]/).includes(x)).slice(0, 2).forEach(add);
  else if (w.length <= 5 && ps.length >= w.length) add([...'eaoiu'].find((x, i) => !ps.includes(x) && (i >= EI.hash(w) % 3 || i > 2)));
  else ps.slice().sort((a, b) => b.length - a.length).forEach(x => { if (bad.length >= 2 || (ps.length > 3 && bad.length)) return; const y = x.toLowerCase().replace(/(?<=.)e$/, ''), r = SWV.find(([a]) => y.includes(a)); if (r) add(y.replace(r[0], r[1]) + x.slice(y.length)); });
  return { ps, bad };
};
/* A typed question about a word becomes a choice of four words. */
EI.pickOf = (it, w) => {
  const a = [].concat(it.a)[0], e = EI.W[w], os = EI.others([w], 3, w + it.q), sh = x => EI.W[x].hw + ' (' + EI.W[x].pos + ') = ' + EI.W[x].vi;
  const same = FORM(a) !== '0' ? os.filter(x => FORM(EI.W[x].exSurf) === FORM(a)) : [], ts = os.map(x => same.length === os.length ? EI.low1(EI.W[x].exSurf, x) : EI.hw(x));
  const o = [[EI.low1(a, w), 'Đúng: ' + sh(w) + '.'], ...os.map((x, i) => [ts[i], sh(x) + '.'])], ord = o.map((_, i) => i).sort((x, y) => EI.hash(o[x][0] + it.q) - EI.hash(o[y][0] + it.q));
  return Object.assign({}, it, { t: 'mc', o: ord.map(i => o[i]), a: ord.indexOf(0), fixed: true });
};

/* ---------- one main grammar point per story, in order A2 → B2 ----------
   Stories are taken in course order; each gets, among the grammar lessons it links to, one of its own level
   that has been the main point least often so far (earlier lessons first). */
EI.mainGram = r => {
  if (!EI._mg) {
    EI._mg = {}; const used = {}, LV = { A2: 0, B1: 1, B2: 2, C1: 3 };
    EI.R.slice().sort((a, b) => LV[a.level] - LV[b.level] || a.pass - b.pass || a.n - b.n).forEach(x => {
      const cnt = {}; (x.grammar || []).forEach(g => { if (EI.gById(g[0])) cnt[g[0]] = (cnt[g[0]] || 0) + 1; });
      const ids = Object.keys(cnt); if (!ids.length) return;
      const g = id => EI.gById(id), lvOk = id => g(id).level === x.level ? 0 : LV[g(id).level] < LV[x.level] ? 1 : 2;
      ids.sort((a, b) => lvOk(a) - lvOk(b) || (used[a] || 0) - (used[b] || 0) || g(a).n - g(b).n || cnt[b] - cnt[a]);
      EI._mg[x.id] = ids[0]; used[ids[0]] = (used[ids[0]] || 0) + 1;
    });
  }
  return EI._mg[r.id] || null;
};
EI.gNote = (gid, res) => {   // accuracy per grammar point, for the Grammar map
  const S = EI.S, st = (S.gstat || (S.gstat = {}))[gid] || (S.gstat[gid] = { n: 0, ok: 0, h: [] });
  st.n++; if (res === 'ok') st.ok++; else if (res === 'hint') st.ok += 0.5;
  st.h.push(res === 'ok' ? 1 : res === 'hint' ? 0.5 : 0); if (st.h.length > 12) st.h.shift(); st.last = EI.today();
};
EI.gLevel = gid => {   // Not started · Practising · Solid (the last 6 answers at least 80% right)
  const st = (EI.S.gstat || {})[gid]; if (!st || !st.n) return 0;
  const h = st.h.slice(-6); return h.length >= 6 && h.reduce((a, b) => a + b, 0) / h.length >= 0.8 ? 2 : 1;
};
// Queue of item references: p<i> practice, x<i> extra, z<i> story-with-gaps chunk, g|<lesson>|<i> question from a linked grammar lesson.
// From v0.10.5 the test is shorter and harder (about 15 items): 4 questions on the story + 1 dictation, the story with
// gaps typed from memory (focus words only), at most 2 word questions on focus words, and 4 questions on the main
// grammar point — the story's own first, then typed ones (gap, error, order) from its grammar lesson.
EI.practiceQueue = r => {
  const all = [...(r.practice || []).map((it, i) => ['p' + i, it]), ...(r.extra || []).map((it, i) => ['x' + i, it])];
  const of = s => all.filter(x => EI.sec(x[1]) === s);
  const hard = it => (it.t === 'mc' && it.o && it.o[0] === 'True') ? 0 : it.t === 'mc' ? 1 : 2;   // true/false is the easiest
  const cs = of('c'), dict = cs.filter(x => x[1].t === 'dict').slice(0, 1);
  const C = cs.filter(x => x[1].t !== 'dict').map((x, i) => [x, i]).sort((a, b) => hard(b[0][1]) - hard(a[0][1]) || a[1] - b[1]).slice(0, 4).sort((a, b) => a[1] - b[1]).map(x => x[0][0]);
  const fo = EI.focus(r), W = of('w').filter(x => fo.includes(x[1].k.slice(2))).slice(0, 2).map(x => x[0]);
  const mg = EI.mainGram(r), G = mg ? of('g').filter(x => x[1].k === 'g:' + mg).slice(0, 2).map(x => x[0]) : [];
  if (mg) {
    const g = EI.gById(mg), typed = g.q.map((it, i) => i).filter(i => ['gap', 'error', 'order'].includes(g.q[i].t)), rest = g.q.map((it, i) => i).filter(i => g.q[i].t === 'mc');
    [...typed, ...rest].sort((a, b) => (typed.includes(b) - typed.includes(a)) || EI.hash(r.id + a) - EI.hash(r.id + b)).slice(0, 4 - G.length).forEach(i => G.push('g|' + mg + '|' + i));
  }
  return [...C, ...dict.map(x => x[0]), ...EI.cloze(r).map((_, i) => 'z' + i), ...W, ...G];
};
/* ---------- practice (v0.18.4): one short task per lesson instead of a long test ----------
   story:   S = put five events in order, or t<i> = hear a sentence and find the word that was changed
   mission: m = answer a friend about the story, or find the mistakes in a retelling (p/x: written questions when a story has no mission yet)
   words:   k = the words missed in Check yourself, in their story sentences (nothing when all were right)
   email:   e|<grammar>|<i> = find and fix the grammar mistakes in a short work email (g|… when there is none)
   The long test (EI.practiceQueue) is still there for anyone who wants more questions. */
const FORM = s => /ing$/.test(s) ? 'g' : /ed$/.test(s) ? 'd' : /s$/.test(s) ? 's' : '0';
/* Small words that change a sentence but not its grammar: only the ear can tell which one was said.
   [words that can change places, the text before it must not match, the text after it must not match] */
const SWAP = [
  ['before after', /\b(never|ever|long|day|week|month|year|night|just|look\w*|named|called|one|as|what)$/, /^([.,;:!?”]|$| all\b| long\b| another\b| him\b| her\b| them\b)/], ['first last', /\b(at|At|by|name)$|’s$/, /^( name\b| aid\b|,| time in\b)/], ['always never often', /\b(how|not|n’t|as|very|more|quite)$/, /^( again\b|[.,;!?]| before\b)/],
  ['days weeks months years', /\b(few|these|own|happy|early|late|old|school|recent)$/, /^( old\b| of\b)/], ['day week month year', /\b(the same|one|this|to|per|birth|a|working|school|new|of the)$/, /^( \d| one\b| old\b| off\b|-| by\b| after\b| of\b)/], ['hours minutes', /\b(opening|working|office|rush)$/, /^ of\b/], ['hour minute', /\b(last|a|rush|this|per)$/, /^( by\b| of\b|-)/],
  ['summer winter', /\bspring and$/, /^ (time|Olympics|clothes)\b/], ['morning evening', null, null], ['north south', null, null], ['east west', null, null], ['northern southern', null, null], ['eastern western', null, null],
  ['two three four five six seven eight nine ten', /(-|\b(one or|one|these|those|other|or|to|and))$|\d$/, /^(-| or\b| to\b| and\b| of (us|them)\b| o’clock\b)/], ['twelve twenty', /-$/, /^-/], ['fifteen fifty', /-$/, /^-/], ['thirteen thirty', /-$/, /^-/], ['sixteen sixty', /-$/, /^-/], ['fourteen forty', /-$/, /^-/], ['hundred thousand million', /-$|\bper$/, /^( and\b|-| \w*(hundred|thousand|million))/], ['hundreds thousands millions', null, /^ of thousands/],
  ['boy girl', null, null], ['men women', null, null], ['brother sister', null, null], ['brothers sisters', null, null], ['son daughter', null, null], ['wife husband', null, null], ['mother father', null, null], ['king queen', null, null],
  ['big small', /\bso$|\bhow$/, /^( bang\b| change\b)/], ['long short', /\b(as|so|how|too|very|years|months|weeks|hours|minutes|meters|days|all|in|a|\d+|centimeters|for)$/, /^( (ago|before|after|as|enough|way)\b|[.,-])/], ['cheap expensive', null, null], ['rich poor', null, null], ['hot cold', null, null], ['wet dry', null, null], ['strong weak', null, null], ['easy hard', /\b(work\w*|so|as|very)$/, /^(?! to\b)/], ['better worse', /\b(had|get|got|the|much|even|for the|know|knew)$/, /^ (known|off)\b/], ['best worst', /\b(his|her|their|at|do|did|its|my|worked|works)$/, /^( man\b| friend\w*\b| known\b| of all\b)/], ['early late', /\b(as|so|very|too|days|years|minutes|hours|weeks|of)$/, /^( enough\b| as\b| on\b|[.,;?!])/], ['inside outside', /\b(from|the)$/, null], ['above below', null, /^( all\b|[.,;?!])/],
  ['everybody nobody', /\b(not|Not|almost|Almost)$/, null], ['everyone nobody', /\b(not|Not|almost|Almost)$/, null], ['more less', null, /^(?! than\b)/], ['can cannot', null, /^( not\b| only\b| be\b|[.,;?!])/], ['could would', /\b(that|as|he|she|they|it|I|we|you|who|which)$/, /^( not\b| like\b| rather\b| have\b| be\b|[.,;?!])/], ['must can', null, /^( have\b| be\b| not\b|[.,;?!])/], ['but so', /[^,]$/, /^( that\b| much\b| many\b| also\b| only\b)/], ['because when', /\b(partly|only|just|simply|mainly|not|is|was|and)$/, /^ of\b/],
  ['opened closed', /\b(is|are|was|were|be|been|the|a|three|behind|had|has|have|firmly)$/, /^( up\b| his\b| her\b| their\b| fire\b| in\b)/], ['bought sold', null, null], ['won lost', null, /^( his\b| her\b| their\b| the hearts?\b| over\b)/], ['loved hated', null, null], ['started stopped', null, /^( to\b| in\b| with\b| at\b| as\b| from\b| on\b| by\b)/], ['white black', null, null], ['red blue green yellow', null, null], ['bigger smaller', null, null], ['higher lower', null, null], ['longer shorter', /\bno$|\bany$/, null], ['older younger', null, null], ['faster slower', null, null], ['largest smallest', null, null], ['oldest youngest', null, null]
].map(x => [x[0].split(' '), x[1], x[2]]);
const swapOf = (o, j) => {   // the words that could stand in the place of token j of this sentence
  const t = o.tk[j].t; if (!/^[a-z]+$/.test(t)) return []; const low = o.plain.toLowerCase(), ws = low.split(/[^a-z]+/);
  if (ws.filter(w => w === t).length !== 1) return [];
  const a = o.tk.slice(0, j).map(x => x.t).join('').trim(), b = o.tk.slice(j + 1).map(x => x.t).join('');
  return SWAP.flatMap(([L, na, nb], k) => !L.includes(t) || t === 'lost' || (na && na.test(a)) || (nb && nb.test(b)) || (/^(boy|men|brother|son|wife|mother|king)/.test(L[0]) && /\b(he|she|his|her|him|himself|herself|old)\b/.test(low)) || (/body$/.test(L[1]) && /\b(any\w*|ever|else|every\w*|knew|knows)\b/.test(low.replace(t, ''))) ? [] : L.filter(w => w !== t && !ws.includes(w) && (/^[aeiou]/.test(w) === /^[aeiou]/.test(t) || !/\ban?$/.test(a))).map(w => [w, k]));
};
EI.spots = r => {   // sentences with one small word changed; a story with too few of them also uses its target words
  if (r._sp) return r._sp;
  const occ = [];
  r.S.forEach(o => o.tk.forEach((t, j) => { if (t.tg && j > 0 && /^[a-z]+$/.test(t.t) && EI.W[t.lem]) occ.push({ o, j, t }); }));
  const good = occ.filter(x => { const n = x.o.plain.split(' ').length; return n >= 7 && n <= 17; }), out = [], usedP = new Set(), usedW = new Set();
  const C = []; r.S.forEach(o => { const n = o.plain.split(' ').length; if (n < 7 || n > 17) return; o.tk.forEach((t, j) => swapOf(o, j).forEach(([w, k]) => C.push({ o, j, w, k }))); }); const usedK = new Set();
  C.sort((a, b) => EI.hash(r.id + a.o.i + a.w) - EI.hash(r.id + b.o.i + b.w)).forEach(x => {
    const t = x.o.tk[x.j].t; if (out.length >= 3 || usedP.has(x.o.p) || usedK.has(x.k)) return; usedP.add(x.o.p); usedK.add(x.k);
    out.push({ t: 'error', k: 'c:spot', head: 'Listen and compare', head2: 'One word in the text is not the word you hear. Tap it.', audio: x.o.plain, q: x.o.tk.map((y, i) => i === x.j ? x.w : y.t).join(''), wrong: x.w, fix: t, why: x.o.vi });
  });
  good.sort((a, b) => EI.hash(r.id + a.o.i + a.j) - EI.hash(r.id + b.o.i + b.j)).forEach(x => {
    if (out.length >= 3 || usedP.has(x.o.p) || usedW.has(x.t.lem)) return;
    const low = x.o.plain.toLowerCase(), pos = EI.W[x.t.lem].pos.split(',')[0], vow = /^[aeiou]/.test(x.t.t);
    if (low.split(/[^a-z]+/).filter(w => w === x.t.t).length !== 1) return;
    const alt = occ.map(y => y.t).filter(y => y.lem !== x.t.lem && !usedW.has(y.lem) && EI.W[y.lem].pos.split(',')[0] === pos && FORM(y.t) === FORM(x.t.t) && /^[aeiou]/.test(y.t) === vow && !low.includes(y.t))
      .sort((a, b) => EI.hash(a.t + x.o.i) - EI.hash(b.t + x.o.i))[0] ||
      (FORM(x.t.t) === '0' && x.t.t === x.t.lem ? Object.values(EI.W).filter(e => e.level === r.level && e.diff < 3 && e.pos.split(',')[0] === pos && e.w !== x.t.lem && /^[a-z]+$/.test(e.w) && FORM(e.w) === '0' && /^[aeiou]/.test(e.w) === vow && !low.includes(e.w))
        .sort((a, b) => EI.hash(a.w + r.id) - EI.hash(b.w + r.id)).map(e => ({ t: e.w, lem: e.w }))[0] : null);   // stories with few target words borrow a word of the same level
    if (!alt) return;
    usedP.add(x.o.p); usedW.add(x.t.lem); usedW.add(alt.lem);
    out.push({ t: 'error', k: 'c:spot', head: 'Listen and compare', head2: 'One word in the text is not the word you hear. Tap it.', audio: x.o.plain, q: x.o.tk.map((t, j) => j === x.j ? alt.t : t.t).join(''), wrong: alt.t, fix: x.t.t, why: x.o.vi });
  });
  return (r._sp = out);
};
EI.emailNo = r => {   // the emails of a grammar point are used in turn by the stories that have it as their main point
  if (!EI._en) { EI._en = {}; const n = {}; EI.R.forEach(x => { const g = EI.mainGram(x); if (g) { n[g] = n[g] || 0; EI._en[x.id] = n[g]++; } }); }
  const E = EI.EM[EI.mainGram(r)]; return E && E.length ? EI._en[r.id] % E.length : -1;
};
EI.keepWords = (r, L) => {   // words for the words part: missed in Check yourself first; all right there = nothing to ask again
  const D = L && L.dr, first = (D && D.first) || {}, keys = Object.keys(first), fo = EI.focus(r).filter(w => EI.status(w) !== 'Known');
  const miss = [...new Set(keys.filter(k => first[k] !== 'ok').map(k => k.slice(2)))].filter(w => fo.includes(w));
  const seen = new Set(keys.map(k => k.slice(2))), rest = fo.filter(w => !seen.has(w)).sort((a, b) => EI.W[b].diff - EI.W[a].diff || EI.hash(r.id + a) - EI.hash(r.id + b));
  const have = new Set(); EI.cloze(r).forEach(c => c.blanks.forEach(b => have.add(b.lem)));
  return [...miss, ...rest].filter(w => have.has(w)).slice(0, 6);
};
/* Which kind of task comes now: the one this learner has not had for the longest time, so two stories in a row do not ask the same thing,
   and taking the practice again gives another task. L.ps = when the practice of a lesson was started. */
const lastKind = c => Math.max(0, ...Object.values(EI.S.lessons).map(l => l.q && l.q.some(x => x[0] === c) ? l.ps || 1 : 0));
EI.pickKind = cs => cs.map(c => [c, lastKind(c)]).sort((a, b) => a[1] - b[1])[0][0];
EI.missionQueue = (r, L, sound) => {
  const M = EI.ms(r), q = [], old = EI.practiceQueue(r), sp = sound ? EI.spots(r) : [], mg = EI.mainGram(r), en = EI.emailNo(r);
  const one = [M.ev ? 'S' : sp.length ? 't' : '', M.num ? 'n' : ''].filter(Boolean), two = [M.chat ? 'm' : M.fix ? 'f' : '', M.ask ? 'a' : '', M.note ? 'o' : ''].filter(Boolean);
  if (one.length) { const k = EI.pickKind(one); if (k === 't') sp.forEach((_, i) => q.push('t' + i)); else q.push(k); }
  if (two.length) q.push(EI.pickKind(two));
  else old.filter(x => (x[0] === 'p' || x[0] === 'x') && EI.sec(x[0] === 'p' ? r.practice[+x.slice(1)] : r.extra[+x.slice(1)]) === 'c').slice(0, 3).forEach(x => q.push(x));
  L.kw = EI.keepWords(r, L); if (L.kw.length) q.push('k');
  if (en >= 0) q.push('e|' + mg + '|' + en); else old.filter(x => x[0] === 'g').slice(0, 3).forEach(x => q.push(x));
  L.ps = Date.now(); return q;
};
/* A sentence written from notes (task "From notes to sentences"): are all the notes in it, are the verbs in the form of the model,
   and does the checker (js/check.js) find a mistake? Several models can be given; the closest one is used. */
const nWords = s => String(s).toLowerCase().replace(/’/g, "'").replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/(\d),(?=\d{3})/g, '$1').match(/[a-z0-9]+(?:['.-][a-z0-9]+)*/g) || [];
const SMALL = new Set('a an the of to in on at for with and or but by from as that it its is was were are be been'.split(' '));

const NL = { died: 'die', dies: 'die', dying: 'die', tied: 'tie', lied: 'lie', could: 'can', would: 'will', people: 'person', children: 'child', men: 'man', women: 'woman', feet: 'foot', teeth: 'tooth', mice: 'mouse', an: 'a', fixed: 'fix', mixed: 'mix', means: 'mean', repeated: 'repeat', agreed: 'agree', swung: 'swing', shot: 'shoot', stuck: 'stick', dug: 'dig', sank: 'sink', sunk: 'sink', froze: 'freeze', frozen: 'freeze', burnt: 'burn' };
EI.noteCheck = (text, line) => {
  const lem = w => (NL[w] || lemOf(w)).replace(/([a-z]{2}[^e])ed$/, '$1').replace(/e$/, '').replace(/([bdfgmnprt])\1$/, '$1'), mine = nWords(text), have = new Set(mine), lems = new Set(mine.map(lem)), same = (a, b) => { const A = nWords(b), S = new Set(A); return A.filter(w => have.has(w)).length / Math.max(A.length, mine.length); };
  const model = line.m.slice().sort((a, b) => same(text, b) - same(text, a))[0], M = nWords(model), keys = line.n.flatMap(nWords).filter(w => !SMALL.has(w));
  const miss = keys.filter(k => !have.has(k) && !lems.has(lem(k)) && !M.some(w => lem(w) === lem(k) && have.has(w)));
  const form = [...new Set(keys.filter(k => !miss.includes(k)).map(k => [k, M.find(w => lem(w) === lem(k))]).filter(x => x[1] && !have.has(x[1])).map(x => mine.find(w => lem(w) === lem(x[0])) + '>' + x[1]))].map(x => x.split('>'));
  const ing = form.filter(([w, x]) => !(/ing$/.test(w) && /^(was|were)$/.test(mine[mine.indexOf(w) - 1]) && !/ing$/.test(x)));   // was looking for looked: also right
  // a note that has a, an or the in the model needs some determiner in the learner's sentence, too
  const DET = /^(a|an|the|my|your|his|her|its|our|their|this|that|these|those|some|any|no|one|two|three|four|five|six|each|every|another|\d{1,3})$/, art = [];
  line.n.forEach(x => { const f = nWords(x), i = f.length ? M.findIndex((w, k) => k > 0 && w === f[0] && f.every((y, q) => M[k + q] === y)) : -1, j = mine.findIndex((w, k) => f.every((y, q) => mine[k + q] === y));
    if (i > 0 && j >= 0 && /^(a|an|the)$/.test(M[i - 1]) && !DET.test(mine[j - 1] || '') && !DET.test(mine[j - 2] || '') && !SMALL.has(f[0])) art.push([x, M[i - 1] + ' ' + x]); });
  const xs = EI.check ? EI.check(text) : [], real = xs.filter(x => x.fix == null || !/^[.,?! ]*$/.test(x.fix) && x.fix.toLowerCase().replace(/[.,]/g, '') !== String(text).substr(x.i, x.n).toLowerCase().replace(/[.,]/g, '')), n = keys.length;   // a missing full stop or capital letter is shown, but costs nothing
  const res = !mine.length || miss.length * 2 > n ? 'bad' : miss.length || ing.length || art.length || real.length ? 'hint' : 'ok';
  return { res, model, miss, form: ing.concat(art.filter(a => !xs.some(x => x.fix && nWords(x.fix).join(' ').includes(a[1])))), xs, extra: M.map(w => !have.has(w)) };
};
// the list Today offers: the best next story first, then stories on other topics; stories marked "I know this one" are left out
EI.skipped = id => !!((EI.S.skip || {})[id] || [])[0];
EI.setSkip = (id, on) => { (EI.S.skip || (EI.S.skip = {}))[id] = [on ? 1 : 0, Date.now()]; };
/* Which level Today takes its stories from: '' = the whole path, A2 first; one level; or two levels in turn ('A2+B1'). */
EI.pathLevel = () => {
  const p = EI.S.settings.path || '', [a, b] = p.split('+'); if (!b) return a;
  const last = EI.R.filter(r => (r.level === a || r.level === b) && EI.lessonDone(r.id)).map((r, i) => [EI.S.lessons[r.id].fin || EI.dayOf(r.id) * 864e5, i, r.level]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).pop();
  return last && last[2] === a ? b : a;
};
/* The last eight stories of a level went very well: offer one story of the next level, once in a while. */
EI.readyUp = () => {
  const S = EI.S, p = S.settings.path || '', lv = p.includes('+') || p === 'B2' ? '' : p || (['A2', 'B1'].find(l => EI.R.some(r => r.level === l && !EI.lessonDone(r.id) && !EI.skipped(r.id))) || ''), up = { A2: 'B1', B1: 'B2' }[lv]; if (!up) return null;
  const done = EI.R.filter(r => r.level === lv && EI.lessonDone(r.id) && S.scores[r.id]).sort((a, b) => S.scores[b.id].d - S.scores[a.id].d || b.n - a.n);
  if (done.length < 12 || done.length < (S.settings.upAsk || 0)) return null;
  const avg = Math.round(done.slice(0, 8).reduce((n, r) => n + S.scores[r.id].last, 0) / 8); if (avg < 85) return null;
  const tries = EI.R.filter(r => r.level === up && EI.lessonDone(r.id)).length, next = EI.R.filter(r => r.level === up && r.pass === 1 && !EI.lessonDone(r.id) && !EI.skipped(r.id)).sort((a, b) => a.est - b.est || a.n - b.n)[0];
  return next ? { lv, up, avg, next, n: done.length, tries } : null;
};
EI.nextReading = () => EI.nextReadings()[0] || null;
EI.nextReadings = () => {
  const S = EI.S, all = EI.R.filter(r => !EI.lessonDone(r.id)), left = all.filter(r => !EI.skipped(r.id));
  if (!left.length) return [];
  const lv = EI.pathLevel(), ofLv = lv ? left.filter(r => r.level === lv) : [], first = (ofLv.length ? ofLv : left)[0], pool = left.filter(r => r.level === first.level && r.pass === first.pass);
  const done = EI.R.filter(r => EI.lessonDone(r.id)), cnt = {}, W = S.settings.topics;
  done.forEach(r => { cnt[r.topic] = (cnt[r.topic] || 0) + 1; });
  const sum = Object.values(W).reduce((a, b) => a + b, 0) || 1;
  const order = done.slice().sort((a, b) => EI.dayOf(a.id) - EI.dayOf(b.id)), last2 = order.slice(-2);
  const score = r => (W[r.topic] || 0) / sum - (cnt[r.topic] || 0) / Math.max(1, done.length)
    - (last2.length === 2 && last2.every(x => x.region === r.region) ? 1 : 0) - ((W[r.topic] || 0) === 0 ? 5 : 0) - ((S.lessons[r.id] || {}).aside ? 9 : 0);
  return pool.slice().sort((a, b) => score(b) - score(a) || a.n - b.n);
};
// "Meanwhile": the unread story closest in time to this one that happens in another place
EI.meanwhile = r => {
  if (r.year == null) return null; const pl = EI.placeOf(r.id), T = EI.trailOf(r.id);
  const xs = EI.R.filter(x => x !== r && x.year != null && !EI.lessonDone(x.id) && !EI.skipped(x.id) && EI.placeOf(x.id) !== pl && !(T && EI.trailOf(x.id) === T) && LVN[x.level] <= LVN[r.level] + 1);
  const d = x => Math.abs(x.year - r.year), y = xs.sort((a, b) => d(a) - d(b) || LVN[a.level] - LVN[b.level] || a.n - b.n)[0];
  return y && d(y) <= Math.max(5, (2026 - r.year) / 12) ? y : null;
};
const LVN = { A2: 0, B1: 1, B2: 2 };
/* Search in stories, words and grammar; English or Vietnamese, with or without accents. */
const flat = x => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[’']/g, "'").trim();
EI.flat = flat;
// Typed with accents: the accents must match ("cầu" is not "câu"); typed without: accents are ignored. Vietnamese and English words match from their first letter.
const low = x => String(x || '').toLowerCase().normalize('NFC').replace(/[’']/g, "'").trim();
const has = (hay, t) => { for (let i = hay.indexOf(t); i >= 0; i = hay.indexOf(t, i + 1)) if (i === 0 || !/[\p{L}\d]/u.test(hay[i - 1])) return true; return false; };
EI.storyParts = r => r._tx || (r._tx = [r.title, r.predict.q + ' ' + r.era + ' ' + r.region + ' ' + ((EI.placeOf(r.id) || {}).name || '') + ' ' + EI.TOPICS[r.topic], r.fact.card].map(x => [low(x), flat(x)]));
EI.finder = q => { const ac = flat(q) !== low(q), k = ac ? 0 : 1, f = ac ? low(q) : flat(q), ts = f.split(/\s+/).filter(Boolean); return { f, k, ts, story: r => { const p = EI.storyParts(r), a = p[0][k], b = p[1][k], c = p[2][k]; if (has(a, f)) return 1; if (ts.every(t => has(a, t))) return 2; if (has(b + ' ' + c, f)) return 3; return ts.every(t => has(a, t) || has(b, t) || has(c, t)) ? 4 : 0; } }; };
EI.search = q => {
  if (flat(q).length < 2) return null; const F = EI.finder(q), n = F.k ? flat : low, by = xs => xs.filter(x => x[1]).sort((x, y) => x[1] - y[1] || (x[2] || 0) - (y[2] || 0)).map(x => x[0]);
  const wr = Object.values(EI.W).map(e => { const h = flat(e.hw), v = n(e.vi), vs = v.split(/[,;]\s*/); return [e, h === F.f ? 1 : vs.includes(F.f) ? 2 : vs.some(x => /^(cái|cây|con|chiếc|quả|trái|căn|ngôi|bức|cuốn|người|cai|cay|chiec|qua|trai|can|ngoi|buc|cuon|nguoi) /.test(x) && x.slice(x.indexOf(' ') + 1) === F.f) ? 3 : h.startsWith(F.f) ? 4 : has(v, F.f) && !/\p{L}/u.test(v[v.indexOf(F.f) + F.f.length] || '') ? 5 : 0, e.hw.length]; }), ws = by(wr);
  const en = wr.filter(x => x[1] === 2 || x[1] === 3).map(x => flat(x[0].hw));   // a Vietnamese word also finds the stories with its English word in the title
  return { ws, st: by(EI.R.map(r => { const k = F.story(r); return [r, k !== 1 && en.some(h => (' ' + EI.storyParts(r)[0][1].replace(/[^a-z0-9' ]/g, ' ') + ' ').includes(' ' + h + ' ')) ? 1.5 : k]; })),
    gs: EI.G.filter(g => { const x = n(g.title + ' ' + g.vi); return F.ts.every(t => has(x, t)); }) };
};
/* ---------- sentence search: how do people really say it? ----------
   All sentences of the stories, the word examples, the email lines and the mix-ups, with their translations. English words match in every form
   (decide = decided); a Vietnamese phrase is looked up in the translations. Also counts which words stand just before and after. */
const IRV = {}; ('lay laid|blow blew blown|feed fed|undertake undertook undertaken|spring sprang sprung|seek sought|undergo underwent undergone|swear swore sworn|forbid forbade forbidden|overcome overcame|be am is are was were been|have has had|do does did done|go goes went gone|say said|tell told|speak spoke spoken|see saw seen|take took taken|give gave given|get got gotten|make made|know knew known|think thought|come came|find found|leave left|feel felt|put|bring brought|begin began begun|keep kept|hold held|write wrote written|stand stood|hear heard|let|mean meant|set|meet met|run ran|pay paid|sit sat|lead led|grow grew grown|lose lost|fall fell fallen|send sent|build built|draw drew drawn|break broke broken|spend spent|cut|rise rose risen|drive drove driven|buy bought|wear wore worn|choose chose chosen|eat ate eaten|win won|teach taught|catch caught|fight fought|throw threw thrown|sell sold|fly flew flown|show showed shown|understand understood|become became|sleep slept|steal stole stolen|hide hid hidden|forget forgot forgotten|ring rang rung|sing sang sung|swim swam swum|drink drank drunk|bite bit bitten|shake shook shaken|wake woke woken|ride rode ridden|lend lent|deal dealt|dig dug|hang hung|bend bent|burn burned burnt|learn learned learnt|this these|that those|man men|woman women|child children|foot feet|tooth teeth|mouse mice|person people|good better best|bad worse worst|a an').split('|').forEach(l => { const ws = l.split(' '); ws.forEach(w => { IRV[w] = ws[0]; }); });
const lemOf = w => lem(w), lemC = new Map(), lem = w => { let x = lemC.get(w); if (x === undefined) { x = IRV[w] || EI.lemma(w) || w.replace(/(ies|ied)$/, 'y').replace(/(?<=[a-z]{3})(es|ed|ing|(?<!s)s)$/, ''); lemC.set(w, x); } return x; };
/* The meaning of any word: an entry of the word list, a basic word, or a word that is explained in one of the stories.
   Gives { e } or { vi, base }, or null. Endings (-s, -ed, -er, ’s) and irregular forms are taken off when needed. */
let GL = null;
let GP = null, GN = -1; const glAll = () => { if (GL) return GL; const n = EI.R.reduce((k, r) => k + (EI.has(r.id) ? 1 : 0), 0); if (GP && n === GN) return GP; GN = n; const g = GP = {}; EI.R.forEach(r => { if (EI.has(r.id)) for (const k in r.gloss || {}) { const v = r.gloss[k]; if (!/^\(/.test(v)) (g[k.toLowerCase()] = g[k.toLowerCase()] || []).push(v); } }); for (const k in g) g[k] = g[k].sort((a, b) => a.length - b.length)[0]; if (EI.allIn) GL = g; return g; };
/* The pairs of a word-family pattern: [{ a, b }] with { w, pos, vi } each; a = the word it starts from. Read once from the family cells of the word lists. */
let FP = null;
EI.famPairs = id => {
  if (!FP) {
    FP = {}; const L = { n: 'n', v: 'v', adj: 'j', adv: 'a' }, ps = t => t.split(/[,;/]/).map(x => L[x.trim()]).filter(Boolean), seen = new Set(), put = (k, a, b) => { const q = k + a.w + '>' + b.w; if (seen.has(q)) return; seen.add(q); (FP[k] || (FP[k] = [])).push({ a, b }); };
    const NO = new Set('patient prayer filler advertisement laughter traveller clearance previous package investment servant'.split(' ')), LIKE = new Set('speech speak choice choose thought think proof prove belief believe'.split(' ')), viOf = (w, c) => { const z = [EI.W[w], EI.W[w + '~' + ({ j: 'adj', a: 'adv' }[c] || c)]].find(z => z && ps(z.pos).includes(c)); return EI.FV[w + '~' + c] || (z ? z.vi : EI.FV[w] || EI.BA[w] || (EI.W[w] ? EI.W[w].vi : '')); };
    Object.values(EI.W).forEach(e => { const w = e.hw.toLowerCase(); if (!e.fam || /[^a-z]/.test(w)) return;
      e.fam.split(/,\s*(?=[a-z-]+ \()/i).forEach(f => { const m = f.trim().match(/^([a-z]+) \(([^)]+)\)$/i); if (!m) return; const o = m[1].toLowerCase();
        if (o !== w && o.slice(0, 3) !== w.slice(0, 3) && !(LIKE.has(o) && LIKE.has(w))) return;
        ps(e.pos).forEach(p => ps(m[2]).forEach(q => {
          if (o === w) { if (p !== q && /[nv]/.test(p) && /[nv]/.test(q)) { const at = c => { const z = [EI.W[w], EI.W[w + '~' + c]].find(z => z && ps(z.pos)[0] === c) || (EI.W[w] && ps(EI.W[w].pos).includes(c) ? EI.W[w] : null); return EI.FV[w + '~' + c] || (z ? z.vi : ''); }; put('same', { w, pos: 'n', vi: at('n') }, { w, pos: 'v', vi: at('v') }); } return; }
          for (const [a, b] of [[{ w, pos: p }, { w: o, pos: q }], [{ w: o, pos: q }, { w, pos: p }]]) {
            const k = EI.FA.find(x => x.re && x.from.includes(a.pos) && x.to === b.pos && x.re.test(b.w) && !NO.has(b.w) && !(x.id === 'noun' && /(ize|en)$/.test(a.w)) && !(x.id === 'verb' && /(or|er|ed|ist|ant|ism)$/.test(a.w)) && !(x.re.test(a.w) && b.w.length <= a.w.length) && (b.w.length > a.w.length - 2 || x.id === 'noun')); if (!k) continue;
            a.vi = viOf(a.w, a.pos); b.vi = viOf(b.w, b.pos); if (a.vi && b.vi) put(k.id, a, b); break;
          } })); }); });
  }
  return FP[id] || [];
};
/* A phrase around the word j of a sentence: gave … up, in front of (data/phrasal.js). Gives { en, vi, at: [token numbers] } for the longest one, or null. */
EI.PHR = {}; EI.phrasal = txt => txt.trim().split(/(?:; |\n)(?=[a-z][a-z'* ]*=)/).forEach(x => { const i = x.indexOf('='), k = x.slice(0, i).trim(), gap = k.includes('*'), ws = k.replace('*', '').split(' '); (EI.PHR[ws[0]] = EI.PHR[ws[0]] || []).push({ ws, gap, en: ws.join(' '), vi: x.slice(i + 1).trim() }); });
const PART = new Set('up down in out on off away back over into for after of to with from by apart together around at'.split(' ')), NOUNB = /^(the|a|an|my|your|his|her|its|our|their|this|that|no|any|some|each|every|first|last|good|best|main|new|two|three)$/;
const POSS = new Set("my your his her its our their one's".split(' '));
EI.phraseAt = (o, j) => {
  const tk = o.tk, ix = []; tk.forEach((t, k) => { if (t.w) ix.push(k); }); const p = ix.indexOf(j); if (p < 0) return null; const w = k => tk[ix[k]].t.toLowerCase().replace(/’/g, "'"), clear = k => { for (let q = ix[k - 1] + 1; q < ix[k]; q++) if (/[^\s]/.test(tk[q].t)) return false; return true; }; let best = null;
  for (let s = Math.max(0, p - 7); s <= p; s++) for (const ph of EI.PHR[w(s)] || EI.PHR[lem(w(s))] || []) {
    const at = [s]; let k = s + 1, ok = true;
    for (let q = 1; q < ph.ws.length && ok; q++) { const x = ph.ws[q], hit = k2 => k2 < ix.length && (x === "one's" ? POSS.has(w(k2)) : w(k2) === x); let g = q === 1 && ph.gap ? 3 : 0; while (g > 0 && k < ix.length && !hit(k) && clear(k)) { k++; g--; } if (hit(k) && clear(k)) at.push(k++); else ok = false; }
    if (ok && /^(in|on|at)$/.test(ph.ws[0]) && ph.ws[ph.ws.length - 1] !== 'of' && k < ix.length && w(k) === 'of') ok = false;   // in pieces of glass
    if (ok && ph.ws.length === 2 && PART.has(ph.ws[1]) && s > 0 && clear(s) && NOUNB.test(w(s - 1))) ok = false;   // your results in …
    if (ok && ph.en === 'result in' && w(s) === 'results' && !(s > 0 && /^(it|this|that|which|often|also|usually)$/.test(w(s - 1)))) ok = false;
    if (ok && at.includes(p) && (!best || ph.ws.length > best.n)) best = { en: ph.en, vi: ph.vi, n: ph.ws.length, at: at.map(k => ix[k]) };
  }
  return best;
};
/* What a learner types may use British spelling or number words (v0.75): both sides are brought to one form before they are compared. */
const US = (() => {
  const m = new Map(), add = (a, b) => m.set(a, b);
  'colour favour flavour harbour honour humour labour neighbour behaviour rumour vapour armour endeavour savour odour tumour vigour favourite neighbourhood'.split(' ').forEach(w => ['', 's', 'ed', 'ing', 'ful', 'able', 'less', 'er', 'ers', 'al'].forEach(x => add(w + x, w.replace('our', 'or') + x)));
  'organ real recogn apolog critic emphas final maxim minim optim special standard summar symbol util visual author character civil colon modern memor hospital general normal prior random stabil steril sympath industrial custom digit patron capital commercial neutral popular public social terror equal familiar harmon legal local mobil categor'.split(' ').forEach(w => ['e', 'ed', 'es', 'ing', 'er', 'ers', 'ation', 'ations'].forEach(x => add(w + 'is' + x, w + 'iz' + x)));
  'analys paralys'.split(' ').forEach(w => ['e', 'ed', 'es', 'ing', 'er'].forEach(x => { if (w + x !== 'analyses') add(w + x, w.slice(0, -1) + 'z' + x); }));
  'centre metre kilometre centimetre millimetre litre theatre fibre calibre'.split(' ').forEach(w => ['', 's', 'd'].forEach(x => add(w + x, w.slice(0, -2) + 'er' + (x === 'd' ? 'ed' : x))));
  'travel cancel label model signal fuel level quarrel tunnel counsel'.split(' ').forEach(w => ['ed', 'ing', 'er', 'ers', 'or', 'ors'].forEach(x => add(w + 'l' + x, w + x)));
  'mould moulds moulded moulding moulder|mold molds molded molding molder;grey greys|gray grays;tyre tyres|tire tires;programme programmes|program programs;cheque cheques|check checks;defence offence licence licences|defense offense license licenses;practise practised practises practising|practice practiced practices practicing;catalogue catalogues|catalog catalogs;aluminium|aluminum;plough ploughs ploughed|plow plows plowed;sceptical|skeptical;ageing|aging;judgement judgements|judgment judgments;enquiry enquiries|inquiry inquiries;storey storeys|story stories;kerb|curb;pyjamas|pajamas;mum mums|mom moms;learnt burnt dreamt spelt spilt leapt smelt|learned burned dreamed spelled spilled leaped smelled;aeroplane aeroplanes|airplane airplanes;moustache|mustache;cosy|cozy;artefact artefacts|artifact artifacts;sulphur|sulfur;jewellery|jewelry;marvellous|marvelous;skilful|skillful;fulfil fulfils|fulfill fulfills;enrol|enroll;draught draughts|draft drafts'.split(';').forEach(l => { const [a, b] = l.split('|').map(x => x.split(' ')); a.forEach((w, i) => add(w, b[i])); });
  return m;
})();
EI.us = s => s.replace(/\bper cent\b/g, 'percent').replace(/[a-z]+/g, w => US.get(w) || w);
EI.uk = s => (String(s).toLowerCase().match(/[a-z]+/g) || []).some(w => US.has(w));
const NW = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TENS = ' twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
// number words up to 99 as digits: “twenty seven” and “27” are the same answer; 21st = 21
EI.num = s => s.replace(new RegExp('\\b(' + TENS.slice(1).join('|') + ')(?: (' + NW.slice(1, 10).join('|') + '))?\\b', 'g'), (_, t, u) => (TENS.indexOf(t) + 1) * 10 + (u ? NW.indexOf(u) : 0)).replace(new RegExp('\\b(' + NW.join('|') + ')\\b', 'g'), w => NW.indexOf(w)).replace(/\b(\d+)(st|nd|rd|th)\b/g, '$1');
/* A word typed into a gap that is not the one the sentence was made for (v0.74).
   'form': the right word in another form (invents for invented). 'syn': another English word with a meaning they share (large for huge): right in sense, so it is not counted as forgotten.
   'fam': another word of the same family (success for succeed): one more try, for the part of speech. */
const senses = v => String(v || '').replace(/\([^)]*\)/g, '').split(/[,;/…·]/).map(x => x.trim().toLowerCase().replace(/^(rất|sự|bị|được|một cách) /, '')).filter(x => x.length > 1 && !/^(bia|từ|để|đã|làm|mà|có|bị|lấy|đặt|sau|ông|người|với|lịch sử)$/.test(x));
const NOF = new Set('asset assess|bill billion|celebration celebrity|chart charity|counter county|count county|count counter|courage court|factor factory|general generous|generation generous|hearing heart|import importance|liter literary|liter literature|magnification magnificent|median medical|mental mention|mental mentor|mention mentor|mineral miner|mine mineral|pass passion|passage passion|past paste|port portion|prevent previous|probable probe|secret secretary|several severe|star stare|star start|stare start|tail tailor|though thought|unit unite|will willing|parting partly|text texture|proceed process|intend intent|creation creature|creative creature'.split('|').map(x => x.split(' ').sort().join(' ')));
const SUF = /^(|e|y|d?e|s?ion|a?tion|al|ial|[iu]?ous|ly|i?ly|ment|i?ness|ful|less|er|or|ing|i?ty|ive|i?cal|ic|i?an|[ae]nce|[ae]nt|ist|t|th|age|ure|ss|ed|able|ible|ize|ism|ary|ery)$/;
EI.close = (w, typed) => {
  let v = String(typed || '').trim().toLowerCase().replace(/’/g, "'"); const e = EI.W[w]; if (!e || !/^[a-z][a-z' -]+$/.test(v)) return null;
  v = EI.us(v); const hw = e.hw.toLowerCase(), x = EI.look(v), k = EI.lemma(v), m = senses(e.vi), pos = p => String(p || '').split(/[ ,]+/);
  if ((k && EI.hw(k).toLowerCase() === hw) || (x && x.base.toLowerCase() === hw)) return { k: 'form', base: hw };
  if (!x || v.includes(' ')) return null;
  const b = x.base.toLowerCase(), n = [...b].findIndex((c, i) => c !== hw[i]), p = n < 0 ? b.length : n;   // success for succeed: the same family, another part of speech
  if ((p >= 4 && !NOF.has([b, hw].sort().join(' ')) && SUF.test(b.slice(p)) && SUF.test(hw.slice(p))) || (e.fam || '').split(/[^a-z]+/i).includes(b)) return { k: 'fam', base: b, pos: e.pos };
  const all = (x.e ? Object.values(EI.W).filter(y => y.hw === x.e.hw && pos(y.pos).some(p => pos(e.pos).includes(p))).map(y => y.vi) : [x.vi]).concat(x.alt || []);
  const hit = all.flatMap(senses).find(q => m.includes(q)); return hit ? { k: 'syn', base: x.base, vi: hit } : null;
};
EI.look = w0 => {
  const w = String(w0).toLowerCase().replace(/’/g, "'"), W = EI.W, G = glAll(), B = EI.BA;
  const one = x => { if (B[x] && !W[x]) return { vi: B[x], base: x, basic: 1 }; const k = W[x] ? x : EI.lem1(x); if (k && W[k]) return { e: W[k], base: W[k].hw, alt: B[k] || B[x] }; const y = IRV[x]; if (y && y !== x) { if (B[y]) return { vi: B[y], base: y, basic: 1 }; if (W[y]) return { e: W[y], base: y }; } return null; };
  const vb = r => { if (!r) return r; if (EI.BF[w]) return Object.assign(r, r.e ? { alt: EI.BF[w] } : { vi: EI.BF[w] });   // -ed and -ing: the meaning of the verb, when the word also has another one
    if (r.e && !r.alt && /(ed|ing)$/.test(w) && r.base.toLowerCase() !== w && !/\bv\b/.test(r.e.pos)) { const b = r.base.toLowerCase(), z = W[b + '~v'], v = EI.FV[b + '~v'] || (z && z.vi); if (v) r.alt = v; } return r; };
  let r = vb(one(w)); if (r) return r; const nm = /^[A-Z]/.test(String(w0)) && !/^(old|new|bigg|high|long|bett|lat|earli|fast|cheap|low|larg|small|great|strong|hard|easi|young|warm|cold|clos|near|deep)(er|est)$/.test(w); if (EI.BF[w]) return { vi: EI.BF[w], base: w }; if (/(er|est|ly|ers)$/.test(w) && G[w] && !nm) return { vi: G[w], base: w };   // Miller is not a mill
  const c = []; if (/'s?$/.test(w)) c.push(w.replace(/'s?$/, '')); if (/s'$/.test(w)) c.push(w.slice(0, -2)); if (/ies$|ied$|ier$|iest$|ily$/.test(w)) c.push(w.replace(/(ies|ied|ier|iest|ily)$/, 'y'));
  [/s$/, /es$/, /ed$/, /ing$/, /er$/, /est$/, /ly$/, /r$/, /st$/, /d$/].forEach(q => { if (q.test(w) && w.length > 3 && !(nm && /^\/(er|r|st|est|d)\$/.test(String(q)))) { const x = w.replace(q, ''), k = String(q); if (/^\/(d|r|st)\$/.test(k) && !/e$/.test(x) || k === '/es$/' && !/(s|x|z|ch|sh|o)$/.test(x)) return; c.push(x); if (/ing$|ed$/.test(w)) { if (/^[^aeiou]*[aeiou][bdgmnprt]$/.test(x)) c.splice(c.indexOf(x), 0, x + 'e'); else c.push(x + 'e'); } if (/(.)\1$/.test(x)) c.push(x.slice(0, -1)); } });
  for (const x of c) if (x.length > 1 && (r = vb(one(x)))) return r;   // breaks = break: the everyday word first, then what another story said about this form
  if (EI.BF[w]) return { vi: EI.BF[w], base: w }; if (G[w]) return { vi: G[w], base: w }; for (const x of c) if (x.length > 1 && G[x]) return { vi: G[x], base: x };
  if (/^[a-z]+-[a-z]/.test(w)) { const ps = w.split('-').map(x => EI.look(x)); if (ps.every(Boolean)) return { vi: ps.map((x, i) => w.split('-')[i] + ': ' + (x.e ? x.e.vi : x.vi)).join(' · '), base: w }; }
  return null;
};
/* A long sentence in the pieces a reader takes it in (v0.29): the breaks a voice makes, found by the small words that open a phrase.
   Every way to cut is given a cost (a bad place to stop, a piece too short or too long) and the cheapest one is taken. */
const PC = (() => {
  const S = s => new Set(s.split(' ')), c1 = S('because although though when while if who which whose where until unless whether why how'), c2 = S('and but or before after since that what so than nor yet'),
    pre = S('in on at from for with by into onto through during without between under over behind near across around against along among above below inside outside toward towards like about beyond despite within instead next except besides until upon as to'),
    glue = S('used led filled covered made put full afraid proud sure ready kind have has had going able want wanted wants need needed needs ought started began tried try trying seemed seem like liked due according close next similar thanks listen listened belong belongs belonged up out down back off away because such as more less rather other far long soon much many'),
    det = S('the a an my your his her its our their this these those some any no every each two three four five'), pro = S('i you he she it we they there');
  const cost = (a, b, c, punct) => {   // to stop between the words a and b (c comes after b)
    if (punct) return punct;
    if (a === 'of' || a === 'the' || a === 'a') return 16;
    if (a === 'not' || a === 'only' || a === 'even' || a === 'just') return 12;
    if (pre.has(a) && !/^(before|after|since|until|as|to|like|about|over|around|near|inside|outside|behind|below|above|along|through|across|under)$/.test(a)) return 16;
    if (c1.has(b)) return c1.has(a) || c2.has(a) || pre.has(a) || a === 'even' || a === 'exactly' || a === 'know' ? 9 : /^(why|how)$/.test(b) ? 3 : 1;
    if (b === 'and' || b === 'but' || b === 'or') return det.has(c) || pro.has(c) ? 1.5 : 3.5;
    if (b === 'that') return pre.has(a) || c2.has(a) || a === 'so' ? 14 : a === 'all' || a === 'everything' || a === 'is' || a === 'was' ? 5 : 2;
    if (b === 'before' || b === 'after' || b === 'since') return /^(years?|days?|weeks?|months?|minutes?|hours?|long|just|soon|shortly|right|ever|even|look|looked|looking|named|the)$/.test(a) ? 7 : 1.5;
    if (b === 'than') return /^(more|less|other|rather)$/.test(a) ? 10 : 4;
    if (b === 'so' || b === 'what' || b === 'yet' || b === 'nor') return b === 'what' && !pre.has(a) ? 4 : 12;
    if (b === 'of') return 11;
    if (b === 'to') return glue.has(a) ? 9 : 3;
    if (b === 'as') return a === 'such' || a === 'well' || a === 'same' ? 8 : c === 'well' || c === 'far' ? 6 : /^(as|if)$/.test(a) ? 14 : 5;
    if (b === 'like' || b === 'about' || b === 'over' || b === 'around' || b === 'up') return pre.has(a) || det.has(a) || pro.has(a) || a === 'would' ? 14 : 5;
    if (pre.has(b)) return pre.has(a) || det.has(a) || c2.has(a) || glue.has(a) || pro.has(a) ? 8 : /^(is|are|was|were|be|been|am)$/.test(a) ? 5 : 3;
    if (b === 'it' || b === 'you') return 13;
    if (pro.has(b) && !c1.has(a) && !c2.has(a) && !pre.has(a) && !/^(is|are|was|were|did|do|does|can|could|will|would|had|has|have|should|must)$/.test(a)) return 5;
    if (/^(is|are|was|were|will|would|can|cannot|could|should|must|may|might|did|does|do)$/.test(b) && !pro.has(a) && !/^(who|which|that|what|and|but|not|also|never|always|often|then|still)$/.test(a)) return 6;
    return 15;
  };
  const len = n => n === 1 ? 7 : n === 2 ? 2.5 : n <= 7 ? 0 : n === 8 ? 2 : 2 + (n - 8) * 3;
  return { cost, len };
})();
EI.pieces = text => {
  const ps = String(text).split(/\s+/).filter(Boolean), raw = [];   // words with their marks; a lone dash stays with the word before it
  ps.forEach(p => /[A-Za-z0-9]/.test(p) || !raw.length ? raw.push(p) : raw[raw.length - 1] += ' ' + p);
  const w = raw.map(p => p.toLowerCase().replace(/[’]/g, "'").replace(/^[^a-z0-9]+|[^a-z0-9%]+$/g, '')), n = raw.length;
  if (n < 4) return [text];
  const best = [0], from = [0];
  for (let i = 1; i <= n; i++) { best[i] = 1e9; for (let j = Math.max(0, i - 14); j < i; j++) {
    const e = raw[i - 1], p = i === n ? 0 : /[;:—–]$/.test(e) || /[.!?]["”']?$/.test(e) && !/^(mr|mrs|ms|dr|st|no|vs|u\.s|a\.m|p\.m|[a-z])$/.test(w[i - 1]) ? 0.01 : /,["”']?$/.test(e) ? (/^[A-Z]?[a-z]+,$/.test(e) && i - j <= 2 && !/^(and|but|or|which|who|so)$/.test(w[i]) ? 1.5 : 0.01) : 0;
    const in1 = raw.slice(j, i - 1).reduce((t, q, k) => t + (!/[,;:]$/.test(q) ? 0 : /^(because|although|but|who|which|when|where|so|if|while)$/.test(w[j + k + 1]) ? 6 : k > 1 ? 3 : 0), 0), x = best[j] + in1 + PC.len(i - j) + (i === n ? 0 : PC.cost(w[i - 1], w[i], w[i + 1] || '', p) + 1.2); if (x < best[i]) { best[i] = x; from[i] = j; } } }
  const out = []; for (let i = n; i > 0; i = from[i]) out.unshift(raw.slice(from[i], i).join(' ')); return out;
};
/* ---------- how words join in a spoken sentence ("How it sounds" and Sounds → When words meet) ----------
   EI.flow(text) → [{ t, sp, w, weak, ipa, str, join, cut }]: t = piece of text, w = is a word, str = carries the beat of the sentence, weak + ipa = small word and
   how it is said in a sentence, join = how it runs into the next word (link, flap, ch, same, j, w), cut = number of letters at the end (or -1 = the first h) that fast speech
   leaves out. Rules for American English, from the phonetic spelling of the word list; the slow voice of the site says some of these sounds more fully. */
const WK = Object.fromEntries('to tə|the ðə|a ə|an ən|and ən|of əv|for fər|from frəm|at ət|as əz|than ðən|or ər|but bət|that ðət|can kən|could kəd|would wəd|should ʃəd|must məst|was wəz|were wər|are ər|am əm|have əv|has əz|had əd|does dəz|you jə|your jər|them ðəm|him ɪm|his ɪz|her ər|us əs|some səm|there ðər|is |in |on |it |its |he |she |we |they |i |my |our |their |be |been |by |with |if |this |these |those |who |which |when |so |up |out |into |about |will |do |did |may |might |not |because |until |while |also '.split('|').map(x => [x.split(' ')[0], x.slice(x.indexOf(' ') + 1)]));
const VS = /^[iɪeɛæʌɑɔʊuəɜɝɚoa]/, PUN = /^[,.;:!?—–()“”"…]/;
// first and last sound of a word: the word list knows most of them, endings and spelling give the rest
const sndOf = w => {
  const l = w.toLowerCase().replace(/’/g, "'"), clean = s => s.replace(/[/ˈˌ().ː\s]/g, '').split(',')[0]; let e = EI.W[l], ip = e && e.ipa ? clean(e.ipa) : '';
  if (!ip) { const b = EI.lemma(l), x = EI.W[b]; if (x && x.ipa) { const p = clean(x.ipa), z = p.slice(-1), first = l[0] === b[0]; if (first) { if (/ing$/.test(l)) ip = p + 'ɪŋ'; else if (/ed$/.test(l)) ip = p + (/[td]/.test(z) ? 'ɪd' : /[pkfsʃθ]/.test(z) || /tʃ$/.test(p) ? 't' : 'd'); else if (/s$/.test(l)) ip = p + (/[szʃʒ]/.test(z) || /dʒ$/.test(p) ? 'ɪz' : /[ptkfθ]/.test(z) ? 's' : 'z'); else if (/er$/.test(l)) ip = p + 'ər'; else if (/est$/.test(l)) ip = p + 'ɪst'; else if (/ly$/.test(l)) ip = p + 'li'; } } }
  if (ip) return [ip[0], ip.slice(-2)];
  const FN = { they: 'eɪ', he: 'hi', she: 'ʃi', we: 'wi', be: 'bi', me: 'mi', i: 'aɪ', my: 'aɪ', by: 'aɪ', why: 'aɪ', so: 'oʊ', go: 'oʊ', no: 'oʊ', who: 'hu', do: 'du', two: 'tu', you: 'ju', now: 'aʊ', how: 'aʊ' }[l], a = /^(hour|honest|honor|heir)/.test(l) ? 'a' : /^(uni[^nm]|use|usu|eu|one|once|y)/.test(l) ? 'j' : /^[aeiou]/.test(l) ? 'ə' : l[0] === 'c' ? 'k' : l[0];
  if (FN) return [a, FN];
  let z = l.replace(/'s$/, 's').replace(/[^a-z]/g, ''); z = /gh$/.test(z) ? (/(enough|laugh|cough|rough|tough)$/.test(z) ? 'ʌf' : 'aɪ') : /[aeo]y$/.test(z) ? 'eɪ' : /y$|ie$/.test(z) ? 'li' : /w$/.test(z) ? 'oʊ' : /[^aeiou][aiou]$|[aeiou]{2}$/.test(z) ? 'ə' : /e$/.test(z) && z.length > 2 ? z.slice(-3, -1) : z.slice(-2);
  return [a, z.replace(/x$/, 'ks').slice(-2).replace(/c$/, 'k').replace(/ck$/, 'k')];
};
EI.flow = text => {
  const T = (String(text).match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*|\d[\d,.]*\d|\d|\s+|[^\sA-Za-z\d]+/g) || []), W = [];
  T.forEach(t => { if (/^\s+$/.test(t)) { if (W.length) W[W.length - 1].sp = true; } else W.push({ t, w: /^[A-Za-z]/.test(t) }); });
  const brk = new Set(); { let n = 0; EI.pieces(text).forEach(p => { n += (p.match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g) || []).length; brk.add(n); }); }
  let n = 0; W.forEach((x, k) => {
    if (!x.w) return; n++; const l = x.t.toLowerCase().replace(/’/g, "'"), nx = W[k + 1], pv = W[k - 1], nl = nx && nx.w ? nx.t.toLowerCase() : '', end = !nx || !nx.w && PUN.test(nx.t), pl = pv && pv.w ? pv.t.toLowerCase() : '';
    x.end = end || brk.has(n); let wk = WK[l];
    if (wk !== undefined && (end && !/^(it|them|him|her|us|you|me|there|he|she|we|they|i)$/.test(l) || l === 'not' || l === 'that' && (/^(is|was|day|year|one|time|night|moment|morning|means|would|'s)$/.test(nl) || !pl && nl !== 'the') || /^(have|has|had)$/.test(l) && !(nl === 'been' || nl === 'not' || nl && (EI.lemma(nl) || nl) !== nl && /(ed|en|wn|t|d|e|m|k|g)$/.test(nl) && !/^(his|less|better|worse|best)$/.test(nl)) || /^(up|out|so|also|because|until|while|this|these|those|about|do|did|when)$/.test(l) && (l !== 'do' && l !== 'did' || !/^(you|they|we|he|she|it|i|not)$/.test(nl)))) wk = undefined;
    x.weak = wk !== undefined; x.ipa = wk || ''; x.str = wk === undefined && !/^(when|because|until|while|about|also)$/.test(l);
    if (l === 'the' && nl && VS.test(sndOf(nl)[0])) x.ipa = 'ði'; if (l === 'to' && nl && VS.test(sndOf(nl)[0])) x.ipa = 'tu';
    x.s = sndOf(l); if (x.weak && x.ipa) x.s = [x.ipa[0], x.ipa.slice(-2)];
    if (/^(have|has|had|him|his|her)$/.test(l) && x.weak && pl && !(pv && pv.end)) x.cut = -1; else if (/^(have|has|had|him|his|her)$/.test(l) && x.weak) { x.s[0] = 'h'; x.ipa = { have: 'həv', has: 'həz', had: 'həd', him: 'hɪm', his: 'hɪz', her: 'hər' }[l]; }
  });
  W.forEach((x, k) => {
    const y = W[k + 1]; if (!x.w || !y || !y.w || x.end || /-/.test(y.t[0])) return;
    const z = x.s[1].slice(-1), z2 = x.s[1].slice(0, -1).slice(-1), a = y.s[0], V = VS.test(a), l = x.t.toLowerCase(), cons = !VS.test(z);
    if (y.t.toLowerCase() === 'you' && z === 't' || y.t.toLowerCase() === 'you' && z === 'd' || z === 't' && a === 'j' && /^(last|next)$/.test(l)) x.join = z === 't' ? 'ch' : 'j2';
    else if (V && cons) x.join = z === 't' && (VS.test(z2) || z2 === 'r') ? 'flap' : 'link';
    else if (V) x.join = /[iɪ]/.test(z) ? 'j' : /[uʊ]/.test(z) ? 'w' : '';
    else if (/[td]/.test(z) && z2 && !VS.test(z2) && z2 !== 'r' && z2 !== 'l' && !/[hwjrð]/.test(a) && /[td]$/.test(l) && !/ed$/.test(l) && !/^(and|not)$/.test(l)) x.cut = 1;   // -ed is left alone: it carries the grammar
    else if (z === a && cons || /[θð]/.test(z) && /[θð]/.test(a) || z === 'z' && a === 's' || /[td]/.test(z) && /[td]/.test(a)) x.join = 'same';
  });
  return W;
};
// what a learner can hear in one sentence: kind → the pieces that show it
EI.flowKinds = W => { const K = {}, add = (k, i) => (K[k] = K[k] || []).push(i); W.forEach((x, i) => { if (!x.w) return; if (x.weak && x.ipa && !/^(a|an|the)$/i.test(x.t)) add('weak', i); if (x.join === 'link') add('link', i); if (x.join === 'flap') add('flap', i); if (x.cut === 1) add('cut', i); if (x.cut === -1) add('h', i); if (x.join === 'j' || x.join === 'w') add('glide', i); if (x.join === 'ch' || x.join === 'j2') add('you', i); if (x.join === 'same') add('same', i); }); return K; };
EI.JO = []; EI.joins = xs => { EI.JO = xs; };
/* "Read an email": a pasted text as paragraphs of sentences, each a row of pieces { t, w (a word), p (an expression of data/mail.js), d (a date or deadline) }.
   ask: sentences that want something from the reader; when: dates and deadlines in the text. Found from signs in the text, not understood. */
let MLR = null;
const mlRx = () => { if (MLR) return MLR; const cs = {}, ci = {}; EI.ML.forEach(x => x.fs.forEach(f => { (/[A-Z&].*[A-Z&]|\d[A-Z]/.test(f.replace(/\bI\b/g, '')) ? cs : ci)[f.replace(/’/g, "'")] = x; }));
  const mk = (o, fl) => new RegExp("(?<![\\p{L}\\d'-])(?:" + Object.keys(o).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&').replace(/ /g, '\\s+')).join('|') + ")(?![\\p{L}\\d]|'\\p{L}|-\\p{L})", fl);
  const lc = {}; for (const k in ci) lc[k.toLowerCase()] = ci[k]; return (MLR = { cs, lc, a: mk(cs, 'gu'), b: mk(ci, 'giu') }); };
const MON = '(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\.?', WD = '(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|mon|tues?|wed|thu(?:rs?)?|fri)', DAYX = '(?:(?:this |next |on )?' + WD + '(?: (?:morning|afternoon|evening|noon))?|' + MON + ' \\d{1,2}(?:st|nd|rd|th)?(?:, ?\\d{4})?|\\d{1,2}(?:st|nd|rd|th)? (?:of )?' + MON + '(?:,? \\d{4})?|\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4}|\\d{4}-\\d\\d-\\d\\d|(?<=(?:by|before|on|due|until|after|from) )\\d{1,2}/\\d{1,2}(?!/?\\d)|today|tonight|tomorrow(?: morning| afternoon| evening)?|(?:this|next) (?:week|month)|(?:the )?end of (?:the |this |next )?(?:day|week|month|year)|EOD|COB|EOW|noon)';
const WHEN = new RegExp('\\b(?:(?:by|before|until|till|no later than|not later than|due(?: on| by)?|on|after|from) )?(?:' + DAYX + '|\\d{1,2}(?::\\d\\d)? ?(?:a\\.m\\.|p\\.m\\.|am|pm)|\\d{1,2}:\\d\\d)(?:,? (?:at |on )?(?:' + DAYX + '|\\d{1,2}(?::\\d\\d)? ?(?:a\\.m\\.|p\\.m\\.|am|pm)))*(?![\\p{L}\\d])|\\bwithin (?:the next )?(?:\\d+|one|two|three|four|five|six|seven|ten|a) (?:business |working )?(?:hours?|days?|weeks?)|\\bin (?:\\d+|two|three|four|five) (?:business |working )?(?:hours|days|weeks)\\b|\\bASAP\\b|\\bas soon as possible\\b', 'giu');
const POLITE = /do(?: not|n't) hesitate|feel free|please (?:see|find) (?:attached|enclosed|below)|no action|any (?:further |other )?(?:questions|concerns)|questions or concerns|accept (?:our|my) apolog|please (?:note|be advised|be informed)|kindly note|thank you|thanks for|keep you posted/i;
const ASK = /^(?:(?:\d+[.)]|[-*•–])\s*)?(?:then |also,? |just |first,? )?(?:send|check|confirm|reply|submit|provide|review|share|call|measure|re-measure|remeasure|sort|quarantine|hold|stop|copy|use|add|remove|make sure|be sure|do not|don't(?! (?:worry|hesitate))|remember to|see if|have (?:a look|someone)|bring|update|re-run|rerun|mark|attach|include|follow|wait|ship|join|fill (?:in|out)|sign|return|revise|correct|replace|go ahead|hold off|label|pack|keep (?!in touch|up)|run (?!\d)|put|double-check|ask|tell|move|start|finish|take (?!care)|let's|don't forget)\b(?! (?:is|was|are|were)\b)|^(?:\d+[.)]|[-*•–])\s*[A-Z][\w-]+(?: (?:and|&) [A-Z]\w+| team| side)? to [a-z]|\b(?:please|pls|kindly|(?:it would|it'd) be (?:good|great|nice|helpful|better|best) (?:to|if)|it (?:would|'d) help|i was (?:hoping|wondering)|we were hoping|we're looking for|i'm looking for|any chance|has to come (?:down|up)|(?:dim|dimension) \w+ has to|i (?:expect|want)|i'd appreciate|we'd appreciate|would be (?:appreciated|grateful)|(?:needs?|has|have) to be|action required|you should|could you|can you|would you|will you|are you able|would it be possible|is it possible|let (?:me|us) know|we (?:still )?(?:need|require|would like|would appreciate|expect)|i (?:still )?(?:need(?! to (?:check|ask|talk|think|look|discuss|confirm this))|would like|would appreciate)|we'd like|i'd like|you (?:need|have) to|you must|is required|are required|must (?!have been)|is due|are due|waiting for|(?:i'm|i am|we're|we are) (?:also )?going to need|(?:i'll|i will|we'll|we will) (?:also |still )?need|(?:it|this|that|they|these|(?:part|sample|report|gauge|radius|dimension|hole|box|mold|drawing|surface|result|lot|label|file)s?) needs? to (?=[a-z])|i'd (?:hold off|wait|recommend|suggest|rather|prefer)|we'd (?:recommend|suggest|rather|prefer)|(?:i|we) (?:strongly )?(?:recommend|suggest|prefer)|(?:can't|cannot|can not|won't) accept|make sure|be sure to|you'd better)\b|\bmust (?!have been)|\?\s*$/i;
// the newest message only (older ones below “From: … Sent: …”, “On … wrote:” or “>” are left out), and lines that a mail program broke at a fixed width joined again
const mlClean = src => {
  let t = String(src).replace(/\r/g, '').replace(/[’‘]/g, "'").replace(/[\u00a0\t]/g, ' ').replace(/\u200b/g, ''), old = false;
  const cut = [/\n\s*-{3,} ?(?:Original|Forwarded) message ?-{3,}/i, /\n\s*_{8,}\s*\n\s*From:/, /\n\s*From: [^\n]+\n\s*(?:Sent|Date|To): /, /\n\s*On [^\n]{6,120}(?:\n[^\n]{0,80})? wrote:\s*(?:\n|$)/, /\n(?:\s*>[^\n]*\n?){2,}/].map(q => t.search(q)).filter(i => i > 0);
  if (cut.length) { t = t.slice(0, Math.min(...cut)); old = true; }
  const ls = t.split('\n').map(x => x.replace(/^\s*>+ ?/, '').trim()), out = [], w = Math.max(...ls.map(x => x.length));
  ls.forEach((l, i) => { const p = i && ls[i - 1], bullet = /^(?:[-*•–]|\d+[.)])\s/.test(l); if (l && p && out.length && !bullet && !/[:.!?]$/.test(p) && !(/,$/.test(p) && p.length < 32) && (/^[a-z(]/.test(l) || (w <= 90 && p.length > w * 0.72 && !/,$/.test(p) && ls.length > 3))) out[out.length - 1] += ' ' + l; else if (l) out.push(l); });
  return { ls: out, old };
};
EI.mailRead = src => {
  const M = mlRx(), ps = [], ask = [], when = [], cl = mlClean(src); let n = 0; const words = new Map();
  cl.ls.forEach(line => {
    const ss = line.replace(/([.!?]["”)]?)\s+(?=["“(]?[\p{Lu}\d])/gu, (m, a, i, all) => /(?:\b(?:Mr|Mrs|Ms|Dr|No|St|vs|approx|e\.g|i\.e|etc|a\.m|p\.m|Inc|Ltd|Co|[A-Z]|[Rr]ev|max|min|[Dd]ims?|[Ff]ig|[Pp]os))\.$|^\d+\.$/.test(all.slice(0, i + 1)) && !/(?:a\.m|p\.m|etc|Inc|Ltd)\.$|&[A-Z]\.$|(?:^|\s)[a-z]+ [A-Z]\.$/.test(all.slice(0, i + 1)) ? m : a + '\u0001').split('\u0001');
    ps.push(ss.map(s => {
      const marks = []; let m; const free = (a, b) => !marks.some(x => a < x.b && b > x.a);
      [M.a, M.b].forEach((re, k) => { re.lastIndex = 0; while ((m = re.exec(s))) { const f = m[0].replace(/\s+/g, ' '), x = k ? M.lc[f.toLowerCase()] : M.cs[f]; if (!x || (/^lot$/i.test(f) && /\ba\s*$/i.test(s.slice(0, m.index))) || !free(m.index, m.index + m[0].length)) continue; marks.push({ a: m.index, b: m.index + m[0].length, p: x }); } });
      const ds = []; WHEN.lastIndex = 0; while ((m = WHEN.exec(s))) { if (/^(?:on|from|may|march|mar|dec|sun|sat|jan)$/i.test(m[0]) || /\b(?:mon|tues?|wed|thu(?:rs?)?|fri)\b/.test(m[0])) continue; ds.push([m.index, m.index + m[0].length]); }
      const asks = ASK.test(s) && !(POLITE.test(s) && !/\?\s*$|\bmust\b|\brequired\b/i.test(s)), o = { t: s, tk: [], ask: asks, ds: ds.map(x => s.slice(x[0], x[1])) };
      let i = 0; const inD = k => ds.some(x => k >= x[0] && k < x[1]);
      while (i < s.length) { const mk = marks.find(x => x.a === i); if (mk) { o.tk.push({ t: s.slice(mk.a, mk.b), p: mk.p, d: inD(i) }); n += s.slice(mk.a, mk.b).split(/\s+/).length; i = mk.b; continue; }
        const lim = Math.min(s.length, ...marks.filter(x => x.a > i).map(x => x.a)), rest = s.slice(i, lim), w = rest.match(/^\p{L}+(?:['-]\p{L}+)*/u), g = w ? w[0] : rest.match(/^(?:\d[\d.,:/]*|[^\p{L}\d]+)/u)[0]; o.tk.push({ t: g, w: w ? 1 : 0, d: inD(i) }); if (w) { n++; words.set(g.toLowerCase(), g); } i += g.length; }
      if (asks) ask.push(o); if (o.ds.length) when.push(o); return o;
    }));
  });
  return { ps, ask, when, n, old: cl.old, words: [...words.values()] };
};
EI.FR = [];
EI.frames = t => { let g = null; t.trim().split('\n').forEach(l => { l = l.trim(); if (!l) return; if (l[0] === '#') { const [a, b] = l.slice(1).split(' | ').map(x => x.trim()); g = { t: a, vi: b, ls: [] }; EI.FR.push(g); return; } const c = l.split(' | ').map(x => x.trim()); g.ls.push({ id: EI.FR.length + '-' + g.ls.length, f: c[0], vi: c[1], use: c[2], re: new RegExp(c.slice(3, -1).join(' | ')), ex: c[c.length - 1] }); }); };
EI.frame = id => EI.FR.flatMap(g => g.ls).find(x => x.id === id);
let SENTS = null;
EI.sentAll = () => {
  if (SENTS) return SENTS; const out = [], seen = new Set(), add = (en, vi, r, src) => { if (!en || !vi || seen.has(en)) return; seen.add(en); out.push({ en, vi, r, src, lo: low(en) }); };
  EI.R.forEach(r => { if (EI.has(r.id)) [...r.S, ...(EI.ms(r).tell || [])].forEach(o => add(o.plain, o.vi, r, null)); });   // on the site the stories arrive in parts
  Object.values(EI.W).forEach(e => add(e.exPlain, e.exVi, null, 'Example · ' + e.hw)); EI.PH.forEach(g => g.ls.forEach(l => add(l[0].replace(/[[\]]/g, ''), l[1].replace(/[[\]]/g, ''), null, /^Talk/.test(g.title) ? 'At work' : 'Work email'))); EI.MS2.forEach(m => m.ps.forEach(p => p.forEach(l => { if (/[.?]$/.test(l[0])) add(l[0], l[1], null, 'Work email'); }))); EI.MX.forEach(g => g.items.forEach(x => add(x.ex, x.vi, null, 'Mix-ups'))); EI.CL.forEach(c => [...c.ts, c.end].forEach(t => [[t.en, t.vi], ...t.as].forEach(l => add(l[0], l[1], null, 'Practice a call'))));
  EI.RP.forEach(b => b.ls.forEach(l => add(l[0].replace(/[[\]]/g, ''), l[1].replace(/[[\]]/g, ''), null, 'Work email'))); return (SENTS = EI.allIn ? out : null) || out;
};
const SWORD = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;
EI.sentFind = (q, exact) => {
  const t = low(q).replace(/[.?!…]+$/, ''); if (t.length < 2) return null;
  const all = EI.sentAll(), qs = (t.match(SWORD) || []), ql = qs.map(lem), hits = [], bef = {}, aft = {};
  if (!qs.length) return null;
  const ascii = flat(q) === t, stem = ql.map((l, i) => { let k = 0; while (k < l.length && k < qs[i].length && l[k] === qs[i][k]) k++; return IRV[qs[i]] || k < 2 ? '' : l.slice(0, Math.min(k, 5)); });
  if (ascii) for (const s of all) {
    if (!stem.every(x => s.lo.includes(x))) continue;
    const W = [...s.lo.matchAll(SWORD)]; let at = -1;
    for (let i = 0; i + ql.length <= W.length && at < 0; i++) if (ql.every((l, k) => W[i + k][0] === qs[k] || lem(W[i + k][0]) === l)) at = i;
    if (at < 0) continue;
    const a = W[at], z = W[at + ql.length - 1], end = z.index + z[0].length; hits.push({ s, i: a.index, n: end - a.index, x: s.lo.slice(a.index, end) === t, w: [W[at - 1], W[at + ql.length], a.index, end] });
  }
  // “interested” is not “interesting”: when a word in -ed or -ing has enough sentences of its own, only these are shown
  if (/(ed|ing)$/.test(qs[qs.length - 1]) && hits.filter(h => h.x).length > 4) hits.splice(0, hits.length, ...hits.filter(h => h.x));
  for (const h of hits) {
    const s = h.s, [P, N, a0, end] = h.w;
    const p = P, n = N;
    if (p && /^\s+$/.test(s.lo.slice(p.index + p[0].length, a0))) bef[p[0]] = (bef[p[0]] || 0) + 1;
    if (n && /^\s+$/.test(s.lo.slice(end, n.index))) aft[n[0]] = (aft[n[0]] || 0) + 1;
  }
  let vi = false;
  if (!hits.length) { vi = true; const f = ascii ? flat : low, w = f(q), re = new RegExp('(^|[^\\p{L}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=$|[^\\p{L}])', 'u'); const fk = ascii ? 'fl' : 'lv'; for (const s of all) { const v = s[fk] || (s[fk] = f(s.vi)); if (!v.includes(w)) continue; const m = v.match(re); if (m) { const i = m.index + m[1].length; hits.push({ s, i, n: w.length, x: low(s.vi).slice(i, i + w.length) === t }); } } }
  if (!hits.length && !exact) {   // no sentence with exactly these words: the nearest ones, by how many of the words (and pairs of words) they share; a rare word counts more
    const f = ascii ? flat : low, few = /^(the|a|an|to|of|is|are|and|i|in|on|for|my|we|you|it|là|và|của|thì|mà|có|được|cho|một|những|các|này|đó|la|va|cua|thi|ma|co|duoc|mot|nhung|cac|nay|do|toi|tôi|chúng|chung)$/;
    const near = eng => { const ws = f(q).match(SWORD) || [], ts = [...ws.filter(w => !few.test(w)), ...ws.slice(1).map((w, i) => ws[i] + ' ' + w).filter(b => !b.split(' ').every(w => few.test(w)))]; if (ts.length < 2) return [];
      const ck = eng ? 'te' : ascii ? 'tf' : 'tv', tx = all.map(s => s[ck] || (s[ck] = ' ' + ((eng ? s.lo : f(s.vi)).match(SWORD) || []).join(' ') + ' ')), df = ts.map(() => 0), pt = ts.map(t => ' ' + t + ' '), mk = new Int32Array(tx.length);
      for (let k = 0; k < tx.length; k++) { let m = 0; for (let i = 0; i < pt.length && i < 30; i++) if (tx[k].includes(pt[i])) { m |= 1 << i; df[i]++; } mk[k] = m; }
      const wt = df.map((n, i) => (n ? Math.log(all.length / n) : 6) * (ts[i].includes(' ') ? 1.3 : 1)), sum = wt.reduce((a, b) => a + b, 0), out = [];
      mk.forEach((m, k) => { if (!m) return; let v = 0; for (let i = 0; i < pt.length; i++) if (m >> i & 1) v += wt[i]; if (v / sum >= .36) out.push({ s: all[k], i: 0, n: 0, x: false, v: v / sum - all[k].en.length / 3000 }); }); return out; };
    const a = ascii ? near(true) : [], b = a.length > 2 ? [] : near(false), best = (a.concat(b)).sort((m, n) => n.v - m.v).slice(0, 12); if (best.length) return { vi: !a.includes(best[0]), near: true, hits: best, bef: [], aft: [] };
  }
  const LV3 = { A2: 0, B1: 1, B2: 2 }, S = EI.S, rank = h => (h.x ? 0 : 30) + (h.s.r ? (S.lessons[h.s.r.id] && EI.lessonDone(h.s.r.id) ? 0 : 1 + LV3[h.s.r.level]) : 1) * 40 + Math.abs(h.s.en.length - 60) / 2;
  hits.forEach(h => { h.k = rank(h); }); hits.sort((a, b) => a.k - b.k);
  const top = o => Object.entries(o).filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 8);
  return { vi, hits, bef: top(bef), aft: top(aft) };
};
EI.nextGrammar = () => {
  const S = EI.S, left = EI.G.filter(g => !(S.gram[g.id] && S.gram[g.id].done));
  if (!left.length) return null;
  const seen = new Set();
  EI.R.filter(r => EI.lessonDone(r.id)).forEach(r => r.gs.forEach(g => seen.add(g)));
  return left.find(g => seen.has(g.id)) || left[0];
};
EI.plan = () => {
  const S = EI.S, due = EI.due(), cap = S.settings.cap, rev = due.slice(0, cap);
  const started = L => L && !L.doneDay && !L.rd && L.stage !== 'predict';
  const R = r => ({ kind: 'reading', id: r.id, title: r.title, mins: r.est });
  const G = g => ({ kind: 'grammar', id: g.id, title: g.title, mins: g.mins || 8 });
  const openR = EI.R.find(r => started(S.lessons[r.id])), nr = EI.nextReading();
  let lesson = null;
  if (openR) lesson = Object.assign(R(openR), { resume: true });
  else if (nr) lesson = R(nr);
  else {
    const openG = EI.G.find(g => S.gram[g.id] && !S.gram[g.id].done), ng = EI.nextGrammar();
    const low = EI.R.filter(r => S.scores[r.id]).sort((x, y) => S.scores[x.id].last - S.scores[y.id].last)[0];
    lesson = openG ? Object.assign(G(openG), { resume: true }) : ng ? G(ng) : low ? Object.assign(R(low), { again: true }) : null;
  }
  return { rev, dueAll: due.length, lesson, mins: lesson ? lesson.mins : 0 };
};
EI.cover = () => {
  const out = [];
  for (const level of ['A2', 'B1', 'B2', 'C1']) {
    const total = Object.values(EI.W).filter(e => e.level === level).length;
    for (const pass of [1, 2, 3]) {
      const rs = EI.R.filter(r => r.level === level && r.pass === pass), set = new Set();
      if (pass === 3 && !rs.length) continue;
      rs.filter(r => EI.lessonDone(r.id)).forEach(r => r.targets.forEach(w => set.add(w)));
      out.push({ level, pass, total, covered: set.size, readings: rs.length, done: rs.filter(r => EI.lessonDone(r.id)).length });
    }
  }
  return out;
};

/* ---------- backup ---------- */
EI.exportText = () => JSON.stringify({ app: 'english-improve', v: 1, at: new Date().toISOString(), state: EI.S });
EI.parseBackup = txt => { const o = JSON.parse(txt); if (!o || o.app !== 'english-improve' || !o.state || !o.state.words) throw new Error('Not an English Improve backup file.'); return o; };
EI.importState = (o, mode) => {
  const inc = o.state, S = EI.S;
  if (mode === 'replace') { EI.S = Object.assign(EI.blank(), inc); EI.S.settings = Object.assign(EI.blank().settings, inc.settings || {}); EI.S.cur = { v: 'today' }; EI.dropOldLessons(); return; }
  EI.dropOldLessons();
  const oldStory = id => { const r = EI.rById(id), b = (inc.lessons || {})[id]; return !!(r && r.rev && !(b && (b.rev || 1) >= r.rev)); };   // the other device has only studied the story that was replaced
  // merge: for every item keep the copy that was met more often (then: more recently); nothing is deleted
  const last = r => ((r.h || [])[(r.h || []).length - 1] || [0])[0], more = (b, a) => EI.times(b) > EI.times(a) || EI.times(b) === EI.times(a) && last(b) > last(a);
  for (const w in inc.words) { const a = S.words[w], b = inc.words[w]; if (!a || more(b, a) || (a.s !== 'known' && b.s === 'known' && !(a.h || []).length && !a.kt)) S.words[w] = b;
    const ka = (a && a.kt) || 0, kb = b.kt || 0, x = S.words[w], z = kb > ka ? b : a; if (a && ka !== kb && x.s !== z.s) S.words[w] = Object.assign({}, x, { s: z.s, due: z.due, kt: z.kt, nw: z.nw }); const lk = Math.max((a && a.lk) || 0, b.lk || 0); if (lk) S.words[w].lk = lk; }   // Known or not: the choice made last
  for (const k in inc.gq || {}) { const a = S.gq[k], b = inc.gq[k]; if (!a || more(b, a)) S.gq[k] = b; }
  for (const id in inc.lessons || {}) { if (oldStory(id)) continue; const a = S.lessons[id], b = inc.lessons[id]; if (!a || (b.doneDay && !a.doneDay) || !a.doneDay === !b.doneDay && (b.at || 0) > (a.at || 0)) S.lessons[id] = b; const rd = Math.max((a && a.rd) || 0, b.rd || 0); if (rd) S.lessons[id].rd = rd; }   // finished wins; otherwise the copy that was changed last
  for (const id in inc.scores || {}) { if (oldStory(id)) continue; const a = S.scores[id], b = inc.scores[id]; if (!a || b.n > a.n) S.scores[id] = b; else a.best = Math.max(a.best, b.best); }
  for (const id in inc.gram || {}) { const a = S.gram[id], b = inc.gram[id]; if (!a || (b.done && !a.done)) S.gram[id] = b; }
  for (const d in inc.days || {}) { const a = S.days[d], b = inc.days[d]; S.days[d] = a ? { t: Math.max(a.t, b.t), r: Math.max(a.r, b.r), l: Math.max(a.l, b.l), w: Math.max(a.w, b.w), a: Math.max(a.a, b.a) } : b; }
  const uniq = (xs, f) => { const seen = new Set(); return xs.filter(x => { const k = f(x); if (seen.has(k)) return false; seen.add(k); return true; }); };
  S.facts = uniq([...S.facts, ...(inc.facts || []).filter(id => !oldStory(id))], x => x);
  S.sentences = uniq([...S.sentences, ...(inc.sentences || [])], x => x.en + '|' + x.kind);
  S.errors = uniq([...S.errors, ...(inc.errors || [])], x => x.d + '|' + x.k + '|' + x.q).slice(-300);
  Object.assign(S.scanned, inc.scanned || {});
  S.mine = S.mine || {}; for (const k in inc.mine || {}) { const a = S.mine[k], b = inc.mine[k]; if (!a || more(b, a)) S.mine[k] = b; }
  S.own = S.own || {}; for (const k in inc.own || {}) { const a = S.own[k], b = inc.own[k]; if (!a || more(b, a)) S.own[k] = b; }
  S.roots = S.roots || {}; for (const k in inc.roots || {}) S.roots[k] = [...new Set([...(S.roots[k] || []), ...inc.roots[k]])];   // word roots: the words opened on either device
  S.skip = S.skip || {}; for (const k in inc.skip || {}) { const a = S.skip[k], b = inc.skip[k]; if (!a || b[1] > a[1]) S.skip[k] = b; }
  S.gstat = S.gstat || {}; for (const k in inc.gstat || {}) { const a = S.gstat[k], b = inc.gstat[k]; if (!a || b.n > a.n) S.gstat[k] = b; }
  S.calls = S.calls || {}; for (const k in inc.calls || {}) if (!S.calls[k] || inc.calls[k] > S.calls[k]) S.calls[k] = inc.calls[k];
  S.trail = S.trail || {}; for (const k in inc.trail || {}) { const a = S.trail[k], b = inc.trail[k]; if (!a || b.at > a.at) S.trail[k] = b; }   // answers to the big questions: the later text wins
  S.slips = S.slips || {}; for (const k in inc.slips || {}) { const a = S.slips[k], b = inc.slips[k]; if (!a || b[0] > a[0]) S.slips[k] = b; }   // how often each kind of mistake was found in the learner's own writing
  S.created = Math.min(S.created, inc.created || S.created);
};

/* ---------- sync between devices (optional) ----------
   No accounts: a random 16-character code is the key on a small Cloudflare Worker (sync/worker.js).
   Progress stays in this browser first; the online copy is merged with the same rules as Import → Merge.
   Settings, the open screen and backup dates stay per device. */
EI.SYNC_URL = 'https://ei-sync.chanhoang226.workers.dev';   // the deployed Worker (empty = sync hidden)
(function () {
  const Y = EI.sync = {}, CK = 'ei.sync', AL = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  const FIELDS = ['created', 'words', 'gq', 'lessons', 'scores', 'gram', 'days', 'facts', 'sentences', 'errors', 'scanned', 'mine', 'gstat', 'skip', 'trail', 'calls', 'slips', 'own'];
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } return null; };
  Y.url = () => (ls('ei.syncUrl') || EI.SYNC_URL || '').replace(/\/+$/, '');   // ei.syncUrl: override for tests
  Y.available = () => !EI.inlined && !!Y.url() && typeof fetch === 'function' && !!(window.crypto && crypto.getRandomValues);
  Y.cfg = () => { try { return JSON.parse(ls(CK)) || {}; } catch (e) { return {}; } };
  Y.setCfg = c => ls(CK, c ? JSON.stringify(c) : null);
  Y.on = () => Y.available() && !!Y.cfg().code;
  Y.newCode = () => { const b = new Uint8Array(16); crypto.getRandomValues(b); return Array.from(b, x => AL[x & 31]).join(''); };
  Y.clean = s => String(s || '').toUpperCase().replace(/[\s-]/g, '').replace(/[IL]/g, '1').replace(/O/g, '0');
  Y.valid = c => /^[0-9A-HJKMNP-TV-Z]{16}$/.test(c);
  /* A code of the learner's own, 8 to 12 digits (v1.11): it is stretched into a normal code on the device, so the server and the other learners see no difference.
     Short codes are easy to remember and easy to guess; the page says so when one is started. */
  Y.short = s => { const x = String(s || '').replace(/[\s-]/g, ''); return /^\d{8,12}$/.test(x) ? x : ''; };
  Y.stretch = async x => {
    const te = new TextEncoder(), k = await crypto.subtle.importKey('raw', te.encode(x), 'PBKDF2', false, ['deriveBits']);
    const b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode('english-improve/own-code/1'), iterations: 400000 }, k, 128)); return Array.from(b, y => AL[y & 31]).join('');
  };
  Y.show = c => String(c || '').replace(/(.{4})(?=.)/g, '$1-');
  Y.payload = () => { const o = {}; FIELDS.forEach(k => { o[k] = EI.S[k]; }); return o; };
  // order-free fingerprint: the same progress gives the same text on every device, so nothing is written twice
  const canon = v => v === null || typeof v !== 'object' ? JSON.stringify(v === undefined ? null : v)
    : Array.isArray(v) ? '[' + v.map(canon).sort().join(',') + ']'
    : '{' + Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
  Y.canon = canon;
  const req = async (method, code, body, keepalive) => {
    const res = await fetch(Y.url() + '/v1/s/' + code, { method, cache: 'no-store', keepalive: !!keepalive, headers: body ? { 'content-type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
    let data = null; try { data = await res.json(); } catch (e) { /* no body */ }
    return { status: res.status, data };
  };
  const note = (c, err, status) => { c.err = err; c.errStatus = status || null; Y.setCfg(c); return { ok: false, why: err }; };
  const gone = () => { Y.setCfg(null); return { ok: false, why: 'deleted' }; };
  let busy = null;
  // opt.create: an unknown code is created (new code); otherwise an unknown code is an error (joining)
  Y.run = opt => busy || (busy = runOnce(opt || {}).finally(() => { busy = null; }));
  async function runOnce(opt) {
    const c = Y.cfg();
    if (!c.code || !Y.available()) return { ok: false, why: 'off' };
    if (navigator.onLine === false) return note(c, 'offline');
    try {
      let r = await req('GET', c.code);
      if (r.status === 410) return gone();
      if (r.status === 404 && (opt.create || c.acct)) r = { status: 200, data: { rev: '', state: null } };
      if (r.status === 404) return note(c, 'not_found');
      if (r.status !== 200 || !r.data) return note(c, 'error', r.status);
      for (let i = 0; i < 3; i++) {
        const remote = r.data, had = canon(Y.payload());
        if (remote.state && remote.state.words) EI.importState({ state: remote.state }, 'merge');
        const mine = Y.payload(), h = canon(mine);
        let rev = remote.rev || '';
        if (!remote.state || h !== canon(remote.state)) {
          const p = await req('PUT', c.code, { base: rev, state: mine });
          if (p.status === 409 && p.data) { r = p; continue; }
          if (p.status === 410) return gone();
          if (p.status !== 200 || !p.data) return note(c, 'error', p.status);
          rev = p.data.rev;
        }
        EI.save();
        Object.assign(c, { rev, hash: h, at: Date.now(), err: null, errStatus: null }); Y.setCfg(c);
        return { ok: true, changed: had !== h };
      }
      return note(c, 'busy');
    } catch (e) { return note(c, 'network'); }
  }
  Y.create = own => { Y.setCfg(own || { code: Y.newCode() }); return Y.run({ create: true }); };
  Y.join = async (code, short) => {
    const prev = Y.cfg(); Y.setCfg(short ? { code, short } : { code });
    const r = await Y.run({});
    if (!r.ok && r.why !== 'deleted') Y.setCfg(prev.code ? prev : null);
    return r;
  };
  Y.stop = () => Y.setCfg(null);
  Y.remove = async () => {
    const c = Y.cfg(); if (!c.code) return { ok: true };
    try { const r = await req('DELETE', c.code); if (r.status !== 200) return { ok: false, why: 'error' }; } catch (e) { return { ok: false, why: 'network' }; }
    Y.setCfg(null); return { ok: true };
  };
  Y.dirty = () => { const c = Y.cfg(); return !!c.code && canon(Y.payload()) !== c.hash; };
  // when the tab is hidden or closed: send the changes without waiting (keepalive allows about 64 KB)
  Y.flush = () => {
    const c = Y.cfg(); if (!c.code || !Y.available() || busy) return;
    const mine = Y.payload(), h = canon(mine); if (h === c.hash) return;
    const body = { base: c.rev || '', state: mine }; if (JSON.stringify(body).length > 60000) return;
    req('PUT', c.code, body, true).then(p => { if (p.status === 200 && p.data) { const n = Y.cfg(); if (n.code === c.code) { Object.assign(n, { rev: p.data.rev, hash: h, at: Date.now(), err: null }); Y.setCfg(n); } } }).catch(() => {});
  };
  // automatic sync: on open, when the tab comes back, when the network returns, and every 5 minutes if something changed
  Y.start = (onDone, paused) => {
    if (!Y.available()) return;
    const go = force => { if (!Y.cfg().code || (paused && paused()) || (!force && !Y.dirty())) return; Y.run().then(r => onDone && onDone(r)); };
    go(true);
    window.addEventListener('online', () => go(true));
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') Y.flush(); else if (Date.now() - (Y.cfg().at || 0) > 60000) go(true); });
    setInterval(() => { if (document.visibilityState === 'visible') go(false); }, 5 * 60 * 1000);
  };
})();

/* ---------- accounts (v1.16) ----------
   Three IDs given out by the owner; the passwords are checked by a second small Worker (login/worker.js), never here: this file is public.
   Signing in is needed once on a device; after that the page also opens without internet. The account knows only its sync code; the progress goes the same way as before.
   One browser can be used by several people: the progress of the others waits in ei.v1@<ID> until they sign in again. */
EI.LOGIN_URL = 'https://ei-login.chanhoang226.workers.dev';
(function () {
  const C = EI.acct = {}, ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } return null; }, js = k => { try { return JSON.parse(ls(k)); } catch (e) { return null; } };
  const WHO = 'ei.who', OWN = 'ei.own', DATA = ['ei.v1', 'ei.sync'], local = () => /^(localhost|127\.0\.0\.1|)$/.test(location.hostname);
  C.url = () => (ls('ei.loginUrl') || (local() ? '' : EI.LOGIN_URL)).replace(/\/+$/, '');   // on localhost there is no sign-in unless a test asks for it
  C.on = () => !EI.inlined && !!C.url() && !!(window.crypto && crypto.subtle);
  C.who = () => js(WHO); C.need = () => C.on() && !C.who();
  C.id = s => { const x = String(s || '').trim(); return /^\d{1,3}$/.test(x) ? x.padStart(3, '0') : x; };
  // a dot or a space at the end is taken away: phone keyboards add them. 400,000 rounds make a guessed list slow; the password itself is never sent
  C.key = async (id, pass) => { const te = new TextEncoder(), k = await crypto.subtle.importKey('raw', te.encode(String(pass).trim().replace(/[.\s]+$/, '')), 'PBKDF2', false, ['deriveBits']); return Array.from(new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode('english-improve/login/1/' + id), iterations: 400000 }, k, 256)), x => x.toString(16).padStart(2, '0')).join(''); };
  const req = async (method, path, body, tok, keepalive) => {
    try { const r = await fetch(C.url() + path, { method, cache: 'no-store', keepalive: !!keepalive, headers: Object.assign(body ? { 'content-type': 'application/json' } : {}, tok ? { authorization: 'Bearer ' + tok } : {}), body: body ? JSON.stringify(body) : undefined }); let d = null; try { d = await r.json(); } catch (e) { /* no body */ } return { s: r.status, d: d || {} }; } catch (e) { return { s: 0, d: {} }; }
  };
  const call = (method, path, body, keepalive) => req(method, path, body, (C.who() || {}).token, keepalive);
  const put = id => DATA.forEach(k => { const v = ls(k); if (v !== null) ls(k + '@' + id, v); ls(k, null); }), take = id => DATA.forEach(k => { const v = ls(k + '@' + id); ls(k, v); ls(k + '@' + id, null); });
  const some = () => { const s = js('ei.v1') || {}, n = Object.keys(s.lessons || {}).length, w = Object.keys(s.words || {}).length; return n || w ? { n, w } : null; };
  let got = null;
  /* -> {ok} | {why: 'wrong' | 'locked' | 'network'} | {ask: {n, w}}: progress of nobody known is in this browser; C.settle(true) makes it part of the account */
  C.enter = async (id, pass) => {
    id = C.id(id); const r = await req('POST', '/login', { id, key: await C.key(id, pass) }); if (r.s !== 200) return { why: r.s === 401 ? 'wrong' : r.s === 429 ? 'locked' : 'network', wait: r.d.wait };
    got = r.d; const own = ls(OWN); if (own && own !== got.id) { put(own); ls(OWN, null); if (ls('ei.v1@' + got.id) === null && ls('ei.v1@?') !== null) take('?'); }
    if (ls(OWN) !== got.id && ls('ei.v1@' + got.id) === null) { const x = some(); if (x) return { ask: x }; }
    return C.settle(true);
  };
  C.settle = async claim => {
    if (!got) return { why: 'network' };
    if (ls(OWN) !== got.id) { if (ls('ei.v1@' + got.id) !== null) { if (some()) put('?'); take(got.id); } else if (!claim) put('?'); }
    ls(OWN, got.id); ls(WHO, JSON.stringify({ id: got.id, name: got.name, token: got.token })); await code(got.code); got = null; return { ok: true };
  };
  // the sync code of the account: the one this browser already used, or a new one
  const code = async c => {
    const Y = EI.sync, had = Y.cfg(); if (!c) { const r = await call('PUT', '/me', { code: had.code || Y.newCode() }); if (r.s !== 200) return false; c = r.d.code; }
    Y.setCfg(had.code === c ? Object.assign(had, { acct: 1 }) : { code: c, acct: 1 }); return true;
  };
  /* once at every start -> 'out': the account was signed out from here; 'new': its progress was erased on another device; else nothing */
  C.check = async () => {
    const w = C.who(); if (!w) return ''; const r = await call('GET', '/me'); if (r.s === 401) { ls(WHO, null); return 'out'; } if (r.s !== 200) return '';
    if (r.d.name !== w.name) ls(WHO, JSON.stringify(Object.assign(w, { name: r.d.name })));
    const y = EI.sync.cfg(); if (y.acct && y.code && r.d.code && y.code !== r.d.code) { EI.dropSave(); ls('ei.v1', null); EI.sync.setCfg({ code: r.d.code, acct: 1 }); return 'new'; }
    if (!y.code) await code(r.d.code); return '';
  };
  C.leave = async () => { await call('POST', '/logout', {}); ls(WHO, null); ls('ei.board', null); ls('ei.sum', null); };
  C.fresh = async () => { const c = EI.sync.newCode(), r = await call('PUT', '/me', { fresh: c }); if (r.s !== 200) return false; EI.sync.setCfg({ code: c, acct: 1 }); return true; };
  C.rename = async name => { const r = await call('PUT', '/me', { name }); if (r.s !== 200) return false; ls(WHO, JSON.stringify(Object.assign(C.who(), { name: r.d.name }))); return true; };
  C.pass = async (old, neu) => { const id = C.who().id, r = await call('POST', '/pass', { old: await C.key(id, old), key: await C.key(id, neu) }); return r.s === 200 ? 'ok' : r.s === 403 ? 'wrong' : r.s === 429 ? 'locked' : 'network'; };
  /* ----- how far everybody is (Today): numbers and the id of a story, nothing else ----- */
  C.sum = () => {
    const S = EI.S, L = S.lessons, t = EI.today(), D = S.days, act = d => D[d] && (D[d].r || D[d].l || D[d].t > 60), lv = {}; let n = 0, last = '', lt = 0, now = '', nt = 0;
    for (const id in L) { const r = EI.rById(id), x = L[id]; if (!r) continue; if (EI.lessonDone(id)) { n++; lv[r.level] = (lv[r.level] || 0) + 1; const a = x.fin || EI.dayOf(id) * 864e5; if (a > lt) { lt = a; last = id; } } else if (x.stage && (x.at || 1) > nt) { nt = x.at || 1; now = id; } }
    const days = Object.keys(D).map(Number).filter(act), w = Object.values(S.words); return { n, lv, last, now: nt > lt ? now : '', w: w.filter(x => x.s === 'srs').length, k: w.filter(x => x.s === 'known').length, d7: days.filter(d => d > t - 7).length, day: days.length ? Math.max(...days) : 0 };
  };
  C.push = keepalive => { if (!C.on() || !C.who() || !EI.S || !EI.sync.cfg().at) return Promise.resolve(false);   // a device that has not fetched the progress yet has nothing true to say
     const s = C.sum(), j = JSON.stringify(s); if (j === ls('ei.sum')) return Promise.resolve(false); ls('ei.sum', j); return call('PUT', '/me', { sum: s }, keepalive).then(r => { if (r.s !== 200) ls('ei.sum', null); return r.s === 200; }); };
  C.board = () => js('ei.board') || [];
  C.pull = async () => { await C.push(); const r = await call('GET', '/board'); if (r.s !== 200 || !r.d.list) return false; const j = JSON.stringify(r.d.list), ch = j !== ls('ei.board'); ls('ei.board', j); return ch; };
})();

/* ---------- recorded AI voice: file name for a text (same function in tools/audio-items.js) ---------- */
EI.FILMS = ['a2-p1-01', 'a2-p1-02', 'a2-p1-03', 'a2-p1-04', 'a2-p1-05', 'a2-p1-06', 'a2-p1-07', 'a2-p1-09', 'a2-p1-10', 'a2-p1-11', 'a2-p1-13', 'a2-p1-14', 'a2-p1-15', 'a2-p1-16', 'a2-p1-17', 'a2-p1-18', 'a2-p1-19', 'a2-p1-20', 'a2-p1-21', 'a2-p1-22', 'a2-p1-23', 'a2-p1-24', 'a2-p1-25', 'a2-p1-26', 'a2-p1-27', 'a2-p1-28', 'a2-p1-29', 'a2-p1-30', 'a2-p1-31', 'a2-p1-32', 'a2-p1-33', 'a2-p1-34', 'a2-p1-35', 'a2-p1-36', 'a2-p1-37', 'a2-p1-38', 'a2-p1-39', 'a2-p1-40', 'a2-p1-41', 'a2-p1-42', 'a2-p1-44', 'a2-p1-45', 'a2-p1-46', 'a2-p1-47', 'a2-p1-48', 'a2-p1-49', 'a2-p1-50', 'a2-p1-51', 'a2-p1-52', 'a2-p1-53', 'a2-p1-54', 'a2-p2-01', 'a2-p2-02', 'a2-p2-03', 'a2-p2-04', 'a2-p2-05', 'a2-p2-06', 'a2-p2-07', 'a2-p2-08', 'a2-p2-09', 'a2-p2-10', 'a2-p2-11', 'a2-p2-12', 'a2-p2-13', 'a2-p2-14', 'a2-p2-15', 'a2-p2-16', 'a2-p2-17', 'a2-p2-18', 'a2-p2-19', 'a2-p2-20', 'a2-p2-21', 'a2-p2-22', 'a2-p2-23', 'a2-p2-24', 'a2-p2-25', 'a2-p2-26', 'a2-p2-27', 'a2-p2-28', 'a2-p2-29', 'a2-p2-30', 'a2-p2-31', 'a2-p2-32', 'a2-p2-33', 'a2-p2-34', 'a2-p2-36', 'a2-p2-37', 'a2-p2-38', 'a2-p2-39', 'a2-p2-40', 'a2-p2-41', 'a2-p2-42', 'a2-p2-43', 'a2-p2-44', 'a2-p2-45'];   // stories with a film drawn in the page: data/films/<id>.js, played by js/film.js
EI.FSAY = {"a2-p1-01":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49","a2-p1-02":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48","a2-p1-03":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51","a2-p1-04":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49","a2-p1-05":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56","a2-p1-06":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55","a2-p1-07":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53","a2-p1-09":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55","a2-p1-10":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54","a2-p1-11":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60","a2-p1-13":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49","a2-p1-14":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55","a2-p1-15":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53","a2-p1-16":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53","a2-p1-17":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51","a2-p1-18":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45","a2-p1-19":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49","a2-p1-20":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51","a2-p1-21":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44","a2-p1-22":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47","a2-p1-23":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48","a2-p1-24":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51","a2-p1-25":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48","a2-p1-26":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46","a2-p1-27":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55","a2-p1-28":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55","a2-p1-29":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52","a2-p1-30":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59","a2-p1-31":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50","a2-p1-32":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49","a2-p1-33":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48","a2-p1-34":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51","a2-p1-35":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48","a2-p1-36":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48","a2-p1-37":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54","a2-p1-38":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44","a2-p1-39":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44","a2-p1-40":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43","a2-p1-41":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62","a2-p1-42":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51","a2-p1-44":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49","a2-p1-45":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61","a2-p1-46":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57","a2-p1-47":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45","a2-p1-48":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56","a2-p1-49":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45","a2-p1-50":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50","a2-p1-51":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46","a2-p1-52":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50","a2-p1-53":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46","a2-p1-54":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62","a2-p2-01":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50","a2-p2-02":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46","a2-p2-03":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52","a2-p2-04":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52","a2-p2-05":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50","a2-p2-06":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54","a2-p2-07":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50","a2-p2-08":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51","a2-p2-09":"0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56","a2-p2-10":"0 2 3 5 7 8 11 15 17 18 20 22 23 24 28 40 48","a2-p2-11":"0 1 2 4 9 12 13 14 16 20 21 25 32 33 35 48 49 50","a2-p2-12":"0 1 2 3 5 6 7 12 13 15 17 18 22 23 28 35 42 45 47 53 54","a2-p2-13":"0 1 5 6 9 11 13 14 16 17 18 20 25 27 32 33 35 45","a2-p2-14":"0 1 5 6 7 14 16 18 22 29 30 36 37 41 44 45","a2-p2-15":"0 1 5 8 9 10 11 12 13 14 15 19 21 24 25 27 29 32 46 48","a2-p2-16":"0 1 2 3 4 8 9 11 12 13 18 19 23 25 27 28 34 35 50 53","a2-p2-17":"0 3 5 6 8 9 11 13 15 16 22 23 31 34 37 41 48","a2-p2-18":"0 1 4 5 7 9 10 14 16 17 20 25 30 31 34 36 38 42","a2-p2-19":"0 1 3 5 12 13 18 23 24 27 28 29 30 31 32 33 37 44 52","a2-p2-20":"0 1 2 3 4 8 11 14 15 19 21 23 28 29 31 40 42 50","a2-p2-21":"0 2 6 8 12 13 14 15 21 23 25 32 33 39 41 43 52","a2-p2-22":"0 1 2 3 5 6 7 8 9 20 21 22 24 33 38 41 48 49","a2-p2-23":"0 1 3 4 6 7 9 10 11 18 20 21 22 37 42 43 45 46 49","a2-p2-24":"0 1 2 4 5 7 8 9 13 16 17 19 21 26 29 31 33 35 36 47 52","a2-p2-25":"0 1 2 5 6 9 11 12 18 19 20 23 25 27 31 34 35 36 38 43 45 47 48","a2-p2-26":"0 1 3 4 5 6 9 10 12 13 16 18 26 28 29 35 39 41 44 45 52","a2-p2-27":"0 1 6 7 13 15 17 19 20 22 23 25 27 28 29 30 32 34 36 38 42 49","a2-p2-28":"0 2 3 4 8 10 11 14 25 27 30 31 32 33 34 35 39 41 42 48","a2-p2-29":"0 3 10 11 12 14 16 17 18 19 20 21 22 24 26 31 33 34 40","a2-p2-30":"0 1 2 4 7 12 13 15 16 20 21 26 28 29 33 34 35 39 44 45 49","a2-p2-31":"0 1 2 3 4 10 11 13 14 16 21 22 26 27 28 30 34 35 39 40 43 44 52","a2-p2-32":"0 1 3 4 9 13 15 18 19 20 22 23 24 25 27 30 32 33 34 48 49","a2-p2-33":"0 2 4 5 6 7 11 13 16 17 21 23 27 30 31 32 34 35 43 44","a2-p2-34":"0 1 2 3 13 16 17 20 21 22 25 26 28 29 44 45 46 47 48 50","a2-p2-36":"0 1 2 4 6 9 10 12 13 18 21 22 23 26 27 33 34 35 36 43 46","a2-p2-37":"0 1 3 5 6 7 9 14 15 16 18 20 22 23 24 30 31 33 34 36 44 45 47","a2-p2-38":"0 1 3 4 6 8 12 16 17 18 20 22 32 34 35 37 39 40 41 44 45","a2-p2-39":"0 1 2 3 4 7 9 15 22 24 26 27 30 31 33 35 39 40 42","a2-p2-40":"0 1 3 5 9 10 13 15 16 18 20 21 23 25 27 31 36 41 45 50 51","a2-p2-41":"0 2 5 6 7 12 15 18 19 21 22 27 28 29 31 35 38 41 44 50","a2-p2-42":"0 1 4 5 10 12 14 20 23 24 29 30 32 34 35 37 47 50 51","a2-p2-43":"0 3 5 7 9 10 11 13 17 18 19 25 26 27 36 38 40 42 46 51","a2-p2-44":"0 1 2 4 5 7 9 11 14 19 20 21 24 25 26 27 28 31 33 37 40 43 45 49 50","a2-p2-45":"0 1 2 5 7 9 13 14 15 18 19 24 25 28 31 32 34 36 41 42 44 47 52 53"};   // made by tools/film-index.js: the sentences each film speaks
// A film can be written as rows [sentence, gap after it, 'its first words', picture]: every row with a picture is a scene, a row without one goes on with the scene before it.
// picture(t, w, s): t = seconds in the scene, w('word', k) = just before that word of the k-th sentence is said, s(k) = when the k-th sentence begins
// more: rows added later, so that the film tells the whole story. A row with a picture is a scene of its own, also in the middle of an older scene (that one stands still
// until its next sentence comes); a row without a picture goes on with what is on the screen. EI.filmParts puts all of it in order.
EI.filmRows = D => {
  if (D.rows) rows(D);
  D.own = D.say; if (!D.more) return D;
  D.more.forEach(([i, , , f]) => { if (f) D.draw['m' + i] = (t, sl) => f(t, (w, k) => sl.w(k || 0, w) - .3, sl); });
  const all = [...D.say, ...D.more].sort((a, b) => a[0] - b[0]); D.say = all.map((x, k) => k < all.length - 1 && x[1] > 1.1 ? [x[0], .9, x[2]] : x); return D;
};
// the parts of a film in order: { n: name of the picture, q: its sentences, cut: a scene added later }
EI.filmParts = D => {
  const add = new Map((D.more || []).map(x => [x[0], x[3]])), out = [];
  D.say.forEach(([i]) => {
    let n; if (add.has(i)) n = add.get(i) ? 'm' + i : out.length ? out[out.length - 1].n : 'title'; else n = D.scenes.find(a => a[1] != null && i >= a[1] && i <= a[2])[0];
    const l = out[out.length - 1]; if (l && l.n === n) l.q.push(i); else out.push({ n, q: [i], cut: add.has(i) });
  }); return out;
};
const rows = D => {
  D.say = []; D.scenes = [['title']]; D.draw = { title: D.title }; D.start = D.start || 3.5; D.poster = D.poster || 2.4;
  D.rows.forEach(([i, g, s, f]) => { D.say.push([i, g, s]); if (f) { D.scenes.push(['s' + i, i, i]); D.draw['s' + i] = (t, sl) => f(t, (w, k) => sl.w(k || 0, w) - .3, sl); } else D.scenes[D.scenes.length - 1][2] = i; });
};
EI.audioKey = str => {   // cyrb53 hash, base 36
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507); h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507); h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
};

/* ---------- which words of a sentence did the speech recognition hear? ---------- */
const SAME = {}; 'there their;to too two;for four;won one;see sea;by buy bye;right write;whole hole;here hear;new knew;no know;weather whether;wood would;meet meat;week weak;sun son;piece peace;ate eight;our hour;through threw thru;wait weight;way weigh;road rode;red read;blue blew;sent cent;mail male;tail tale;made maid;plane plain;been bin'.split(';').forEach(g => { const w = g.split(' '); w.forEach(x => SAME[x] = w[0]); });
const NUMW = /^(\d.*|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\w+teen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|billion|first|second|third|half|dollars?|percent|pounds?)$/;
const heardWs = t => t.toLowerCase().replace(/[’]/g, "'").replace(/\b([ap])\.\s?m\b\.?/g, '$1m').replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/'(re|ve|ll|d|m|s)\b/g, '').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean).map(w => SAME[w] || w);
// target words in order: { t: the word as written, ok: 1 heard, 0 not heard, null not judged (names and numbers, which a machine writes in its own way) }
EI.heard = (target, said) => {
  const T = target.split(/\s+/).filter(x => /[A-Za-z0-9]/.test(x)), a = [], own = [];
  T.forEach((x, i) => heardWs(x).forEach(w => { a.push(w); own.push(i); }));
  const b = heardWs(said), n = a.length, m = b.length, D = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = a[i] === b[j] ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
  const hit = new Set(); for (let i = 0, j = 0; i < n && j < m;) { if (a[i] === b[j]) { hit.add(i); i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++; }
  return T.map((t, i) => { const ks = own.map((o, k) => o === i ? k : -1).filter(k => k >= 0), ok = ks.length && ks.every(k => hit.has(k)); return { t, ok: ok ? 1 : (i && /^[“(]?[A-Z]/.test(t) && !/^I\b/.test(t)) || t.toLowerCase().split(/[^a-z0-9]+/).some(x => NUMW.test(x)) ? null : 0 }; });
};

/* ---------- audio (browser speech; label it honestly) ---------- */
const A = EI.audio = { tts: typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined', voices: [] };
// Recorded AI voice: audio/<EI.audioKey(text)>.mp3 made by tools/make-audio.py; audio/index.js lists them (key -> 'h:xxxx').
// EI.AUDIO_URL: the Worker in front of Cloudflare R2 (media/README.md); empty = the files published with the site.
EI.AUDIO_URL = 'https://ei-voice.chanhoang226.workers.dev';
A.base = () => { let u = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? '' : EI.AUDIO_URL; try { u = localStorage.getItem('ei.audioUrl') || u; } catch (e) { /* no storage */ } return u ? u.replace(/\/+$/, '') + '/' : ''; };   // ei.audioUrl: override for tests
const VNAME = { h: 'Heart', b: 'Bella', m: 'Michael', f: 'Fenrir' };
let anyOf = null, anyIs = false; const hasAny = o => o === anyOf ? anyIs : (anyOf = o, anyIs = Object.keys(o).length > 0);   // the list has more than 30,000 lines and this is asked for every sentence: count once
A.rec = () => !EI.inlined && EI.S.settings.vsrc !== 'browser' && typeof fetch === 'function' && typeof Audio !== 'undefined' && !!EI.audioIndex && hasAny(EI.audioIndex);
A.fileFor = text => { if (!A.rec()) return null; const k = EI.audioKey(String(text || '').trim()), v = EI.audioIndex[k]; if (!v) return null; const p = v.split(':'); return { url: 'audio/' + k + '.mp3?v=' + p[1], voice: p[0], dur: p[2] ? +p[2] / 10 : null }; };
// length in seconds at 1×: from the file list when there is a file, otherwise a guess for the browser voice (about 2.6 words a second)
A.dur = text => { const f = A.fileFor(text); if (f && f.dur) return { s: f.dur, est: false }; const n = String(text || '').split(/\s+/).filter(Boolean).length; return { s: 0.5 + n / 2.6, est: true }; };
Object.defineProperty(A, 'ok', { get: () => A.tts || A.rec() });
A.init = () => {
  if (!A.tts) return;
  const f = () => { A.voices = speechSynthesis.getVoices().filter(v => /^en[-_]US/i.test(v.lang)); };
  f(); try { speechSynthesis.addEventListener('voiceschanged', f); } catch (e) { /* older browsers */ }
};
A.voice = () => A.voices.find(v => v.name === EI.S.settings.voice) || A.voices.find(v => /Google US|Samantha|Aria|Jenny|Ava|Zira/i.test(v.name)) || A.voices[0] || null;
A.label = text => {
  const f = text ? A.fileFor(text) : null;
  if (f) return 'AI voice (Kokoro · ' + VNAME[f.voice] + ')';
  if (!text && A.rec()) return 'AI voice (Kokoro: ' + Object.values(VNAME).join(', ') + ')' + (A.tts ? ' · browser voice for other text' : '');
  return !A.tts ? 'No speech voice on this device' : 'Machine voice (browser, en-US)' + (A.voice() ? ' · ' + A.voice().name : '');
};
let el = null, seq = 0, blobUrl = null;
Object.defineProperty(A, 'tag', { get: () => seq });   // changes whenever something else starts or stops the voice
// Files of the next sentences are fetched while this one plays, so there is no wait between two sentences on a slow network.
const pre = new Map();
// When the voice comes from R2 and cannot be reached, the file published with the site is tried before the browser voice.
// A file is always named by its own path (audio/<key>.mp3?v=…), also in the offline store, so stories saved earlier stay usable wherever the voice comes from.
let down = 0;   // R2 did not answer: leave it alone for a minute instead of waiting for it at every sentence
const ask = (u, ms) => { const c = ms && typeof AbortController !== 'undefined' ? new AbortController() : null, t = c && setTimeout(() => c.abort(), ms); return fetch(u, c ? { signal: c.signal } : {}).then(r => { if (t) clearTimeout(t); if (!r.ok) { const e = new Error('audio ' + r.status); e.status = r.status; throw e; } return r; }); };
const grab = A.grab = url => { const b = A.base(); return b && Date.now() > down ? ask(b + url, 6000).catch(e => { if (e.status !== 404) down = Date.now() + 60000; return ask(url); }) : ask(url); };
const getFile = url => { let p = pre.get(url); if (!p) { p = grab(url).then(r => r.blob()); p.catch(() => pre.delete(url)); pre.set(url, p); if (pre.size > 10) pre.delete(pre.keys().next().value); } return p; };
A.ahead = texts => texts.forEach(t => { const f = t && A.fileFor(t); if (f) getFile(f.url); });
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
const speak = (text, opt, done) => {
  if (!A.tts) { done(false); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text), v = A.voice();
  u.lang = 'en-US'; if (v) u.voice = v; u.rate = opt.rate || EI.S.settings.rate || 1;
  u.onend = () => done(true); u.onerror = () => done(false);
  A.cur = u; // keep a reference so the browser does not drop the utterance early
  speechSynthesis.speak(u);
};
// phones let a sound start later only if its media element was first used inside a tap
A.prime = () => {
  if (!A.rec()) return; if (!el) el = new Audio();
  try { el.pause(); } catch (e) { /* ignore */ }
  if (!el.dataset || !el.dataset.unlocked) { el.src = SILENT; el.play().then(() => { el.dataset.unlocked = '1'; }).catch(() => {}); }
};
A.say = (text, opt) => {
  opt = opt || {}; EI.radio.pause();
  const my = ++seq, t0 = Date.now();
  let fin = false;
  const done = ok => { if (fin || my !== seq) return; fin = true; EI.log('a', Math.min(120, (Date.now() - t0) / 1000)); opt.onend && opt.onend(ok); };
  if (A.tts) speechSynthesis.cancel();
  const f = A.fileFor(text);
  A.playing = null;
  if (!f) { speak(text, opt, done); return; }
  // one media element, started inside the tap so phones allow later plays; the file comes as a blob (no range requests)
  A.prime();
  getFile(f.url).then(b => {
    if (my !== seq) return;
    if (blobUrl) URL.revokeObjectURL(blobUrl);
    blobUrl = URL.createObjectURL(b);
    el.onended = () => done(true);
    el.onerror = () => { if (my === seq) speak(text, opt, done); };
    el.src = blobUrl; el.playbackRate = opt.rate || EI.S.settings.rate || 1;
    if (opt.start > 0) el.addEventListener('loadedmetadata', () => { if (my === seq) try { el.currentTime = Math.min(opt.start, (el.duration || opt.start + 1) - 0.05); } catch (e) { /* ignore */ } }, { once: true });
    try { el.preservesPitch = true; el.webkitPreservesPitch = true; } catch (e) { /* ignore */ }
    A.playing = f; if (opt.next) A.ahead(opt.next);
    return el.play();
  }).catch(() => { if (my === seq) speak(text, opt, done); });
};
// change speed while a file plays, without starting again (the browser voice cannot do this: returns false)
A.setRate = r => { if (el && A.playing && !el.paused && !el.ended) { el.playbackRate = r; return true; } return false; };
// seconds already heard in the current file (null for the browser voice)
A.pos = () => (el && A.playing && !el.paused && isFinite(el.currentTime) ? el.currentTime : null);
A.stop = () => { EI.radio.pause(); seq++; if (el) try { el.pause(); } catch (e) { /* ignore */ } if (A.tts) speechSynthesis.cancel(); };
/* ---------- Listen to a trail: its finished stories one after another, only when the learner asks for it ----------
   Each story is joined into one audio file in memory, so it keeps playing with the screen locked, and the
   phone's lock screen and earphone buttons can control it (Media Session). Only the recorded voice is used. */
const BR1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], BR2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];
// MP3 frames of one file without the ID3 tag and the information frame, and their exact length in seconds
EI.mp3Frames = u => {
  let p = 0, n = 0, start = -1, sr = 24000, spf = 576;
  if (u[0] === 73 && u[1] === 68 && u[2] === 51) p = 10 + ((u[6] & 127) << 21 | (u[7] & 127) << 14 | (u[8] & 127) << 7 | (u[9] & 127));
  while (p + 4 <= u.length) {
    if (u[p] !== 255 || (u[p + 1] & 224) !== 224) { if (n) break; p++; continue; }
    const v = (u[p + 1] >> 3) & 3, br = (v === 3 ? BR1 : BR2)[u[p + 2] >> 4], s3 = [44100, 48000, 32000][(u[p + 2] >> 2) & 3];
    if (!br || !s3) { if (n) break; p++; continue; }
    sr = v === 3 ? s3 : v === 2 ? s3 / 2 : s3 / 4; spf = v === 3 ? 1152 : 576;
    const len = Math.floor(spf / 8 * br * 1000 / sr) + ((u[p + 2] >> 1) & 1);
    if (start < 0) { const tag = String.fromCharCode(...u.subarray(p + 4, p + 44)); if (/Xing|Info/.test(tag)) { p += len; start = p; continue; } start = p; }
    if (p + len > u.length) break;
    p += len; n++;
  }
  return { b: u.slice(Math.max(0, start), p), d: n * spf / sr, n };
};
// The information frame in front of the joined file: it tells the player how many frames and bytes follow. The published voice files
// have a variable bitrate (tools/pack-mp3.c); without this frame a player would guess the length from the first frames.
const xing = (n, bytes) => { const u = new Uint8Array(192); u.set([255, 243, 132, 192]); u.set([88, 105, 110, 103, 0, 0, 0, 3], 13); const v = new DataView(u.buffer); v.setUint32(21, n); v.setUint32(25, bytes + 192); return u; };
const R = EI.radio = { on: false, q: [], i: 0, base: 0, T: null, onchange: null, dur: () => (rel ? rel.duration : 0) };
let rel = null, rurl = null, rseq = 0, t0 = 0; const built = new Map();
R.lines = r => R.mode === 'tell' ? EI.ms(r).tell || [] : r.S;   // the whole story, or its one-minute retelling
R.can = r => { const L = R.lines(r); return A.rec() && !!L.length && L.every(o => A.fileFor(o.plain)); };
const build = id => {
  if (built.has(id)) return built.get(id);
  const r = EI.rById(id), urls = R.lines(r).map(o => (A.fileFor(o.plain) || {}).url), out = new Array(urls.length); let k = 0;
  const work = async () => { while (k < urls.length) { const i = k++; if (!urls[i]) throw new Error('no voice file'); const x = await grab(urls[i]); out[i] = EI.mp3Frames(new Uint8Array(await x.arrayBuffer())); } };
  const p = Promise.all([1, 2, 3, 4, 5, 6].map(work)).then(() => { let t = 0; const at = out.map(x => { const a = t; t += x.d; return a; }); return { id, parts: out.map(x => x.b), n: out.map(x => x.n), at, total: t }; });
  built.set(id, p); p.catch(() => built.delete(id));
  for (const k2 of built.keys()) if (built.size > 3 && k2 !== id) built.delete(k2);
  return p;
};
const flush = () => { if (t0) { EI.log('a', (Date.now() - t0) / 1000); t0 = 0; EI.save(); } };
const tell = () => { if (R.onchange) R.onchange(); };
R.pos = () => (R.T ? Math.min(R.T.total, R.base + (rel ? rel.currentTime || 0 : 0)) : 0);
R.si = () => { if (!R.T) return 0; const x = R.pos() + 0.02; let i = 0; while (i + 1 < R.T.at.length && R.T.at[i + 1] <= x) i++; return i; };
const media = () => {
  const ms = typeof navigator !== 'undefined' && navigator.mediaSession; if (!ms || typeof MediaMetadata === 'undefined') return;
  const r = EI.rById(R.q[R.i]), im = EI.imgIndex && EI.imgIndex[r.id];
  ms.metadata = new MediaMetadata({ title: r.title, artist: 'English Improve', album: R.name || '', artwork: im && im.f ? [{ src: new URL('img/' + im.f, location.href).href, type: 'image/webp' }] : [] });
  const h = { play: () => R.play(), pause: () => R.pause(), nexttrack: () => R.go(1), previoustrack: () => R.go(-1), seekbackward: () => R.step(-1), seekforward: () => R.step(1) };
  Object.keys(h).forEach(k => { try { ms.setActionHandler(k, h[k]); } catch (e) { /* not supported */ } });
};
const run = (si, my) => {
  if (rurl) URL.revokeObjectURL(rurl);
  R.base = R.T.at[si]; const ps = R.T.parts.slice(si); rurl = URL.createObjectURL(new Blob([xing(R.T.n.slice(si).reduce((a, b) => a + b, 0), ps.reduce((a, b) => a + b.length, 0)), ...ps], { type: 'audio/mpeg' }));
  rel.onended = () => {
    if (my !== rseq) return; flush();
    if (R.i + 1 < R.q.length) R.go(1); else { R.on = false; R.end = true; tell(); }
  };
  rel.onerror = () => { if (my === rseq) { R.on = false; R.err = 'Could not play the audio.'; tell(); } };
  rel.src = rurl; rel.playbackRate = rel.defaultPlaybackRate = EI.S.settings.rate || 1; try { rel.preservesPitch = true; } catch (e) { /* ignore */ }
  t0 = Date.now();
  const p = rel.play(); if (p) p.catch(() => { if (my === rseq) { R.on = false; flush(); tell(); } });
  if (R.i + 1 < R.q.length) build(R.q[R.i + 1]).catch(() => {});
  media(); tell();
};
// play story i of the queue from sentence si; must be started by a tap the first time
R.start = (i, si) => {
  const my = ++rseq; flush(); R.i = Math.max(0, Math.min(R.q.length - 1, i)); R.on = true; R.end = false; R.err = ''; seq++; if (el) try { el.pause(); } catch (e) { /* ignore */ }
  if (A.tts) speechSynthesis.cancel();
  if (!rel) { rel = new Audio(); rel.src = SILENT; rel.play().catch(() => {}); }
  if (R.T && R.T.id === R.q[R.i]) { run(si || 0, my); return; }
  R.T = null; R.load = true; tell();
  build(R.q[R.i]).then(T => { if (my !== rseq) return; R.load = false; R.T = T; run(Math.min(si || 0, T.at.length - 1), my); }, () => { if (my !== rseq) return; R.load = false; R.on = false; R.err = 'Không tải được âm thanh. Kiểm tra mạng rồi bấm Play lại.'; tell(); });
};
R.play = () => { if (R.on || !R.q.length) return; if (R.T && !R.end && rel) { R.on = true; t0 = Date.now(); rel.playbackRate = EI.S.settings.rate || 1; rel.play().catch(() => { R.on = false; tell(); }); tell(); } else R.start(R.end ? 0 : R.i, 0); };
R.pause = () => { if (!R.on) return; if (R.load) { rseq++; R.load = false; } R.on = false; if (rel) try { rel.pause(); } catch (e) { /* ignore */ } flush(); tell(); };
R.go = d => { if (d < 0 && R.pos() > 5) { R.start(R.i, 0); return; } R.start(R.i + d, 0); };
R.step = d => { if (!R.T) return; const n = Math.max(0, Math.min(R.T.at.length - 1, R.si() + d)); R.start(R.i, n); };
R.setRate = () => { if (rel) rel.playbackRate = rel.defaultPlaybackRate = EI.S.settings.rate || 1; };
R.set = (q, mode) => { R.pause(); rseq++; if (R.mode !== mode) { built.clear(); R.mode = mode; } R.q = q; R.i = 0; R.T = null; R.end = false; R.err = ''; };
})();
