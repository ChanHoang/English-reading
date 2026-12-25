#!/usr/bin/env node
// Checks media/worker.js with a pretend R2 bucket and a pretend site that reads the files of this repo.   node tools/voice-worker-test.mjs [port to serve on]
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), worker = (await import('../media/worker.js')).default;
const store = new Map(), calls = []; let siteHas = true;
const env = { VOICE: { get: async k => { const x = store.get(k); return x ? { size: x.b.length, customMetadata: x.m, body: x.b } : null; }, put: async (k, b, o) => { store.set(k, { b: new Uint8Array(b), m: o.customMetadata }); }, list: async () => ({ objects: [...store.keys()].slice(0, 1) }) } };
globalThis.fetch = async u => { calls.push(u); const p = new URL(u), f = path.join(root, p.pathname.replace(/^\/English-reading\/|^\/ChanHoang\/English-reading\/main\//, '')), mp3 = f.endsWith('.mp3'); return fs.existsSync(f) && (siteHas || !mp3 || p.host.startsWith('raw')) ? new Response(fs.readFileSync(f), { headers: { 'content-type': mp3 ? 'audio/mpeg' : 'text/javascript' } }) : new Response('', { status: 404 }); };
const port = +process.argv[2];
if (port) http.createServer(async (q, s) => { const r = await worker.fetch(new Request('http://localhost:' + port + q.url, { method: q.method }), env); s.writeHead(r.status, Object.fromEntries(r.headers)); s.end(Buffer.from(await r.arrayBuffer())); }).listen(port);
else {
  const idx = fs.readFileSync(path.join(root, 'audio/index.js'), 'utf8').matchAll(/"([0-9a-z]+)":"[hb]:([0-9a-f]+)/g), a = idx.next().value, c = idx.next().value, size = k => fs.statSync(path.join(root, 'audio', k + '.mp3')).size;
  const go = (p, method = 'GET', e = env) => worker.fetch(new Request('https://x.dev' + p, { method }), e); let bad = 0; const ok = (n, v) => { if (!v) bad++; console.log((v ? 'PASS  ' : 'FAIL  ') + n); };
  let r = await go(`/audio/${a[1]}.mp3?v=${a[2]}`); ok('a file that R2 does not have is taken from the site, sent and stored', r.status === 200 && r.headers.get('x-voice') === 'new' && r.headers.get('access-control-allow-origin') === '*' && (await r.arrayBuffer()).byteLength === size(a[1]) && store.size === 1);
  let n = calls.length; r = await go(`/audio/${a[1]}.mp3?v=${a[2]}`); ok('the second time it comes from R2 alone', r.headers.get('x-voice') === 'r2' && calls.length === n && (await r.arrayBuffer()).byteLength === size(a[1]));
  store.get(`audio/${a[1]}.mp3`).m.v = '0000'; r = await go(`/audio/${a[1]}.mp3?v=${a[2]}`); ok('an older version is replaced', r.headers.get('x-voice') === 'new' && store.get(`audio/${a[1]}.mp3`).m.v === a[2]);
  n = calls.length; r = await go(`/audio/${a[1]}.mp3?v=ffff`); ok('an invented version writes nothing', r.status === 200 && r.headers.get('x-voice') === 'old' && !calls.slice(n).some(u => /mp3/.test(u)));
  siteHas = false; r = await go(`/audio/${c[1]}.mp3?v=${c[2]}`); ok('when the site has no voice files any more, the repo is used', r.status === 200 && r.headers.get('x-voice') === 'new'); siteHas = true;
  n = store.size; ok('unknown and strange names are refused and not stored', (await go('/audio/zzzzzzzz.mp3?v=1')).status === 404 && (await go('/audio/../index.html')).status === 404 && (await go('/')).status === 404 && store.size === n);
  ok('nothing can be written', (await go(`/audio/${a[1]}.mp3`, 'PUT')).status === 405 && (await go(`/audio/${a[1]}.mp3`, 'DELETE')).status === 405);
  ok('health: bound', JSON.stringify(await (await go('/health')).json()) === '{"ok":true,"bucket":true,"file":true}'); ok('health: not bound', (await (await go('/health', 'GET', {})).json()).bucket === false);
  process.exit(bad ? 1 : 0);
}
