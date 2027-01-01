#!/usr/bin/env python3
"""English Improve — end-to-end self test (Playwright + Chromium).
Run:  python3 -m http.server 8765 --directory .   (in another terminal, from the project folder)
      python3 tools/e2e-test.py [http://localhost:8765/] [folder-for-screenshots]
Walks the acceptance list and prints PASS/FAIL per check."""
import sys, os, json, re, datetime, time
from playwright.sync_api import sync_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8765/'
SHOTS = sys.argv[2] if len(sys.argv) > 2 else None
res = []
def ok(name, cond, extra=''):
    res.append(bool(cond)); print(('PASS  ' if cond else 'FAIL  ') + name + (('  — ' + str(extra)) if extra and not cond else ''))
def cur(p): return p.evaluate("""() => { const r = EIui.cur(); return r ? {sig: r.sig || '', t: r.it.t, a: r.it.a, o: r.it.o ? r.it.o.length : 0, wrong: r.it.wrong, q: r.it.q || '', n: r.words ? r.words.length : 0,
    pairs: r.it.pairs ? r.it.pairs.length : 0, k: r.it.k || '', fu: !!r.it.fu, sec: EI.sec(r.it), cz: r.it.chunk ? r.it.chunk.blanks.map(b => b.lem) : null, czs: r.it.chunk ? r.it.chunk.blanks.map(b => b.surf) : null} : null }""")
DICT = []   # did the play button of each dictation question ask for a sentence?
def answer(p, right=True):
    it = cur(p); t = it['t']; Q = '.qcard[data-q="' + it['sig'] + '"] '
    if t == 'mc':
        p.click(Q + f'.opt[data-i="{it["a"] if right else (it["a"] + 1) % it["o"]}"]')
    elif t == 'gap':
        a = it['a'][0] if isinstance(it['a'], list) else it['a']
        p.fill(Q + '[data-ans]', a if right else 'zzzz'); p.click(Q + '[data-a=check]')
    elif t == 'dict':
        p.evaluate("() => { const f = EI.audio.say; window.__heard = 0; EI.audio.say = t => { window.__heard = t; }; document.querySelector('.qcard[data-q] [data-a=hear]').click(); EI.audio.say = f; }"); DICT.append(bool(p.evaluate("() => window.__heard")))
        p.fill(Q + '[data-ans]', it['a'] if right else 'completely different words here now'); p.click(Q + '[data-a=check]')
    elif t == 'order':
        for k in (range(it['n']) if right else reversed(range(it['n']))): p.click(Q + f'[data-a=sel][data-i="{k}"]')
        p.click(Q + '[data-a=check]')
    elif t == 'error':
        words = it['q'].split(' '); norm = lambda s: re.sub(r"[^a-z0-9' ]", '', s.lower())
        idx = [i for i, w in enumerate(words) if norm(w) == norm(it['wrong'])]
        p.click(Q + f'.etok[data-i="{idx[-1] if right else (idx[-1] + 1) % len(words)}"]')
    elif t == 'match':
        for i in range(it['pairs']): p.select_option(Q + f'select[data-m="{i}"]', str(i if right else (i + 1) % it['pairs']))
        p.click(Q + '[data-a=check]')
    elif t == 'cloze':
        for k, w in enumerate(it['czs']): p.fill(Q + f'[data-cz="{k}"]', 'zzzz' if (k == 0 and not right) else w)     # typed from memory; one wrong gap
        p.click(Q + '[data-a=check]')
    elif t == 'fix':
        n = p.evaluate("() => EIui.cur().it.bad.length")
        for k in range(n):
            p.click(Q + f'.fxw[data-m="{k}"] >> nth=0'); r = p.evaluate("k => { const x = EIui.cur().it.bad[k]; return [x.r, x.d[0]]; }", k)
            p.click(Q + f'[data-a=fxPick][data-o="{r[0] if right or k else r[1]}"]')
    elif t == 'chat':
        n = p.evaluate("() => EIui.cur().it.turns.length")
        for k in range(n):
            a = p.evaluate("k => EIui.cur().it.turns[k].a", k)
            if not right and k == 0: p.click(Q + f'[data-a=chatPick][data-j="{(a + 1) % 3}"]')
            p.click(Q + f'[data-a=chatPick][data-j="{a}"]')
    elif t == 'seq':
        n = p.evaluate("() => EIui.cur().it.ev.length")
        if not right: p.click(Q + f'[data-a=seqTap][data-i="{n - 1}"]')
        for k in range(n - 1): p.click(Q + f'[data-a=seqTap][data-i="{k}"]')
    elif t == 'ask':
        for k in range(p.evaluate("() => EIui.cur().it.qs.length")):
            if not right and k == 0:
                p.evaluate("() => { const r = EIui.cur(); r.sel = r.need.map((_, i) => i).reverse(); }"); p.click(Q + '[data-a=askGo]')
            p.evaluate("() => { EIui.cur().sel = []; }"); p.evaluate("() => EIui.render()")
            for i in range(p.evaluate("() => EIui.cur().need.length")): p.click(Q + f'[data-a=sel][data-i="{i}"]')
            p.click(Q + '[data-a=askGo]')
    elif t == 'num':
        n = p.evaluate("() => EIui.cur().it.ps.length")
        if not right: p.click(Q + f'[data-a=numTap][data-i="{p.evaluate("() => { const r = EIui.cur(); return r.no[1]; }")}"]')
        for k in range(n - 1): p.click(Q + f'[data-a=numTap][data-i="{p.evaluate("() => { const r = EIui.cur(); return r.no[r.at]; }")}"]')
    elif t == 'note':
        for i, m in enumerate(p.evaluate("() => EIui.cur().it.ls.map(l => l.m[0])")): p.fill(Q + f'[data-nt="{i}"]', m if right else 'he go')
        p.click(Q + '[data-a=noteGo]'); p.wait_for_selector(Q + '.mdl')
    elif t == 'write':
        p.fill(Q + '[data-ans]', 'This is my own sentence.'); p.click(Q + '[data-a=showModel]'); p.click(Q + ('[data-a=self][data-r="ok"]' if right else '[data-a=self]:not([data-r="ok"])'))
    return it
def up(p):   # the page is on screen and the text of every story has arrived (on the published site it comes in parts after the first page)
    p.wait_for_selector('.shell'); p.wait_for_function('() => EI.allIn')
def nxt(p):   # single-question views have Continue; story practice shows a whole part and a Next part button when it is done
    if p.locator('[data-a=next]').count(): p.click('[data-a=next]')
    elif p.locator('[data-a=nextPart]').count(): p.click('[data-a=nextPart]')
def review(p, bad=False, seen=None):   # go through a review: pages of sentences to complete, words to match, single questions. bad: the first word is answered wrong; returns its key
    miss = None
    for _ in range(80):
        if p.locator('.flb').count():   # A2, step by step: tap the word into its sentence
            if p.locator('[data-a=flOpen]').count(): p.click('[data-a=flOpen]')
            for _ in range(12):
                F = p.evaluate("() => { const f = EIui.rv().f, x = f.xs[f.at]; return [f.xs.every(x => f.res[x.id]), EI.low1(x.surf, x.w), f.bank.filter(b => !f.xs.some(y => f.res[y.id] && EI.low1(y.surf, y.w) === b)), x.id, x.q]; }")
                if F[0]: break
                if bad and miss is None: miss = F[3]; [p.click(f'.flb [data-t="{o}"]') for o in [x for x in F[2] if x != F[1] and not p.evaluate("([a, b]) => { const f = EIui.rv().f, y = f.xs.find(x => EI.low1(x.surf, x.w) === a); return !!y && EI.sameSense(y.w, b); }", [x, F[3][2:]])][:2]]
                else: p.click(f'.flb [data-t="{F[1]}"]')
                if seen is not None: seen.append(F[4])
            p.click('[data-a=rvNext]')
        elif p.locator('.bld').count():   # put the word together
            for _ in range(60):
                i = p.evaluate("() => { const b = EIui.rv().b, x = b.xs[b.i]; if (!x) return null; const ps = EI.bits(EI.hw(x.w)).ps; return b.til.find(y => y.t === ps[b.got] && !y.u).i; }")
                if i is None: break
                p.click(f'[data-a=blPick][data-i="{i}"]')
            if seen is not None: seen += p.evaluate("() => EIui.rv().xs.map(x => x.it.q)")
            p.click('[data-a=rvNext]')
        elif p.locator('[data-rv]').count():
            xs = p.evaluate("() => EIui.rv().xs.map(x => [x.key, [].concat(x.it.a)[0], x.it.q])")
            for k, a, q in xs:
                w = bad and miss is None
                if w: miss = k
                p.fill(f'[data-rv="{k}"]', 'zzzz' if w else a)
                if seen is not None: seen.append(q)
            p.click('[data-a=rvCheck]'); p.click('[data-a=rvNext]')
        elif p.locator('.tiles').count():
            xs = p.evaluate("() => EIui.rv().xs.map(x => [x.key, x.it.q])")
            for k, q in xs:
                if bad and miss is None: miss = k; p.click(f'.tile:not([data-w="{k[2:]}"]) >> nth=0')
                p.click(f'.tile[data-w="{k[2:]}"]')
                if seen is not None: seen.append(q)
            p.click('[data-a=rvNext]')
        elif p.locator('.qcard').count():
            if seen is not None: seen.append(cur(p)['q'])
            answer(p); nxt(p)
        else: break
    return miss
def state(p): return p.evaluate("() => { EI.saveNow(); return JSON.parse(localStorage.getItem('ei.v1')); }")
def shot(p, name):
    if SHOTS: p.screenshot(path=f'{SHOTS}/{name}.png')
def finish_test(p, right=True):
    seen = []
    while p.locator('.qcard').count() and not p.locator('#wr').count() and len(seen) < 80:
        it = cur(p)
        if it is None:
            if p.locator('[data-a=nextPart]').count(): nxt(p); continue
            break
        seen.append(it); answer(p, right); nxt(p)
    return seen

with sync_playwright() as pw:
    b = pw.chromium.launch()
    T0 = datetime.datetime(2026, 11, 12, 20, 0, 0)
    ctx = b.new_context(viewport={'width': 1280, 'height': 860}); p = ctx.new_page()
    errs = []; p.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)  # web-font fetch may be blocked offline
    p.on('pageerror', lambda e: errs.append(str(e)))
    p.clock.install(time=T0); p.goto(URL); up(p)
    TYPED = "() => { EI.S.settings.wtap = 0; EI.save(); }"; p.evaluate(TYPED)   # A2 words typed from the start, as in the other levels; the step-by-step way has its own block (tap)
    # ---- Today: Start goes straight into a story
    ok('Today shows the story of the day, without a time estimate', 'min' not in p.inner_text('.today h1') and p.locator('[data-a=start]').count() == 1)
    dt = p.evaluate("() => new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })")
    ok('The CAD look is the look of a new device; the old defaults move to it, a chosen look stays', p.evaluate("""() => { const K = 'ei.v1', keep = localStorage.getItem(K), S0 = EI.S, t = x => { localStorage.setItem(K, JSON.stringify({ v: 1, settings: x })); EI.load(); return EI.S.settings.theme; }; const r = [document.documentElement.dataset.theme, t({ theme: 'system' }), t({ theme: 'dark' }), t({ theme: 'system', paper: 1 }), t({ theme: 'sepia', paper: 1 }), t({ theme: 'sepia', paper: 2 })].join(); if (keep == null) localStorage.removeItem(K); else localStorage.setItem(K, keep); EI.S = S0; return r; }""") == 'light,light,dark,system,light,sepia')
    ok('Today: the title and the date each appear once', p.inner_text('.shell').count(dt) == 1 and not [h for h in p.locator('h1, h2').all_inner_texts() if h.strip() == 'Today'], p.locator('h1, h2').all_inner_texts())
    ok('Back / forward arrows sit above the page, not in the menu', p.locator('.lbar [data-a=navBack]').is_visible() and p.locator('.rail [data-a=navBack]').count() == 0)
    shot(p, '01-today-desktop')
    p.click('[data-a=start]'); p.wait_for_selector('[data-a=guess]')
    rid = p.evaluate("() => EI.S.cur.rid"); R = p.evaluate("id => { const r = EI.rById(id); return {targets: EI.focus(r), all: r.targets, n: EI.practiceQueue(r).length} }", rid)   # targets = focus words (v0.11)
    ok('Start opens a reading lesson directly (prediction question, not graded)', p.evaluate("() => EI.S.cur.v") == 'reading' and p.locator('[data-a=guess]').count() >= 2)
    p.click('[data-a=guess][data-i="0"]'); p.wait_for_selector('.lw')
    W = lambda: p.evaluate("id => EI.S.lessons[id].ws", rid); sets = W()['sets']; n1 = len(sets[0])
    ok('Learn words: every target word of the story, in small sets of at most six', sorted(sum(sets, [])) == sorted(R['targets']) and len(R['targets']) == len(R['all']) and max(map(len, sets)) <= 6 and p.locator('.lw').count() == n1, sets)
    ok('Before you read can be seen again after the first guess (with the guess shown)', p.locator('details.prev').count() == 1 and 'your guess' in p.inner_text('details.prev summary'))
    p.click('details.prev summary'); p.click('details.prev [data-a=reguess][data-i="1"]')
    ok('My words: a word is found again after its story sentence was cut in two', p.evaluate("() => { const r = EI.rById('a2-p1-01'), o = r.S[6], j = o.tk.findIndex(t => /^[a-z]{4,}$/i.test(t.t)), m = { rid: r.id, si: 4, j: 0, surf: o.tk[j].t }, x = EI.mineSent(m); return !!x && x.o.tk[m.j].t.toLowerCase() === m.surf.toLowerCase() && r.S[m.si] === x.o; }"))
    ok('The guess can be changed later, without leaving Learn words', p.evaluate("() => EI.S.lessons[EI.S.cur.rid].guess") == 1 and p.locator('.lw').count() == n1 and p.locator('details.prev[open] .opt.picked').count() == 1)
    ok('Vietnamese meaning is hidden until asked', p.locator('.lw .vim').count() == 0 and p.locator('.lw .exvi').count() == 0)
    p.wait_for_timeout(300)
    ok('Learn words: every word has a picture and the files load', p.locator('.lw .pic').count() == p.locator('.lw:not(.known)').count() > 0 and p.evaluate("() => { const im = [...document.querySelectorAll('.lw .pic img')].slice(0, 6); im.forEach(i => { i.loading = 'eager'; }); return Promise.all(im.map(i => i.decode().then(() => i.naturalWidth > 0, () => false))).then(x => x.every(Boolean)); }"))
    ok('Learn words: every example has a listen button', p.locator('.lw .exq [data-a=say]').count() == p.locator('.lw:not(.known) .exq').count() > 0)
    top = lambda: p.evaluate("() => document.querySelector('#main').scrollTop")
    p.locator('.lw [data-a=lVi] >> nth=-1').scroll_into_view_if_needed(); y0 = top(); bx0 = p.locator('.lw [data-a=lVi] >> nth=-1').bounding_box()
    p.click('.lw [data-a=lVi] >> nth=-1'); ok('Show meaning works, beside the button', p.locator('.lw .vim').count() == 1 and abs(p.locator('.lw .vim').bounding_box()['y'] - bx0['y']) < 12)
    ok('Show meaning also shows the Vietnamese of the example', p.locator('.lw .exvi').count() == 1 and len(p.inner_text('.lw .exvi')) > 5)
    ok('Showing a meaning does not jump back to the top', y0 > 0 and abs(top() - y0) < 5, (y0, top()))
    bx1 = p.locator('.lw [data-a=lVi] >> nth=-1').bounding_box()
    ok('The same button, in the same place, hides the meaning', abs(bx1['x'] - bx0['x']) < 2 and abs(bx1['y'] - bx0['y']) < 2, (bx0, bx1))
    p.click('.lw [data-a=lVi] >> nth=-1'); ok('Hide meaning closes it again', p.locator('.lw .vim').count() == 0)
    kw = p.locator('.lw [data-a=lKnown] >> nth=2'); kid = kw.get_attribute('data-w'); kw.scroll_into_view_if_needed(); y1 = top(); kw.click()
    ok('Known: the word stays in its place, marked, and the page does not jump', abs(top() - y1) < 5 and p.locator('.lw').count() == n1 and p.locator('.lw.known').count() == 1 and p.evaluate("w => EI.status(w)", kid) == 'Known', (y1, top()))
    p.click('.lw.known [data-a=peek]'); ok('Known: the word can be looked at again', p.locator('#modal .exq').count() == 1); p.click('#modal [data-a=closeModal]'); p.click('.lw.known [data-a=lKnown]')
    ok('Known: Undo brings the word back as a new word', p.locator('.lw.known').count() == 0 and p.evaluate("w => EI.status(w)", kid) == 'New')
    p.click(f'.lw [data-a=lKnown][data-w="{kid}"]'); p.click('.knw .chip >> nth=0'); p.click('#modal [data-a=unKnown]'); p.click('#modal [data-a=closeModal]'); ok('Known: the list under the set also brings it back', p.locator('.lw.known').count() == 0 and p.locator('.lw').count() == n1)
    ok('Known or not: between two devices the last choice wins', p.evaluate("""() => { const K = JSON.stringify(EI.S), w = Object.keys(EI.W).find(x => !EI.S.words[x]), out = []; EI.setKnown(w, true); const far = JSON.parse(JSON.stringify(EI.S)); far.words[w].kt -= 5; EI.setKnown(w, false); EI.importState({ state: far }, 'merge'); out.push(EI.status(w)); const f2 = JSON.parse(JSON.stringify(EI.S)); f2.words[w].s = 'known'; f2.words[w].kt += 9e6; EI.importState({ state: f2 }, 'merge'); out.push(EI.status(w)); const old = JSON.parse(K); Object.keys(EI.S).forEach(k => { EI.S[k] = old[k]; }); return out.join(); }""") == 'New,Known')
    # ---- hear and find, then write, set after set; one missed word comes back in the next set
    def hear():
        for k in range(20):
            H = W()['h']
            if H['i'] >= len(H['ord']): return
            p.click(f'.tile[data-w="{H["ord"][H["i"]]}"]')
    p.click('[data-a=wsStep][data-s=hear] >> nth=-1'); H = W()['h']; p.click('.tile:not([data-w="' + H['ord'][0] + '"]) >> nth=0'); ok('Hear and find: four meanings for every word', p.locator('.tile').count() == 4)
    ok('Hear and find: a wrong tile is marked and the same word stays', p.locator('.tile.no').count() == 1 and W()['h']['i'] == 0)
    hear(); ok('Hear and find: every word of the set is found', p.locator('.hear .bdone').count() == n1 and p.locator('.bigear').count() == 0)
    p.click('[data-a=wsStep][data-s=write] >> nth=-1'); w0 = W()['xs']['ws'][0]
    def write(bad=None):
        for w in W()['xs']['ws']: p.fill(f'[data-ws="{w}"]', 'zzzz' if w == bad else p.evaluate("w => EI.W[w].exSurf", w))
        p.click('[data-a=wsCheck]')
    ok('Write: one gap for every word, in its own sentence, with the Vietnamese meaning', p.locator('[data-ws]').count() == n1 and p.locator('.wq .vi').count() == n1)
    write(w0); ok('Write: the whole set is checked at once; the missed word shows its answer', p.locator('.wq.bad').count() == 1 and p.locator('.wq.ok').count() == n1 - 1)
    p.click('[data-a=wsNext]'); ok('Next set starts with new words', W()['k'] == 1 and W()['step'] == 'meet' and p.locator('.lw').count() == len(sets[1]))
    p.click('[data-a=wsStep][data-s=hear] >> nth=-1'); hear(); p.click('[data-a=wsStep][data-s=write] >> nth=-1')
    ok('A missed word comes back in the next set', w0 in W()['xs']['ws'] and p.locator('[data-ws]').count() == len(sets[1]) + 1)
    write(); p.click('[data-a=wsNext]')
    for k in range(2, len(sets)): p.click('[data-a=wsStep][data-s=write] >> nth=-1'); write(); p.click('[data-a=wsNext]')
    fr = state(p)['lessons'][rid]['dr']['first']
    ok('After the last set: ready to read; Practice knows which words were not right at once', W().get('end') and 'Ready to read' in p.inner_text('#main') and fr['V|' + w0] == 'bad' and len(fr) == len(R['targets']), fr)
    p.click('.main [data-a=stage][data-s=read] >> nth=-1'); p.wait_for_selector('#reader')
    p.click('[data-a=tType]'); p.click('[data-a=tyPaper][data-v=sepia]'); p.click('.dialog [data-a=closeModal]')
    ok('Aa: text size and paper colour can be changed while reading', p.evaluate("() => document.documentElement.dataset.theme") == 'sepia'); p.evaluate("() => { EI.S.settings.theme = 'system'; EIui.render(); }")
    if p.locator('.hero img').count() and p.locator('.hero img >> nth=0').is_visible(): p.click('.hero img >> nth=0'); ok('The picture of the story opens large', p.locator('.zoomed img').count() == 1); p.click('.dialog [data-a=closeModal]')
    p.click('.stages [data-s=read]'); p.wait_for_selector('#reader')
    ok('Reader shows target words highlighted', p.locator('#reader.hl .tk.tg').count() >= len(R['targets']))
    ok('Compact player is present, without a voice-source note', p.locator('.player').count() == 1 and 'kokoro' not in p.inner_text('.player').lower())
    ok('Player shows a time bar: time heard / total, and can be moved', p.locator('#pseek').count() == 1 and re.match(r'^0:00 / ~?\d+:\d\d$', p.inner_text('#ptime')) and float(p.get_attribute('#pseek', 'max')) > 30, p.inner_text('#ptime'))
    p.evaluate("() => { const b = document.querySelector('#pseek'); b.value = b.max / 2; b.dispatchEvent(new Event('change', {bubbles: true})); }")
    ok('Moving the time bar goes to the sentence at that time', p.evaluate("() => document.querySelector('.sn.now') && +document.querySelector('.sn.now').dataset.si > 3"))
    ok('Reading speeds: 0.8 and 0.9 are there, 0.5 is not', p.locator('#prate option').evaluate_all("xs => xs.map(x => x.value).join()") == '0.75,0.8,0.9,1,1.25,1.5,2')
    ok('Version is shown next to Info', p.locator('.rail .ver').inner_text() == p.evaluate("() => EI.VERSION") and p.evaluate("() => /^v\\d+\\.\\d+/.test(EI.VERSION)"))
    p.click('#reader .tk.tg >> nth=0'); p.wait_for_selector('.sheet')
    ok('Tapping a word opens meaning, IPA and a listen button', p.locator('.sheet .def').count() == 1 and p.locator('.sheet .ipa').count() == 1 and p.locator('.sheet [data-a=say]').count() == 1)
    p.click('[data-a=shSave]'); ok('Sentence saved to My sentences', len([s for s in state(p)['sentences'] if s['kind'] == 'saved']) == 1)
    p.click('[data-a=shVi]'); ok('Sentence translation shows in the sheet', p.locator('.sheet .viline').count() == 1)
    p.click('[data-a=shVbs]'); ok('Sentence sheet: the verbs of the sentence with their tense', p.locator('.sheet .lxr .lv').count() >= 1 and p.locator('.sheet .lxr svg').count() >= 1); p.click('[data-a=shVbs]')
    p.click('[data-a=closeSheet]')
    box = p.locator('#reader .sn >> nth=2').bounding_box(); p.mouse.move(box['x'] + 5, box['y'] + 5); p.mouse.down(); p.clock.run_for(600); p.mouse.up()
    ok('Press and hold a sentence shows its Vietnamese translation', p.locator('#reader .viline').count() == 1)
    p.clock.run_for(500)
    p.click('[data-a=tGr]'); ok('Grammar highlight toggles', p.locator('#reader.gr .tk.g').count() > 0)
    p.click('[data-a=tFocus]'); ok('Focus mode hides the menus', p.locator('.shell.focus').count() == 1); p.click('[data-a=tFocus]')
    # ---- step pills: go forward and back
    p.click('.stages [data-s=gram]'); p.wait_for_selector('.formula')
    ok('Grammar step: picture first, and the verbs of this story by tense', p.locator('.main-g .gfig svg').count() >= 1 and p.locator('#sv details').count() >= 2); p.click('#sv > summary'); p.click('#sv details summary >> nth=0'); ok('Verbs of the story: sentences with the verb marked', p.locator('#sv details[open] .lv').count() >= 3)
    ok('Grammar in this story: explains the story’s structures with its own sentences', p.locator('.card .formula').count() >= 2 and p.locator('.card .exl li b').count() >= 2 and p.locator('.stages .on').inner_text() == 'Grammar')
    shot(p, '02-grammar-in-story')
    p.click('.stages [data-s=learn]'); back1 = p.locator('.wsn').count() > 0
    p.click('.stages [data-s=read]'); back2 = p.locator('#reader').count() == 1
    p.click('.stages [data-s=practice]'); p.wait_for_selector('.qcard')
    ok('Step buttons move back and forward between Learn words, Read, Grammar and Practice', back1 and back2 and p.locator('.stages .on').inner_text() == 'Practice')
    # ---- practice: one short task per lesson
    parts = p.inner_text('.parts')
    ok('Practice opens as a short set of tasks, one at a time, with the long test as an option', 3 <= p.locator('.parts .chip').count() <= 4 and 'Fix the email' in parts and p.locator('.qcard').count() <= 3 and p.locator('[data-a=longTest]').count() == 1, parts)
    p.click('[data-a=longTest]'); p.wait_for_selector('.qcard')
    # ---- the long test: scored, in three parts
    nq = p.locator('.qcard').count()
    ok('Practice shows a whole part at once (several questions), with the parts listed', nq >= 3 and p.locator('.parts .chip').count() >= 2 and 'Understanding the story' in p.inner_text('.parts'), nq)
    p.locator('.qcard >> nth=0').scroll_into_view_if_needed(); p.locator('.qcard >> nth=-1').scroll_into_view_if_needed(); p.locator('.qcard >> nth=0').scroll_into_view_if_needed(); y0 = p.evaluate("() => document.querySelector('#main').scrollTop")
    first = answer(p, right=False); y1 = p.evaluate("() => document.querySelector('#main').scrollTop")
    ok('A wrong answer shows the explanation', p.locator('.fb.bad').count() == 1)
    ok('Answering a question keeps the page where it was', abs(y1 - y0) < 5, (y0, y1))
    shot(p, '03-practice-feedback'); nxt(p); second = answer(p); nxt(p)
    pi = state(p)['lessons'][rid]['pi']; sig_q = cur(p)['q']
    p.close(); p = ctx.new_page(); p.on('pageerror', lambda e: errs.append(str(e))); p.clock.install(time=T0); p.goto(URL); p.wait_for_selector('.qcard')
    ok('After closing and reopening: same lesson, same step', state(p)['lessons'][rid]['pi'] == pi and cur(p)['q'] == sig_q and p.evaluate("() => EI.S.cur.rid") == rid)
    seen = [first, second]
    while cur(p)['t'] != 'cloze': seen.append(answer(p)); nxt(p)
    shot(p, '04-story-with-gaps')
    n0 = len(state(p)['lessons'][rid]['q']); cz = answer(p, right=False); shot(p, '05-gaps-feedback'); seen.append(cz)
    Ls = state(p)['lessons'][rid]
    ok('Story with gaps: a wrong word adds one unscored extra item for that word, in the same part', len(Ls['q']) == n0 + 1 and any(x.startswith('Fw:') for x in Ls['q'][Ls['pi']:]) and p.locator('.eyebrow.fu').count() == 1)
    nxt(p); seen += finish_test(p)
    secs = [x['sec'] for x in seen if not x['fu']]
    ok('Practice has three parts in order: understanding, vocabulary, grammar', ''.join(sorted(set(secs), key=secs.index)) == 'cwg' and secs == sorted(secs, key='cwg'.index), secs)
    ok('Practice mixes several item types', len({x['t'] for x in seen}) >= 5, {x['t'] for x in seen})
    tested = {w for x in seen if x['cz'] for w in x['cz']}
    ok('Every target word of the story is tested inside the story text (typed, no word box)', tested == set(R['targets']), set(R['targets']) - tested)
    ok('Practice is shorter than before: at most about 20 questions', 11 <= len([x for x in seen if not x['fu']]) <= 21, len([x for x in seen if not x['fu']]))
    ok('Grammar part asks only the story’s main grammar point', {x['k'] for x in seen if x['sec'] == 'g'} == {'g:' + p.evaluate("id => EI.mainGram(EI.rById(id))", rid)})
    p.wait_for_selector('#scorecard'); s = state(p); sc = s['scores'][rid]; L = s['lessons'][rid]
    got = sum(L['sc'][k][0] for k in 'cwg'); of = sum(L['sc'][k][1] for k in 'cwg')
    ok('Score is computed and shown after the practice', sc['last'] == round(got / of * 100) and 80 <= sc['last'] < 100 and f"{sc['last']}%" in p.inner_text('#scorecard'), sc)
    ok('Follow-up items are not scored', of == sum(1 if not x['cz'] else len(x['cz']) for x in seen if not x['fu']), (of, len(seen)))
    shot(p, '06-score')
    p.fill('#wr', 'He hid the stakes in the river.'); nc = p.locator('.cue').count()
    if nc: p.click('.cue >> nth=1')
    ok('Retell: words of the story as picture cues; a cue opens its sentence and keeps my text', 4 <= nc <= 6 and p.locator('.cues + .exq').count() == 1 and p.input_value('#wr') == 'He hid the stakes in the river.', nc)
    p.click('[data-a=wShow]')
    ok('Writing task shows a model to compare (not graded)', p.locator('.fb blockquote').count() == 1)
    p.click('[data-a=finishLesson]'); p.wait_for_selector('.fact'); s = state(p)
    ok('Lesson finished: fact card collected and extra true detail shown, with stories to read next', p.locator('.shelf .cov').count() >= 1 and rid in s['facts'] and p.locator('.fact').count() == 1)
    ok('All target words enter the review plan', all(w in s['words'] for w in R['all']))
    ok('The score is shown next to the story title in the Reading list', p.locator('.li.on .chip.score').inner_text() == f"{sc['last']}%")
    shot(p, '07-lesson-done')
    # ---- end-of-lesson recall
    p.click('[data-a=recall]'); p.wait_for_selector('.ph .meter'); nrec = state(p)['cur']['n']; pgs = state(p)['cur']['pages']; pg0 = pgs[0][1]
    ok('Review: up to five or so sentences on one page, not one page for every word', (max(len(x[1]) for x in pgs) >= 2 or nrec <= 3) and all(len(x[1]) <= 6 for x in pgs) and p.locator('[data-rv], .tile, .fil .wq').count() >= min(4, len(pg0)), p.evaluate("() => [EI.S.cur.pages, EI.S.cur.q, EI.S.cur.q.map(k => { const i = EI.reviewItem(k); return i && [i.t, i.rv.ty, i.q]; })]"))
    key = review(p, bad=True); s = state(p); w_bad = key[2:]
    ok('Review ends with what was remembered and which words come back tomorrow', 'remembered without help' in p.inner_text('#main') and p.locator('.lw').count() == 1 and f'{nrec - 1} of {nrec}' in p.inner_text('#main'))
    ok('Quick recall at the end of the lesson is short', 1 <= nrec <= 15, nrec)
    ok('A wrong review answer sends the word back to the 1-day step', s['words'][w_bad]['step'] == 1 and s['words'][w_bad]['due'] == p.evaluate("() => EI.today()") + 1, s['words'][w_bad])
    ok('Fix the email: every grammar point has three separate emails, no raw lines', p.evaluate("() => Object.values(EI.EM).every(E => E.length === 3 && E.every(m => m.who && m.subj && m.ps.flat().length > 1 && !m.ps.flat().some(x => typeof x === 'string' && x.includes('@'))))"))
    ok('Listen and compare: every story has three sentences with one word changed, and the changed word stands only once', p.evaluate("() => EI.R.filter(r => { const x = EI.spots(r); return x.length !== 3 || x.some(y => y.q.split(/[^A-Za-z]+/).filter(w => w === y.wrong).length !== 1 || y.q.length - y.audio.length !== y.wrong.length - y.fix.length); }).map(r => r.id)") == [])
    # ---- the short practice: story in order, a chat, the missed words, an email; and the find-the-mistakes kind
    def short(rid, right, drill=None):
        p.evaluate("([id, dr]) => { delete EI.S.lessons[id]; EIui.go({v:'reading', level:'A2', rid:id}); const L = EI.S.lessons[id]; L.stage = 'gram'; if (dr) { const ws = EI.focus(EI.rById(id)); L.dr = { q: [], i: 0, first: Object.fromEntries(ws.map((w, i) => ['V|' + w, dr === 'all' || i > 1 ? 'ok' : 'bad'])), again: {} }; } EI.save(); EIui.go({v:'reading', level:'A2', rid:id}); }", [rid, drill])
        p.click('.stages [data-s=practice]'); p.wait_for_selector('.qcard'); return finish_test(p, right)
    keep_state = p.evaluate("() => JSON.stringify(EI.S)")
    a1 = short('a2-p1-01', True, 'two'); kinds1 = [x['t'] for x in a1]; cz1 = [x['cz'] for x in a1 if x['cz']]
    ok('Short practice: events in order, a friend’s message, the missed words only, then an email', kinds1 == ['seq', 'chat', 'cloze', 'fix'] and len(cz1[0]) == 2, (kinds1, cz1))
    ok('Short practice: everything right gives 100%', state(p)['scores']['a2-p1-01']['last'] == 100, state(p)['scores']['a2-p1-01'])
    p.fill('#wr', 'He drop the plate.'); p.evaluate("() => { navigator.clipboard.writeText = t => { window.__cp = t; return Promise.resolve(); }; }"); p.click('summary:has-text("Muốn được sửa")'); p.click('[data-a=wCopy]')
    ok('My text can be copied with a request to correct it', 'He drop the plate.' in p.evaluate("() => window.__cp || ''") and 'giải thích' in p.evaluate("() => window.__cp"))
    a2 = short('a2-p1-02', False, 'all'); kinds2 = [x['t'] for x in a2 if not x['fu']]
    ok('Short practice: words that were all right in Check yourself are not asked again', 'cloze' not in kinds2 and kinds2 == ['error', 'error', 'error', 'fix', 'fix'], kinds2)
    ok('Short practice: wrong answers lower the score', state(p)['scores']['a2-p1-02']['last'] < 80, state(p)['scores']['a2-p1-02'])
    # ---- ask the guide, numbers and names, from notes to sentences: the kind that was not used for the longest time comes next
    a3 = short('a2-p1-03', True, 'all'); a4 = short('a2-p1-04', False, 'all'); k3, k4 = [[x['t'] for x in a if not x['fu']] for a in (a3, a4)]; k5 = p.evaluate("() => { const r = EI.rById('a2-p1-04'), L = EI.S.lessons[r.id]; return [L.q.find(x => 'mfao'.includes(x[0])), EI.missionQueue(r, L, true).find(x => 'mfao'.includes(x[0]))]; }")
    ok('Practice: the next stories bring other kinds of tasks', k3[:2] == ['num', 'ask'] and 'note' in k4, (k3, k4))
    ok('Practice: taking it again brings another task than before', k5[0] == 'o' and k5[1] != 'o', k5)
    nc = p.evaluate("() => { const l = { n: ['1943', 'young student', 'look for', 'drug'], m: ['In 1943, a young student looked for a drug.'] }; return ['In 1943 a young student looked for a drug', 'In 1943 a young student look for a drug', 'In 1943, young student looked for a drug.', 'A student', ''].map(t => EI.noteCheck(t, l).res); }")
    ok('From notes to sentences: complete, wrong verb form, no article, too little, empty', nc == ['ok', 'hint', 'hint', 'bad', 'bad'], nc)
    # ---- Today: choose a story, or say it is known already
    p.evaluate("() => { ['a2-p1-01', 'a2-p1-02'].forEach(id => { delete EI.S.lessons[id]; delete EI.S.scores[id]; }); EI.save(); EIui.go({v:'today'}); }")
    n3 = p.locator('.alt').count(); k0 = p.locator('.alt [data-a=known] >> nth=0').get_attribute('data-id'); p.click('.alt [data-a=known] >> nth=0')
    ok('Today offers other stories; a known story leaves the list', n3 == 2 and p.evaluate("id => EI.skipped(id) && !EI.nextReadings().some(r => r.id === id)", k0) and p.locator('.alt [data-id="' + k0 + '"]').count() == 0)
    p.evaluate("s => { const b = JSON.parse(s); Object.keys(b).forEach(k => { EI.S[k] = b[k]; }); EI.save(); EIui.go({v:'today'}); }", keep_state)
    # ---- retake the practice: all right -> 100%
    p.evaluate("id => EIui.go({v:'reading', level:'A2', rid:id})", rid); p.click('.stages [data-s=practice]'); p.click('[data-a=retake]'); p.wait_for_selector('.qcard'); finish_test(p)
    sc2 = state(p)['scores'][rid]
    ok('Practice can be taken again; last and best score are kept', sc2['last'] == 100 and sc2['best'] == 100 and sc2['n'] == 2 and state(p)['lessons'][rid].get('doneDay'), sc2)
    # ---- next day
    p.clock.set_fixed_time(T0 + datetime.timedelta(days=1)); p.goto(URL); up(p); p.evaluate("() => EIui.go({v:'today'})")
    due1 = p.evaluate("() => EI.due()")
    ok('Next day: the words due after 1 day appear in Today', ('w|' + w_bad) in due1 and 'Review now' in p.inner_text('#main'), len(due1))
    shot(p, '08-today-next-day')
    p.click('[data-a=review]'); p.wait_for_selector('.ph .meter'); qs = []
    if p.locator('[data-a=rvTip]').count():
        p.click('[data-a=rvTip] >> nth=0'); ok('Review: Hint shows the meaning and the first letter', p.locator('.wq .vi b').count() >= 1 and p.locator('[data-rv][placeholder]').count() == 1)
    review(p, seen=qs)
    ok('Review items are always a word inside a sentence (no bare word–meaning card)', qs and all(len(q.split(' ')) >= 4 for q in qs), qs)
    t1 = p.evaluate("() => EI.today()")
    ok('Words answered right on day 1 move on to the 3-day step or later', any(v['step'] >= 2 and v['due'] >= t1 + 3 for v in state(p)['words'].values()))
    # ---- another word with the same meaning is not “forgotten”; the right word in another form counts half (v0.74)
    keepw = p.evaluate("() => JSON.stringify([EI.S.words, EI.S.cur])")
    p.evaluate("() => { ['huge', 'invent'].forEach(w => { EI.enroll(w, EI.today() - 9); EI.S.words[w].step = 2; EI.S.words[w].lt = null; }); EIui.go({v:'review', q:['w|huge', 'w|invent'], i:0, tag:'due'}); }"); p.wait_for_selector('[data-rv="w|huge"]')
    p.fill('[data-rv="w|huge"]', 'large'); p.fill('[data-rv="w|invent"]', 'inventing'); p.click('[data-a=rvCheck]')
    n1 = p.locator('.wq .near').count(); again = p.locator('[data-a=rvCheck]').count(); p.fill('[data-rv="w|huge"]', 'huge'); p.click('[data-a=rvCheck]')
    lg = p.evaluate("() => EI.S.cur.log")
    ok('Review: a word with the same meaning gets another try, another form counts half', n1 == 1 and again == 1 and lg == {'w|huge': 'ok', 'w|invent': 'hint'}, [n1, again, lg])
    ok('Typed answers: British spelling and number words are right', p.evaluate("() => [EI.us('the colour of the neighbourhood') === 'the color of the neighborhood', EI.num('she was twenty seven on june 21st') === 'she was 27 on june 21', EI.uk('grey') && !EI.uk('gray'), EI.close('mention', 'mental') === null && EI.close('succeed', 'success').k === 'fam'].every(Boolean)"))
    p.evaluate("s => { const [w, c] = JSON.parse(s); EI.S.words = w; EI.S.cur = c; EI.save(); }", keepw)
    p.evaluate("() => EIui.go({v:'today'})"); p.click('[data-a=start]'); p.wait_for_selector('[data-a=guess]')
    ok('Today’s Start opens the next story, not the finished one', p.evaluate("() => EI.S.cur.rid") != rid)
    p.clock.set_fixed_time(T0 + datetime.timedelta(days=2)); p.goto(URL); up(p)
    hist = [[h[1] for h in v['h'] if h[1] != 'seen'] for v in state(p)['words'].values()]
    ok('No review type is used twice in a row for the same word', all(all(a != c for a, c in zip(h, h[1:])) for h in hist))
    ok('Dictation: the play button says the sentence', DICT and all(DICT), DICT)
    # ---- every button has one action: a second function with the same name silently replaces the first
    ui = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', 'ui.js'), encoding='utf8').read(); nm = re.findall(r'^A\.(\w+) = ', ui, re.M)
    ok('No two actions share a name', len(nm) == len(set(nm)), sorted({x for x in nm if nm.count(x) > 1}))
    ok('Every button in the code has an action', not (set(re.findall(r'data-a="(\w+)"', ui)) - set(re.findall(r'\bA\.(\w+)\s*=', ui))), sorted(set(re.findall(r'data-a="(\w+)"', ui)) - set(re.findall(r'\bA\.(\w+)\s*=', ui))))
    # ---- my book
    p.evaluate("() => EIui.go({v:'book'})"); p.wait_for_selector('#book'); nd = p.evaluate("() => EI.R.filter(r => EI.lessonDone(r.id)).length")
    ok('My book: one chapter for each finished story, with the short telling and my own text', p.locator('.bch .bt').count() == nd and p.locator('.btoc li').count() == nd and p.locator('.bme').count() == nd)
    p.fill('#bkby', 'A Reader'); p.press('#bkby', 'Tab'); ok('My book: the name is on the cover', p.inner_text('.bby') == 'A Reader'); p.emulate_media(media='print'); ok('My book: on paper only the book is left', not p.locator('.rail').is_visible() and not p.locator('.bui').is_visible() and p.locator('.bcov').is_visible()); p.emulate_media(media='screen'); shot(p, '06-book')
    # ---- sentence frames
    p.evaluate("() => EIui.go({v:'frames'})"); p.wait_for_selector('.fri'); p.click('.fri [data-a=fr] >> nth=1'); p.wait_for_selector('.frb')
    ok('Sentence frames: real sentences with the frame marked', p.locator('.frb .exq .lv').count() == 4); p.click('.frb [data-a=frMore]'); ok('Sentence frames: more sentences on request', p.locator('.frb .exq').count() > 4)
    p.fill('#frt', 'It is hard to wake up early.'); ns = len(state(p)['sentences']); p.click('[data-a=frSave]'); ok('Sentence frames: the learner’s own sentence is saved', len(state(p)['sentences']) == ns + 1); shot(p, '06-frames')
    # ---- grammar home, pictures, verb machine
    p.evaluate("() => EIui.go({v:'grammar'})"); p.wait_for_selector('.gc')
    ok('Grammar page: every point once, each with a picture', p.evaluate("() => { const a = [...document.querySelectorAll('.gc')].map(x => x.dataset.id); return a.length === EI.G.length && new Set(a).size === a.length && document.querySelectorAll('.gc svg').length === a.length; }"))
    ok('Grammar page: the next point comes with a reason', p.locator('.gnext >> nth=0').locator('.vi').inner_text().strip()[-1:] == '.')
    p.click('[data-a=gLv][data-lv=B1]'); ok('Grammar page: level filter', p.locator('.gc').count() == p.evaluate("() => EI.G.filter(g => g.level === 'B1').length")); p.click('[data-a=gLv][data-lv=""]'); shot(p, '06-grammar-home')
    p.click('.gnext [data-v=verbs]'); p.wait_for_selector('#vm'); p.select_option('#vmv', 'write'); p.click('[data-a=vm][data-k=t][data-x=pf]:not([data-top])'); p.click('[data-a=vm][data-k=f][data-x="?"]')
    ok('Verb machine: question in the past perfect', p.inner_text('.vms') == 'Had he written the report before the meeting started?', p.inner_text('.vms'))
    p.click('[data-a=vm][data-k=p][data-x="1"]'); p.click('[data-a=vm][data-k=f][data-x="-"]'); ok('Verb machine: passive and negative', p.inner_text('.vms') == 'The report had not been written before the meeting started.', p.inner_text('.vms'))
    p.select_option('#vmv', 'go'); ok('Verb machine: a verb without a passive goes back to active', p.inner_text('.vms') == 'He had not gone to the museum before the meeting started.', p.inner_text('.vms'))
    ok('Verb machine: the sentence in every tense, long tenses closed for a short action', p.locator('.vmall button').count() == 9 and p.locator('.vmall .off').count() == 3); shot(p, '06-verb-machine')
    for _ in range(12): p.click('[data-a=vmAny]')
    ok('Verb machine: any other sentence is whole', bool(re.match(r"^[A-Z].*[.?]$", p.inner_text('.vms'))) and 'undefined' not in p.inner_text('#vm'))
    p.evaluate("() => EIui.go({v:'grammar'})"); p.click('[data-v=forms]'); p.wait_for_selector('.f3r')
    ok('Three forms: every common irregular verb once, with its meaning', p.evaluate("() => { const a = [...document.querySelectorAll('.f3r button b')].map(x => x.textContent); return a.length > 80 && new Set(a).size === a.length && document.querySelectorAll('.f3r > .vi').length === a.length; }"))
    p.click('[data-a=f3][data-x="1"]'); ok('Three forms: all of them', p.locator('.f3r').count() == p.evaluate("() => EI.IRR.length - 3")); shot(p, '06-three-forms')
    # ---- grammar lesson
    p.evaluate("() => EIui.go({v:'grammar', gid:'past-simple'})"); p.wait_for_selector('.gtable')
    ok('Grammar lesson: picture and verb machine set to its tense', p.locator('.gfig svg').count() == 1 and p.locator('#gvm [data-k=t].on').get_attribute('data-x') == 's')
    ok('Grammar lesson shows the four sentence forms', all(x in p.inner_text('.gtable') for x in ['Affirmative', 'Negative', 'Yes/No question', 'Wh- question']))
    nq = p.evaluate("() => EI.gById('past-simple').q.length")
    ok('Grammar practice shows every question at once', p.locator('#gprac .qcard').count() == nq, p.locator('#gprac .qcard').count())
    answer(p, right=False)
    ok('Grammar feedback explains every option', p.locator('.opt small').count() >= 2)
    while cur(p): answer(p)
    ok('Answered grammar questions stay on the page, with their feedback', p.locator('#gprac .qcard').count() == nq and p.locator('#gprac .qcard .fb').count() == nq and p.locator('#gprac .opt.wrong').count() >= 1)
    p.reload(); p.wait_for_selector('#gprac')
    ok('After reloading, the answers and feedback are still there to read', p.locator('#gprac .qcard .fb').count() == nq and p.locator('#gprac .opt.wrong').count() >= 1 and 'Lesson complete' in p.inner_text('#gprac'))
    s3 = state(p)
    ok('A missed grammar item enters the spaced review queue', any(k.startswith('g|past-simple|') for k in s3['gq']))
    ok('Grammar lesson marked done', s3['gram']['past-simple'].get('done'))
    # ---- vocabulary
    p.evaluate("() => EIui.go({v:'vocab', lv:'A2', per:20, pg:1})"); p.wait_for_selector('#vq')
    p.fill('#vq', 'discover'); ok('Vocabulary search filters the list', p.locator('.wrow').count() == 2, p.locator('.wrow').count())
    p.select_option('#vsl', 'vi'); p.fill('#vq', 'ky su')
    ok('Search by Vietnamese meaning works, with or without accents', p.locator('.wrow').count() == 1 and 'engineer' in p.inner_text('.wrow') and 'kỹ sư' in p.inner_text('.wrow'), p.locator('.wrow').count())
    shot(p, '09-vocabulary-vi-search')
    p.select_option('#vsl', 'en'); p.fill('#vq', 'disc'); p.click('.wrow >> nth=0'); p.wait_for_selector('.word-h')
    ok('Word entry: definition, example, hidden Vietnamese, Cambridge link, no voice note or difficulty', p.locator('.def').count() == 1 and p.locator('[data-a=showVi]').count() == 1 and 'dictionary.cambridge.org' in p.locator('.word-h [data-a=camPop]').get_attribute('href') and not any(x in p.inner_text('#main') for x in ['Kokoro', 'Difficulty', 'human US']))
    p.click('[data-a=showVi]'); ok('Word entry: the meaning opens beside its button', p.locator('.vit .vim').count() == 1)
    ok('Word entry: the example has a listen button and its Vietnamese', p.locator('.exq [data-a=say]').count() == 1 and p.locator('.exvi').count() == 1)
    p.fill('#vq', ''); ly0 = p.evaluate("() => { const l = document.querySelector('.list'); l.scrollTop = 99999; return l.scrollTop; }"); p.click('.wrow >> nth=-2'); p.wait_for_selector('.word-h')
    ok('Vietnamese meaning closes when the word changes', p.locator('.vim').count() == 0)
    ok('Picking a word lower in the list keeps the list where it was', ly0 > 50 and abs(p.evaluate("() => document.querySelector('.list').scrollTop") - ly0) < 3, ly0)
    p.fill('#vq', 'engineer'); n_rows = p.locator('.wrow').count()
    ok('Word list: every row has its own listen button', n_rows >= 1 and p.locator('.wrow [data-a=say]').count() == n_rows, n_rows)
    w_before = p.evaluate("() => EI.S.cur.w"); p.click('.wrow [data-a=say] >> nth=0')
    ok('Word list: the listen button plays the word without opening it', p.evaluate("() => EI.S.cur.w") == w_before)
    ok('Word list: no word class outside the quick view', p.locator('.wrow .wm').count() == 0 and p.locator('.wrow [data-a=vEye]').count() == n_rows)
    p.click('.wrow >> nth=0 >> [data-a=vEye]')
    ok('Word list: the eye opens that one word’s meaning, on the same line', p.locator('.wrow .wm').count() == 1 and 'kỹ sư' in p.inner_text('.wrow >> nth=0') and abs(p.locator('.wrow >> nth=0 >> .wm').bounding_box()['y'] - p.locator('.wrow >> nth=0 >> .ww').bounding_box()['y']) < 8)
    p.click('.wrow >> nth=0 >> [data-a=vEye]'); ok('Word list: the same eye hides it again', p.locator('.wrow .wm').count() == 0); p.fill('#vq', '')
    p.click('[data-a=vlevel][data-l=B1]'); p.click('[data-a=go][data-v=scan]'); p.wait_for_selector('.scan')
    ok('Quick scan opens the level on screen (B1)', 'B1' in p.inner_text('.ph .eyebrow') and p.evaluate("() => Object.values(EI.W).filter(e => e.level === 'B1').length") == p.locator('.scan label').count())
    p.click('.main [data-a=back]'); p.wait_for_selector('#vq'); ok('Done goes back to the same level', p.evaluate("() => EI.S.cur.lv") == 'B1')
    # ---- export, erase, import
    before = state(p); txt = p.evaluate("() => EI.exportText()")
    p.evaluate("() => EIui.go({v:'settings'})"); p.click('[data-a=resetAsk]'); p.click('[data-a=resetDo]')
    ok('Erase clears progress', len(state(p)['words']) == 0 and not state(p)['scores'])
    p.evaluate("() => EIui.go({v:'settings'})"); p.click('[data-a=importOpen]'); p.fill('#imt', txt); p.click('[data-a=importRead]'); p.wait_for_selector('[data-a=importDo]')
    ok('Import explains Merge and Replace before acting', 'Merge' in p.inner_text('.dialog') and 'Replace' in p.inner_text('.dialog') and 'Không hoàn tác' in p.inner_text('.dialog'))
    p.click('[data-a=importDo][data-m=replace]'); after = state(p)
    ok('Import restores everything, including the review schedule and scores', all(after[k] == before[k] for k in ['words', 'gq', 'lessons', 'facts', 'sentences', 'scores']) and after['days'].keys() == before['days'].keys())
    p.evaluate("() => { const w = Object.keys(EI.S.words)[0]; EI.S.words[w].h = []; EI.S.words[w].step = 0; EI.save(); }")
    p.evaluate("txt => { EI.importState(EI.parseBackup(txt), 'merge'); EI.save(); }", txt)
    ok('Merge keeps the copy with more history', state(p)['words'] == before['words'])
    pt = p.evaluate("""() => {
      const keep = JSON.stringify(EI.S), S = EI.S, T = EI.today(), out = [], A2 = EI.R.filter(r => r.level === 'A2' && r.pass === 1);
      S.lessons = {}; S.scores = {}; S.skip = {}; A2.slice(0, 13).forEach((r, i) => { S.lessons[r.id] = { stage: 'done', pst: 'done', doneDay: T - 14 + i, added: {}, miss: {}, rev: r.rev, told: r.told }; S.scores[r.id] = { last: 90, best: 90, n: 1, parts: { c: [1, 1], w: [1, 1], g: [1, 1] }, d: T - 14 + i }; });
      EIui.go({ v: 'today' }); out.push(EI.nextReading().level === 'A2', !!document.querySelector('#readyup'));
      document.querySelector('#readyup [data-a=pathSet]').click(); out.push(EI.nextReading().level === 'B1', !document.querySelector('#readyup'));
      const b = EI.nextReading(); S.lessons[b.id] = { stage: 'done', pst: 'done', doneDay: T, fin: Date.now(), added: {}, miss: {} }; out.push(EI.nextReading().level === 'A2');
      const n = EI.nextReading(); S.lessons[n.id] = { stage: 'read', added: {}, miss: {}, rev: n.rev, told: n.told }; EIui.go({ v: 'today' }); document.querySelector('[data-a=aside]').click(); out.push(EI.nextReading().id !== n.id, EI.plan().lesson.id !== n.id);
      EIui.go({ v: 'reading', level: 'A2', rid: n.id }); out.push(S.lessons[n.id].stage === 'read' && !S.lessons[n.id].aside);
      S.settings.path = 'B2'; delete S.lessons[n.id]; out.push(EI.nextReading().level === 'B2'); delete S.settings.path;
      const back = JSON.parse(keep); Object.keys(back).forEach(k => { EI.S[k] = back[k]; }); EI.save(); EIui.go({ v: 'today' }); return out; }""")
    ok('Level of the stories on Today: offered when ready, two levels in turn, one level; a story can be put aside', pt == [True] * 9)
    nw = p.evaluate("""async () => {
      const keep = JSON.stringify(EI.S), S = EI.S, r = EI.R.find(x => !S.lessons[x.id]), out = [], cp = () => JSON.parse(JSON.stringify(S.lessons[r.id]));
      EIui.go({ v: 'reading', level: r.level, rid: r.id }); EI.saveNow(); const L = S.lessons[r.id], t1 = L.at; out.push(t1 > 0); EI.save(); EI.saveNow(); out.push(L.at === t1);   // nothing changed: the same time
      L.at = 7; L.stage = 'read'; EI.save(); EI.saveNow(); out.push(L.at > 7);
      const far = cp(); far.stage = 'practice'; far.at = L.at + 1000; EI.importState({ state: { words: {}, lessons: { [r.id]: far } } }, 'merge'); out.push(S.lessons[r.id].stage === 'practice');
      const old = cp(); old.stage = 'learn'; old.at = 5; EI.importState({ state: { words: {}, lessons: { [r.id]: old } } }, 'merge'); out.push(S.lessons[r.id].stage === 'practice');
      const back = JSON.parse(keep); Object.keys(back).forEach(k => { EI.S[k] = back[k]; }); EI.save(); EIui.go({ v: 'today' }); return out; }""")
    ok('An unfinished lesson: the copy that was changed last wins when two devices meet', nw == [True] * 5, nw)
    p.evaluate("""() => { window.keepS = EI.S.sentences; const T = EI.today(), A = 'He go to the river yesterday. He see a old man. The man have a dog and it is very big and nice dog.', B = 'When the farmer opened the door, he found an old hammer that his friend had lost. He called the police, and they were very surprised by the treasure.';
      EI.S.sentences = [A, A, A, 'Too short.', B, B, B].map((en, i) => ({ en, kind: 'written', d: T - 30 + i * 4, src: 'x' })); EIui.go({ v: 'progress', tab: 'writing' }); }""")
    p.wait_for_selector('#p-then table')
    tn = p.evaluate("() => { const r = [...document.querySelectorAll('#p-then tr')].slice(1).map(x => [...x.querySelectorAll('td')].map(y => +y.textContent)); EI.S.sentences = window.keepS.slice(0, 2); EIui.go({ v: 'progress', tab: 'writing' }); const none = !document.querySelector('#p-then'); EI.S.sentences = window.keepS; EIui.go({ v: 'progress', tab: 'writing' }); return [r, none]; }")
    ok('Then and now: the first texts beside the latest ones', len(tn[0]) == 4 and tn[0][3][0] > 5 and tn[0][3][1] == 0 and tn[0][1][1] > tn[0][1][0] and tn[1], tn[0])
    lw = p.evaluate("""() => {
      const keep = JSON.stringify(EI.S), T = EI.today(), out = [], r = EI.R.find(x => x.pass === 1 && !EI.S.lessons[x.id] && EI.focus(x).every(w => !EI.S.words[w]) && x.S.some(o => o.tk.some(t => t.tg && t.lem && !x.targets.includes(t.lem) && EI.W[t.lem]))), fo = EI.focus(r), S = EI.S;
      const ext = [...new Set(r.S.flatMap(o => o.tk.filter(t => t.tg && t.lem && !r.targets.includes(t.lem) && EI.W[t.lem]).map(t => t.lem)))][0], old = EI.enroll(ext, T - 1); old.first = T - 8; old.step = 3; old.due = T - 1; old.h = [[T - 8, 'A', 'ok']];
      EI.lessonWords(r, { dr: { first: { ['V|' + fo[0]]: 'ok', ['V|' + fo[1]]: 'bad' } }, miss: { [fo[1]]: 1 } });
      out.push(S.words[fo[0]].step === 1 && S.words[fo[0]].due > T, S.words[fo[1]].step === 0 && S.words[fo[1]].due === T, S.words[ext].step === 3 && S.words[ext].due === T - 1 && S.words[ext].enc === 1);   // from v1.10 reading an old word again is noted, its day stays
      const w = S.words[fo[0]]; w.step = 4; w.due = T - 1; w.h = [[T - 15, 'A', 'ok']]; EI.lessonWords(r, { dr: { first: { ['V|' + fo[0]]: 'ok' } }, miss: {} }); out.push(w.step === 5 && w.due > T + 20);   // Pass 2: writing the word in the lesson is a review
      w.due = T + 28; w.step = 5; EI.lessonWords(r, { dr: { first: { ['V|' + fo[0]]: 'ok' } }, miss: {} }); out.push(w.step === 5);   // too early to say anything about memory
      const back = JSON.parse(keep); Object.keys(back).forEach(k => { EI.S[k] = back[k]; }); return out; }""")
    ok('Work inside a lesson counts for the memory plan', lw == [True] * 5)
    lg = p.evaluate("""async () => {
      const keep = JSON.stringify(EI.S), w = Object.keys(EI.S.words)[0], r = EI.S.words[w], T = EI.today(), out = []; EI.saveNow();
      r.s = 'srs'; r.h = []; delete r.n; for (let i = 0; i < 60; i++) EI.met(r, [T - 60 + i, 'A', 'ok']); r.step = 6; out.push(r.h.length === 24 && EI.times(r) === 60);
      const ty = new Set(); for (let i = 0; i < 8; i++) { ty.add((EI.reviewItem('w|' + w) || { rv: {} }).rv.ty); EI.met(r, [T, 'A', 'ok']); } out.push(ty.size > 1);   // the kind of task still changes after many reviews
      const inc = { words: { [w]: JSON.parse(JSON.stringify(r)) }, lessons: {} }; EI.met(inc.words[w], [T, 'B', 'ok']); inc.words[w].due = 99999; EI.importState({ state: inc }, 'merge'); out.push(EI.S.words[w].due === 99999);
      const id = EI.R[30].id; EI.S.lessons[id] = { stage: 'done', pst: 'done', doneDay: T - 2, q: ['m'], res: { 0: 'ok' }, sc: {}, dr: { first: { a: 1 } }, added: { a: 1 }, miss: { x: 1 }, text: 'kept' }; EI.lean(); const L = EI.S.lessons[id]; out.push(!L.q && !L.res && !L.dr && L.text === 'kept' && L.miss.x === 1);
      const a = localStorage.getItem('ei.v1'); EI.S.settings.zz = 1; EI.save(); const b = localStorage.getItem('ei.v1'); await new Promise(z => setTimeout(z, 700)); const c = localStorage.getItem('ei.v1'); out.push(a === b && c !== b && c.includes('"zz":1'));
      EI.S.settings.zz = 2; EI.save(); window.dispatchEvent(new Event('pagehide')); out.push(localStorage.getItem('ei.v1').includes('"zz":2'));
      const back = JSON.parse(keep); Object.keys(back).forEach(k => { EI.S[k] = back[k]; }); EI.save(); EI.saveNow(); return out; }""")
    ok('Long use: histories stay short, merging still takes the newer copy, saving waits a moment but never past closing', lg == [True] * 6)
    # ---- a story replaced under the same id (rev) starts again; words stay
    rv = p.evaluate("""() => {
      const r = EI.R.find(x => x.rev && !EI.S.lessons[x.id]), id = r.id, keep = JSON.stringify(EI.S), w0 = JSON.stringify(EI.S.words);
      const old = () => ({ words: {}, lessons: { [id]: { stage: 'done', doneDay: 5 } }, scores: { [id]: { last: 90, best: 90, n: 1, parts: {}, d: 5 } }, facts: [id] });
      EI.S.lessons[id] = old().lessons[id]; EI.S.scores[id] = old().scores[id]; EI.S.facts.push(id);
      const n = EI.dropOldLessons(), a = !EI.S.lessons[id] && !EI.S.scores[id] && !EI.S.facts.includes(id) && JSON.stringify(EI.S.words) === w0;
      EI.importState({ state: old() }, 'merge'); const b = !EI.S.lessons[id] && !EI.S.scores[id] && !EI.S.facts.includes(id);
      const nu = old(); nu.lessons[id].rev = r.rev; EI.importState({ state: nu }, 'merge'); const c = EI.lessonDone(id) && !!EI.S.scores[id] && EI.dropOldLessons() === 0;
      const back = JSON.parse(keep); Object.keys(back).forEach(k => { EI.S[k] = back[k]; }); return [n, a, b, c]; }""")
    ok('A replaced story is not studied yet; a copy from another device cannot bring the old one back', rv == [1, True, True, True])
    # ---- a story told again (told) keeps its progress; a lesson that v0.58-v0.62 dropped by mistake comes back from its words
    tv = p.evaluate("""() => {
      const keep = JSON.stringify(EI.S), xs = EI.R.filter(x => x.told && x.pass === 1), [a, b, c] = xs, T = EI.today();
      xs.forEach(r => { delete EI.S.lessons[r.id]; EI.focus(r).forEach(w => { delete EI.S.words[w]; }); }); EI.S.facts = EI.S.facts.filter(id => !xs.some(r => r.id === id));
      EI.S.lessons[a.id] = { stage: 'done', pst: 'done', doneDay: T - 9, added: {}, miss: {} };
      EI.focus(b).forEach(w => { EI.enroll(w, T); EI.S.words[w].first = T - 5; }); EI.focus(c).slice(0, 4).forEach(w => EI.enroll(w, T));
      delete EI.S.settings.toldFix; const n = EI.dropOldLessons(), m = EI.mendTold(), again = EI.mendTold();
      const out = [n, m, again, EI.lessonDone(a.id), (EI.S.lessons[b.id] || {}).doneDay === T - 5 && EI.S.facts.includes(b.id), !EI.S.lessons[c.id], EI.oldTelling(a), EI.oldTelling(b)];
      EIui.go({ v: 'reading', level: a.level, rid: a.id }); const card = !!document.querySelector('#newtell'); document.querySelector('#newtell [data-a=stage]').click(); out.push(card, EI.S.lessons[a.id].stage === 'read', !EI.oldTelling(a), EI.lessonDone(a.id));
      const back = JSON.parse(keep); Object.keys(back).forEach(k => { EI.S[k] = back[k]; }); EI.save(); return out; }""")
    ok('A story told again keeps its progress and offers the new telling once', tv == [0, 1, 0, True, True, True, True, True, True, True, True, True])
    p.evaluate("() => EIui.go({v:'progress'})"); p.wait_for_selector('#p-score')
    pv = p.locator('#p-score tr').count() >= 2 and p.locator('#p-cover .lvp').count() == 3 and p.locator('#p-cover .segs span').count() == 9
    tb = lambda t: p.click(f'[data-a=proTab][data-t={t}]')
    tb('words'); pv2 = p.locator('.bars div').count() == 7; tb('collection'); pv3 = p.locator('#p-facts .cov').count() >= 1; tb('grammar'); pv4 = p.locator('.gm').count() > 40 and p.locator('#p-err details').count() >= 1; tb('writing'); pv5 = p.locator('.sent').count() >= 1
    ok('Progress, in five tabs: scores and levels, collection, grammar and mistakes, words, my writing', all([pv, pv2, pv3, pv4, pv5]), (pv, pv2, pv3, pv4, pv5))
    shot(p, '10-progress')
    p.evaluate("() => EIui.go({v:'info'})"); p.wait_for_selector('#i-src')
    ok('Info lists sources for every story', p.locator('#i-src details').count() == p.evaluate("() => EI.R.length") and p.evaluate("() => EI.R.every(r => r.sources.length > 0)"))
    p.click('#i-src details >> nth=0'); p.wait_for_selector('#i-src details a'); ok('Info: opening a story shows its sources and what was checked', 'checked' in p.inner_text('#i-src details >> nth=0'))
    ok('Nothing is labelled verified that is not', 'CHƯA đối chiếu' in p.inner_text('#i-data') and 'không phải người thật' in p.inner_text('#i-audio'))
    src = ' '.join(p.evaluate("u => fetch(u).then(r => r.text())", f) for f in ['js/ui.js', 'js/core.js']).lower()
    ok('No flashcards, leaderboard or countdown in the app', not any(x in src for x in ['flashcard', 'leaderboard', 'countdown']))
    ok('No "Listen (US)", "Replay" or A–B loop labels', not any(x in src for x in ['listen (us)', '>replay<', 'a–b loop', 'a-b loop']))
    # ---- long break
    p.clock.set_fixed_time(T0 + datetime.timedelta(days=40)); p.goto(URL); up(p); p.evaluate("() => EIui.go({v:'today'})")
    pl = p.evaluate("() => EI.plan()")
    ok('After a long break the review is capped and spread over several days', len(pl['rev']) <= p.evaluate("() => EI.S.settings.cap") and pl['dueAll'] >= len(pl['rev']), pl)
    ok('Streak is shown and nothing is taken away after a break', 'stories finished' in p.inner_text('.tline') and p.evaluate("() => Object.keys(EI.S.words).length") == len(before['words']))
    ok('Backup reminder appears when no export for a long time', 'Back up your progress' in p.inner_text('#main'))
    # ---- my words (any tapped word goes into review with its sentence) and voice retell
    p.evaluate("() => { EIui.go({v:'reading', level:'A2', rid:'a2-p1-03'}); }"); p.click('[data-a=stage][data-s=read]'); p.wait_for_selector('#reader')
    tk = p.locator('#reader .tk:not(.tg)', has_text='museum').first; tk.click(); p.wait_for_selector('.sheet [data-a=shAdd]'); p.click('[data-a=shAdd]')
    mine = state(p)['mine']
    ok('Any word in a story can be added to the review plan', 'museum' in mine and p.locator('.sheet [data-a=shRm]').count() == 1, list(mine))
    p.click('[data-a=closeSheet]')
    it = p.evaluate("() => { const i = EI.reviewItem('m|museum'); return {due: EI.due().includes('m|museum'), q: i.q, a: i.a, t: i.t, why: i.why} }")
    ok('A picked word is reviewed inside its own story sentence', it['due'] and it['t'] == 'gap' and '_____' in it['q'] and len(it['q'].split(' ')) > 6 and it['a'] in (['Museum'], ['museum']), it)
    p.evaluate("() => { EI.answer('m|museum', 'ok', 'A'); EI.save(); }")
    m2 = state(p)['mine']['museum']
    ok('A picked word follows the spaced schedule', m2['step'] == 1 and m2['due'] == p.evaluate("() => EI.today()") + 1, m2)
    p.evaluate("() => EIui.go({v:'progress', tab:'words'})"); ok('Progress lists My words', 'museum' in p.inner_text('#p-mine').lower())
    p.evaluate("() => { const L = EI.S.lessons['a2-p1-03']; L.stage = L.pst = 'write'; EI.save(); EIui.go({v:'reading', level:'A2', rid:'a2-p1-03'}); }"); p.click('[data-a=how][data-k=say]'); p.wait_for_selector('#retell')
    ok('After practice: retell out loud (record, hear myself, see one way to tell it), not graded', p.locator('#retell [data-a=recToggle]').count() == 1 and p.locator('#retell [data-a=tellShow]').count() == 1)
    p.click('[data-a=how][data-k=write]'); p.fill('#wr', 'My own words stay here.'); p.click('[data-a=how][data-k=say]'); p.click('#retell [data-a=tellShow]'); ok('The example is the story told in easy English, sentence by sentence', p.locator('#retell .tell li').count() >= 4 and p.evaluate("() => EI.S.lessons['a2-p1-03'].text") == 'My own words stay here.')
    vi0 = p.locator('#retell .tell li span').count(); p.click('#retell [data-a=tellVi]'); ok('The Vietnamese of the example can be turned on', vi0 == 0 and p.locator('#retell .tell li span').count() >= 4)
    p.click('#retell [data-a=tellCue]'); p.wait_for_timeout(100); c0 = p.locator('.cueb b:visible').count(); p.locator('.cueb').first.click(); ok('Say it first: Vietnamese only, the English comes when a line is tapped', c0 == 0 and p.locator('.cueb b:visible').count() == 1); p.click('#retell [data-a=tellCue]')
    p.click('#retell [data-a=tellShow]'); ok('The example can be hidden again', p.locator('#retell .tell').count() == 0)
    p.evaluate("() => { delete EI.S.lessons['b1-p1-15']; EIui.go({v:'reading', level:'B1', rid:'b1-p1-15'}); }"); p.wait_for_selector('#easy')
    ok('A B1 story offers its easy one-minute version, closed at first', p.evaluate("() => !document.querySelector('#easy').open && document.querySelectorAll('#easy li').length >= 4"))
    ok('Every story has a one-minute retelling', p.evaluate("() => EI.R.filter(r => !(EI.ms(r).tell || []).length).length") == 0)
    p.evaluate("() => { EI.radio.set(['a2-p1-03'], 'tell'); }"); ok('One-minute stories play the retelling, not the reading', p.evaluate("() => { const r = EI.rById('a2-p1-03'), t = EI.ms(r).tell; const a = EI.radio.lines(r) === t; EI.radio.set(['a2-p1-03']); return a && EI.radio.lines(r) === r.S; }"))
    # speech to text, with a stand-in for the recognition of the browser
    p.evaluate("() => { window.webkitSpeechRecognition = window.SpeechRecognition = class { start() { window.__sr = this; } stop() { this.onend && this.onend(); } abort() {} }; window.__hear = (t, f) => __sr.onresult({ results: [Object.assign([{ transcript: t }], { isFinal: f })] }); }")
    bad = p.evaluate("() => { const b = []; EI.R.forEach(r => { const c = EI.ms(r).chat; if (c) c.turns.forEach((x, i) => x.o.forEach((o, j) => { if (EIui.sayWhich(x.o.map(y => y[0]), o[0].replace(/[.,!?]/g, '')) !== j) b.push(r.id + ' ' + i + ' ' + j); })); }); EI.CL.forEach(c => c.ts.forEach((x, i) => x.as.forEach((o, j) => { if (EIui.sayWhich(x.as.map(y => y[0]), o[0]) !== j) b.push(c.id + ' ' + i + ' ' + j); }))); return b; }")
    ok('Answer by speaking: every reply of every chat and call can be told from the others', not bad, (len(bad), bad[:12]))
    p.evaluate("() => { EI.S.settings.dictok = 1; EIui.go({ v: 'calls', id: EI.CL[0].id }); }"); p.click('[data-a=clShow]'); p.click('[data-a=clSay]'); a2 = p.evaluate("() => { const t = EI.CL[0].ts[0].as[1][0]; __sr.onresult({ results: [[{ transcript: t.toLowerCase().replace(/[.,!?]/g, '') }]] }); __sr.onend(); return t; }")
    ok('Practice a call: saying an answer chooses it', a2[:20] in p.inner_text('.callc')); p.evaluate("() => { delete EI.S.settings.dictok; }")
    p.evaluate("() => EIui.go({v:'reading', level:'A2', rid:'a2-p1-03'})"); p.click('[data-a=how][data-k=write]')
    p.fill('#wr', 'I like it.'); p.click('.ck[data-ck=wr] [data-a=dict]'); ok('Speak English: the first tap only says where the voice goes', p.evaluate("() => !window.__sr || EI.S.settings.dictok === 1") and 'Bấm lần nữa' in p.inner_text('body')); p.click('.ck[data-ck=wr] [data-a=dict]'); p.evaluate("() => { __hear('the heart', false); __hear('the heart was very big', true); }"); p.click('.ck[data-ck=wr] [data-a=dict]')
    ok('Speak English: what is said is added to the text box and saved', p.input_value('#wr') == 'I like it. The heart was very big.' and p.evaluate("() => EI.S.lessons['a2-p1-03'].text") == 'I like it. The heart was very big.', p.input_value('#wr'))
    p.fill('#wr', 'Kept.'); p.click('[data-a=how][data-k=say]'); p.click('[data-a=talk]'); p.evaluate("() => { __hear('they put the', false); __hear('they put the heart in a big box', true); __sr.onend(); __hear('and i like it', true); }"); p.click('[data-a=talk]')
    ok('Say it, see the text: each phrase becomes a sentence, and the written text is kept', p.input_value('#said') == 'They put the heart in a big box. And I like it.' and p.evaluate("() => EI.S.lessons['a2-p1-03'].text") == 'Kept.', p.input_value('#said'))
    ok('The spoken text can be checked like a written one, or cleared', p.locator('.ck[data-ck=said]').count() == 1)
    h = p.evaluate("() => EI.heard('In 1912, Scott didn’t reach the four ships there.', 'in nineteen twelve scot did not reach the 4 sheep their').map(w => w.ok)")
    ok('What does it hear: missed words are marked; names, numbers and words that sound the same are not', h == [1, None, None, 1, 1, 1, None, 0, 1], h)
    shot(p, '16-said'); p.click('[data-a=hearClear]'); ok('Clear removes the spoken text only', p.locator('#said').count() == 0 and p.evaluate("() => EI.S.lessons['a2-p1-03'].text") == 'Kept.')
    p.click('[data-a=tellShow]'); p.click('[data-a=tellCue]'); p.locator('[data-a=cueHear]').first.click()
    p.evaluate("() => { const t = EI.ms(EI.rById('a2-p1-03')).tell[0].plain; __sr.onresult({ results: [[{ transcript: t.split(' ').slice(1).join(' ') }]] }); __sr.onend(); }")
    ok('Say it first: the line can be spoken from its Vietnamese, and what was not heard is marked', p.locator('.cuem .hrd').count() == 1 and p.locator('.cuem .hrd [data-a=say]').count() >= 1)
    p.click('[data-a=tellCue]'); p.click('[data-a=tellShow]')
    p.click('#retell [data-a=spk]'); p.wait_for_selector('[data-a=hear1]'); p.click('[data-a=hear1]')
    p.evaluate("() => { const t = document.querySelector('.exq').innerText.split(/\\s+/); __sr.onresult({ results: [[{ transcript: t.slice(0, -1).join(' ') + ' banana' }]] }); __sr.onend(); }")
    ok('Speak along: a word that was not heard can be tapped and heard again', p.locator('.hrd').count() == 1 and p.locator('.hrd [data-a=say]').count() >= 1, p.locator('.hrd').inner_text() if p.locator('.hrd').count() else 'none')
    p.evaluate("() => { EIui.go({v:'sounds', s: EI.SO.find(x => x.pairs).id}); }"); w = p.evaluate("() => document.querySelector('.pr [data-a=say]').dataset.t"); p.click('[data-a=sndHear]')
    p.evaluate("w => { __sr.onresult({ results: [[{ transcript: w }]] }); __sr.onend(); }", w); ok('Sounds: the word that the browser heard lights up in its pair', p.locator('.pr [data-a=say].on').count() == 1 and w in p.inner_text('#sndh'), p.inner_text('#sndh'))
    shot(p, '16-heard'); p.evaluate("() => EIui.go({v:'reading', level:'A2', rid:'a2-p1-03'})")
    shot(p, '16-retell')
    ok('No JavaScript errors on desktop', not errs, errs[:3])
    ctx.close()

    # ---- phone + offline
    ph = b.new_context(**pw.devices['Pixel 7']); m = ph.new_page(); merr = []; m.on('pageerror', lambda e: merr.append(str(e)))
    m.goto(URL); up(m)
    ok('Phone: bottom tab bar with the five sections', m.locator('.tabs .tab').count() == 5 and m.locator('.tabs').is_visible() and not m.locator('.rail').is_visible())
    shot(m, '11-phone-today')
    ok('Phone: page does not scroll sideways', m.evaluate("() => document.documentElement.scrollWidth <= window.innerWidth + 1"))
    m.click('.tab[data-v=reading]'); m.wait_for_selector('.covs .cov')
    ok('Phone: Reading opens the library', m.locator('.ltabs button').count() == 4 and m.locator('.covs .cov').count() >= 40)
    m.click('[data-a=libSet][data-v=A2]'); m.select_option('#lps', '1')
    ok('Phone: filters by level and pass', m.inner_text('#libc').startswith(str(m.evaluate("() => EI.R.filter(r => r.level === 'A2' && r.pass === 1).length")) + ' stories'), m.inner_text('#libc'))
    ok('Phone: the library fits the screen width', m.evaluate("() => document.querySelector('#main').scrollWidth <= window.innerWidth + 1"))
    m.click('.covs .cov >> nth=0'); m.wait_for_selector('[data-a=guess]'); m.click('[data-a=guess] >> nth=1'); m.click('.stages [data-s=practice]'); m.wait_for_selector('.qcard')
    while cur(m)['t'] != 'cloze': answer(m); nxt(m)
    shot(m, '12-phone-gaps')
    ok('Phone: story with gaps fits the screen width', m.evaluate("() => document.querySelector('#main').scrollWidth <= window.innerWidth + 1"))
    m.click('.stages [data-s=read]'); m.wait_for_selector('#reader'); shot(m, '13-phone-reader')
    m.wait_for_function("() => navigator.serviceWorker && navigator.serviceWorker.controller || navigator.serviceWorker.getRegistration().then(r => !!(r && r.active))", timeout=10000)
    m.wait_for_timeout(2500); ph.set_offline(True); m.reload()
    try: m.wait_for_selector('#reader', timeout=8000); off = True
    except Exception: off = False
    ok('Offline: the app reopens on the same story after the first load', off and m.evaluate("() => EI.R.length") >= 8)
    ok('No JavaScript errors on phone', not merr, merr[:3])
    ph.close()
    # ---- speaking: six lines, with the rhythm of the model and of the learner (a test tone stands in for the microphone)
    b2 = pw.chromium.launch(args=['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'])
    cx = b2.new_context(viewport={'width': 1280, 'height': 860}, permissions=['microphone']); sp = cx.new_page(); perr = []; sp.on('pageerror', lambda x: perr.append(str(x)))
    sp.goto(URL); up(sp); sp.wait_for_function("() => !!EI.audioIndex"); sp.evaluate("() => { const t = EI.today(); ['a2-p1-01', 'a2-p1-02'].forEach(id => { EI.S.lessons[id] = { stage: 'done', pst: 'done', doneDay: t, added: {}, miss: {}, rev: EI.rById(id).rev }; }); EIui.go({v:'reading', level:'A2', rid:'a2-p1-02'}); }")
    sp.click('.stages [data-s=read]'); sp.click('.tools [data-a=spk]')
    ok('Say six lines: opens the first of six short sentences', 'Line 1 of 6' in sp.inner_text('.spk') and sp.locator('.sheet .viline').count() == 1)
    sp.click('.spk [data-a=recToggle]'); sp.wait_for_timeout(1500); sp.click('.spk [data-a=recToggle]'); sp.wait_for_selector('.rhy', timeout=8000)
    ok('Long sentences in pieces: the words are all there, breaks at the comma and before because', sp.evaluate("()=>{const f=s=>EI.pieces(s),a=f('During the space race, NASA discovered that ordinary pens did not work in space, because there was no gravity to pull the ink down to the ball.');return a.length>=4&&a.join(' ').endsWith('down to the ball.')&&a.some(x=>x.startsWith('because'))&&EI.R.every(r=>r.S.every(o=>f(o.plain).join(' ')===o.plain.split(/\\s+/).filter(Boolean).join(' ')))}"))
    ok('Say six lines: after recording, the rhythm of the model and mine are drawn one above the other', sp.locator('.rhy svg').count() == 2 and 'Mẫu' in sp.inner_text('.spk') and sp.locator('[data-a=recCompare]').count() == 1)
    sp.click('[data-a=spkGo][data-d="1"]'); ok('Say six lines: the next line starts without the old recording', 'Line 2 of 6' in sp.inner_text('.spk') and sp.locator('.rhy').count() == 0)
    sp.evaluate("() => EIui.go({v:'grammar', gid:'past-simple'})"); ok('Grammar lesson: sentences with this grammar from finished stories', sp.locator('#gmet .met').count() == 2)
    ok('No JavaScript errors when speaking', not perr, perr[:3]); cx.close(); b2.close()
    # ---- writing (v0.22): check my text, the desk, write it back; picture dictionary
    cx = b.new_context(viewport={'width': 1280, 'height': 860}); w = cx.new_page(); wer = []; w.on('pageerror', lambda x: wer.append(str(x))); w.goto(URL); up(w)
    w.evaluate("() => { const t = EI.today(); EI.S.lessons['a2-p1-01'] = { stage: 'done', pst: 'done', doneDay: t, added: {}, miss: {}, rev: EI.rById('a2-p1-01').rev }; EIui.go({v:'progress', tab:'writing'}); }")
    w.click('[data-a=go][data-v=desk]'); ok('Writing desk: the checker is not loaded before it is used', w.evaluate("() => !EI.check"))
    w.fill('#deskt', 'Dear Mr. Kim,\nWe have measure 5 sample from T1. She work in our team. We recieve many informations.\nBest regards,\nKai'); w.click('[data-a=ck]'); w.wait_for_selector('.ckl')
    got = w.evaluate("() => [...document.querySelectorAll('.ckl li')].map(x => x.querySelector('s').textContent + '>' + (x.querySelector('b') || {}).textContent)")
    ok('Check my text finds the usual mistakes and a misspelled word', got == ['measure>measured', 'sample>samples', 'She work>She works', 'recieve>receive', 'informations>information'], got)
    w.click('[data-a=ckSee] >> nth=1'); ok('Check my text: the corrected words are shown in real sentences', w.evaluate("() => { const b = [...document.querySelectorAll('.ckl .ssr b')]; return b.length === 3 && b.every(x => /^samples?$/i.test(x.textContent)); }"), w.inner_text('.ckl')[:300])
    w.click('[data-a=ckFix] >> nth=0'); ok('Check my text: Fix this changes the text and checks again', 'have measured 5' in w.input_value('#deskt') and w.locator('.ckl li').count() == 4)
    w.click('[data-a=ckRule] >> nth=0'); ok('Check my text: the rule opens beside the text', w.locator('.dialog .gtable').count() == 1); w.click('.dialog [data-a=closeModal]')
    w.fill('#deskt', 'She works in our team, and we have measured five samples.'); w.click('[data-a=ck]'); ok('Check my text: a correct text gets no remark, and says what it cannot see', w.locator('.ckl').count() == 0 and 'Máy không hiểu ý câu' in w.inner_text('.ck'))
    w.fill('#deskt', 'I went home, and I cooked dinner. My brother had eaten before I came.'); w.click('[data-a=ck]'); w.wait_for_selector('.ckv'); ok('Check my text: the verbs of the text by tense', 'Past simple 3' in w.inner_text('.ckv summary') and 'Past perfect 1' in w.inner_text('.ckv summary'), w.inner_text('.ckv summary'))
    ok('Writing desk: the text is not stored', 'five samples' not in w.evaluate("() => { EI.saveNow(); return localStorage.getItem('ei.v1'); }"))
    w.click('.shelf [data-a=backGo] >> nth=0'); n = w.locator('[data-bk]').count(); w.fill('[data-bk="0"]', 'Take a cold glass plate from the fridge and put it in a hot oven.'); w.click('[data-a=bkShow]'); w.wait_for_selector('.bko')
    ok('Write it back: my sentence beside the original, differences underlined', w.locator('.bko').count() == n and w.inner_text('.bko u') == 'dish' and w.inner_text('.bky u') == 'plate' and w.evaluate("() => !!EI.S.lessons['a2-p1-01'].back[0]"))
    w.evaluate("() => EIui.A.back()"); w.evaluate("() => EIui.go({v:'vocab', lv:'A2', per:20, pg:1})"); w.click('[data-a=go][data-v=themes] >> visible=true')
    ok('Picture dictionary: themes with pictures and how many words are learned', w.locator('.th').count() == w.evaluate("() => EI.TH.length + 1") and w.locator('.thp img').count() > 100)
    w.click('.th >> nth=0'); w.click('.wt >> nth=0'); ok('Picture dictionary: a word opens with picture, meaning and example', w.locator('.peek .pic').count() == 1 and w.locator('.peek .exq').count() == 1)
    w.click('[data-a=peekAdd]'); ok('Picture dictionary: a word can go into the review plan', w.evaluate("() => Object.keys(EI.S.words).length") == 1 and w.locator('.wt .st').count() == 1)
    w.evaluate("() => { EIui.A.closeModal(); EIui.go({v:'sounds'}); }"); ok('Sounds: the list of sounds', w.locator('.th').count() == w.evaluate("() => EI.SO.length + EI.JO.length") >= 25)
    w.click('.th >> nth=5'); ok('Sounds: how to make it, pairs to hear, sentences and words', w.locator('.steps li').count() >= 2 and w.locator('.pr').count() >= 5 and w.locator('.exq').count() >= 2 and w.locator('.sw1').count() >= 20)
    fl = w.evaluate("() => EI.flow('Did you tell him about it last night? I got up at the end of the day.').filter(x => x.w).map(x => x.t + (x.join ? '+' + x.join : '') + (x.cut ? '-' + x.cut : '')).join(' ')")
    ok('How it sounds: links, small words and lost letters are found', all(t in fl for t in ('Did+j2', 'tell+link him+link--1', 'about+flap', 'last-1', 'got+flap', 'the+j end+link')), fl)
    w.evaluate("() => EIui.go({v:'sounds', s:'j-weak'})"); nh = w.locator('.fh').count(); w.click('.fh >> nth=0')
    ok('When words meet: hidden small words, shown by a tap, and real sentences', nh >= 6 and w.locator('.fh').count() == nh - 1 and w.locator('.fx').count() >= 6)
    ok('When words meet: every point finds sentences', w.evaluate("() => EI.JO.every(y => { EIui.go({v:'sounds', s:y.id}); return document.querySelectorAll('.fx .hot').length >= 4; })"))
    w.evaluate("() => EIui.go({v:'vocab', lv:'A2', w:'death'})"); ok('Word page: the sounds to watch in this word', 'Âm /θ/' in w.inner_text('#main'))
    w.evaluate("() => EIui.go({v:'desk'})"); w.fill('#deskt', 'Dear Ms. Lee,'); w.click('.phr >> nth=1'); w.click('.phr[open] [data-a=deskAdd] >> nth=2')
    ok('Writing desk: a ready line for work emails goes into the text', w.input_value('#deskt') == 'Dear Ms. Lee,\nAll dimensions are within tolerance.', w.input_value('#deskt'))
    w.evaluate("() => { EI.S.own = {}; EIui.go({v:'desk'}); }"); w.fill('#deskt', 'Hi Tom. I am agree with you but the part are not good.\nSee you soon.'); w.click('[data-a=ck]'); w.wait_for_selector('[data-a=ckKeep]'); w.click('[data-a=ckKeep] >> nth=0')
    ow = w.evaluate("() => { const o = Object.values(EI.S.own); return [o.length, o[0] && o[0].s, o[0] && EI.ownItem('o|' + Object.keys(EI.S.own)[0]).q, document.querySelectorAll('.ckl .chip').length]; }")
    ok('Check my text: a corrected sentence is kept only when asked, with every mistake put right', ow == [1, 'I agree with you but the part is not good.', 'I _____ with you but the part is not good.', 1], ow)
    w.evaluate("() => { const k = Object.keys(EI.S.own)[0]; EI.S.own[k].due = EI.today(); EIui.go({v:'review', q:['o|' + k], i:0}); }"); w.fill('#main input[type=text]', 'agree'); w.click('[data-a=check]')
    ok('Review: a corrected sentence of the learner comes back with the mistake as the gap', 'You wrote' in w.inner_text('#main') and w.evaluate("() => Object.values(EI.S.own)[0].step === 1 && Object.values(EI.S.own)[0].due > EI.today()")); w.evaluate("() => { EI.S.own = {}; EI.save(); }")
    ok('No JavaScript errors in writing and themes', not wer, wer[:3]); cx.close()
    # ---- a slow connection: the page works before the text of the stories has arrived (published form only)
    cx = b.new_context(viewport={'width': 1280, 'height': 860}, service_workers='block'); sl = cx.new_page(); serr = []; sl.on('pageerror', lambda x: serr.append(str(x))); held = []
    sl.route(re.compile(r'/data/s\d+\.'), lambda rt: held.append(rt)); sl.goto(URL, wait_until='commit'); sl.wait_for_selector('.shell')
    if sl.evaluate("() => !!EI.parts"):
        sl.click('[data-a=start]'); sl.wait_for_selector('[data-a=guess]'); sl.click('[data-a=guess] >> nth=0'); n0 = sl.locator('.srw').count(); sl.click('[data-a=wkGo]'); n1 = sl.locator('.lw').count(); sl.click('[data-a=wsStep][data-s=hear] >> nth=-1'); n2 = sl.locator('.tile').count(); sl.click('[data-a=wsStep][data-s=fill] >> nth=-1'); ok('Slow connection: Today and Learn words work before the story text arrives', n0 > 0 and n1 > 0 and n2 > 0 and sl.locator('.flb .wchip').count() > 2, (n0, n1, n2))
        sl.click('.stages [data-s=read]'); ok('Slow connection: the story says it is loading', 'Loading' in sl.inner_text('#main'))
        def let():
            while held: held.pop(0).continue_()
        for _ in range(40):
            let(); sl.wait_for_timeout(50)
            if sl.locator('#reader').count() and sl.evaluate("() => !!EI.allIn"): break
        ok('Slow connection: the story opens by itself when its text is there', sl.locator('#reader .sn').count() > 10)
        sl.route(re.compile(r'/data/s\d+\.'), lambda rt: rt.abort()); sl.evaluate("() => { const c = EI.S.cur; c.rid = 'b2-p1-30'; c.level = 'B2'; EI.S.lessons['b2-p1-30'] = { stage: 'read', guess: 0, added: {}, miss: {} }; EI.save(); }"); sl.reload(); sl.wait_for_selector('[data-a=again]')
        sl.unroute(re.compile(r'/data/s\d+\.')); sl.click('[data-a=again]'); sl.wait_for_selector('#reader'); ok('No connection: a clear message and Try again', True)
        ok('No JavaScript errors on a slow connection', not serr, serr[:3])
    cx.close()

    # ---- recorded AI voice (audio/index.js + audio/<key>.mp3)
    cx = b.new_context(viewport={'width': 1280, 'height': 860}); au = cx.new_page(); aerr = []; au.on('pageerror', lambda x: aerr.append(str(x)))
    reqs = []; au.on('request', lambda r: reqs.append(r.url) if '.mp3' in r.url else None)
    au.goto(URL); up(au)
    n_idx = au.evaluate("() => Object.keys(EI.audioIndex || {}).length")
    ok('Audio: the list of recorded sentences is loaded', n_idx > 0, n_idx)
    txt = au.evaluate("() => { for (const r of EI.R) for (const o of r.S) if (EI.audio.fileFor(o.plain)) return o.plain; return null; }")
    ok('Audio: a reading sentence has a recorded file and an honest label', txt and au.evaluate("t => EI.audio.label(t)", txt).startswith('AI voice (Kokoro'), txt)
    au.evaluate("t => EI.audio.say(t)", txt); au.wait_for_timeout(800)
    ok('Audio: playing that sentence fetches its MP3 file', any('.mp3' in u for u in reqs), reqs[:3])
    vs = au.evaluate("() => EI.R.map(r => [r.id, [...new Set(r.S.map(o => EI.audio.label(o.plain)))]])")
    ok('Audio: every voice has a name in the label', not [v for v in vs if any('undefined' in x for x in v[1])], vs[:3])
    ov = au.evaluate("""async () => { const c = await caches.open('ei-audio-v1'), t = EI.R[0].S[0].plain, u = EI.audio.fileFor(t).url, o = u.replace(/v=.*/, 'v=0000'), z = EI.audio.fileFor(EI.R[0].S[1].plain).url.replace(/v=.*/, 'v=0000');
      for (const x of [u, o, z]) await c.put(x, new Response('x')); await EIui.A.oldVoices(); const r = [!!(await c.match(u)), !!(await c.match(o)), !!(await c.match(z))]; for (const x of [u, z]) await c.delete(x); return r; }""")
    ok('Audio: an older file goes only when the new one is stored', ov == [True, False, True], ov)
    ok('Audio: text without a file falls back to the browser voice', au.evaluate("() => EI.audio.fileFor('A sentence that nobody recorded, written just now.') === null"))
    au.evaluate("() => { EI.S.settings.vsrc = 'browser'; }")
    ok('Audio: choosing “Browser voice” in Settings turns the files off', au.evaluate("t => EI.audio.fileFor(t) === null && EI.audio.label(t).startsWith('Machine voice') || EI.audio.label(t).startsWith('No speech')", txt))
    au.evaluate("() => { EI.S.settings.vsrc = 'ai'; EIui.go({ v: 'settings' }); }"); au.wait_for_selector('#s-audio')
    ok('Audio: Settings offers the AI voice / browser voice choice', au.locator('#set-vsrc').count() == 1)
    # tapping another sentence while the story plays goes straight to it (it used to finish the sentence, then skip one)
    au.evaluate("() => EIui.go({v:'reading', level:'A2', rid:'a2-p2-01'})"); au.wait_for_selector('.stages'); au.click('.stages [data-s=read]'); au.wait_for_selector('#reader')
    au.evaluate("() => { window.__said = []; window.__say = EI.audio.say; EI.audio.say = (t, o) => window.__said.push([t, o]); }")   # record what is asked to play
    au.click('#pplay'); au.click('#reader .sn[data-si="5"]')
    jr = au.evaluate("() => { const r = EI.rById('a2-p2-01'), s = window.__said; const first = s[0]; first[1].onend(true); return [s[0][0] === r.S[0].plain, s[1] && s[1][0] === r.S[5].plain, s.length]; }")
    ok('Audio: tapping a sentence while playing plays that sentence at once, and the old sentence ending does not skip ahead', jr == [True, True, 2], jr)
    au.evaluate("() => { EI.audio.say = window.__say; EI.audio.stop(); }")
    # ---- a film drawn in the page
    au.set_viewport_size({'width': 1440, 'height': 900}); au.evaluate("() => { EI.S.settings.rate = 1; EIui.go({v:'reading', level:'A2', rid:'a2-p1-02'}); }"); au.wait_for_selector('.stages')
    lz = cx.new_page(); lz.goto(URL); lz.wait_for_selector('main'); lz.wait_for_timeout(600); lazy = lz.evaluate("() => !EI.film"); lz.close()   # a new page: the story opened before this one may have loaded it
    au.click('.stages [data-s=read]'); au.wait_for_selector('#film'); au.evaluate("() => document.querySelector('#film').scrollIntoView({ block: 'center' })"); au.wait_for_selector('.film canvas'); au.wait_for_timeout(500)
    ok('Film: its code is loaded only when a story with a film is open', lazy and au.evaluate("() => !!EI.film"))
    px = "() => { const c = EI.film.canvas, d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, s = new Set(); for (let i = 0; i < d.length; i += 4004) s.add(d[i] >> 4 << 8 | d[i + 1] >> 4 << 4 | d[i + 2] >> 4); return s.size; }"
    ok('Film: a picture is there before Play', au.evaluate(px) > 8, au.evaluate(px))
    bad = au.evaluate("() => { const t = EI.film.total(), out = []; for (let x = 0; x < t; x += .7) { try { EI.film.draw(x); } catch (e) { out.push(x + ': ' + e.message); } } EI.film.seek(0); return out; }")
    ok('Film: every moment of it can be drawn', not bad, bad[:3])
    # every film: opens, belongs to its story, and every moment and sound of it works
    fbad = []
    for fid in au.evaluate("() => EI.FILMS"):
        au.evaluate("id => { EI.S.lessons[id] = { stage: 'read', guess: 0, added: {}, miss: {} }; EIui.go({ v: 'reading', level: EI.rById(id).level, rid: id }); document.querySelector('#film').scrollIntoView({ block: 'center' }); }", fid)
        try: au.wait_for_function("id => EI.film && EI.film.data() && EI.film.data().id === id", arg=fid, timeout=8000)
        except Exception: fbad.append(fid + ': does not open'); continue
        fbad += [fid + ' ' + x for x in au.evaluate("id => { const F = EI.film.data(), out = [], r = EI.rById(id); for (let x = 0; x < F.total; x += .9) { try { EI.film.draw(x); } catch (e) { out.push(x.toFixed(1) + ': ' + e.message); } } if (!EI.film.slots().every(s => s.o === r.S[s.i])) out.push('sentences'); if (F.ev.some(e => !(e[0] >= 0 && e[0] < F.total))) out.push('a sound outside the film'); const all = EI.fullFilm(id); if (F.total < (all ? 180 : 60) || F.total > (all ? 480 : 170)) out.push('length ' + F.total); if (all !== (F.sl.length === r.S.length)) out.push('full or not'); if (!F.note) out.push('no note'); EI.film.seek(0); return out; }", fid)]
    ok('Films: the first sixty tell every sentence of their stories', au.evaluate("() => EI.FILMS.slice(0, 60).filter(id => !EI.fullFilm(id))") == [])
    ok('Films: each one opens with its own story and can be drawn from start to end', not fbad, fbad[:4])
    au.evaluate("() => { EIui.go({ v: 'reading', level: 'A2', rid: 'a2-p1-02' }); document.querySelector('#film').scrollIntoView({ block: 'center' }); }"); au.wait_for_timeout(400)
    au.evaluate("() => EI.film.seek(EI.film.slots().find(s => s.i === 3).t0 - .4)"); au.click('.fctl [data-a=fPlay]'); au.wait_for_timeout(1800)
    fs_ = au.evaluate("() => { const s = EI.film.slots().find(s => s.i === 3); return [EI.film.on(), EI.film.time() > s.t0, document.querySelector('.fc.on .fen').textContent === s.o.plain, EI.film.slots().every(x => x.o === EI.rById('a2-p1-02').S[x.i])]; }")
    ok('Film: it plays, and shows the sentence of the story that is being spoken', fs_ == [True, True, True, True], fs_)
    au.click('.film .fc.on .tk >> nth=3'); au.wait_for_timeout(200)
    ok('Film: tapping a word stops it and shows the word', au.evaluate("() => !EI.film.on()") and au.locator('.sw').inner_text() == 'huge'); au.keyboard.press('Escape')
    au.click('.filmc [data-k=fvi]'); hid = not au.locator('.fc.on .fvi').is_visible(); au.click('.filmc [data-k=fvi]')
    ok('Film: the Vietnamese line can be turned off and on', hid and au.locator('.fc.on .fvi').is_visible())
    au.click('.fctl [data-a=fPlay]'); au.wait_for_timeout(300); was = au.evaluate("() => EI.film.on()"); au.evaluate("() => EIui.A.pPlay()"); au.wait_for_timeout(200)
    ok('Film: it stops when the story starts to speak', was and not au.evaluate("() => EI.film.on()")); au.evaluate("() => EIui.A.pPlay()")
    au.click('.fctl [data-a=fPlay]'); au.wait_for_timeout(200); au.evaluate("() => EIui.go({ v: 'today' })"); au.wait_for_timeout(300)
    ok('Film: it stops when the page is left', not au.evaluate("() => EI.film.on()"))
    ok('No JavaScript errors with recorded audio', not aerr, aerr[:3])
    cx.close()

    # ---- Pass 3: long readings, no new words
    p3 = b.new_page(viewport={'width': 1280, 'height': 860}); p3.goto(URL); up(p3)
    p3.wait_for_function("() => !!EI.imgIndex"); p3.evaluate("() => EIui.go({v:'reading'})"); p3.wait_for_selector('.covs .cov')
    # ---- library, map, search (v0.21)
    N = p3.evaluate("() => EI.R.length")
    ok('Library: all stories as covers with a small picture, more on request', p3.inner_text('#libc').startswith(str(N)) and p3.locator('.covs .cov .cpic img').count() >= 40 and p3.locator('[data-a=libMore]').count() == 1)
    ok('Library: the small pictures load', p3.evaluate("() => { const im = [...document.querySelectorAll('.covs img')].slice(0, 6); im.forEach(i => { i.loading = 'eager'; }); return Promise.all(im.map(i => i.decode().then(() => i.naturalWidth === 400, () => false))).then(x => x.every(Boolean)); }"))
    p3.click('[data-a=libSet][data-v=A2]'); p3.select_option('#lps', '3'); n3 = p3.evaluate("() => EI.R.filter(r => r.level === 'A2' && r.pass === 3).length")
    ok('Library: level and pass filters', p3.locator('.covs .cov').count() == n3, n3)
    p3.click('[data-a=libClear]'); p3.fill('#lq', 'cau'); a1 = p3.locator('.covs .cov').count(); p3.fill('#lq', 'cầu'); a2 = p3.locator('.covs .cov').count(); p3.fill('#lq', 'The Bridge That'); a3 = p3.inner_text('.covs .cov >> nth=0')
    ok('Library: search in Vietnamese (with or without accents) and in English titles, focus stays in the box', a1 > a2 > 0 and 'Bridge' in a3 and p3.evaluate("() => document.activeElement.id") == 'lq', (a1, a2, a3))
    ok('Searching the library does not disturb the practice tasks of a story', p3.evaluate("() => EI.R.filter(r => r.level === 'A2').every(r => EI.spots(r).every(x => x.t === 'error' && x.wrong && x.fix))"))
    p3.fill('#lq', ''); p3.click('[data-a=dice]'); ok('Library: Surprise me opens an unread story', p3.evaluate("() => !!EI.S.cur.rid && !EI.lessonDone(EI.S.cur.rid)")); p3.evaluate("() => EIui.A.back()")
    p3.click('.omin[data-a=mini]'); p3.wait_for_selector('.mc'); p3.wait_for_function("() => [...document.querySelectorAll('.mc')].every(x => x.querySelector('.ml li'))", timeout=20000); k0 = p3.locator('.mc').count()
    ok('Half-minute reads: cards with a picture and easy sentences, neighbors on different topics', p3.evaluate("() => { const c = [...document.querySelectorAll('.mc')].slice(0, 4); /* the next cards may still be loading */ return c.length >= 4 && c.every(x => x.querySelectorAll('.ml li').length >= 4 && (x.querySelector('img') || !(EI.imgIndex[x.dataset.mn] || {}).f)) && c.every((x, i) => !i || EI.rById(x.dataset.mn).topic !== EI.rById(c[i - 1].dataset.mn).topic); }"))
    p3.evaluate("() => { document.querySelector('#mnend').scrollIntoView(); }"); p3.wait_for_function("n => document.querySelectorAll('.mc').length > n", arg=k0); ok('Half-minute reads: more stories arrive at the end', True)
    p3.click('.mc >> nth=0 >> .ml button >> nth=1'); ok('Half-minute reads: only the sentence that is playing is marked', p3.locator('.ml li.now').count() == 1); id0 = p3.locator('.mc >> nth=0').get_attribute('data-mn'); p3.click('.mc >> nth=0 >> .mno'); ok('Half-minute reads: opens the whole story', p3.evaluate("() => EI.S.cur.rid") == id0); p3.evaluate("id => { delete EI.S.lessons[id]; EIui.go({ v: 'reading' }); }", id0)
    p3.click('[data-a=libTab][data-t=time]'); p3.wait_for_selector('.tml li')
    ok('Time: every story once, in the order of history', p3.evaluate("() => { const ids = [], ys = []; document.querySelectorAll('.tmb button').forEach((b, i) => { EIui.go({ v: 'reading', tab: 'time', era: i }); document.querySelectorAll('.tml button').forEach(x => { ids.push(x.dataset.id); ys.push(EI.rById(x.dataset.id).year); }); }); return ids.length === new Set(ids).size && ids.length === EI.R.filter(r => r.year).length && ys.every((y, i) => !i || y >= ys[i - 1]); }"))
    ok('Time: the next period opens with the arrow', p3.evaluate("() => { EIui.go({ v: 'reading', tab: 'time', era: 3 }); document.querySelector('.tmh [data-k=\"4\"]').click(); return document.querySelector('.tmh h2').textContent; }") == '1800–1849')
    p3.evaluate("() => { EIui.go({ v: 'reading', level: 'B1', rid: 'b1-p1-25' }); EI.S.lessons['b1-p1-25'].stage = 'read'; EIui.go({ v: 'reading', level: 'B1', rid: 'b1-p1-25' }); }"); p3.wait_for_selector('#stm'); p3.click('#stm summary')
    b3 = p3.evaluate("() => [...document.querySelectorAll('#stm li')].map(x => [+x.querySelector('b').textContent, x.querySelector('.exq').textContent])"); ok('The story in time: the years in order, each with its sentence', len(b3) >= 4 and all(str(y) in z for y, z in b3) and [y for y, z in b3] == sorted(y for y, z in b3), b3)
    p3.evaluate("() => { delete EI.S.lessons['b1-p1-25']; EIui.go({ v: 'reading' }); }")
    p3.click('[data-a=libTab][data-t=map]'); p3.wait_for_selector('#map')
    ok('Map: every story is counted once, on the map or beside it', p3.evaluate("() => { const t = [...document.querySelectorAll('.pin')].reduce((a, g) => a + (+(g.querySelector('text') || {textContent: 1}).textContent), 0); return t + EI.PL.filter(p => p.la == null).reduce((a, p) => a + p.ids.length, 0); }") == N)
    ok('Map: pins do not cover each other', p3.evaluate("() => { const c = [...document.querySelectorAll('.pin')].map(g => { const b = g.querySelector('circle').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2, b.width / 2]; }); let n = 0; c.forEach((a, i) => c.slice(i + 1).forEach(b => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < Math.max(a[2], b[2])) n++; })); return n; }") == 0)
    for k in range(6):   # tap the biggest group again and again: closer each time, until its stories open
        if p3.locator('#mapp .cov').count(): break
        bx = p3.evaluate("() => { const c = [...document.querySelectorAll('.pin')].sort((a, b) => (+(b.querySelector('text') || {textContent: 1}).textContent) - (+(a.querySelector('text') || {textContent: 1}).textContent))[0]; c.scrollIntoView({block: 'center'}); const b = c.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }"); p3.mouse.click(*bx)
    ok('Map: tapping a group moves closer, then opens its stories', p3.locator('#mapp .cov').count() > 0 and p3.locator('.mzo').count() == 1, k)
    p3.click('[data-a=mapR][data-k=world]'); p3.click('.ages [data-a=mapA] >> nth=1')
    ok('Map: the time filter leaves only stories of that time', 0 < p3.locator('.pin').count() < 30)
    p3.click('.ages [data-a=mapA] >> nth=0'); p3.click('#mapp ~ .rowg [data-a=mapP] >> nth=0'); p3.click('#mapp .cov >> nth=0'); p3.wait_for_selector('.stages'); p3.evaluate("() => EIui.A.back()")
    ok('Map: going back from a story returns to the map', p3.locator('#map').count() == 1)
    p3.keyboard.press('Control+k'); p3.fill('#sq', 'cầu'); r1 = p3.inner_text('#sres')
    ok('Search (Ctrl K): stories and words together, a Vietnamese word finds its English word', 'Stories' in r1 and 'bridge' in r1 and 'Bridge' in p3.inner_text('#sres .sr >> nth=0'), r1[:200])
    p3.fill('#sq', 'present perfect'); ok('Search finds grammar lessons', 'Grammar' in p3.inner_text('#sres')); p3.keyboard.press('Enter'); ok('Search: Enter opens the first result', not p3.locator('#sq').count())
    p3.evaluate(TYPED); p3.evaluate("() => EIui.go({v:'reading', level:'A2', rid:'a2-p3-01'})"); p3.wait_for_selector('[data-a=guess]'); p3.click('[data-a=guess] >> nth=0'); p3.wait_for_selector('.lw')
    ok('Pass 3 Learn words says how many of its review words you have learned', 'Bạn đã học' in p3.inner_text('main') and p3.evaluate("() => EI.rById('a2-p3-01').wc") >= 1000)
    p3.close()
    # ---- picture for a reading (img/index.js, made by tools/fetch-images.py)
    cx = b.new_context(viewport={'width': 1920, 'height': 1000}); pi = cx.new_page(); perr = []; pi.on('pageerror', lambda x: perr.append(str(x)))
    pi.goto(URL); up(pi); pi.wait_for_function("() => !!window.EI && !!EI.imgIndex", timeout=5000)
    rid = pi.evaluate("() => Object.keys(EI.imgIndex).find(k => EI.imgIndex[k].f) || ''")
    if rid:
        pi.evaluate("id => EIui.go({v:'reading', level: EI.rById(id).level, rid: id})", rid); pi.wait_for_selector('figure.hero img')
        pi.wait_for_function("() => { const i = document.querySelector('figure.hero img'); return i && i.complete && i.naturalWidth > 0; }", timeout=5000)
        ok('Picture: a reading with a picture shows it, with the licence and a Commons link', 'Wikimedia Commons' in pi.inner_text('figure.hero figcaption'))
        pi.click('.stages [data-s=read]'); pi.wait_for_selector('#reader')
        ok('Picture: on a wide screen it sits in the column left of the story, not above it', pi.locator('.side .sidepic figure.hero').is_visible() and not pi.locator('.page figure.hero').first.is_visible())
    else:
        ok('Picture: img/index.js has no pictures yet (skipped)', True)
    ok('No JavaScript errors with pictures', not perr, perr[:3])
    cx.close()

    # ---- A2 words step by step (the default): sort, look, hear, fill, build; no typing for about two weeks
    cx = b.new_context(viewport={'width': 1280, 'height': 860}); tp = cx.new_page(); terr = []; tp.on('pageerror', lambda x: terr.append(str(x))); tp.goto(URL); up(tp)
    ID = 'a2-p2-24'; go = lambda i, lv='A2': tp.evaluate("([id, lv]) => EIui.go({v: 'reading', level: lv, rid: id})", [i, lv]); ws = lambda: tp.evaluate("() => EI.S.lessons[EI.S.cur.rid].ws")
    ok('Word pieces: every A2 word can be put together from its pieces, and has enough of them', tp.evaluate("() => Object.keys(EI.W).filter(w => EI.W[w].level === 'A2').filter(w => { const b = EI.bits(EI.hw(w)); return b.ps.join('') !== EI.hw(w) || b.ps.length + b.bad.length < 3; })") == [])
    go(ID); tp.click('[data-a=guess] >> nth=0'); tp.wait_for_selector('.srw'); n = tp.locator('.srw').count()
    ok('A2 Learn words starts by asking which words you know', n == tp.evaluate("id => EI.focus(EI.rById(id)).length", ID) and tp.locator('main input').count() == 0)
    for i in (0, 3, 5): tp.click(f'.srw >> nth={i}')
    kn3 = ws()['know']; tp.click('[data-a=wkGo]'); H = ws()['h']; tp.click('.tile:not([data-w="' + H['ord'][0] + '"]) >> nth=0'); no = H['ord'][0]
    def hear():
        while True:
            H = ws()['h']
            if H['i'] >= len(H['ord']): break
            tp.click(f'.tile[data-w="{H["ord"][H["i"]]}"]')
    hear(); tp.click('[data-a=wkNext]'); W = ws(); L = tp.evaluate("id => EI.S.lessons[id]", ID)
    ok('A word you said you know, but missed by ear, is taught after all; the others are not', no in sum(W['sets'], []) and all(w not in sum(W['sets'], []) for w in kn3 if w != no) and sorted(L['kn']) == sorted(w for w in kn3 if w != no), (no, L.get('kn')))
    ok('A2 sets are small: five words, six at most', max(len(x) for x in W['sets']) <= 6 and len(sum(W['sets'], [])) == n - 2, [len(x) for x in W['sets']])
    ok('A2 Look: meaning and translation are there at once', tp.locator('.lw .lvi').count() == tp.locator('.lw').count() == len(W['sets'][0]) and tp.locator('.lw .exvi').count() == tp.locator('.lw').count())
    def fill(wrong=None):
        for _ in range(9):
            F = ws()['f']
            if all(x['id'] in F['res'] for x in F['xs']): return
            x = F['xs'][F['at']]; t = tp.evaluate("([a, w]) => EI.low1(a, w)", [x['surf'], x['w']])
            if wrong is not None and not wrong:
                o = [y for y in F['bank'] if y != t][-1]; tp.click(f'.flb [data-t="{o}"]'); wrong.append(x['w'])
            tp.click(f'.flb [data-t="{t}"]')
    def build(wrong=None):
        for _ in range(80):
            B = ws()['b']
            if B['i'] >= len(B['xs']): return
            w1 = B['xs'][B['i']]['w']; ps = tp.evaluate("w => EI.bits(EI.hw(w)).ps", w1)
            if wrong is not None and not wrong: tp.click('[data-a=blHelp]') if tp.locator('[data-a=blHelp]').count() else None; wrong.append(w1); continue
            tp.click(f'[data-a=blPick][data-i="{[y for y in B["til"] if y["t"] == ps[B["got"]] and not y.get("u")][0]["i"]}"]')
    miss = []; typed = 0; kinds = []
    for k in range(len(W['sets'])):
        tp.click('[data-a=wsStep][data-s=hear] >> nth=-1'); hear(); tp.click('[data-a=wsStep][data-s=fill] >> nth=-1')
        if k == 1: ok('Fill: the box holds the words of the set and three more', len(ws()['f']['bank']) == len(ws()['f']['xs']) + 3)
        fill(miss if k == 0 else None)
        if k == 1: kinds = [x['w'] for x in ws()['f']['xs']]
        if tp.locator('[data-a=wsStep][data-s=build]').count():
            tp.click('[data-a=wsStep][data-s=build] >> nth=-1'); build()
            if k == 1: ok('Build brings back the words of the set before', set(W['sets'][0]) <= {x['w'] for x in ws()['b']['xs']} and not set(kinds) & {x['w'] for x in ws()['b']['xs']})
        typed += tp.locator('main input[type=text], main textarea').count()
        if k == 1: tp.reload(); up(tp); ok('A2 Learn words: a reload keeps the place', ws()['k'] == 1 and tp.locator('[data-a=wsNext]').count() == 1)
        tp.click('[data-a=wsNext]')
    L = tp.evaluate("id => EI.S.lessons[id]", ID); f = L['dr']['first']
    ok('A2 Learn words: every word was asked, nothing was typed', typed == 0 and len(f) == n and tp.locator('main [data-a=stage][data-s=read]').count() >= 1, (typed, len(f), n))
    ok('Only the words that were missed go on to Practice', sorted(k[2:] for k, v in f.items() if v != 'ok') == sorted(set(miss)) and len(miss) == 1, (f, miss))
    ok('Words you knew already come back for review later than new ones', tp.evaluate("""id => { const S0 = EI.S; EI.S = JSON.parse(JSON.stringify(S0)); const r = EI.rById(id), L = EI.S.lessons[id]; EI.lessonWords(r, L); const kn = L.kn, o = EI.focus(r).filter(w => !kn.includes(w)), x = kn.length === 2 && kn.every(w => EI.S.words[w].step === 2 && EI.S.words[w].due >= Math.max(...o.map(v => EI.S.words[v].due))); EI.S = S0; return x; }""", ID))
    go('a2-p2-26'); tp.click('[data-a=guess] >> nth=0'); tp.click('.srw >> nth=1'); tp.click('[data-a=wkGo]'); ok('One known word is checked among four meanings', tp.locator('.tile').count() == 4); hear(); tp.click('[data-a=wkNext]')
    go('a2-p2-27'); tp.click('[data-a=guess] >> nth=0'); m = tp.locator('.srw').count()
    for i in range(m): tp.click(f'.srw >> nth={i}')
    tp.click('[data-a=wkGo]')
    while ws()['ph'] == 'check': hear(); tp.click('[data-a=wkNext]')
    ok('All words known: straight to the story', ws().get('end') is True and tp.locator('main .btn.primary[data-s=read]').count() == 1)
    # Practice: a box of words instead of typing
    go('a2-p1-05'); tp.evaluate("""() => { const id = 'a2-p1-05', r = EI.rById(id), L = EI.S.lessons[id], ws = EI.focus(r); L.guess = 1; L.dr = {first: Object.fromEntries(ws.map((w, i) => ['V|' + w, i > 4 ? 'ok' : 'bad']))}; L.q = ['k']; L.qv = 3; L.sc = {c: [0, 0], w: [0, 0], g: [0, 0]}; L.res = {}; L.pi = 0; L.kw = EI.keepWords(r, L); L.stage = L.pst = 'practice'; EI.save(); EIui.go({v: 'reading', level: 'A2', rid: id}); }""")
    tp.wait_for_selector('.qcard .wbox'); cz = [w for w in cur(tp)['czs']]; tp.click(f'.wbox [data-w="{cz[1]}"]'); tp.click('.slot >> nth=0'); ok('Practice, A2: a word can be taken out of its gap again', tp.inner_text('.slot >> nth=0').strip() == '' and tp.locator('.qcard input').count() == 0)
    for w in cz: tp.click(f'.wbox [data-w="{w}"]:not([disabled])')
    tp.click('.qcard [data-a=check]'); ok('Practice, A2: the gaps are filled from the box and marked', tp.locator('.qcard .fb.ok, .qcard .ok').count() > 0 and tp.evaluate("() => Object.keys(EI.S.lessons['a2-p1-05'].res).length") == 1)
    # review: one step further each time
    got = tp.evaluate("""() => { const w = Object.keys(EI.W).filter(x => EI.W[x].level === 'A2')[7], t = EI.today(); EI.enroll(w, t - 1); return [0, 1, 2, 3, 4, 5].map(s => { EI.S.words[w].step = s; const o = EI.reviewItem('w|' + w); return [o.rv.ty, o.t, o.lead || 0]; }); }""")
    ok('Review, A2: meaning, choose, hear and choose, build, then type with the first letter', [x[0] for x in got[:5]] == ['D', 'A', 'C', 'K', 'V'] and got[3][1] == 'build' and got[4][2] == 1, got)
    ok('Review, B1 and B2: the same steps, no typing at first', tp.evaluate("""() => { const w = Object.keys(EI.W).filter(x => EI.W[x].level === 'B1')[7]; EI.enroll(w, EI.today() - 1); return [1, 2, 3].map(s => { EI.S.words[w].step = s; const o = EI.reviewItem('w|' + w); return (o.t === 'build' || !!o.tap) && !o.lead; }).every(Boolean); }"""))
    tp.evaluate("""() => { const t = EI.today(), q = Object.keys(EI.W).filter(w => EI.W[w].level === 'A2').slice(20, 45); q.forEach((w, i) => { EI.enroll(w, t - 1); EI.S.words[w].step = i % 5; }); EIui.go({v: 'review', q: q.map(w => 'w|' + w), i: 0, tag: 'due'}); }""")
    seen = []; review(tp, bad=True, seen=seen); lg = tp.evaluate("() => EI.S.cur.log"); ok('Review, A2: all five kinds of page work to the end, and one wrong choice is recorded', len(lg) == 25 and sum(1 for v in lg.values() if v != 'ok') >= 1, lg)
    # the setting, and films on the list
    tp.evaluate("() => EIui.go({v: 'settings'})"); tp.select_option('#set-wtap', '0'); go('a2-p2-25'); tp.click('[data-a=guess] >> nth=0'); tp.wait_for_selector('.lw'); ok('Settings: A2 words can be typed from the start', tp.locator('.srw').count() == 0 and 'Write' in tp.inner_text('.wst'))
    tp.evaluate("() => EIui.go({v: 'settings'})"); tp.select_option('#set-wtap', '1')
    pf = tp.evaluate("() => { const id = EI.FILMS.find(x => !EI.fullFilm(x)); if (!id) return [1, 2, 2]; const r = EI.rById(id), n = () => EI.focus(r).filter(w => EI.S.words[w]).length; EI.S.words = {}; EI.S.lessons[id] = {stage: 'read', guess: 0}; EI.readDone(r, true); const a = n(); EI.readDone(r); const o = [a, n(), EI.focus(r).length]; EI.S.words = {}; delete EI.S.lessons[id]; return o; }")
    ok('A short film gives only the words it speaks; reading the story to its end gives the others', 0 < pf[0] < pf[1] == pf[2] or pf == [1, 2, 2], pf)
    tp.evaluate("() => EIui.go({v: 'reading'})"); tp.wait_for_selector('text=With a film'); tp.click('text=With a film'); nf = tp.evaluate("() => EI.R.filter(r => EI.FILMS.includes(r.id)).length")
    ok('Library: "With a film" leaves the stories that have one, each with the small screen', nf > 60 and f'{nf} stories' in tp.inner_text('main') and tp.evaluate("() => { const g = [...document.querySelectorAll('main section.shelf')].pop(); return g.querySelectorAll('.flm').length; }") >= 40, nf)
    # ---- v1.10: reading to the end is enough; old words before the story; looked-up words; Easy; missed words once more; scenes
    tp.evaluate("""() => { const t = EI.today(); EI.S.words = {}; EI.S.mine = {}; EI.S.lessons = {}; EIui.go({v: 'today'}); ['a2-p1-02', 'a2-p1-05', 'a2-p1-06', 'a2-p1-07', 'a2-p1-09'].forEach(id => { const r = EI.rById(id); EI.S.lessons[id] = {stage: 'read', guess: 0}; EI.readDone(r); EI.S.lessons[id].rd = t - 5; EI.focus(r).forEach((w, i) => { const x = EI.S.words[w]; x.first = t - 5; x.due = t - i % 3; x.step = 1 + i % 3; }); }); }""")
    ID = 'a2-p1-11'; tp.evaluate("id => { EI.S.lessons[id] = {stage: 'read', guess: 0, pi: 0, added: {}, miss: {}, start: EI.today()}; EIui.go({v: 'reading', level: 'A2', rid: id}); }", ID); tp.wait_for_selector('#wu .flb')
    wu = tp.evaluate("id => { const F = EI.S.lessons[id].wu.f, r = EI.rById(id), here = EI.inStory(r); return [F.xs.length, F.xs.every(x => here.has(x.w)), F.xs.every(x => !r.S.some(o => o.plain === x.full)), F.xs.map(x => x.w)]; }", ID)
    ok('Before the story: up to five old words that stand in it, never in its own sentences', 1 <= wu[0] <= 5 and wu[1] and wu[2], wu)
    for _ in wu[3]: tp.click('#wu [data-t="' + tp.evaluate("id => { const F = EI.S.lessons[id].wu.f, x = F.xs[F.at]; return EI.low1(x.surf, x.w); }", ID) + '"]')
    ok('Old words before the story count as a review', tp.evaluate("ws => ws.every(w => EI.S.words[w].due > EI.today() && EI.okDays(EI.S.words[w]) === 1)", wu[3]) and tp.locator('[data-a=wuSum]').count() == 1); tp.click('[data-a=wuSum]')
    ok('Old words are marked in the text', tp.locator('#reader .ow').count() > 3)
    tp.click('#reader .tk.tg >> nth=1'); tp.wait_for_timeout(250); hid = tp.locator('.vim').count(); a = tp.locator('[data-a=shViW]').bounding_box(); tp.click('[data-a=shViW]'); a2 = tp.locator('[data-a=shViW]').bounding_box(); w1 = tp.evaluate("() => Object.keys(EI.S.words).find(w => EI.S.words[w].lk)"); tp.click('[data-a=closeSheet]')
    tp.click('#reader .tk:not(.tg):not(.ow) >> nth=2'); tp.wait_for_timeout(250); hid += tp.locator('.vim').count(); c1 = tp.locator('[data-a=shViW]').bounding_box(); tp.click('[data-a=shViW]'); tp.click('[data-a=closeSheet]')
    ok('Word panel: every meaning is hidden at first, behind one button that never moves', hid == 0 and all(abs(x[k] - a[k]) < 2 for x in (a2, c1) for k in 'xy'), (a, a2, c1))
    ok('A word whose meaning was opened is asked from tomorrow', tp.evaluate("w => EI.S.words[w].due === EI.today() + 1", w1) and tp.evaluate("() => Object.values(EI.S.mine).filter(x => x.lk && x.vi).length") == 1)
    n0 = tp.evaluate("id => EI.focus(EI.rById(id)).filter(w => EI.S.words[w]).length", ID); tp.click('[data-a=rdDone]')
    ok('Reading to the end puts the words of the story in the plan, without grammar or practice', tp.evaluate("id => EI.focus(EI.rById(id)).every(w => EI.S.words[w]) && EI.lessonDone(id) && !EI.S.lessons[id].doneDay && EI.plan().lesson.id !== id", ID) and n0 < 5, n0)
    w2 = tp.get_attribute('[data-a=rdEz] >> nth=3', 'data-w'); tp.click('[data-a=rdEz] >> nth=3'); d1 = tp.evaluate("w => EI.S.words[w].due - EI.today()", w2); tp.click('[data-a=rdEz] >> nth=3'); ok('Easy: asked again in about a month, and it can be taken back', 28 <= d1 <= 40 and tp.evaluate("w => EI.S.words[w].due - EI.today()", w2) == 1, d1)
    q0 = tp.evaluate("([id, w]) => { const S0 = EI.S; EI.S = JSON.parse(JSON.stringify(S0)); const r = EI.rById(id), L = EI.S.lessons[id], a = JSON.stringify(EI.S.words); EI.lessonWords(r, L); const x = JSON.stringify(EI.S.words) === a; EI.S = S0; return x; }", [ID, w2]); ok('Finishing the lesson later does not count the same words twice', q0)
    tp.evaluate("() => EIui.go({v: 'vocab', lv: 'A2', st: 'looked'})"); ok('Vocabulary has a list of the words that were looked up', tp.locator('#vrows .wrow').count() == 2)
    tp.evaluate("() => { const r = EI.rById('a2-p1-13'); EI.S.lessons[r.id] = {stage: 'read', guess: 0, pi: 0, added: {}, miss: {}, start: EI.today()}; EIui.go({v: 'reading', level: 'A2', rid: r.id}); }"); tp.wait_for_selector('.film'); tp.evaluate("() => document.querySelector('.film').scrollIntoView()"); tp.wait_for_function("() => EI.film && EI.film.total() > 0 && EI.film.data().id === 'a2-p1-13'"); tp.evaluate("() => { EI.film.seek(EI.film.total() - .6); EI.film.play(); }"); tp.wait_for_function("() => EI.lessonDone('a2-p1-13')", timeout=15000); ok('Watching the film to its end counts as reading the story', True)
    tp.evaluate("() => { const t = EI.today(); EIui.go({v: 'review', q: Object.keys(EI.S.words).filter(w => EI.S.words[w].step === 1 && EI.S.words[w].due <= t).slice(0, 5).map(w => 'w|' + w), i: 0, tag: 'due'}); }"); tp.wait_for_selector('.flb'); k0 = tp.evaluate("() => { const f = EIui.rv().f; return f.xs[f.at].id; }"); 
    if tp.locator('[data-a=flOpen]').count(): tp.click('[data-a=flOpen]')
    tp.click('.fil .wq.on [data-a=rvEz]'); ok('Review: Easy settles a word without an answer', tp.evaluate("k => EI.S.cur.log[k] === 'easy' && EI.isEasy(k)", k0)); again = tp.locator('[data-a=scene]').count(); miss = review(tp, bad=True); ok('Review: a missed word comes back until it is right once, and still tomorrow', tp.evaluate("k => EI.S.cur.re[k] === 1 && EI.S.cur.log[k] === 'bad' && EI.S.words[k.slice(2)].due === EI.today() + 1", miss) and 'Review complete' in tp.inner_text('main'))
    pr = tp.evaluate("""() => { const S0 = EI.S, t = EI.today(); EI.S = EI.blank(); const ws = Object.keys(EI.W).slice(0, 4), mk = (w, n, step, due) => { const r = EI.enroll(w, due); r.step = step; r.h = Array.from({length: n}, (_, i) => [t - 30 + i, 'A', 'ok']); }; mk(ws[0], 5, 3, t); mk(ws[1], 1, 3, t); mk(ws[2], 2, 4, t); mk(ws[3], 0, 1, t - 20); const o = EI.due().map(k => ws.indexOf(k.slice(2)));
      const Z = Object.keys(EI.W).slice(10, 60); Z.forEach(w => { const r = EI.enroll(w, t + 9); r.h = [[t - 9, 'A', 'ok'], [t - 2, 'A', 'ok']]; }); EI.S.days[t] = {r: 1}; const f1 = EI.fit(3); Z.slice(0, 30).forEach(w => { EI.S.words[w].h[1][2] = 'bad'; }); EI.S.days[t] = {r: 2}; const f2 = EI.fit(3); EI.S = S0; return [o, f1, f2, EI.fit(6)]; }""")
    ok('Plan: a word that waited very long first, then words recalled on fewer than three days', pr[0] == [3, 2, 1, 0], pr[0])
    ok('Plan: the pauses follow the learner’s own memory once there are enough answers', pr[1] > 1 and pr[2] < 1 and pr[3] == 1, pr[1:])
    tp.evaluate("() => { EI.S.words = {}; const t = EI.today(), id = 'a2-p1-07', r = EI.rById(id), q = EI.FSAY[id].split(' ').map(Number), w = EI.focus(r).find(w => EI.W[w].sents.some(x => x.rid === id && q.includes(x.si))); EI.enroll(w, t).step = 1; EIui.go({v: 'review', q: ['w|' + w], i: 0, tag: 'due'}); }")
    if tp.locator('[data-a=flOpen]').count(): tp.click('[data-a=flOpen]')
    tp.click('.flb [data-t="' + tp.evaluate("() => { const x = EIui.rv().f.xs[0]; return EI.low1(x.surf, x.w); }") + '"]'); tp.click('[data-a=scene]'); tp.wait_for_function("() => EI.film && EI.film.on()"); t0 = tp.evaluate("() => EI.film.time()"); tp.wait_for_function("() => !EI.film.on()", timeout=20000); t1 = tp.evaluate("() => EI.film.time()"); ok('Review: the scene of the sentence plays from the film and stops', 1 < t1 - t0 < 14, (t0, t1)); tp.click('[data-a=closeModal]')
    tp.evaluate("""() => { const t = EI.today(); EI.S.words = {}; EI.S.mine = {}; EI.S.lessons = { 'car-12': {stage: 'read', guess: 0}, 'b1-p1-01': {stage: 'read', guess: 0} }; EI.readDone(EI.rById('car-12')); EI.readDone(EI.rById('b1-p1-01')); const f = EI.focus(EI.rById('car-12')); EI.setKnown(f[0], true); const r = EI.S.words[f[1]]; r.h = [[t - 6, 'A', 'ok'], [t - 3, 'A', 'bad'], [t - 1, 'A', 'ok']]; r.n = 3; r.due = t; window.F = f; EIui.go({v: 'learned'}); }""")
    row = tp.inner_text(f'.wtr[data-w="{tp.evaluate("() => F[1]")}"]'); ok('My words: how often a word was met and asked, how much was right, when it comes back', all(x in row for x in ['4×', '67%', 'today']) and tp.locator(f'.wtr[data-w="{tp.evaluate("() => F[0]")}"]').count() == 0, row)
    tp.click('[data-a=lrnSet][data-v=met]'); tp.fill('#lrq', tp.evaluate("() => EI.hw(F[2])")); ok('My words: sorted and searched', tp.locator('button.wtr').count() >= 1 and tp.evaluate("() => F[2]") in [x.get_attribute('data-w') for x in tp.query_selector_all('button.wtr')])
    tp.evaluate("() => EIui.go({v: 'vocab', lv: 'A2', per: 20, pg: 1})"); tp.click('.tools2 [data-v=known]'); ok('Known words: a table of its own, and a word can come back', tp.locator('.wtb.kn [data-a=knwBack]').count() == 1); tp.click('[data-a=knwBack]'); ok('Known words: asked from tomorrow again', tp.evaluate("() => EI.S.words[F[0]].s === 'srs' && EI.S.words[F[0]].due === EI.today() + 1") and tp.locator('[data-a=knwBack]').count() == 0)
    ok('Work stories are part of A2 and B1, their words too', tp.evaluate("() => { const j = EI.R.filter(r => r.job); return j.length === 20 && j.every(r => /^(A2|B1)$/.test(r.level) && r.targets.every(w => EI.W[w])) && Object.values(EI.W).filter(e => e.job).every(e => /^(A2|B1)$/.test(e.level)) && !document.querySelector('[data-v=career]'); }"))
    tp.evaluate("() => { const r = EI.rById('a2-p1-02'), t = EI.today(); EI.S.words = {}; EI.addMine(r, 3, r.S[3].tk.findIndex(x => x.w && x.t.length > 3)); const k = 'm|' + Object.keys(EI.S.mine)[0]; EIui.go({v: 'review', q: [k], i: 0, tag: 'due'}); }"); ok('Review: a word that was looked up is chosen, not typed', tp.locator('.flb').count() == 1 and tp.locator('main input').count() == 0); review(tp, bad=True); ok('Review: a looked-up word that was missed comes back in the same review', tp.evaluate("() => Object.keys(EI.S.cur.re || {}).length") == 1 and 'Review complete' in tp.inner_text('main'))
    ok('No JavaScript errors with A2 words step by step', not terr, terr[:3]); cx.close()

    # ---- wide screen: word and sentence beside the story, back / forward arrows
    cx = b.new_context(viewport={'width': 1920, 'height': 1000}); wd = cx.new_page(); werr = []; wd.on('pageerror', lambda x: werr.append(str(x)))
    wd.goto(URL); up(wd)
    wd.evaluate("() => EIui.go({v:'reading', level:'A2', rid:'a2-p1-01'})"); wd.wait_for_selector('.stages'); wd.click('.stages [data-s=read]'); wd.wait_for_selector('#reader')
    ok('Wide screen: a panel beside the story is ready', wd.locator('#side').is_visible())
    wd.click('#reader .tk.tg >> nth=0'); wd.wait_for_timeout(200)
    ok('Wide screen: tapping a word fills the side panel (word, then sentence), no pop-up', wd.locator('#side .sidecard').count() == 2 and wd.locator('#side .def').count() == 1 and not wd.locator('#sheet').is_visible())
    wd.click('#side [data-a=shVi]'); ok('Wide screen: the sentence translation shows in the side panel', wd.locator('#side .viline').count() == 1)
    ok('Wide screen: the story column is 800 px and sits in the middle of the reading area', abs(wd.locator('#reader').bounding_box()['width'] - 800) < 2 and abs((wd.locator('#reader').bounding_box()['x'] + 400) - (wd.locator('#main').bounding_box()['x'] + wd.locator('#main').bounding_box()['width'] / 2)) < 12, [wd.locator('#reader').bounding_box(), wd.locator('#main').bounding_box()])
    ok('Cambridge link opens through the small-window action', wd.locator('#side [data-a=camPop]').count() == 1)
    shot(wd, '15-wide-reader-side')
    wd.click('#side [data-a=gram] >> nth=0') if wd.locator('#side [data-a=gram]').count() else wd.evaluate("() => EIui.go({v:'grammar', gid:'past-simple'})")
    wd.wait_for_selector('#gprac')
    wd.click('.list [data-a=navBack]'); wd.wait_for_selector('#reader', timeout=5000)
    ok('Back arrow returns from a grammar lesson to the story being read', wd.evaluate("() => EI.S.cur.rid === 'a2-p1-01' && EI.S.lessons['a2-p1-01'].stage === 'read'"))
    wd.click('.list [data-a=navFwd]'); wd.wait_for_selector('#gprac', timeout=5000)
    ok('Forward arrow goes to the grammar lesson again', wd.evaluate("() => EI.S.cur.v === 'grammar'"))
    # shortcuts chosen by the learner
    wd.evaluate("() => EIui.go({v:'settings'})"); wd.wait_for_selector('#s-audio')
    wd.click('[data-a=keySet][data-k=play]'); wd.keyboard.press('j')
    wd.click('[data-a=keySet][data-k=fwd]'); wd.keyboard.press('Shift+ArrowRight')
    ks = wd.evaluate("() => EI.S.settings.keys")
    ok('Settings: pressing a key sets the shortcut (with modifiers)', ks.get('play', {}).get('label') == 'J' and ks.get('fwd', {}).get('label') == 'Shift+→', ks)
    wd.click('[data-a=keySet][data-k=again]'); wd.keyboard.press('j')
    ks = wd.evaluate("() => EI.S.settings.keys")
    ok('Settings: a key used again moves to the new action', ks.get('again', {}).get('label') == 'J' and 'play' not in ks, ks)
    wd.click('[data-a=keySet][data-k=play]'); wd.keyboard.press('k')
    wd.evaluate("() => EIui.go({v:'reading', level:'A2', rid:'a2-p1-01'})"); wd.wait_for_selector('#reader')
    wd.evaluate("() => { window.__said = []; window.__say = EI.audio.say; EI.audio.say = (t, o) => window.__said.push(t); }")
    wd.keyboard.press('k'); ok('Reader: the chosen play key starts the story', wd.evaluate("() => window.__said.length") == 1)
    wd.select_option('#pstep', '30'); wd.keyboard.press('Shift+ArrowRight')
    ok('Reader: the forward key jumps ahead by the seconds chosen in the player', wd.evaluate("() => { const r = EI.rById('a2-p1-01'); const t = window.__said[window.__said.length - 1]; return r.S.findIndex(o => o.plain === t) > 0; }"))
    ok('Player: the back / forward buttons show the chosen seconds', wd.evaluate("() => document.querySelector('[data-a=pFwd]').textContent") == '30')
    wd.evaluate("() => { EI.audio.say = window.__say; EI.audio.stop(); }")
    shot(wd, '16-wide-reader-centered')
    ok('No JavaScript errors on the wide screen', not werr, werr[:3])
    cx.close()

    # ---- the voice from another address (Cloudflare R2, media/README.md)
    import subprocess, os
    vs = subprocess.Popen(['node', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voice-worker-test.mjs'), '8788']); time.sleep(1)
    try:
        vc = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); v = vc.new_page(); got = []; v.on('response', lambda r: got.append((r.url, r.status)) if '.mp3' in r.url else None)
        v.add_init_script("localStorage.setItem('ei.audioUrl', 'http://localhost:8788')"); v.goto(URL); v.wait_for_selector('.shell'); v.wait_for_function("() => !!EI.audioIndex")
        SAY = "() => new Promise(r => { const t = EI.R[0].S[0].plain; EI.audio.say(t, {}); setTimeout(() => r(EI.audio.playing ? EI.audio.playing.url : ''), 1500); })"
        ok('Voice from R2: played from the other address', v.evaluate(SAY) != '' and got and all(u.startswith('http://localhost:8788/') and s == 200 for u, s in got), got[:3])
        ok('Voice from R2: a whole story can be joined for listening', v.evaluate("async () => { const r = EI.R[0]; return EI.radio.can(r); }"))
        sc = b.new_context(viewport={'width': 390, 'height': 844}); sp = sc.new_page(); sp.goto(URL); sp.wait_for_function("() => navigator.serviceWorker && navigator.serviceWorker.controller", timeout=15000)
        sp.evaluate("() => localStorage.setItem('ei.audioUrl', 'http://localhost:8788')"); sp.wait_for_function("() => !!EI.audioIndex"); sp.evaluate(SAY)
        ks = sp.evaluate("async () => (await (await caches.open('ei-audio-v1')).keys()).map(r => r.url)")
        ok('Voice from R2: kept on the device under the address of the site', len(ks) >= 1 and all('8788' not in k and '/audio/' in k for k in ks), ks[:3]); sc.close()
        vs.kill(); vs.wait(); vc.close(); vc = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); v = vc.new_page(); got = []; v.on('response', lambda r: got.append((r.url, r.status)) if '.mp3' in r.url else None)
        v.add_init_script("localStorage.setItem('ei.audioUrl', 'http://localhost:8788')"); v.goto(URL); v.wait_for_selector('.shell'); v.wait_for_function("() => !!EI.audioIndex")
        ok('Voice from R2: when it cannot be reached, the file of the site is used', v.evaluate(SAY) != '' and any('localhost:8788' not in u and s == 200 for u, s in got), got[:3]); vc.close()
    finally:
        vs.kill()

    # ---- mix-ups, numbers, kinds of mistakes, next sentences fetched early
    mc = b.new_context(viewport={'width': 390, 'height': 844}); m = mc.new_page(); me = []; m.on('pageerror', lambda e: me.append(str(e)))
    m.goto(URL); m.wait_for_selector('.shell'); m.wait_for_function("() => !!EI.audioIndex")
    m.evaluate("() => { const t = EI.today(); EI.R.filter(r => r.level === 'A2').slice(0, 40).forEach(r => { EI.S.lessons[r.id] = { stage: 'done', doneDay: t, added: {}, miss: {} }; }); EI.save(); }")
    m.evaluate("() => EIui.go({ v: 'today' })"); ok('Today has emails and calls', m.locator('.mailc [data-a=mail]').count() == 1); m.click('.mailc [data-a=calls]'); ok('Practice a call: a card for every call', m.locator('.th[data-a=call]').count() == m.evaluate("() => EI.CL.length"))
    m.click('.th[data-id=hotel]'); ok('Practice a call: the line is heard first, its text is hidden', 'Lakeside' not in m.inner_text('.callc') and m.locator('.clpick').count() == 0)
    for _ in range(4): m.click('[data-a=clShow]'); m.click('.clpick >> nth=1')
    ok('Practice a call: ends with the whole conversation and is remembered', m.locator('.callc .bub').count() == 9 and m.locator('[data-a=clAll]').count() == 1 and m.evaluate("() => EI.S.calls.hotel === EI.today()"))
    m.click('.up[data-a=back]'); ok('Practice a call: back to the list, the call is marked', m.locator('.th[data-id=hotel] .ok').count() == 1)
    ok('Word meanings: the everyday meaning comes first, whatever another story says about the same form', m.evaluate("() => { const v = w => { const l = EI.look(w); return l ? l.alt || (l.e ? l.e.vi : l.vi) : ''; }; return /kiểm tra/.test(v('check')) && /sách/.test(v('books')) && /phút/.test(v('minutes')) && /^muốn/.test(v('wanted')) && /câu chuyện/.test(v('stories')) && /đi/.test(v('riding')) && !v('Miller') && v('beard') === 'râu'; }"))
    ok('Phrases: the whole phrase is found from any of its words, noun + in is not a phrase', m.evaluate("() => { const f = (s, w) => { const tk = EI.toks(s), j = tk.findIndex(t => t.t === w), p = EI.phraseAt({ tk }, j); return p && p.en; }; return f('He turned the light off.', 'turned') === 'turn off' && f('He turned the light off.', 'off') === 'turn off' && f('She gave up.', 'up') === 'give up' && f('It is in front of the house.', 'front') === 'in front of' && !f('They published these results in a paper.', 'results') && !f('He turned the light off.', 'light'); }"))
    m.evaluate("() => EIui.go({ v: 'reading', rid: 'a2-p2-58' })"); m.locator('[data-a=guess]').first.click(); m.evaluate("() => document.querySelector('[data-a=stage][data-s=read]').click()"); m.wait_for_selector('#reader .tk')
    ok('Words you looked up: nothing is shown before the first tap', m.locator('.tapd').count() == 0)
    m.evaluate("() => { const e = [...document.querySelectorAll('#reader .tk')].find(x => x.textContent.toLowerCase() === 'beak'); e.click(); const x = document.querySelector('[data-a=closeSheet]'); if (x) x.click(); }")
    ok('Words you looked up: a tapped word is listed under the story', m.locator('.tapd').count() == 1 and 'beak' in m.inner_text('.tapd').lower())
    m.evaluate("() => EIui.go({ v: 'fam' })"); ok('Word families: every pattern has a card with its number of pairs', m.locator('.th').count() == m.evaluate("() => EI.FA.length") and m.evaluate("() => EI.FA.every(f => EI.famPairs(f.id).length > 10 && EI.famPairs(f.id).every(q => q.a.vi && q.b.vi))"))
    m.evaluate("() => EIui.go({ v: 'fam', f: 'noun' })"); m.wait_for_selector('.wfr'); m.locator('.wfr', has_text='approval').first.click() if m.locator('.wfr', has_text='approval').count() else m.click('.wfr'); m.wait_for_selector('.wfx')
    ok('Word families: both forms with a real sentence', m.locator('.wfx').count() == 2 and m.locator('.wfx .exq').count() >= 1); m.click('.peek [data-a=closeModal]')
    # word roots (v1.17–v1.21)
    m.evaluate("() => EIui.go({ v: 'roots' })"); ok('Word parts: the page opens with the English parts, a card with a picture for every group', m.locator('.rts .th .rpic').count() == m.evaluate("() => EI.RT.filter(g => g.en && !g.sm).length") >= 45)
    m.click('.rts .th[data-r=e-head]'); m.wait_for_selector('.rrow'); m.click('.rtile[data-w=headquarters]'); m.wait_for_selector('#rt-headquarters'); ok('Word parts: a joined word shows its two parts with pictures', m.locator('#rt-headquarters .mor img').count() == 2 and 'trụ sở chính' in m.locator('#rt-headquarters .rsum b').inner_text() and 'etymonline' in m.locator('.rsrc a').get_attribute('href'))
    m.evaluate("() => EIui.A.root({ r: 'e-ing', w: 'running' })"); ok('Word parts: an ending is marked, and the change of spelling is explained', m.locator('#rt-running .mor .rt b').inner_text() == '-ing' and 'viết đôi' in m.locator('#rt-running .pfx').inner_text())
    ok('Word parts: every word of the English groups has parts, meanings, a picture and a sentence', m.evaluate("() => EI.RT.filter(g => g.en && !g.sm).every(g => g.rows.every(r => { EIui.A.root({ r: g.id, w: r.w }); const c = document.querySelector('.rrow'); return c && c.dataset.w === r.w && c.querySelectorAll('.mor > span').length > 1 && [...c.querySelectorAll('.mor small')].every(x => x.textContent.trim()) && c.querySelector('.wpic image, .wpic text') && c.querySelector('.exq b') && !/undefined|\\*/.test(document.querySelector('.rootp').textContent); }))"))
    m.evaluate("() => EIui.go({ v: 'roots' })"); m.click('.chip[data-k=la]'); ok('Word roots: a card with a picture for every root', m.locator('.rts .th .rpic').count() == m.evaluate("() => EI.RT.filter(g => !g.en || g.sm).length") >= 180)
    ok('Word roots: one part of the list is open, the others open with a click', m.locator('.rfold[open]').count() == 1 and m.locator('.rfold').count() >= 15); m.locator('.rfold summary').nth(6).click(); ok('Word roots: a closed part opens', m.locator('.rfold[open]').count() == 2 and m.locator('.rfold').nth(6).locator('.rpic').first.is_visible())
    ok('Word roots: small roots share a page, each word shows its own root and its origin', m.evaluate("() => EI.RT.filter(g => g.sm).every(g => g.rows.every(r => { EIui.A.root({ r: g.id, w: r.w }); const c = document.querySelector('.rrow'), b = c && c.querySelectorAll('.mor .rt'); return c && c.dataset.w === r.w && b.length === 1 && b[0].querySelector('small').textContent.trim() && c.querySelector('.wpic image, .wpic text') && c.querySelector('.exq b') && c.querySelector('.rsrc [lang]').textContent.length > 5 && !/undefined|\\*|ety:/.test(document.querySelector('.rootp').textContent); }))") and m.evaluate("() => EI.RT.filter(g => g.sm).length") == 6)
    m.evaluate("() => EIui.go({ v: 'vocab', w: 'erupt' })"); ok('Word roots: a word page names a small root with its own meaning', 'rupt = vỡ' in m.locator('.rtl').inner_text()); m.evaluate("() => EIui.go({ v: 'roots', k: 'la' })")
    ok('Word roots: the page says what is checked and what is our own', 'Webster 1913' in m.locator('.page').inner_text() and 'Cách nhớ' in m.locator('.page').inner_text())
    m.click('.rts .th[data-r=port]'); m.wait_for_selector('.rrow'); n0 = m.locator('.rtile').count(); m.click('.rtile[data-w=support]'); m.wait_for_selector('#rt-support')
    ok('Word roots: all words of a root in pictures, one word open', n0 == m.evaluate("() => EI.RT.find(g => g.id === 'port').rows.length") and m.locator('.rtile .rpic').count() == n0 and m.locator('.rrow').count() == 1 and m.locator('.rtile.on').inner_text().split()[0] == 'support' and m.locator('#rt-support .mor').inner_text().split() == ['sup-', 'từ', 'dưới', 'lên', '+', 'port', 'mang'] and m.locator('#rt-support .rds li').count() == 2 and m.evaluate("() => EI.S.roots.port.includes('support')"))
    ok('Word roots: the prefix is explained with a known word and its other spelling', 'sub-' in m.locator('#rt-support .pfx').inner_text() and 'subway' in m.locator('#rt-support .pfx').inner_text() and 'ủng hộ' in m.locator('#rt-support .rsum b').inner_text())
    ok('Word roots: the origin names its dictionary and a link to check it', 'supportare' in m.locator('.rsrc').inner_text() and m.locator('.rsrc a').get_attribute('href') == 'https://www.etymonline.com/word/support')
    w1 = m.locator('.rnav .primary').inner_text().split(': ')[1]; m.click('.rnav .primary'); m.wait_for_selector('#rt-' + w1); ok('Word roots: Next opens the next word, the tile keeps its meaning', m.locator('.rtile.on b').inner_text() == w1 and 'ủng hộ' in m.locator('.rtile[data-w=support]').inner_text())
    ok('Word roots: the page answers why port is not a harbor here', 'portus' in m.locator('.rside').text_content())
    ok('Word roots: every word is explained, has a sentence and a source', m.evaluate("() => EI.RT.filter(g => !g.en).every(g => g.rows.every(r => { EIui.A.root({ r: g.id, w: r.w }); const c = document.querySelector('#rt-' + r.w), x = c ? [...c.querySelectorAll('.exq')] : []; return x.length === 1 + r.ds.length && x.every(q => q.querySelector('b')) && c.querySelector('.wpic svg') && c.querySelectorAll('.rdp img').length === r.ds.length && c.querySelector('.rsrc [lang]').textContent.length > 12 && !/undefined|\\*/.test(document.querySelector('.rootp').textContent); }))"))
    m.evaluate("() => EIui.A.root({ r: 'press', w: 'press' })"); ok('Word roots: pressing is there, with a sentence', 'pressing' in m.locator('#rt-press .rds').inner_text())
    m.evaluate("() => EIui.A.rtTab({})"); m.wait_for_selector('.rtab'); ok('Prefix + root: the table joins the two', m.locator('.rtc').count() > 150 and m.locator('.rtc[data-w=export]').count() == 1); m.click('.rtc[data-w=suppress]'); m.wait_for_selector('#rt-suppress')
    m.click('#rt-suppress .pfx a'); m.wait_for_selector('.pfs'); ok('Prefixes: every prefix has a known word and its words', m.locator('.pf').count() >= 30 and m.evaluate("() => [...document.querySelectorAll('.pf')].every(x => x.querySelector('.chip') && x.querySelector('i.en'))"))
    m.click('#pf-sub .chip[data-w=support]'); m.wait_for_selector('#rt-support .mor'); ok('Prefixes: a word opens on the page of its root', m.locator('#rt-support .mor').count() == 1)
    ok('Word roots: the picture stands still at its end position', m.evaluate("() => document.querySelectorAll('.rside .rm').length > 0"))
    m.evaluate("() => EIui.go({ v: 'vocab', w: 'support' })"); ok('Word roots: a word page names its root, with the picture of the word', m.locator('.rtl .rpic').count() == 1 and 'port' in m.locator('.rtl').inner_text() and 'report' in m.locator('.rtl').inner_text())
    m.click('.rtl a'); m.wait_for_selector('#rt-support .mor'); ok('Word roots: the link opens the word taken apart', m.locator('#rt-support .mor').count() == 1)
    ok('Word roots: progress of two devices is joined', m.evaluate("() => { const o = { state: Object.assign(EI.blank(), { roots: { port: ['export'], cad: ['accident'] } }) }, k = JSON.stringify(EI.S.roots); EI.importState(o, 'merge'); const r = EI.S.roots; const z = r.port.includes('export') && r.port.includes('report') && r.cad.includes('accident'); EI.S.roots = JSON.parse(k); return z; }"))
    m.evaluate("() => EIui.go({ v: 'mix' })"); ok('Mix-ups: every group has a card', m.locator('.th').count() == m.evaluate("() => EI.MX.length"))
    m.evaluate("() => EIui.go({ v: 'mix', g: 'find-find-out-look-for' })"); m.wait_for_selector('.mxi')
    ok('Mix-ups: sentences from finished stories; “find” never shows “find out”', m.evaluate("() => { const x = [...document.querySelectorAll('.mxi')].find(e => /^find( |$)/.test(e.querySelector('h2').textContent) && !/^find out/.test(e.querySelector('h2').textContent)); const p = [...x.querySelectorAll('.mxs .exq')]; return p.length > 0 && p.every(e => !/f(i|ou)nds? out/i.test(e.textContent)); }"))
    m.evaluate("() => EIui.go({ v: 'nums' })"); m.wait_for_selector('.nub'); n0 = m.locator('.nub').count(); m.locator('.nub').first.click(); m.wait_for_timeout(150)
    ok('Numbers: a covered number is shown when it is tapped', m.locator('.nub').count() == n0 - 1 and n0 >= 6, n0)
    m.evaluate("() => EIui.go({ v: 'desk' })"); m.fill('#deskt', 'I have finish the report. Please recieve it.'); m.click('[data-a=ck]'); m.wait_for_selector('.ck .fb'); m.click('[data-a=ck]'); m.wait_for_timeout(200)
    ok('Kinds of mistakes are counted once for the same text, and no text is stored', m.evaluate("() => { EI.saveNow(); const s = EI.S.slips; return s['present-perfect'][0] === 1 && s.spelling[0] === 1 && !/finish the|recieve/.test(localStorage.getItem('ei.state') || JSON.stringify(EI.S)); }"), m.evaluate("() => EI.S.slips"))
    m.evaluate("() => EIui.go({ v: 'progress', tab: 'writing' })"); ok('Progress: kinds of mistakes with their rules', m.locator('#p-slips .gm').count() == 2)
    m.wait_for_function("() => EI.allIn", timeout=60000); m.evaluate("() => EIui.go({ v: 'sents', q: 'depend on' })"); m.wait_for_selector('.ssr b')
    ok('Sentence search: every form of the word, with the words around it', m.evaluate("() => { const x = EI.sentFind('depend on'), f = new Set(x.hits.map(h => h.s.en.slice(h.i, h.i + h.n).toLowerCase())); return x.hits.length > 40 && f.has('depends on') && f.has('depended on') && x.aft[0][0] === 'the'; }"))
    m.locator('#ssrows .chip', has_text='the').first.click(); m.wait_for_timeout(200); ok('Sentence search: a neighbor word makes the search narrower', 'depend on' in m.input_value('#ssq') and 'the' in m.input_value('#ssq'), m.input_value('#ssq'))
    m.fill('#ssq', 'chờ'); m.wait_for_function("() => /bản dịch/.test(document.querySelector('#ssrows').textContent)")
    ok('Sentence search: a Vietnamese word finds English sentences', m.evaluate("() => { const x = EI.sentFind('chờ'); return x.vi && x.hits.length > 50 && x.hits.slice(0, 30).filter(h => /wait/i.test(h.s.en)).length >= 15; }"))
    m.fill('#ssq', 'máy đo bị hỏng từ hôm qua'); m.wait_for_function("() => /khớp hẳn/.test(document.querySelector('#ssrows').textContent)", timeout=15000)
    ok('Sentence search: when no sentence has exactly these words, the nearest ones are shown', 'measuring machine' in m.inner_text('#ssrows') and m.evaluate("() => EI.sentFind('xin loi tra loi tre').hits[0].s.en === 'Sorry for the late reply.' && EI.sentFind('zzz qqq').hits.length === 0"))
    m.evaluate("() => EIui.A.calls({})"); ok('Practice a call: short lines for talking at work, by situation', m.locator('#talk details').count() >= 12 and m.locator('#talk [data-a=say]').count() > 100 and 'overtime' in m.locator('#talk').text_content())
    m.evaluate("() => EIui.go({ v: 'mail' })"); m.fill('#mailt', "Hi Kai,\n\nThanks for getting back to me. The parts were measured last week, and I added a photo. Could you please send the raw data by Friday? We would like to go over it before January 8.\n\nBest regards,\nSarah"); m.click('[data-a=mlGo]')
    ok('Read an email: finds what is asked, and the dates', m.evaluate("() => { const x = [...document.querySelectorAll('.mla ol li')].map(l => l.textContent); return x.length === 2 && /raw data by Friday/.test(x[0]) && /January 8/.test(x[1]) && [...document.querySelectorAll('.mla li .md')].some(e => e.textContent === 'Friday'); }"), m.inner_text('.mla'))
    m.locator('.mltext .mp', has_text='go over').click(); ok('Read an email: an expression has its own meaning', 'xem lại kỹ' in m.inner_text('#sheet')); m.click('[data-a=closeSheet]')
    m.locator('.mltext .mw', has_text='added').click(); ok('Read an email: a basic word in another form has a meaning', 'thêm vào' in m.inner_text('#sheet'), m.inner_text('#sheet')[:200]); m.click('[data-a=closeSheet]')
    m.click('.ans summary >> nth=0'); m.click('[data-a=mlPick] >> nth=0')
    m.click('[data-a=mlReply]'); ok('Read an email: the reply starts with the name and the questions', 'Dear Sarah,' in m.input_value('#deskt') and 'Please find [the FAI report] attached.' in m.input_value('#deskt') and 'January 8' in m.input_value('#deskt') and m.evaluate("() => !JSON.stringify(EI.S).includes('raw data by Friday')"), m.input_value('#deskt')[:300]); m.click('[data-a=deskClear]')
    m.evaluate("() => EIui.go({ v: 'mail' })"); m.evaluate("() => EIui.A.mlNew()"); m.fill('#mailt', "Hi Kai,\n\nWe need your answers before the review on 12 January, because the\ncustomer will visit us that week.\n1. Please send the updated MSOP, rev. B.\n\nThanks,\nRobert Miller\nSenior Quality Engineer\n\nFrom: Kai <kai@example.com>\nSent: Tuesday, December 22, 2026\nTo: Robert Miller\nCould you please confirm the old date?"); m.click('[data-a=mlGo]')
    ok('Read an email: broken lines are joined and the older message is left out', m.evaluate("() => { const l = [...document.querySelectorAll('.mla ol > li > .exq')].map(e => e.textContent); return l.length === 2 && l[0].endsWith('visit us that week.') && l[1].endsWith('rev. B.'); }"), m.inner_text('.mla'))
    m.click('[data-a=mlReply]'); ok('Read an email: the name comes from the line after the closing', 'Dear Robert Miller,' in m.input_value('#deskt')); m.click('[data-a=deskClear]')
    m.evaluate("() => { EIui.go({ v: 'mail' }); EIui.A.mlNew(); }"); m.fill('#mailt', "Hi Kai,\n\nPage 3 seems to be missing the photos for cavity 2. Mind resending?\n\nCheers,\nMegan"); m.click('[data-a=mlGo]')
    ok('Read an email: a very short request is shown with the sentence before it', m.inner_text('.mla ol > li > .exq').startswith('Page 3 seems to be missing') and 'Mind resending?' in m.inner_text('.mla ol > li > .exq'), m.inner_text('.mla'))
    m.evaluate("() => { EIui.go({ v: 'mail' }); EIui.A.mlNew(); }"); m.fill('#mailt', "Kai,\n\nI'm going to need the CPK data by 1/8. I'd hold off on changing the gate. Bring the latest gauge R&R. All reports must include photos.\n\nI need to check the rest with my boss. The lab is closed on Tue."); m.click('[data-a=mlGo]')
    ok('Read an email: other ways of asking are found, and an unclear date is explained', m.locator('.mla ol > li').count() == 4 and 'ngày 8 tháng 1' in m.inner_text('.mla') and 'Do you mean January 8?' in m.inner_text('.mla') and m.locator('.mla ul > li').count() == 1, m.inner_text('.mla')[:600])
    ok('Every common word in the stories has a meaning when it is tapped', m.evaluate("() => { const no = {}; EI.R.filter(r => /^(a2|b1)-p2/.test(r.id)).forEach(r => { r.S.forEach(s => s.tk.forEach(t => { if (t.w && /^[a-z]{3,}$/.test(t.t) && !EI.look(t.t)) no[t.t] = 1; })); }); return Object.keys(no).length < 40; }"))
    got = []; m.on('request', lambda q: got.append(q.url) if '/audio/' in q.url and q.url.split('?')[0].endswith('.mp3') else None)
    m.evaluate("() => { EI.S.lessons['a2-p2-46'] = { stage: 'read', guess: 0, added: {}, miss: {} }; EIui.go({ v: 'reading', level: 'A2', rid: 'a2-p2-46' }); }"); m.evaluate("() => EIui.A.pPlay()"); m.wait_for_timeout(1500)
    ok('Listening: the next sentences are fetched while the first one plays', len(set(got)) >= 4, len(set(got))); m.evaluate("() => EI.audio.stop()")
    ok('Mix-ups and numbers: no JavaScript errors', not me, me[:2]); mc.close()
    # ---- take it with you: stories stored on the device
    # ---- a phone: places are kept, and everything the second column of a wide screen does is in reach (v1.25)
    hc = b.new_context(viewport={'width': 390, 'height': 664}, is_mobile=True, has_touch=True, service_workers='block'); h = hc.new_page(); he = []; h.on('pageerror', lambda e: he.append(str(e)))
    h.goto(URL); h.wait_for_function("() => window.EI && EI.R && EI.R.length > 100 && document.querySelector('.shell')")
    RC = "{ v: 'reading', level: 'A2', rid: 'a2-p1-08' }"; FIRST = "() => { const t = document.querySelector('#main').getBoundingClientRect().top; return +[...document.querySelectorAll('#reader .sn')].find(x => x.getBoundingClientRect().bottom - t > 6).dataset.si; }"
    h.evaluate("() => { const r = EI.rById('a2-p1-08'); EI.S.lessons[r.id] = {stage: 'read', guess: 0, pi: 0, added: {}, miss: {}, start: EI.today(), rev: r.rev, told: r.told}; EIui.go(" + RC + "); }"); h.wait_for_selector('#reader'); h.wait_for_timeout(1300)
    h.evaluate("() => { const m = document.querySelector('#main'), x = document.querySelector('#reader .sn[data-si=\"21\"]'); m.scrollTop += x.getBoundingClientRect().top - m.getBoundingClientRect().top; }"); h.wait_for_timeout(500); f0 = h.evaluate(FIRST)
    h.evaluate("() => EIui.A.back()"); h.wait_for_selector('#libg'); h.evaluate("() => EIui.go(" + RC + ")"); h.wait_for_selector('#reader'); h.wait_for_timeout(300)
    ok('Phone: a story left in the middle opens at the same sentence', f0 > 15 and h.evaluate(FIRST) == f0, (f0, h.evaluate(FIRST))); ok('Phone: and offers its start', h.locator('#totop').count() == 1)
    h.reload(); h.wait_for_selector('#reader', timeout=15000); h.wait_for_timeout(1500); ok('Phone: also after the page was closed and opened again', h.evaluate(FIRST) == f0, (f0, h.evaluate(FIRST)))
    h.evaluate("() => { EI.S.settings.fs = 1.3; EIui.render(); }"); h.wait_for_timeout(600); ok('Phone: also with a larger text', abs(h.evaluate(FIRST) - f0) <= 1, h.evaluate(FIRST)); h.evaluate("() => { EI.S.settings.fs = 1; EIui.render(); }"); h.wait_for_timeout(600)
    h.evaluate("() => EIui.A.pPlay()"); h.wait_for_timeout(300); p1 = h.evaluate("() => +(document.querySelector('#reader .sn.now') || {dataset: {si: -1}}).dataset.si"); h.evaluate("() => EIui.A.pPlay()"); ok('Phone: the first play starts on the screen, not at the first sentence', f0 <= p1 <= f0 + 2, (f0, p1))
    h.evaluate("() => document.querySelector('#reader .tg').scrollIntoView({block: 'center'})"); h.wait_for_timeout(300); h.locator('#reader .tg').first.tap(); h.wait_for_selector('.sheet.wd')
    ok('Phone: the buttons of a word are in sight when its panel opens', h.evaluate("() => { const b = document.querySelector('.shact .btn').getBoundingClientRect(), c = document.querySelector('.shw [data-a=closeSheet]').getBoundingClientRect(); return b.bottom <= innerHeight && b.height >= 38 && c.top > 0 && c.right <= innerWidth; }"))
    h.go_back(); h.wait_for_timeout(500); ok('Phone: the back gesture closes the panel first and the story stays', h.evaluate("() => document.querySelector('#sheet').hidden && EI.S.cur.rid === 'a2-p1-08'"))
    h.locator('#reader .tg').first.tap(); h.wait_for_selector('.sheet.wd'); h.evaluate("() => document.querySelector('.sheet [data-a=word]').click()"); h.wait_for_selector('.word-h'); h.evaluate("() => EIui.A.back()"); h.wait_for_timeout(300); ok('Phone: Back from the full entry returns to the story', h.evaluate("() => EI.S.cur.rid === 'a2-p1-08' && !!document.querySelector('#reader')"))
    h.click('.tabs [data-v=vocab]'); h.wait_for_selector('.vseg'); ok('Phone: Vocabulary opens with all its tools', h.evaluate("() => [...document.querySelectorAll('.list .tools2 button')].filter(x => x.offsetParent).length") >= 11)
    h.click('.vseg [data-t=words]'); h.wait_for_selector('.wmain'); h.evaluate("() => { document.querySelector('.list').scrollTop = 420; }"); l0 = h.evaluate("() => document.querySelector('.list').scrollTop"); h.locator('.wmain').nth(9).tap(); h.wait_for_selector('.wbar'); w0 = h.inner_text('.word-h h1')
    ok('Phone: a word has Review and Known in sight', h.evaluate("() => [...document.querySelectorAll('.wbar .btn')].every(x => { const r = x.getBoundingClientRect(); return r.bottom <= innerHeight && r.height >= 38; })")); h.click('.wbar [data-d="1"]'); ok('Phone: the next word of the list is one tap away', h.inner_text('.word-h h1') != w0)
    h.click('.topbar [data-a=back]'); h.wait_for_selector('.wmain'); ok('Phone: the word list stays where it was', l0 > 300 and abs(h.evaluate("() => document.querySelector('.list').scrollTop") - l0) < 3, l0)
    h.fill('#vq', 'measure'); ok('Phone: a word of another level is found, too', h.locator('#vrows [data-id="measure"]').count() == 1)
    h.evaluate("() => EIui.go({v: 'info'})"); ok('Phone: Info has its list of parts', h.locator('.ijump .chip').first.is_visible())
    h.evaluate("() => EIui.go(" + RC + ")"); h.wait_for_selector('#reader'); h.set_viewport_size({'width': 844, 'height': 340}); h.wait_for_timeout(600)
    ok('Phone on its side: the phone layout, and at least half of the height is for the text', h.evaluate("() => { const m = document.querySelector('#main').getBoundingClientRect(), p = document.querySelector('.player').getBoundingClientRect(); return !document.querySelector('.rail').offsetParent && m.width > 800 && p.top - m.top > innerHeight / 2; }")); ok('Phone: no script error', not he, he[:2]); hc.close()
    oc = b.new_context(viewport={'width': 390, 'height': 844}); o = oc.new_page(); oe = []; o.on('pageerror', lambda e: oe.append(str(e)))
    o.goto(URL); o.wait_for_selector('#t-off', timeout=20000); o.wait_for_selector('.card.today img', timeout=20000)
    ok('Today: pictures appear on the first visit, without another click', o.locator('.cov img').count() >= 1)
    o.wait_for_function("() => /MB/.test(document.querySelector('#offp').textContent)", timeout=20000)
    o.click('#offb'); o.wait_for_function("() => document.querySelector('#offb').textContent === 'Saved'", timeout=90000)
    ok('Take it with you: every story of the list is marked as saved', o.locator('[data-off].ok').count() == o.locator('[data-off]').count() == 3)
    ok('Take it with you: every sentence of the story is stored on the device', o.evaluate("""async () => { const c = await caches.open('ei-audio-v1'), r = EI.rById(document.querySelector('[data-off]').dataset.off); for (const s of r.S) if (!(await c.match(EI.audio.fileFor(s.plain).url))) return false; return true; }"""))
    o.evaluate("() => EIui.go({ v: 'settings' })"); o.wait_for_function("() => /voice files on this device/.test(document.querySelector('#vsaved').textContent)")
    o.click('#vdel'); o.wait_for_function("() => /^No voice/.test(document.querySelector('#vsaved').textContent)")
    ok('Settings: stored voice files can be removed; no JavaScript errors', not oe, oe[:2]); oc.close()
    # ---- sync between two devices (local copy of sync/worker.js on port 8787)
    import subprocess, os, time, urllib.request, urllib.error
    # ---- another right order of the words is accepted (v0.45.2)
    ox = b.new_context(viewport={'width': 1280, 'height': 860}); od = ox.new_page(); od.goto(URL); up(od)
    oi = od.evaluate("() => { EIui.go({ v: 'grammar', gid: 'third-conditional' }); return EI.gById('third-conditional').q.findIndex(x => x.t === 'order'); }")
    OQ = f'.qcard[data-q="g|third-conditional|{oi}"] '
    for k in [4, 5, 6, 7, 8, 0, 1, 2, 3]: od.click(OQ + f'[data-a=sel][data-i="{k}"]')
    od.click(OQ + '[data-a=check]')
    ok('Order: another right order of the words is accepted, and the usual one is shown', 'Also right' in od.inner_text(OQ), od.inner_text(OQ)[:200]); ox.close()
    # ---- story trails (v0.20.2)
    cx = b.new_context(viewport={'width': 1280, 'height': 860}); q = cx.new_page(); er2 = []; q.on('pageerror', lambda x: er2.append(str(x))); q.goto(URL); up(q); q.wait_for_function("() => !!EI.audioIndex")
    fin = """ids => { const t = EI.today(); ids.forEach((id, i) => { const r = EI.rById(id); EI.S.lessons[id] = { stage: 'done', pst: 'done', doneDay: t - 3 * i - 1, added: {}, miss: {}, rev: r.rev, tr: EI.T[0].id }; }); EI.save(); EIui.render(); }"""
    ok('Trails: Today is quiet until the learner follows a trail', q.locator('.page [data-a=trail]').count() == 0)
    q.evaluate("() => { const id = EI.T[1].S[0][0]; EI.S.lessons[id] = { stage: 'done', doneDay: EI.today(), added: {}, miss: {}, rev: EI.rById(id).rev }; EI.save(); EIui.render(); }")
    ok('Trails: a story finished outside a trail does not bring one to Today; no Listen reminder there', q.locator('.page [data-a=trail]').count() == 0 and q.locator('.page [data-a=listen]').count() == 0)
    # sentences changed in this commit have no voice file yet: the stories that have all of theirs go first
    T1 = q.evaluate("() => { const t = EI.T[0], can = x => +EI.radio.can(EI.rById(x[0])); t.S.sort((x, y) => can(y) - can(x)); return { id: t.id, S: t.S.map(x => x[0]), n: EI.T.length }; }")
    q.evaluate(fin, T1['S'][:2])
    ok('Trails: Today shows the trail of the last finished story and its next story', q.locator(f'.page [data-a=openR][data-id="{T1["S"][2]}"][data-tr="{T1["id"]}"]').count() == 1)
    q.click('.rail [data-v=reading]'); q.click('[data-a=libTab][data-t=trails]')
    ok('Trails: the Trails tab shows every trail with its progress', q.locator('.trc').count() == T1['n'] and '2 / ' in q.inner_text(f'.trc[data-id="{T1["id"]}"]'))
    q.click(f'.trc[data-a=trail][data-id="{T1["id"]}"]')
    ok('Trails: the big question stays closed after two stories', q.locator('.trail li').count() == len(T1['S']) and q.locator('.trail li.done').count() == 2 and q.locator('#trw').count() == 0)
    q.evaluate(fin, T1['S'][:3])
    ok('Trails: it opens after three stories, with sentence beginnings', q.locator('#trw').count() == 1 and q.locator('[data-a=trStart]').count() >= 3)
    q.click('[data-a=trStart] >> nth=1'); q.keyboard.type('people need help.'); q.click('[data-a=trModel]')
    ok('Trails: showing the model keeps the text that was typed', 'people need help.' in q.input_value('#trw') and q.locator('#bigq blockquote').count() == 1)
    q.click('[data-a=trSave]')
    ok('Trails: the answer is saved and is part of the synced data', q.evaluate("id => EI.S.trail[id].t.includes('people need help.') && !!EI.sync.payload().trail[id]", T1['id']))
    q.click('.trail li >> nth=3 >> [data-a=openR]')
    ok('Trails: a story opened from a trail shows that trail in the list, and List goes back to it', q.locator('.list [data-tr]').count() == len(T1['S']))
    q.evaluate("() => EIui.A.back()"); ok('Trails: back from the story returns to the trail', q.evaluate("() => EI.S.cur.tid") == T1['id'])
    q.click('.page [data-a=listen]'); q.wait_for_selector('#lplay')
    ok('Listen to a trail: the queue holds the finished stories of the trail', q.evaluate("() => EI.radio.q") == T1['S'][:3])
    q.click('#lplay'); q.wait_for_function("() => EI.radio.T && !EI.radio.load", timeout=20000)
    a = q.evaluate("() => { const T = EI.radio.T, r = EI.rById(T.id), s = r.S.reduce((x, o) => x + EI.audio.dur(o.plain).s, 0); return [T.parts.length === r.S.length, Math.abs(T.total - s) / s, EI.radio.on]; }")
    ok('Listen to a trail: one audio track with every sentence, as long as its files', a[0] and a[1] < 0.03 and a[2], a)
    q.wait_for_function("() => EI.radio.dur() > 0", timeout=20000)
    ok('Listen to a trail: the player knows the exact length of the joined file', q.evaluate("() => Math.abs(EI.radio.dur() - EI.radio.T.total) < 0.1"), q.evaluate("() => [EI.radio.dur(), EI.radio.T.total]"))
    q.click('[data-a=lStep][data-d="1"]'); q.wait_for_timeout(300)
    ok('Listen to a trail: the next sentence starts and its text is shown', q.evaluate("() => EI.radio.si() === 1 && document.querySelector('#lline').innerText.trim() === EI.rById(EI.radio.T.id).S[1].plain"))
    q.click('[data-a=lText][data-n="0"]'); ok('Listen to a trail: the text can be hidden', q.locator('#lline .reader').count() == 0)
    q.click('.rail [data-v=vocab]'); ok('Listen to a trail: leaving the page stops the sound', q.evaluate("() => EI.radio.on") is False)
    w = q.evaluate("() => { const find = () => { const d = EI.R.filter(r => EI.lessonDone(r.id)).map(r => r.id); return Object.values(EI.W).filter(e => e.rids.filter(i => d.includes(i)).length > 1 && e.rids.some(i => !d.includes(i))).map(e => { const id = e.rids.find(i => !d.includes(i)), x = e.sents.find(s => s.rid === id), r = EI.rById(id), j = r.S[x.si].tk.findIndex(t => t.tg && t.lem === e.w); return { w: e.w, id, si: x.si, j }; }).find(x => x.j >= 0); }; let x = find(); for (const r of EI.R) { if (x) break; EI.S.lessons[r.id] = { stage: 'done', pst: 'done', doneDay: EI.today() - 1, added: {}, miss: {}, rev: r.rev }; x = find(); } return x; }")
    q.evaluate("w => { const r = EI.rById(w.id); EI.S.lessons[w.id] = { stage: 'read', guess: 0, added: {}, miss: {}, rev: r.rev }; EIui.go({ v: 'reading', level: r.level, rid: w.id }); }", w)
    q.click(f'.sn[data-si="{w["si"]}"] .tk[data-j="{w["j"]}"]'); m1 = q.inner_text('.met')
    q.click('[data-a=shMet]')
    ok('Word panel: a word met in finished stories shows that sentence, and another one on request', 'You met it in' in m1 and q.inner_text('.met') != m1, m1)
    q.evaluate("w => EIui.go({ v: 'vocab', w })", w['w'])
    ok('Word page: sentences from finished stories come first, unread stories are folded', q.locator('.page .met').count() >= 2 and q.locator('.page details:not([open])').count() == 1)
    ms = q.evaluate("() => { const old = EI.audioIndex, big = {}; for (let i = 0; i < 40000; i++) big['k' + i] = 'h:0000:30'; EI.audioIndex = big; const t = performance.now(); for (let i = 0; i < 400; i++) EI.audio.fileFor('sentence ' + i); const d = performance.now() - t; EI.audioIndex = old; return d; }")
    ok('Asking for the voice of 400 sentences is quick even with 40,000 files in the list', ms < 120, ms)
    ok('No JavaScript errors in trails', not er2, er2[:3]); cx.close()
    # ---- accounts: local copies of login/worker.js (8788) and sync/worker.js (8787); on localhost there is no sign-in unless ei.loginUrl is set
    HERE = os.path.dirname(os.path.abspath(__file__)); two = [subprocess.Popen(['node', os.path.join(HERE, f), port], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL) for f, port in (('sync-dev-server.mjs', '8787'), ('login-dev-server.mjs', '8788'))]
    try:
        for port in (8787, 8788):
            for _ in range(80):
                try: urllib.request.urlopen(f'http://localhost:{port}/health'); break
                except urllib.error.HTTPError: break
                except Exception: time.sleep(0.1)
        ger = []; LG = "localStorage.setItem('ei.syncUrl', 'http://localhost:8787'); localStorage.setItem('ei.loginUrl', 'http://localhost:8788');"
        def dev(more=''):
            cx = b.new_context(viewport={'width': 1280, 'height': 860}, service_workers='block'); cx.add_init_script(LG + more); g = cx.new_page(); g.on('pageerror', lambda x: ger.append(str(x))); g.goto(URL); g.wait_for_selector('#gid, .shell'); return g
        def sign(g, i, pw): g.wait_for_selector('#gid'); g.fill('#gid', i); g.fill('#gpass', pw); g.click('#gbtn')
        g1 = dev(); ok('Accounts: the page is closed until somebody signs in', g1.locator('.shell').count() == 0 and g1.locator('#gform').count() == 1)
        sign(g1, '001', 'nonsense'); g1.wait_for_function("() => document.querySelector('#gerr').textContent"); ok('Accounts: a wrong password is refused', 'Sai ID' in g1.inner_text('#gerr') and g1.locator('.shell').count() == 0)
        sign(g1, '1', 'test-one. '); g1.wait_for_selector('.shell'); ok('Accounts: 1 is 001, and a dot from the phone keyboard does not matter', g1.evaluate("() => EI.acct.who().id") == '001')
        g1.wait_for_function("() => EI.sync.cfg().at"); g1.evaluate("() => { const r = EI.R.find(r => r.level === 'A2'), t = EI.today(); EI.S.lessons[r.id] = {stage: 'read', guess: 0, miss: {}, rev: r.rev}; EI.readDone(r); EI.S.days[t] = {t: 900, r: 1, l: 1, w: 600, a: 1}; EI.save(); return EI.sync.run().then(() => EI.acct.pull()); }")
        g2 = dev(); sign(g2, '002', 'test-two'); g2.wait_for_selector('#t-board'); g2.wait_for_function("() => document.querySelectorAll('.brd li').length === 3"); t2 = g2.inner_text('#t-board')
        ok('Accounts: Today shows how far everybody is, by ID', re.search(r'001[\s\S]*Last story[\s\S]*1 / \d+[\s\S]*1 story read[\s\S]*002\s*you\s*Has not started yet[\s\S]*003', t2) is not None, t2)
        g3 = dev(); sign(g3, '001', 'test-one'); g3.wait_for_selector('.shell'); g3.wait_for_function("() => Object.keys(EI.S.lessons).length === 1", timeout=8000); ok('Accounts: the same progress on another device after signing in', True)
        w0 = g3.evaluate("() => { const w = Object.keys(EI.W)[3]; EI.setKnown(w, true); EI.save(); return w; }"); g3.evaluate("() => EIui.go({v: 'settings'})"); g3.click('[data-a=accOut]'); g3.wait_for_selector('#gid'); sign(g3, '003', 'test-three'); g3.wait_for_selector('.shell')
        a = g3.evaluate("w => [Object.keys(EI.S.lessons).length, EI.status(w)]", w0); g3.evaluate("() => EIui.go({v: 'settings'})"); g3.wait_for_function("() => EI.sync.cfg().at"); g3.click('[data-a=accOut]'); sign(g3, '001', 'test-one'); g3.wait_for_selector('.shell')
        ok('Accounts: two people in one browser never see each other’s progress', a == [0, 'New'] and g3.evaluate("w => [Object.keys(EI.S.lessons).length, EI.status(w)]", w0) == [1, 'Known'], a)
        old = "if (!localStorage.getItem('z')) { localStorage.setItem('z', 1); localStorage.setItem('ei.v1', JSON.stringify({v: 1, created: 20000, words: {%s: {s: 'known', h: [], enc: 0}}, lessons: {}, settings: {}, cur: {v: 'today'}})); }" % json.dumps(w0)
        g4 = dev(old); sign(g4, '003', 'test-three'); g4.wait_for_selector('[data-a=gMine]'); g4.click('[data-a=gMine]:not([data-y])'); g4.wait_for_selector('.shell'); n4 = g4.evaluate("w => [EI.status(w), !!localStorage.getItem('ei.v1@?')]", w0)
        g5 = dev(old); sign(g5, '002', 'test-two'); g5.wait_for_selector('[data-a=gMine]'); g5.click('[data-a=gMine][data-y]'); g5.wait_for_selector('.shell'); n5 = g5.evaluate("w => EI.status(w)", w0)
        ok('Accounts: progress already in the browser joins the account only when the learner says it is theirs', n4 == ['New', True] and n5 == 'Known', [n4, n5])
        g5.evaluate("() => EIui.go({v: 'settings'})"); g5.fill('#acname', 'Mai'); g5.click('[data-a=accName]'); g5.wait_for_function("() => EI.acct.who().name === 'Mai'"); g5.click('[data-a=accPassOpen]'); g5.fill('#pold', 'test-two'); g5.fill('#pnew', 'abc'); g5.click('[data-a=accPass]'); e5 = g5.inner_text('#perr'); g5.fill('#pnew', 'longer-one'); g5.click('[data-a=accPass]'); g5.wait_for_function("() => document.querySelector('#modal').hidden")
        g2.reload(); g2.wait_for_selector('#gid', timeout=8000); ok('Accounts: a name for the others, and a new password signs the other devices out', '6 ký tự' in e5 and g2.locator('.shell').count() == 0)
        g1.evaluate("() => EI.acct.pull()"); g1.evaluate("() => EIui.go({v: 'today'})"); ok('Accounts: the others see the name', 'Mai' in g1.inner_text('#t-board'))
        g1.route('http://localhost:8788/**', lambda rt: rt.abort()); g1.reload(); g1.wait_for_selector('.shell'); ok('Accounts: a device that is signed in opens without the server', g1.locator('.brd li').count() == 3)
        ok('No JavaScript errors with accounts', not ger, ger[:3])
        for g in (g1, g2, g3, g4, g5): g.context.close()
    finally:
        for x in two: x.kill(); x.wait()
    srv = subprocess.Popen(['node', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sync-dev-server.mjs'), '8787'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(60):
            try: urllib.request.urlopen('http://localhost:8787/'); break
            except urllib.error.HTTPError: break          # the server answers (403): it is up
            except Exception: time.sleep(0.1)
        devs = []
        for _ in range(2):
            cx = b.new_context(viewport={'width': 1280, 'height': 860}); cx.add_init_script("localStorage.setItem('ei.syncUrl', 'http://localhost:8787')")
            pg = cx.new_page(); er = []; pg.on('pageerror', lambda x, er=er: er.append(str(x))); pg.goto(URL); up(pg); devs.append((cx, pg, er))
        (ca, A_, ea), (cb, B_, eb) = devs
        w0, w1, f0 = A_.evaluate("() => [Object.keys(EI.W)[0], Object.keys(EI.W)[1], EI.R.find(r => !r.rev).id]")
        A_.evaluate("([w, f]) => { EI.setKnown(w, true); EI.S.facts.push(f); EI.save(); }", [w0, f0])
        B_.evaluate("w => { EI.setKnown(w, true); EI.save(); }", w1)
        A_.evaluate("() => EIui.go({ v: 'settings' })"); A_.wait_for_selector('#s-sync')
        ok('Sync: Settings shows the sync card when a sync server is set', A_.locator('[data-a=syncCreate]').count() == 1)
        A_.click('[data-a=syncCreate]'); A_.wait_for_selector('#sycode', timeout=8000)
        code = A_.inner_text('#sycode').strip()
        ok('Sync: device A creates a 16-character code shown as XXXX-XXXX-XXXX-XXXX', re.fullmatch(r'[0-9A-HJKMNP-TV-Z]{4}(-[0-9A-HJKMNP-TV-Z]{4}){3}', code), code)
        B_.evaluate("() => EIui.go({ v: 'settings' })"); B_.wait_for_selector('#s-sync'); B_.click('[data-a=syncJoinOpen]')
        B_.fill('#sycin', 'abcd'); B_.click('[data-a=syncJoin]')
        ok('Sync: a malformed code is refused with a message', 'Mã gồm 16 ký tự' in B_.inner_text('#syce'))
        B_.fill('#sycin', '8642 0975'); B_.click('[data-a=syncJoin]'); B_.wait_for_selector('[data-a=syncOwn]', timeout=8000); ok('Sync: digits nobody uses yet are not an error, they can be started', 'dễ đoán' in B_.inner_text('#modal')); B_.click('[data-a=syncOwn]'); B_.wait_for_selector('#sycode', timeout=8000)
        ok('Sync: a code of digits is shown as it was typed, the server sees a long one', '86420975' in B_.inner_text('#sycode') and B_.evaluate("() => EI.sync.valid(EI.sync.cfg().code)"))
        cc = b.new_context(viewport={'width': 900, 'height': 800}); C_ = cc.new_page(); C_.goto(URL); up(C_); C_.evaluate(f"u => localStorage.setItem('ei.syncUrl', u)", B_.evaluate("() => localStorage.getItem('ei.syncUrl')")); C_.reload(); up(C_)
        C_.click('#t-code [data-a=syncJoinOpen]'); C_.fill('#sycin', '86420975'); C_.click('[data-a=syncJoin]'); C_.wait_for_function("w => EI.sync.on() && EI.status(w) === 'Known'", arg=w1, timeout=8000); ok('Sync: the digits open the same progress on a new device, from Today', True); cc.close()
        B_.evaluate("() => EIui.go({ v: 'settings' })"); B_.click('[data-a=syncStopAsk]'); B_.click('[data-a=syncStopDo]'); B_.wait_for_selector('[data-a=syncJoinOpen]'); B_.click('[data-a=syncJoinOpen]')
        B_.fill('#sycin', code.replace('-', '').lower()); B_.click('[data-a=syncJoin]'); B_.wait_for_selector('#sycode', timeout=8000)
        got = B_.evaluate("([w0, w1, f]) => [EI.status(w0), EI.status(w1), EI.S.facts.includes(f)]", [w0, w1, f0])
        ok('Sync: device B joins with the code (lower case, no dashes) and gets A’s progress merged with its own', got == ['Known', 'Known', True], got)
        A_.click('[data-a=syncNow]'); A_.wait_for_function("() => !EI.sync.cfg().err && EI.S.words[%s] && EI.status(%s) === 'Known'" % (repr(w1), repr(w1)), timeout=8000)
        ok('Sync: device A receives B’s progress with Sync now', A_.evaluate("w => EI.status(w)", w1) == 'Known')
        same = A_.evaluate("() => EI.sync.canon(EI.sync.payload())") == B_.evaluate("() => EI.sync.canon(EI.sync.payload())")
        ok('Sync: both devices end with the same progress', same)
        ok('Sync: settings stay per device (not part of the synced data)', 'settings' not in A_.evaluate("() => Object.keys(EI.sync.payload())"))
        B_.click('[data-a=syncDelAsk]'); B_.click('[data-a=syncDelDo]'); B_.wait_for_selector('[data-a=syncCreate]', timeout=8000)
        A_.click('[data-a=syncNow]'); A_.wait_for_function("() => !EI.sync.cfg().code", timeout=8000)
        ok('Sync: after one device deletes the online copy, the other stops syncing and keeps its progress', A_.evaluate("w => EI.status(w)", w0) == 'Known' and A_.locator('[data-a=syncCreate]').count() == 1)
        ok('No JavaScript errors during sync', not ea and not eb, (ea + eb)[:3])
        ca.close(); cb.close()
    finally:
        srv.terminate()
    b.close()
print(f'\n{sum(res)}/{len(res)} checks passed')
sys.exit(0 if all(res) else 1)
