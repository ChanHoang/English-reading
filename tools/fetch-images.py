#!/usr/bin/env python3
"""Pictures for readings, from Wikimedia Commons. Runs on GitHub Actions (.github/workflows/images.yml).

Each reading may have  image: { q: 'search words' }  or  image: { file: 'Commons file name.jpg', cap: '…', alt: '…' }.

  q + auto: true -> the first freely licensed search result (at least 500 px wide) is used directly, no review.
             q may hold alternatives, best first: 'Quecreek mine | Quecreek'.
             If nothing is found, img/index.js keeps an empty entry for that search so it is not tried again.
  q only  -> a review sheet: tools/img-review/<id>.jpg (numbered thumbnails) and <id>.json (file names, licences).
             Only freely licensed files are listed: public domain, CC0, CC BY, CC BY-SA. NC and ND licences are skipped.
  file    -> img/<id>.webp (at most 960 px wide) and an entry in img/index.js with the author and licence that
             Commons reports for the file, so the app can credit it. The review sheet of that reading is removed.
  Every picture also gets a small copy for the story cards: img/t/<id>.webp (400 x 250, cropped); "tv" in the index is
  the "v" it was made from.

  python3 tools/fetch-images.py           do what is missing
  python3 tools/fetch-images.py --thumbs  only make the missing small copies (works without the internet)
  python3 tools/fetch-images.py --check   exit 1 if anything is missing (nothing is downloaded)
Needs Pillow. The shell of a Claude session cannot reach Commons, so this only runs on GitHub.
"""
import hashlib, html, io, json, os, re, subprocess, sys, time, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG, REV = os.path.join(ROOT, 'img'), os.path.join(ROOT, 'tools', 'img-review')
INDEX = os.path.join(IMG, 'index.js')
API = 'https://commons.wikimedia.org/w/api.php'
UA = 'EnglishImproveBot/1.0 (https://github.com/ChanHoang/English-reading; static learning site)'
WIDTH = 960
START, BUDGET = time.time(), 20 * 60   # stop after 20 minutes and keep what was fetched (the job is cancelled at 30); the next run continues


def items():
    return json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'tools', 'image-items.js')]))


def read_index():
    try:
        s = open(INDEX, encoding='utf8').read()
        return json.loads(s[s.index('{'):s.rindex('}') + 1])
    except (OSError, ValueError):
        return {}


def write_index(ix):
    os.makedirs(IMG, exist_ok=True)
    body = json.dumps(dict(sorted(ix.items())), ensure_ascii=False, indent=0)
    open(INDEX, 'w', encoding='utf8').write('/* Pictures for readings, made by tools/fetch-images.py from Wikimedia Commons. Do not edit by hand. */\nEI.imgIndex = ' + body + ';\n')


def get(url, tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001 - retry any network error, then give up
            if i == tries - 1:
                raise
            print('  retry', url[:90], e)
            time.sleep(3 * (i + 1))


def api(**p):
    p.update(format='json', formatversion='2')
    for i in range(5):   # Commons sometimes answers 200 with an error (rate limit, search busy): wait and ask again, never read it as "nothing found"
        r = json.loads(get(API + '?' + urllib.parse.urlencode(p)))
        if 'error' not in r and ('query' in r or i >= 2):
            return r
        print('  api', (r.get('error') or {}).get('code', 'no query'), str(r.get('warnings') or (r.get('error') or {}).get('info', ''))[:160])
        time.sleep(6 * (i + 1))
    raise RuntimeError('Commons API: ' + str((r.get('error') or {}).get('info', ''))[:160])


def text(v):
    v = re.sub(r'<[^>]+>', ' ', html.unescape(v or ''))
    v = re.sub(r'\s+', ' ', v).strip()
    h = len(v) // 2
    return v[:h].strip() if len(v) > 1 and v[:h].strip() == v[h:].strip() else v   # Commons repeats some names ("Unknown authorUnknown author")


def meta(page):
    ii = (page.get('imageinfo') or [{}])[0]
    em = ii.get('extmetadata') or {}
    g = lambda k: text((em.get(k) or {}).get('value', ''))
    return {'title': page.get('title', '')[5:], 'thumb': ii.get('thumburl'), 'w': ii.get('thumbwidth'), 'h': ii.get('thumbheight'),
            'by': g('Artist')[:160], 'lic': g('LicenseShortName'), 'lu': g('LicenseUrl'), 'desc': g('ImageDescription')[:300],
            'date': g('DateTimeOriginal')[:40], 'src': ii.get('descriptionurl', ''), 'ow': ii.get('width') or 0}


def free(lic):
    l = lic.lower()
    if re.search(r'\b(nc|nd)\b|non-?commercial|no ?deriv|fair use', l):
        return False
    return bool(re.search(r'public domain|^pd\b|cc0|cc[ -]by|no restrictions|attribution', l))


def review(it):
    from PIL import Image, ImageDraw, ImageFont
    r = api(action='query', generator='search', gsrsearch=it['q'] + ' filetype:bitmap', gsrnamespace=6, gsrlimit=it['n'] * 3,
            prop='imageinfo', iiprop='url|extmetadata|size|mime', iiurlwidth=320)
    pages = sorted((r.get('query') or {}).get('pages', []), key=lambda p: p.get('index', 0))
    cands = [m for m in map(meta, pages) if m['thumb'] and free(m['lic'])][:it['n']]
    os.makedirs(REV, exist_ok=True)
    T, cols = 320, 4
    rows = max(1, (len(cands) + cols - 1) // cols)
    sheet = Image.new('RGB', (cols * T, rows * T), 'white')
    d = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.load_default(size=30)
    except TypeError:
        font = ImageFont.load_default()
    for i, m in enumerate(cands):
        try:
            im = Image.open(io.BytesIO(get(m['thumb']))).convert('RGB')
        except Exception as e:  # noqa: BLE001
            print('  skip', m['title'], e)
            continue
        im.thumbnail((T - 8, T - 8))
        x, y = (i % cols) * T, (i // cols) * T
        sheet.paste(im, (x + (T - im.width) // 2, y + (T - im.height) // 2))
        d.rectangle([x, y, x + 46, y + 38], fill='black')
        d.text((x + 6, y + 2), str(i + 1), fill='yellow', font=font)
        time.sleep(0.3)
    sheet.save(os.path.join(REV, it['id'] + '.jpg'), quality=80)
    out = {'q': it['q'], 'cands': [{'n': i + 1, **{k: m[k] for k in ('title', 'by', 'lic', 'date', 'desc', 'src')}} for i, m in enumerate(cands)]}
    json.dump(out, open(os.path.join(REV, it['id'] + '.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print('review', it['id'], len(cands), 'candidates')


def auto(it, ix):
    for q in [x.strip() for x in it['q'].split('|')]:   # alternatives, best first: Commons only returns files that match every word, so keep each one short
        r = api(action='query', generator='search', gsrsearch=q + ' filetype:bitmap', gsrnamespace=6, gsrlimit=15,
                prop='imageinfo', iiprop='url|extmetadata|size|mime', iiurlwidth=WIDTH)
        pages = sorted((r.get('query') or {}).get('pages', []), key=lambda p: p.get('index', 0))
        for page in pages:
            m = meta(page)
            if m['thumb'] and m['ow'] >= 500 and free(m['lic']) and fetch(it, ix, page):
                ix[it['id']]['q'] = it['q']
                return True
        time.sleep(1)
    old = os.path.join(IMG, (ix.get(it['id']) or {}).get('f') or '-')
    if os.path.exists(old):
        os.remove(old)
    ix[it['id']] = {'q': it['q'], 'f': ''}
    print('NOTHING FOUND:', it['id'], it['q'])
    return False


def fetch(it, ix, page=None):
    from PIL import Image
    from PIL import PngImagePlugin
    PngImagePlugin.MAX_TEXT_CHUNK = 100 * 1024 * 1024   # some Commons PNGs carry large text chunks
    if page is None:
        r = api(action='query', titles='File:' + it['file'], prop='imageinfo', iiprop='url|extmetadata|size|mime', iiurlwidth=WIDTH)
        page = r['query']['pages'][0]
    if page.get('missing') or not page.get('imageinfo'):
        print('MISSING on Commons:', it['id'], it['file'])
        return False
    m = meta(page)
    if not free(m['lic']):
        print('NOT FREE, skipped:', it['id'], it['file'], m['lic'])
        return False
    im = Image.open(io.BytesIO(get(m['thumb']))).convert('RGBA')
    white = Image.new('RGBA', im.size, 'white')   # diagrams with a transparent background would turn black
    im = Image.alpha_composite(white, im).convert('RGB')
    if im.width > WIDTH:
        im = im.resize((WIDTH, round(im.height * WIDTH / im.width)), Image.LANCZOS)
    for w, q in ((WIDTH, 72), (WIDTH, 60), (800, 55), (640, 50)):   # keep each file under about 250 KB (fine woodcuts compress badly)
        cur = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        buf = io.BytesIO()
        cur.save(buf, 'WEBP', quality=q, method=6)
        data = buf.getvalue()
        if len(data) <= 250 * 1024:
            break
    im = cur
    os.makedirs(IMG, exist_ok=True)
    open(os.path.join(IMG, it['id'] + '.webp'), 'wb').write(data)
    ix[it['id']] = {'f': it['id'] + '.webp', 'v': hashlib.sha1(data).hexdigest()[:8], 'w': im.width, 'h': im.height,
                    't': m['title'], 'by': m['by'], 'lic': m['lic'], 'lu': m['lu'], 'src': m['src']}
    for ext in ('.jpg', '.json'):
        p = os.path.join(REV, it['id'] + ext)
        if os.path.exists(p):
            os.remove(p)
    print('image', it['id'], m['title'], m['lic'], len(data) // 1024, 'KB')
    return True


TOP = set('a2-p1-23 a2-p1-35 a2-p1-43 a2-p2-05 a2-p2-10 a2-p2-19 a2-p3-02 a2-p3-14 a2-p3-20 b1-p1-02 b1-p1-24 b1-p1-27 b1-p1-28 b1-p1-37 b1-p1-38 b1-p1-40 b1-p2-10 b1-p2-15 b1-p2-43 b1-p3-14 b1-p3-17 b2-p1-19 b2-p1-25 b2-p1-30 b2-p1-36 b2-p1-42 b2-p1-60 b2-p2-10 b2-p2-15 b2-p3-06'.split())


def thumbs(ix):
    todo = [k for k, e in ix.items() if e.get('f') and (e.get('tv') != e['v'] or not os.path.exists(os.path.join(IMG, 't', k + '.webp')))]
    if '--check' in sys.argv or not todo:
        return todo
    from PIL import Image, ImageOps
    os.makedirs(os.path.join(IMG, 't'), exist_ok=True)
    for k in todo:
        im = Image.open(os.path.join(IMG, ix[k]['f'])).convert('RGB')
        im = ImageOps.fit(im, (400, 250), Image.LANCZOS, centering=(0.5, 0.1 if k in TOP else 0.35))   # keep the upper part, where faces are; TOP: a tall picture with the head (or the subject) near the upper edge
        im.save(os.path.join(IMG, 't', k + '.webp'), 'WEBP', quality=58, method=6)
        ix[k]['tv'] = ix[k]['v']
    for f in os.listdir(os.path.join(IMG, 't')):
        if not (ix.get(f[:-5]) or {}).get('f'):
            os.remove(os.path.join(IMG, 't', f))
    print('small copies:', len(todo))
    return todo


def plan():
    its, ix = items(), read_index()
    want = {it['id'] for it in its if it['file'] or it['auto']}
    todo_auto = [it for it in its if not it['file'] and it['auto'] and it['q'] and ix.get(it['id'], {}).get('q') != it['q']]
    todo_fetch = [it for it in its if it['file'] and (ix.get(it['id'], {}).get('t', '').replace('_', ' ') != it['file'].replace('_', ' ')
                                                       or not os.path.exists(os.path.join(IMG, it['id'] + '.webp')))]
    todo_rev = []
    for it in its:
        if it['file'] or it['auto'] or not it['q']:
            continue
        try:
            if json.load(open(os.path.join(REV, it['id'] + '.json'), encoding='utf8')).get('q') == it['q']:
                continue
        except (OSError, ValueError):
            pass
        todo_rev.append(it)
    stale = [k for k in ix if k not in want]
    return its, ix, todo_fetch, todo_rev, stale, todo_auto


def main():
    if '--thumbs' in sys.argv:
        ix = read_index()
        thumbs(ix)
        write_index(ix)
        return
    its, ix, todo_fetch, todo_rev, stale, todo_auto = plan()
    if '--check' in sys.argv:
        for it in todo_fetch:
            print('to fetch:', it['id'], it['file'])
        for it in todo_rev:
            print('to review:', it['id'], it['q'])
        for it in todo_auto:
            print('to search and fetch:', it['id'], it['q'])
        for k in stale:
            print('stale:', k)
        small = thumbs(ix)
        for k in small:
            print('no small copy:', k)
        sys.exit(1 if (small or todo_fetch or todo_rev or stale or todo_auto) else 0)
    for k in stale:
        p = os.path.join(IMG, ix[k].get('f') or '-')
        if ix[k].get('f') and os.path.exists(p):
            os.remove(p)
        del ix[k]
        print('removed', k)
    for it in todo_fetch:
        if time.time() - START > BUDGET:
            print('time budget used, the rest waits for the next run')
            break
        try:
            fetch(it, ix)
        except Exception as e:  # noqa: BLE001 - one bad file must not stop the others
            print('FAILED', it['id'], it['file'], e)
        time.sleep(1)
    for i, it in enumerate(todo_auto):
        if time.time() - START > BUDGET:
            print('time budget used, the rest waits for the next run')
            break
        try:
            auto(it, ix)
        except Exception as e:  # noqa: BLE001
            print('FAILED auto', it['id'], e)
        if i % 20 == 19:
            write_index(ix)
        time.sleep(1)
    thumbs(ix)
    write_index(ix)
    for it in todo_rev:
        try:
            review(it)
        except Exception as e:  # noqa: BLE001
            print('FAILED review', it['id'], e)
        time.sleep(1)


if __name__ == '__main__':
    main()
