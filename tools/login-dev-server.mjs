#!/usr/bin/env node
// Runs login/worker.js locally with a database in memory, for tests and offline development.
// Usage: node tools/login-dev-server.mjs [port]     (default 8788). Test accounts: 001 / test-one, 002 / test-two, 003 / test-three
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { DatabaseSync } from 'node:sqlite'; import { pbkdf2Sync, createHash } from 'node:crypto';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), read = f => fs.readFileSync(path.join(root, 'login', f), 'utf8');
export const worker = (await import('data:text/javascript,' + encodeURIComponent(read('worker.js')))).default;
export const keyOf = (id, pass) => pbkdf2Sync(pass, 'english-improve/login/1/' + id, 400000, 32, 'sha256').toString('hex');   // the same as EI.acct.key in js/core.js
export const hashOf = key => createHash('sha256').update(key).digest('hex');
export function memoryD1() {   // the small part of the D1 interface that the worker uses
  const db = new DatabaseSync(':memory:'); db.exec(read('schema.sql'));
  return { db, prepare: sql => { const s = db.prepare(sql); let a = []; const o = { bind: (...x) => { a = x; return o; }, first: async () => s.get(...a) || null, all: async () => ({ results: s.all(...a) }), run: async () => s.run(...a) }; return o; } };
}
export const add = (d1, id, pass, name = '') => d1.db.prepare('INSERT INTO users (id, hash, name) VALUES (?, ?, ?)').run(id, hashOf(keyOf(id, pass)), name);
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const DB = memoryD1(), env = { DB, ALLOWED_ORIGINS: 'http://localhost:8765,http://127.0.0.1:8765' }, port = +(process.argv[2] || 8788);
  add(DB, '001', 'test-one'); add(DB, '002', 'test-two'); add(DB, '003', 'test-three');
  http.createServer(async (req, res) => {
    const ch = []; for await (const c of req) ch.push(c);
    const r = await worker.fetch(new Request('http://localhost:' + port + req.url, { method: req.method, headers: req.headers, body: ch.length ? Buffer.concat(ch) : undefined }), env);
    res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(Buffer.from(await r.arrayBuffer()));
  }).listen(port, () => console.log('login dev server on http://localhost:' + port));
}
