#!/usr/bin/env node
// Lists every text that gets a recorded AI voice: each reading sentence, each word and its example.
// Output (stdout): JSON [{ text, voice: 'h'|'b'|'m'|'f', src }]. The text is exactly what the app passes to EI.audio.say().
// Voice (owner's decision 2027-01-01): every story has one narrator, drawn at random from two women (Heart h, Bella b) and two men
// (Michael m, Fenrir f); its retelling has the same one. Everything else (words, examples, questions, emails, calls) is Heart.
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..'), ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
run('js/core.js'); run('data/manifest.js'); ctx.EI.files.filter(f => !f.startsWith('audio/')).forEach(run); ctx.EI.index();
// Random but fixed: the draw depends only on the story's own id, so a new story never changes the voice of an old one. Each four stories in a row
// (01–04, 05–08 … of one pass) get the four voices in a shuffled order, and two stories in a row never have the same voice.
const order = {};
const deal = (set, b) => order[set + b] || (order[set + b] = (() => {
  for (let t = 0; ; t++) {
    const o = ['h', 'b', 'm', 'f'].map(v => [ctx.EI.audioKey(set + '|' + b + '|' + t + '|' + v).slice(-6), v]).sort((x, y) => x[0] < y[0] ? -1 : 1).map(x => x[1]);
    if (!b || deal(set, b - 1)[3] !== o[0]) return o;
  }
})());
const voiceOf = id => { const m = id.match(/^(.*?)-?(\d+)$/), n = +m[2] - 1; return deal(m[1], Math.floor(n / 4))[n % 4]; };
const out = [], seen = new Set();
const add = (text, voice, src) => { text = String(text || '').trim(); if (!text || seen.has(text)) return; seen.add(text); const key = ctx.EI.audioKey(text); out.push({ key, text, voice, src }); };
ctx.EI.R.forEach(r => { const v = voiceOf(r.id); r.S.forEach(o => add(o.plain, v, r.id + ' ' + o.p + '-' + o.s)); });
Object.values(ctx.EI.W).forEach(e => { add(e.hw, 'h', 'word ' + e.w); add(e.exPlain, 'h', 'example ' + e.w); });
ctx.EI.PH.forEach(g => g.ls.forEach(l => add(l[0].replace(/[[\]]/g, ''), 'h', 'email line')));
ctx.EI.MX.forEach(g => g.items.forEach(x => add(x.ex, 'h', 'mix-up')));
ctx.EI.MS2.forEach(m => m.ps.forEach(p => p.forEach(l => { if (/[.?!]$/.test(l[0])) add(l[0], 'h', 'practice email'); })));
ctx.EI.RP.forEach(b => b.ls.forEach(l => add(l[0].replace(/[[\]]/g, ''), 'h', 'email answer')));
ctx.EI.NU.forEach(g => g.ls.forEach(l => add(l[1], 'h', 'number')));
Object.values(ctx.EI.FA).forEach(f => ctx.EI.famPairs(f.id).forEach(q => [q.a, q.b].forEach(z => add(z.w, 'h', 'word family'))));
ctx.EI.CL.forEach(c => { c.ts.forEach(t => { add(t.en, 'h', 'call'); t.as.forEach(a => add(a[0], 'h', 'call')); }); add(c.end.en, 'h', 'call'); });
ctx.EI.R.forEach(r => { const M = ctx.EI.ms(r); if (M.ask) M.ask.qs.forEach(q => { add(q.q, 'h', 'ask ' + r.id); add(q.a, 'h', 'ask ' + r.id); }); if (M.note) M.note.ls.forEach(l => l.m.forEach(m => add(m, 'h', 'note ' + r.id))); });
ctx.EI.R.forEach(r => { const L = ctx.EI.ms(r).tell; if (L) { const v = voiceOf(r.id); L.forEach(o => add(o.plain, v, 'retelling ' + r.id)); } });
ctx.EI.RT.forEach(g => g.rows.forEach(r => [r, ...r.ds].forEach(x => { if (x.x) { add(x.w, 'h', 'root word ' + x.w); add(x.x.en, 'h', 'root word ' + x.w); } })));
process.stdout.write(JSON.stringify(out));
