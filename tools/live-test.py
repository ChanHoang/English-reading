#!/usr/bin/env python3
"""Opens the published site as a visitor and checks that it starts, that the voice plays and where the voice comes from.
Run:  python3 tools/live-test.py [address]        (GitHub Actions does this after every publish)"""
import sys, re, time, pathlib
from playwright.sync_api import sync_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else 'https://chanhoang.github.io/English-reading/'
core = (pathlib.Path(__file__).parent.parent / 'js/core.js').read_text(encoding='utf-8')
want = re.search(r"EI\.VERSION = '([^']+)'", core).group(1); store = re.search(r"EI\.AUDIO_URL = '([^']*)'", core).group(1)
bad = 0
def ok(name, cond, extra=''):
    global bad; bad += not cond; print(('PASS  ' if cond else 'FAIL  ') + name + '  ' + str(extra))
with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    for i in range(8):   # the new version can take a minute to reach every server
        cx = b.new_context(viewport={'width': 390, 'height': 844}); p = cx.new_page(); errs = []; got = []
        p.on('pageerror', lambda e: errs.append(str(e))); p.on('response', lambda r: got.append((r.url, r.status, r.headers.get('x-voice', ''))) if '.mp3' in r.url else None)
        t = time.time(); p.goto(URL + '?t=' + str(int(t))); p.wait_for_selector('#gid, .shell', timeout=60000); sec = time.time() - t; v = p.evaluate("() => EI.VERSION")
        if v == want or i == 7: break
        cx.close(); time.sleep(30)
    ok('The site opens with version ' + want, v == want, v + ', %.1f s' % sec)
    # the site is closed until somebody signs in; this visitor has no account, and tries an ID that does not exist
    shut = p.locator('.shell').count() == 0; p.fill('#gid', '999'); p.fill('#gpass', 'nobody'); p.click('#gbtn'); p.wait_for_function("() => document.querySelector('#gerr').textContent", timeout=30000); msg = p.inner_text('#gerr')
    ok('The site asks for an ID and a password, and the server answers', shut and 'Sai ID' in msg, msg)
    h = p.evaluate("() => fetch(EI.LOGIN_URL + '/health').then(r => r.json(), String)") if store else {}; ok('The database of the accounts is there', 'db' in str(h) and h.get('db') is True if isinstance(h, dict) else False, h)
    p.evaluate("() => new Promise(r => { EI.S = EI.blank(); EI.audio.init(); const s = document.createElement('script'); s.src = 'audio/index.js'; s.onload = r; document.head.append(s); (EI.parts || []).forEach(x => { const q = document.createElement('script'); q.src = x.f; document.head.append(q); }); })")
    p.wait_for_function("() => !!EI.audioIndex", timeout=60000)
    r = p.evaluate("""async () => { const o = []; for (const r of [EI.R[0], EI.R[7], EI.R[19], EI.R[60], EI.R[200]]) { let s; for (let i = 0; i < 40 && !s; i++) { try { s = r.S; } catch (e) { await new Promise(z => setTimeout(z, 250)); } }
      const y = s.slice(2).find(z => EI.audio.fileFor(z.plain)); if (!y) continue;   /* a story told again waits some minutes for its new voice */
      const f = EI.audio.fileFor(y.plain), t = performance.now(), x = await EI.audio.grab(f.url), b = await x.arrayBuffer(); o.push([x.url, b.byteLength, Math.round(performance.now() - t)]); } return o; }""")
    ok('Sentences could be fetched' + (' from the voice store' if store else ''), len(r) >= 3 and all(n > 500 and u.startswith(store or URL) for u, n, ms in r), r)
    said = p.evaluate("() => new Promise(r => { const t = EI.R[0].S.map(x => x.plain).find(x => EI.audio.fileFor(x)) || EI.R[0].S[0].plain; EI.audio.say(t, {}); setTimeout(() => r(!!EI.audio.playing), 5000); })"); ok('A sentence is played with the recorded voice', said, got[-1:])
    ok('No JavaScript errors', not errs, errs[:3]); b.close()
sys.exit(1 if bad else 0)
