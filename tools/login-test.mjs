#!/usr/bin/env node
// Unit test for login/worker.js (no network). Run: node tools/login-test.mjs
import { worker, memoryD1, add, keyOf } from './login-dev-server.mjs';
const DB = memoryD1(), O = 'http://localhost:8765', env = { DB, ALLOWED_ORIGINS: O }; add(DB, '001', 'one'); add(DB, '002', 'two');
const k1 = keyOf('001', 'one'), k2 = keyOf('002', 'two'), kx = keyOf('001', 'wrong');
const call = async (route, body, tok, origin = O) => { const [method, p] = route.split(' '), r = await worker.fetch(new Request('http://w' + p, { method, headers: { origin, ...(tok ? { authorization: 'Bearer ' + tok } : {}) }, body: body ? JSON.stringify(body) : undefined }), env); let d = null; try { d = await r.json(); } catch (e) { /* empty */ } return { s: r.status, d, h: r.headers }; };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.log((c ? 'PASS  ' : 'FAIL  ') + n + (c ? '' : '  — ' + JSON.stringify(x))); };
let r = await call('GET /health', null, null, ''); ok('health sees the accounts and shows none of them', r.s === 200 && r.d.db === true && Object.keys(r.d).length === 2, r);
r = await call('POST /login', { id: '001', key: k1 }, null, 'https://evil.example'); ok('another website is refused', r.s === 403 && !r.h.get('access-control-allow-origin'), r);
r = await call('OPTIONS /me'); ok('preflight allows the sign-in header', r.s === 204 && /authorization/.test(r.h.get('access-control-allow-headers')), r);
r = await call('GET /board'); ok('the board is closed without signing in', r.s === 401, r);
r = await call('POST /login', { id: '001', key: kx }); const r9 = await call('POST /login', { id: '009', key: kx }); ok('a wrong password and an unknown ID get the same answer', r.s === 401 && r9.s === 401 && JSON.stringify(r.d) === JSON.stringify(r9.d), [r, r9]);
r = await call('POST /login', { id: '001', key: k2 }); ok('the password of another ID does not work', r.s === 401, r);
r = await call('POST /login', { id: '001', key: k1 }); const t1 = r.d.token; ok('the right password signs in', r.s === 200 && /^[0-9a-f]{64}$/.test(t1) && r.d.code === null, r);
const row = DB.db.prepare('SELECT * FROM users WHERE id = ?').get('001'), se = DB.db.prepare('SELECT tok FROM sess').get(); ok('neither the key nor the token is stored', row.hash !== k1 && se.tok !== t1, row);
r = await call('PUT /me', { code: '0123456789ABCDEF' }, t1); const c2 = await call('PUT /me', { code: 'ZZZZZZZZZZZZZZZZ' }, t1); ok('the sync code is set once and then stays', r.d.code === '0123456789ABCDEF' && c2.d.code === '0123456789ABCDEF', c2);
r = await call('PUT /me', { fresh: 'ZZZZZZZZZZZZZZZZ' }, t1); ok('starting again from nothing gives the account a new sync code', r.d.code === 'ZZZZZZZZZZZZZZZZ', r);
r = await call('PUT /me', { name: ' <b>Kai</b>\n ', sum: { n: 3 } }, t1); ok('a name is cleaned', r.d.name === 'bKai/b', r);
const t2 = (await call('POST /login', { id: '002', key: k2 })).d.token; r = await call('GET /board', null, t2);
ok('the board shows everybody, by ID, without codes or hashes', r.d.list.length === 2 && r.d.list[0].id === '001' && r.d.list[0].sum.n === 3 && r.d.list[1].sum === null && !/hash|code|ZZZZ/.test(JSON.stringify(r.d)), r);
r = await call('PUT /me', { sum: { x: 'a'.repeat(2000) } }, t1); ok('a summary that is too long is refused', r.s === 413, r);
const t1b = (await call('POST /login', { id: '001', key: k1 })).d.token, kn = keyOf('001', 'new'); r = await call('POST /pass', { old: kx, key: kn }, t1); ok('changing the password needs the old one', r.s === 403, r);
r = await call('POST /pass', { old: k1, key: kn }, t1); const a = await call('GET /me', null, t1), b = await call('GET /me', null, t1b), c = await call('POST /login', { id: '001', key: k1 }), d = await call('POST /login', { id: '001', key: kn }); ok('a new password: this device stays, the others are signed out, the old password is dead', r.s === 200 && a.s === 200 && b.s === 401 && c.s === 401 && d.s === 200, [r, a, b, c, d]);
await call('POST /logout', {}, t2); r = await call('GET /me', null, t2); ok('signing out ends the token', r.s === 401, r);
let last; for (let i = 0; i < 8; i++) last = await call('POST /login', { id: '002', key: kx }); r = await call('POST /login', { id: '002', key: k2 }); ok('after eight wrong tries the ID rests, also for the right password', last.s === 401 && r.s === 429 && r.d.wait === 15, r);
r = await call('POST /login', { id: '001', key: kn }); ok('other IDs are not touched by that', r.s === 200, r);
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
