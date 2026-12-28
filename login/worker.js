// English Improve — accounts: a Cloudflare Worker with one D1 database bound as DB (tables: login/schema.sql).
// The browser stretches the password (PBKDF2, EI.acct.key in js/core.js) and sends only the result; the database keeps a SHA-256 of that.
// IDs are given out by the owner of the site; there is no page to register. Progress itself stays with sync/worker.js: an account only knows its sync code.
//   POST /login  {id, key}            -> 200 {token, id, name, code} | 401 wrong | 429 {wait} too many tries
//   GET  /me                          -> {id, name, code}
//   PUT  /me     {name?, code?, fresh?, sum?} -> {id, name, code}; code is taken only when there is none yet, fresh replaces it (all progress erased)
//   POST /pass   {old, key}           -> 200 | 401; signs out the other devices
//   POST /logout                      -> 200
//   GET  /board                       -> {list: [{id, name, sum, seen}]}: how far everybody is, only for signed-in learners
//   GET  /health                      -> {ok, db}
const ORIGINS = 'https://chanhoang.github.io', TRIES = 8, WAIT = 15 * 60 * 1000, KEEP = 400 * 24 * 3600 * 1000;
const hex = b => Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, '0')).join('');
const sha = async s => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
const isKey = k => typeof k === 'string' && /^[0-9a-f]{64}$/.test(k);

export default {
  async fetch(request, env) {
    const origin = request.headers.get('origin') || '', allowed = (env.ALLOWED_ORIGINS || ORIGINS).split(',').map(s => s.trim()), okO = allowed.includes(origin), path = new URL(request.url).pathname, now = Date.now();
    const cors = okO ? { 'access-control-allow-origin': origin, 'access-control-allow-methods': 'GET, PUT, POST', 'access-control-allow-headers': 'content-type, authorization', 'access-control-max-age': '86400', vary: 'origin' } : { vary: 'origin' };
    const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...cors } });
    const q = (sql, ...a) => env.DB.prepare(sql).bind(...a);
    if (path === '/health') { let db = false; try { db = (await q('SELECT count(*) AS n FROM users').first()).n > 0; } catch (e) { /* not set up */ } return json(200, { ok: true, db }); }
    if (request.method === 'OPTIONS') return new Response(null, { status: okO ? 204 : 403, headers: cors });
    if (!okO) return json(403, { error: 'origin_not_allowed' });
    let body = {};
    if (request.method !== 'GET') { const t = await request.text(); if (t.length > 4000) return json(413, { error: 'too_large' }); try { body = JSON.parse(t || '{}') || {}; } catch (e) { return json(400, { error: 'bad_json' }); } }
    const route = request.method + ' ' + path;

    // a wrong password is counted for the ID; after TRIES of them the ID rests for WAIT
    const check = async (id, key) => {
      const u = await q('SELECT * FROM users WHERE id = ?', id).first(); if (!u) return { s: 401 };
      if (u.lock > now) return { s: 429, wait: Math.ceil((u.lock - now) / 60000) };
      if (isKey(key) && await sha(key) === u.hash) { if (u.fails) await q('UPDATE users SET fails = 0 WHERE id = ?', id).run(); return { s: 200, u }; }
      await q('UPDATE users SET lock = CASE WHEN fails + 1 >= ? THEN ? ELSE lock END, fails = CASE WHEN fails + 1 >= ? THEN 0 ELSE fails + 1 END WHERE id = ?', TRIES, now + WAIT, TRIES, id).run();
      return { s: 401 };
    };
    if (route === 'POST /login') {
      const r = await check(String(body.id || '').slice(0, 20), body.key); if (r.s !== 200) return json(r.s, { error: r.s === 429 ? 'locked' : 'wrong', wait: r.wait });
      const token = hex(crypto.getRandomValues(new Uint8Array(32)));
      await q('DELETE FROM sess WHERE at < ?', now - KEEP).run(); await q('INSERT INTO sess (tok, id, at) VALUES (?, ?, ?)', await sha(token), r.u.id, now).run();
      return json(200, { token, id: r.u.id, name: r.u.name, code: r.u.code });
    }
    const m = (request.headers.get('authorization') || '').match(/^Bearer ([0-9a-f]{64})$/), tok = m && await sha(m[1]);
    const me = tok && await q('SELECT users.* FROM sess JOIN users ON users.id = sess.id WHERE sess.tok = ? AND sess.at > ?', tok, now - KEEP).first();
    if (!me) return json(401, { error: 'signed_out' });
    const mine = u => json(200, { id: u.id, name: u.name, code: u.code });
    if (route === 'GET /me') return mine(me);
    if (route === 'PUT /me') {
      if (typeof body.name === 'string') await q('UPDATE users SET name = ? WHERE id = ?', body.name.replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 24), me.id).run();
      if (typeof body.code === 'string' && /^[0-9A-HJKMNP-TV-Z]{16}$/.test(body.code)) await q('UPDATE users SET code = ? WHERE id = ? AND code IS NULL', body.code, me.id).run();   // two devices at the same time: the first one wins
      if (typeof body.fresh === 'string' && /^[0-9A-HJKMNP-TV-Z]{16}$/.test(body.fresh)) await q('UPDATE users SET code = ? WHERE id = ?', body.fresh, me.id).run();
      if (body.sum && typeof body.sum === 'object' && !Array.isArray(body.sum)) { const s = JSON.stringify(body.sum); if (s.length > 1500) return json(413, { error: 'too_large' }); await q('UPDATE users SET sum = ?, seen = ? WHERE id = ?', s, now, me.id).run(); }
      return mine(await q('SELECT * FROM users WHERE id = ?', me.id).first());
    }
    if (route === 'POST /pass') {
      const r = await check(me.id, body.old); if (r.s !== 200) return json(r.s === 401 ? 403 : r.s, { error: r.s === 429 ? 'locked' : 'wrong', wait: r.wait }); if (!isKey(body.key)) return json(400, { error: 'bad_key' });
      await q('UPDATE users SET hash = ? WHERE id = ?', await sha(body.key), me.id).run(); await q('DELETE FROM sess WHERE id = ? AND tok <> ?', me.id, tok).run(); return json(200, { ok: true });
    }
    if (route === 'POST /logout') { await q('DELETE FROM sess WHERE tok = ?', tok).run(); return json(200, { ok: true }); }
    if (route === 'GET /board') { const r = await q('SELECT id, name, sum, seen FROM users ORDER BY id').all(); return json(200, { list: r.results.map(u => ({ id: u.id, name: u.name, seen: u.seen, sum: u.sum ? JSON.parse(u.sum) : null })) }); }
    return json(404, { error: 'not_found' });
  }
};
