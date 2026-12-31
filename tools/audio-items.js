#!/usr/bin/env node
// Lists every text that gets a recorded AI voice: each reading sentence, each word and its example.
// Output (stdout): JSON [{ text, voice: 'h'|'b', src }]. The text is exactly what the app passes to EI.audio.say().
// Voice: af_heart (h) for every new text (owner's decision 2026-11-14). Texts already recorded keep the voice they have
// (audio/manifest.json): the first 4,049 files were split Heart/Bella per reading and per word entry.
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..'), ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
run('js/core.js'); run('data/manifest.js'); ctx.EI.files.filter(f => !f.startsWith('audio/')).forEach(run); ctx.EI.index();
const made = (() => { try { return JSON.parse(fs.readFileSync(path.join(root, 'audio', 'manifest.json'), 'utf8')); } catch (e) { return {}; } })();
const voiceOf = () => 'h';
const out = [], seen = new Set();
const add = (text, voice, src) => { text = String(text || '').trim(); if (!text || seen.has(text)) return; seen.add(text); const key = ctx.EI.audioKey(text); out.push({ key, text, voice: (made[key] && made[key].v) || voice, src }); };
ctx.EI.R.forEach(r => { const v = voiceOf('r:' + r.id); r.S.forEach(o => add(o.plain, v, r.id + ' ' + o.p + '-' + o.s)); });
Object.values(ctx.EI.W).forEach(e => { const v = voiceOf('w:' + e.w); add(e.hw, v, 'word ' + e.w); add(e.exPlain, v, 'example ' + e.w); });
ctx.EI.PH.forEach(g => g.ls.forEach(l => add(l[0].replace(/[[\]]/g, ''), 'h', 'email line')));
ctx.EI.MX.forEach(g => g.items.forEach(x => add(x.ex, 'h', 'mix-up')));
ctx.EI.MS2.forEach(m => m.ps.forEach(p => p.forEach(l => { if (/[.?!]$/.test(l[0])) add(l[0], 'h', 'practice email'); })));
ctx.EI.RP.forEach(b => b.ls.forEach(l => add(l[0].replace(/[[\]]/g, ''), 'h', 'email answer')));
ctx.EI.NU.forEach(g => g.ls.forEach(l => add(l[1], 'h', 'number')));
Object.values(ctx.EI.FA).forEach(f => ctx.EI.famPairs(f.id).forEach(q => [q.a, q.b].forEach(z => add(z.w, 'h', 'word family'))));
ctx.EI.CL.forEach(c => { c.ts.forEach(t => { add(t.en, 'h', 'call'); t.as.forEach(a => add(a[0], 'h', 'call')); }); add(c.end.en, 'h', 'call'); });
ctx.EI.R.forEach(r => { const M = ctx.EI.ms(r); if (M.ask) M.ask.qs.forEach(q => { add(q.q, 'h', 'ask ' + r.id); add(q.a, 'h', 'ask ' + r.id); }); if (M.note) M.note.ls.forEach(l => l.m.forEach(m => add(m, 'h', 'note ' + r.id))); });
ctx.EI.R.forEach(r => { const L = ctx.EI.ms(r).tell; if (L) { const v = voiceOf('tell:' + r.id); L.forEach(o => add(o.plain, v, 'retelling ' + r.id)); } });
ctx.EI.RT.forEach(g => g.rows.forEach(r => [r, ...r.ds].forEach(x => { if (x.x) { add(x.w, 'h', 'root word ' + x.w); add(x.x.en, 'h', 'root word ' + x.w); } })));
process.stdout.write(JSON.stringify(out));
