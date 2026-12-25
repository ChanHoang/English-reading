/* Publish step: turn the content files of data/manifest.js into a small set of files in the published folder.
   Usage: node tools/bundle.js <published folder>   (the folder must already contain index.html, js/, data/ …)

     data/app.<hash>.js   words, grammar, trails, map … and a short record of every story: enough to show every page except a story
     data/s<nn>.<hash>.js the text, questions, tasks and sources of about 20 stories each

   The page starts from the first file and loads the parts after the first page is on screen (js/core.js "stories on the published site").
   A change to one story changes only its own part, so a returning learner downloads little. The published copy of data/manifest.js gets
   EI.bundle and EI.parts; the source files are not changed, and local use without this step still works. */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), vm = require('vm');
const out = process.argv[2], PER = 20;
if (!out || !fs.existsSync(path.join(out, 'data/manifest.js'))) { console.error('usage: node tools/bundle.js <published folder>'); process.exit(1); }
const rd = f => fs.readFileSync(path.join(out, f), 'utf8');
const ctx = { window: {}, console, localStorage: { getItem: () => null, setItem() {} } }; vm.createContext(ctx);
const run = f => vm.runInContext(rd(f), ctx, { filename: f });
run('js/core.js'); ctx.EI = ctx.window.EI; run('data/manifest.js');
const EI = ctx.EI, app = [], ms = {}, js = v => JSON.stringify(v);
const words = EI.words, missions = EI.missions;
let grab = null;
EI.words = (l, t, m) => { if (grab) grab.push('EI.words(' + [l, t, m].filter(x => x !== undefined).map(js).join(', ') + ');'); words(l, t, m); };
EI.missions = txt => { txt.split(/^# /m).slice(1).forEach(b => { const id = b.slice(0, b.indexOf('\n')).trim(); ms[id] = (ms[id] ? ms[id] + '\n' : '') + '# ' + b.trim(); }); missions(txt); };
const files = EI.files.filter(f => !f.startsWith('audio/'));
for (const f of files) {
  const story = f.startsWith('data/readings/'), task = /data\/(missions|tasks|tells)-/.test(f);
  grab = story ? [] : null; run(f);
  if (story) app.push(...grab); else if (!task) app.push('/* ' + f + ' */\n' + rd(f));
}
grab = null; EI.index();
const known = new Set([...EI.LIGHT, ...EI.HEAVY]), bodies = [];
for (const r of EI.R) {
  const odd = Object.keys(r).filter(k => !known.has(k) && k[0] !== '_'); if (odd.length) throw new Error(r.id + ': add ' + odd.join(', ') + ' to EI.LIGHT or EI.HEAVY in js/core.js');
  const lt = {}; EI.LIGHT.forEach(k => { if (r[k] !== undefined) lt[k] = r[k]; });
  lt.sx = r.S.flatMap(o => o.tk.filter(t => t.tg && t.lem && EI.W[t.lem]).map(t => [t.lem, o.i, t.t].join(':'))).join(';');
  if (/[;:].*[;:].*[;:]/.test(r.S.flatMap(o => o.tk.filter(t => t.tg).map(t => t.lem + t.t)).find(x => /[;:]/.test(x)) || '')) throw new Error(r.id + ': a target word holds ; or :');
  app.push('EI.story(' + js(lt) + ');');
  const b = {}; EI.HEAVY.forEach(k => { if (k !== 'S' && r[k] !== undefined) b[k] = r[k]; }); if (ms[r.id]) b.ms = ms[r.id];
  bodies.push([r.id, 'EI.body(' + js(r.id) + ', () => (' + js(b) + '));']);
}
EI.mainGram(EI.R[0]); EI.emailNo(EI.R[0]);
app.push('EI._mg = ' + js(EI._mg) + '; EI._en = ' + js(EI._en) + ';');
const put = (name, body) => { const f = 'data/' + name + '.' + crypto.createHash('sha1').update(body).digest('hex').slice(0, 10) + '.js'; fs.writeFileSync(path.join(out, f), body); return f; };
const parts = [];
for (let i = 0; i < bodies.length; i += PER) { const xs = bodies.slice(i, i + PER); parts.push({ f: put('s' + String(i / PER + 1).padStart(2, '0'), xs.map(x => x[1]).join('\n') + '\n'), ids: xs.map(x => x[0]) }); }
const main = put('app', app.join('\n;\n') + '\n');
for (const f of files) fs.unlinkSync(path.join(out, f));   // the published site does not use the separate files
fs.rmSync(path.join(out, 'data/readings'), { recursive: true, force: true });
fs.appendFileSync(path.join(out, 'data/manifest.js'), "\n// added by tools/bundle.js when the site is published\nEI.files = [];\nEI.bundle = '" + main + "';\nEI.parts = " + js(parts) + ';\n');
const kb = f => Math.round(fs.statSync(path.join(out, f)).size / 1024);
console.log('bundled ' + files.length + ' files: ' + main + ' ' + kb(main) + ' KB, ' + parts.length + ' parts of ' + parts.map(x => kb(x.f)).join(', ') + ' KB');
