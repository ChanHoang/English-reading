#!/usr/bin/env node
/* Which sentences does each film speak? Writes EI.FSAY in js/core.js (used by Review to show the scene of a sentence).
   Run after adding or changing a film: node tools/film-index.js   (tools/check-content.js fails when the list is out of date) */
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..');
const ctx = { window: {}, console }; ctx.window = ctx; ctx.Path2D = class {}; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
run('js/core.js'); const EI = ctx.EI, out = {};
EI.FILMS.forEach(id => { let D = null; EI.film = { add: (i, make) => { if (i === id) D = EI.filmRows(make(new Proxy({}, { get: () => () => 0 }))); } }; run('data/films/' + id + '.js'); delete EI.film; out[id] = D.say.map(x => x[0]).join(' '); });
const f = path.join(root, 'js/core.js'), s = fs.readFileSync(f, 'utf8'), line = 'EI.FSAY = ' + JSON.stringify(out) + ';   // made by tools/film-index.js: the sentences each film speaks\n';
const t = /^EI\.FSAY = .*\n/m.test(s) ? s.replace(/^EI\.FSAY = .*\n/m, () => line) : s.replace(/^(EI\.FILMS = .*\n)/m, m => m + line);
fs.writeFileSync(f, t); console.log(Object.keys(out).length + ' films');
