"""Do the source links of the stories still open?  Runs on GitHub Actions (Check the source links), by hand or once a month.

  python3 tools/check-links.py                 every link in data/readings
  python3 tools/check-links.py https://…  …    only these links (used before a new story is merged)

A page that answers 401, 403, 405, 406, 429 or 999 exists but does not let programs in: listed as "closed to programs", not as broken.
For each broken link it looks for another address: with or without www., or a copy in the Internet Archive (- = none, ? = no answer).
Prints the title of each page that was asked for by hand, so that a wrong address with a right status can be seen, too."""
import concurrent.futures as cf, glob, html, json, re, sys, urllib.error, urllib.parse, urllib.request

UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'
CLOSED = {401, 402, 403, 405, 406, 418, 429, 451, 503, 999}

def links():
    out = {}
    for f in sorted(glob.glob('data/readings/*.js')):
        s = open(f, encoding='utf-8').read()
        for u in re.findall(r"\bu: '([^']+)'", s): out.setdefault(u, []).append(f[14:-3])
    return out

def look(u):
    err = ''
    ask = urllib.parse.quote(u, safe=":/?#[]@!$&'()*+,;=%~")   # Khmer, Vietnamese … letters in an address
    for _ in range(2):
        try:
            r = urllib.request.urlopen(urllib.request.Request(ask, headers={'User-Agent': UA, 'Accept': 'text/html,*/*', 'Accept-Language': 'en'}), timeout=25)
            b = r.read(200_000).decode('utf-8', 'replace')
            t = re.search(r'<title[^>]*>(.*?)</title>', b, re.S | re.I)
            return u, r.status, html.unescape(re.sub(r'\s+', ' ', t.group(1)).strip())[:110] if t else '', r.url
        except urllib.error.HTTPError as e: return u, e.code, '', ''
        except Exception as e: err = type(e).__name__ + ' ' + str(e)[:80]
    return u, 0, err, ''

def rescue(u):
    """For a broken link: the same page with or without www., or the copy in the Internet Archive."""
    v = re.sub(r'^(https?://)(www\.)?', lambda m: m.group(1) + ('' if m.group(2) else 'www.'), u)
    if look(v)[1] == 200: return v
    for _ in range(3):
        try:
            b = json.load(urllib.request.urlopen('https://archive.org/wayback/available?url=' + urllib.parse.quote(u, safe=''), timeout=30))
            c = b.get('archived_snapshots', {}).get('closest')
            return c['url'].replace('http://web.', 'https://web.') if c and c.get('available') and c.get('status') == '200' else '-'
        except Exception: pass
    return '?'

def main():
    asked = [a for a in sys.argv[1:] if a.startswith('http')]
    by = {} if asked else links()
    todo = asked or list(by)
    with cf.ThreadPoolExecutor(16) as ex: res = list(ex.map(look, todo))
    gone = [r for r in res if r[1] in (404, 410) or r[1] == 0 or (500 <= r[1] and r[1] not in CLOSED)]
    shut = [r for r in res if r[1] in CLOSED]
    if asked:
        for u, st, t, end in res: print(st, '|', t, '|', u, '' if not end or end == u else '-> ' + end)
        return
    print(f'{len(todo)} links: {len(res) - len(gone) - len(shut)} open, {len(shut)} closed to programs, {len(gone)} broken')
    gone.sort(key=lambda r: by[r[0]][0])
    with cf.ThreadPoolExecutor(3) as ex: new = list(ex.map(lambda r: rescue(r[0]), gone))
    for (u, st, t, _), v in zip(gone, new): print('BROKEN', st or t, '|', ' '.join(by[u]), '|', u, '|', v)
    # an address that now leads to the front page of the site has usually lost its article
    for u, st, t, end in res:
        if st == 200 and re.fullmatch(r'https?://[^/]+/?', end or '') and not re.fullmatch(r'https?://[^/]+/?', u): print('FRONT PAGE', ' '.join(by[u]), u)

main()
