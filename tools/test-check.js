/* Quality of js/check.js: node tools/test-check.js [-v]
   False alarms: every sentence of the stories, model answers and word examples is correct English, so remarks there are counted against the rules.
   Hits: the wrong sentences in the grammar lessons ("Common mistakes") should get a remark. */
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..'), verb = process.argv.includes('-v');
const ctx = { window: {}, console, localStorage: { getItem: () => null, setItem() {} } }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx); run('js/core.js'); ctx.EI = ctx.window.EI; run('data/manifest.js');
const EI = ctx.EI; EI.files.filter(f => !f.startsWith('audio/')).forEach(run); EI.index(); run('js/check.js'); run('data/forms.js');
let n = 0, bad = 0; const by = {}; const say = (s, xs, tag) => xs.forEach(x => { bad++; const k = x.vi.replace(/“.*?”|: .*/g, ''); by[k] = (by[k] || 0) + 1; if (verb) console.log(tag + ' | ' + s.slice(0, x.i) + '[' + s.slice(x.i, x.i + x.n) + '→' + x.fix + ']' + s.slice(x.i + x.n) + ' | ' + x.vi.slice(0, 60)); });
EI.R.forEach(r => { r.S.forEach(o => { n++; say(o.plain, EI.check(o.plain).filter(x => x.n), r.id); }); n++; say(r.write.model, EI.check(r.write.model), r.id + ' model'); });
Object.values(EI.W).forEach(e => { n++; say(e.exPlain, EI.check(e.exPlain).filter(x => x.n), e.w); });
EI.PH.forEach(g => g.ls.forEach(l => { n++; const t = l[0].replace(/[[\]]/g, ''); say(t, EI.check(t).filter(x => x.n), 'phrase'); }));
console.log(Object.entries(by).sort((a, b) => b[1] - a[1]).map(x => x[1] + ' ' + x[0]).join('\n'));
let hit = 0, all = 0; EI.G.forEach(g => g.errors.forEach(e => { const s = e[0].replace(/\s*\(.*\)$/, ''); all++; const xs = EI.check(s).filter(x => x.n); if (xs.length) hit++; else if (verb) console.log('MISSED ' + g.id + ' | ' + s); }));
console.log('false alarms ' + bad + ' in ' + n + ' correct sentences (' + (bad / n * 100).toFixed(2) + '%), hits ' + hit + ' of ' + all + ' wrong sentences');
if (bad / n > 0.005 || hit / all < 0.3) process.exit(1);
