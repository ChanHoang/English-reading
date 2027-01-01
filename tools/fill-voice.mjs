#!/usr/bin/env node
// Asks the voice Worker once for every file in audio/index.js, so that R2 has them all.   node tools/fill-voice.mjs https://ei-voice.….workers.dev
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), base = (process.argv[2] || '').replace(/\/+$/, ''); if (!/^https:\/\//.test(base)) { console.log('Give the address of the Worker.'); process.exit(1); }
let todo = [...fs.readFileSync(path.join(root, 'audio/index.js'), 'utf8').matchAll(/"([0-9a-z]+)":"[a-z]:([0-9a-f]+)/g)].map(m => `/audio/${m[1]}.mp3?v=${m[2]}`); const all = todo.length, c = {};
for (let round = 1; round <= 4 && todo.length; round++) {
  const again = []; let i = 0, t = Date.now();
  await Promise.all(Array.from({ length: 16 }, async () => { while (i < todo.length) { const p = todo[i++]; try { const r = await fetch(base + p), b = await r.arrayBuffer(), k = r.ok && b.byteLength > 500 && r.headers.get('x-voice'); if (k && k !== 'old') c[k] = (c[k] || 0) + 1; else again.push(p); } catch (e) { again.push(p); } if (i % 2000 === 0) console.log(i + ' / ' + todo.length, JSON.stringify(c), 'failed ' + again.length); } }));
  console.log(`round ${round}: ${todo.length - again.length} ok, ${again.length} failed, ${Math.round((Date.now() - t) / 1000)} s`); todo = again; if (todo.length) await new Promise(r => setTimeout(r, 30000));
}
console.log(`${all - todo.length} of ${all} files are in R2.`); if (todo.length) { console.log(todo.slice(0, 5).join('\n')); process.exit(1); }
