// English Improve: the recorded voice, kept in Cloudflare R2. A Cloudflare Worker with one R2 bucket bound as VOICE.
//   GET /audio/<key>.mp3?v=<version>   the file. When R2 does not have it yet (or has an older version), it is taken from the published site,
//                                      or from the repo, stored in R2 and sent. So nothing has to be uploaded by hand and no secret key exists.
//   GET /health                        {ok, bucket, file}: bucket is true when R2 is bound as VOICE, file is true when at least one file is stored
// Only files named in the site's own list (audio/index.js), in the version named there, are ever stored. Nobody can write through this address.
const KEY = /^\/audio\/([0-9a-z]{4,24})\.mp3$/;
const SITE = 'https://chanhoang.github.io/English-reading/', REPO = 'https://raw.githubusercontent.com/ChanHoang/English-reading/main/';
const OPEN = { 'access-control-allow-origin': '*' };   // the voice is public; the site is on another address
const YEAR = 'public, max-age=31536000, immutable', FRESH = 10 * 60 * 1000;
let list = '', listAt = 0;
const versionOf = async key => {   // from the list "key":"h:7d14:28"; read again after ten minutes when a file is asked for that is not in R2
  if (!list || Date.now() - listAt > FRESH) { for (const from of [SITE, REPO]) { const r = await fetch(from + 'audio/index.js'); if (r.ok) { list = await r.text(); listAt = Date.now(); break; } } }
  const i = list.indexOf('"' + key + '":"'); return i < 0 ? '' : list.slice(i + key.length + 4, list.indexOf('"', i + key.length + 4)).split(':')[1] || '';
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url), say = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...OPEN } });
    const send = (body, size, extra) => new Response(body, { headers: { 'content-type': 'audio/mpeg', 'content-length': String(size), 'cache-control': YEAR, ...OPEN, ...extra } });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...OPEN, 'access-control-allow-methods': 'GET', 'access-control-max-age': '86400' } });
    if (request.method !== 'GET') return say(405, { error: 'read_only' });
    if (url.pathname === '/health') { const ok = !!(env.VOICE && env.VOICE.get); return say(200, { ok: true, bucket: ok, file: ok && (await env.VOICE.list({ prefix: 'audio/', limit: 1 })).objects.length > 0 }); }
    const m = url.pathname.match(KEY); if (!m) return say(404, { error: 'not_found' });
    const name = 'audio/' + m[1] + '.mp3', v = url.searchParams.get('v') || '', o = await env.VOICE.get(name), have = o && o.customMetadata && o.customMetadata.v;
    if (o && (!v || v === have)) return send(o.body, o.size, { 'x-voice': 'r2' });
    const now = await versionOf(m[1]);
    if (now && now !== have) for (const from of [SITE, REPO]) {
      const r = await fetch(from + name + '?v=' + now); if (!r.ok || !/audio|octet/.test(r.headers.get('content-type') || '')) continue;
      const b = await r.arrayBuffer(); if (b.byteLength < 500 || b.byteLength > 3e6) continue;
      await env.VOICE.put(name, b, { httpMetadata: { contentType: 'audio/mpeg', cacheControl: YEAR }, customMetadata: { v: now } });
      return send(b, b.byteLength, { 'x-voice': 'new' });
    }
    return o ? send(o.body, o.size, { 'cache-control': 'public, max-age=600', 'x-voice': 'old' }) : say(404, { error: 'not_found' });
  }
};
