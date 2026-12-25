/* Makes data/forms.js, the list of English words that "Check my text" (js/check.js) accepts as correctly spelled:
   SCOWL sizes 10–50 with American spellings (npm package wordlist-english) and every word used in the stories and word lists.
     mkdir /tmp/wl && cd /tmp/wl && npm i wordlist-english && cd <repo> && node tools/make-forms.js /tmp/wl
   Run it again after adding stories. The list is front-coded: a digit (0–9, a–z) = letters shared with the word before. */
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..');
const wl = require(path.resolve(process.argv[2], 'node_modules/wordlist-english'));
const ctx = { window: {}, console, localStorage: { getItem: () => null, setItem() {} } }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx); run('js/core.js'); ctx.EI = ctx.window.EI; run('data/manifest.js');
const EI = ctx.EI; EI.files.filter(f => !f.startsWith('audio/')).forEach(run); EI.index();
const ok = new Set(), seen = {};
for (const s of [10, 20, 35, 40, 50]) for (const k of ['english/', 'english/american/']) (wl[k + s] || []).forEach(w => { if (/^[a-z']+$/.test(w)) ok.add(w); });
const add = t => (String(t).replace(/’/g, "'").match(/[A-Za-z]+(?:'[a-z]+)?/g) || []).forEach((w, i) => { if (w === w.toLowerCase()) seen[w] = (seen[w] || 0) + 1; });
EI.R.forEach(r => { r.S.forEach(o => add(o.plain)); add(r.write.model); }); Object.values(EI.W).forEach(e => { add(e.hw); add(e.exPlain); add(e.def); add(e.col.join(' ')); add(e.fam.replace(/\(.*?\)/g, '')); });
Object.keys(seen).forEach(w => { ok.add(w); });
// words of the measuring room and the moulding shop, which a general list does not have
'datum datums fixture fixtures jig jigs micrometer micrometers caliper calipers ejector ejectors sprue sprues warpage burr burrs lifter lifters slider sliders rework reworked nonconforming nonconformance balloon ballooned callout callouts chamfer chamfers fillet fillets radii ovality flatness roundness runout concentricity coaxiality perpendicularity parallelism angularity cylindricity straightness stylus styli probe probes probing metrology resin resins polypropylene polycarbonate nylon regrind molder molders molding moldings moldmaker toolmaker machinist setpoint shrinkage deburr deburred gauge gauges gage gages subcontractor subcontractors supplier suppliers spec specs repeatability reproducibility traceability calibrate calibrated calibration countersink counterbore dowel dowels shim shims'.split(' ').forEach(w => ok.add(w));
const list = [...ok].sort(); let prev = '', out = '';
for (const w of list) { let k = 0; while (k < 35 && k < w.length - 1 && w[k] === prev[k]) k++; out += k.toString(36) + w.slice(k) + ' '; prev = w; }
fs.writeFileSync(path.join(root, 'data/forms.js'), `/* Words accepted by "Check my text", made by tools/make-forms.js. Most come from SCOWL (http://wordlist.aspell.net/),
   Copyright 2000-2016 by Kevin Atkinson. Permission to use, copy, modify, distribute and sell these word lists, the associated scripts,
   the output created from the scripts, and its documentation for any purpose is hereby granted without fee, provided that the above
   copyright notice appears in all copies and that both that copyright notice and this permission notice appear in supporting
   documentation. Kevin Atkinson makes no representations about the suitability of this array for any purpose. It is provided "as is"
   without express or implied warranty. */
EI.forms = ${JSON.stringify(out.trim())};
`);
console.log(list.length, 'words', Math.round(out.length / 1024), 'KB');
