#!/usr/bin/env python3
"""Make the recorded AI voice (Kokoro-82M, Apache-2.0) for every reading sentence, word and example.

  pip install kokoro-onnx soundfile numpy      (ffmpeg must be installed)
  python3 tools/make-audio.py                  # make what is missing or out of date
  python3 tools/make-audio.py --only a2-p1-51  # one reading (or a word: --only word:airline)
  python3 tools/make-audio.py --check          # make nothing; exit 1 if a file is missing or out of date
  python3 tools/make-audio.py --limit 20       # stop after 20 new files (for a quick test)
  python3 tools/make-audio.py --shard 0/20     # one of 20 processes or machines; --merge joins their parts afterwards

Output: audio/<key>.mp3 (key = EI.audioKey(text), the same function the app uses), audio/index.js (loaded by the
app: which texts have a file, and the voice), audio/manifest.json (build record: text and settings hash per file).
Voices: one narrator per story from Heart, Bella, Michael and Fenrir; Heart for everything else (tools/audio-items.js).
Pauses: Kokoro has no SSML, so each sentence is cut at , ; : — and the pieces are joined with silence.
"""
import argparse, hashlib, io, json, os, re, subprocess, sys, time, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(ROOT, 'audio')
MODEL_DIR = os.path.join(ROOT, 'tools', '.kokoro')
MODEL_URL = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
FILES = ['kokoro-v1.0.onnx', 'voices-v1.0.bin']
VOICES = {'h': 'af_heart', 'b': 'af_bella', 'm': 'am_michael', 'f': 'am_fenrir'}
GAIN = {'b': 0.88, 'm': 1.06, 'f': 0.65}   # as loud as Heart (measured on 14 sentences: Bella +1.1 dB, Michael -0.5, Fenrir +3.7 and clipping)
SPEED = 1.0
PAUSE_COMMA = 0.45     # after ,
PAUSE_MID = 0.55       # after ; : —
PAUSE_STOP = 0.90      # after . ? ! (also at the end of a sentence)
PAUSE_WORD = 0.25      # after a single word or a phrase without end punctuation
LEAD = 0.05            # silence before the first sound
BITRATE = '40k'   # new files; the first 26,000 are 48k (the published site must stay under 1 GB)
CFG = f'v1.1|{SPEED}|{PAUSE_COMMA}|{PAUSE_MID}|{PAUSE_STOP}|{PAUSE_WORD}|{LEAD}|48k'   # the last part stays as it was, so a new bitrate does not make every file again
ABBR = r'(?:St|Dr|Mr|Mrs|Ms|Jr|Sr|vs|etc|e\.g|i\.e|a\.m|p\.m|U\.S|[A-Z])\.'

ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
ORD = {'I': 'First', 'II': 'Second', 'III': 'Third', 'IV': 'Fourth', 'V': 'Fifth', 'VI': 'Sixth', 'VII': 'Seventh', 'VIII': 'Eighth', 'IX': 'Ninth', 'X': 'Tenth', 'XI': 'Eleventh', 'XII': 'Twelfth', 'XIII': 'Thirteenth', 'XIV': 'Fourteenth', 'XV': 'Fifteenth', 'XVI': 'Sixteenth'}
CARD = {'I': 'One', 'II': 'Two', 'III': 'Three', 'IV': 'Four', 'V': 'Five'}
two = lambda n: ONES[n] if n < 20 else TENS[n // 10] + ('-' + ONES[n % 10] if n % 10 else '')
def year(m):
    """1905: nineteen oh five; 1966: nineteen sixty-six; 1900: nineteen hundred; 2008: two thousand eight; 2019: twenty nineteen; 1930s: nineteen thirties.
    The sounds program alone says “nineteen hundred sixty six” (v0.78). Numbers in the thousands are written with a comma, so four digits without one are a year, a flight or a room."""
    n, s = int(m.group(1)), m.group(2) or ''
    a, b = divmod(n, 100)
    if a == 20 and b < 10 or n == 1000:
        w = ('one' if n == 1000 else 'two') + ' thousand' + (' ' + ONES[b] if b else '')
    elif not b:
        w = two(a) + ' hundred'
    else:
        w = two(a) + (' oh ' + ONES[b] if b < 10 else ' ' + two(b))
    if s:
        w = w[:-1] + 'ies' if w.endswith('y') else w + 's'
    return w
NTH = 'zeroth first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth'.split()
nth = lambda n: NTH[n] if n <= 20 else 'thirtieth' if n == 30 else TENS[n // 10] + '-' + NTH[n % 10]
MON = 'January|February|March|April|May|June|July|August|September|October|November|December'
def numbers(s):
    s = re.sub(r'\b(' + MON + r') ([12]?\d|3[01])\b(?![\d:%]|,\d|\.\d)', lambda m: m.group(1) + ' ' + nth(int(m.group(2))), s)              # July 4: July fourth
    s = re.sub(r'\b([Tt]he )?([12]?\d|3[01]) (' + MON + r')\b', lambda m: (m.group(1) or 'the ') + nth(int(m.group(2))) + ' of ' + m.group(3), s)   # 5 July 1854: the fifth of July
    s = re.sub(r'(?<![\d,.–-])(1\d{3}|20\d\d)–(\d\d)\b(?!\d)', lambda m: m.group(1) + ' to ' + two(int(m.group(2))), s)   # 1940–41
    s = re.sub(r'(?<=\d)–0\b(?![.,]?\d)', ' to nothing', s)          # a score: 1–0
    s = re.sub(r'(?<=\d)–(?=\d)', ' to ', s)                        # 6–1, 1883–1890, 0–25 mm
    s = re.sub(r'(?<![\d,.$£€Ø±/])(?<!\d-)(?<!A-)\b(1\d{3}|20\d\d|3327|3615|3103)(s?)\b(?![,.]\d|/|°| ?(?:mm|cm|km|kg|g|m|ml|meters|kilometers|dollars|pounds|rpm|bar)\b)', year, s)
    s = re.sub(r'\b(\d{1,2}):(\d\d):(\d\d)\b', lambda m: ' '.join([m.group(1)] + ['oh ' + x[1] if x[0] == '0' else x for x in m.groups()[1:]]), s)   # 1:59:40
    s = re.sub(r'\b0?(\d{1,2}):00\b(?! ?[ap]\.m)', r"\1 o'clock", s)
    s = re.sub(r'\b(\d{1,2}):00\b', r'\1', s)
    s = re.sub(r'\b(\d{1,2}):0(\d)\b', r'\1 oh \2', s)
    s = re.sub(r'\b(\d{1,2}):(\d\d)\b(?!:)', r'\1 \2', s)           # 10:30: no pause in the middle
    s = re.sub(r'\b7([0-9])7\b(?= (?:jumbo|jet|plane|MAX|was|had|crashed|of)|s\b)|(?<=Boeing )7([0-9])7\b', lambda m: 'seven ' + two(int((m.group(1) or m.group(2)) + '7')), s)
    s = re.sub(r'\b(War|Mark|Cullinan|Piltdown|Lascaux|Coke|Habakkuk) (I{1,3}|IV|V)\b(?!’)', lambda m: m.group(1) + ' ' + CARD[m.group(2)], s)
    s = re.sub(r'\b(Louis|Henry|Edward|Benedict|Rainier|Ptolemy|Charles|Suryavarman|Carol|Elizabeth|Gregory|George|William|James|Albert|Ludwig|Gustav|Napoleon|Pius|Philip|Peter|Alexander|Frederick|Leopold|Wilhelm|Nicholas|Catherine|Ramesses|Richard|Edward|John|Paul) ([IVX]{1,4})\b(?!’[a-z]{2})', lambda m: m.group(1) + ' the ' + ORD[m.group(2)] if m.group(2) in ORD and not (m.group(2) == 'I' and not re.match(r'(?:Carol|Henry|Elizabeth|Charles|Napoleon|Wilhelm)$', m.group(1))) else m.group(0), s)
    s = re.sub(r'\bNo\. (?=\d)|#(?=\d)', 'number ', s)
    s = re.sub(r'\b([2-9])0s\b', lambda m: TENS[int(m.group(1))][:-1] + 'ies', s)      # in his 40s
    s = re.sub(r'\b([1-9])00s\b', lambda m: ONES[int(m.group(1))] + ' hundreds', s)
    s = re.sub(r'\b7([0-9])7s\b', lambda m: 'seven ' + two(int(m.group(1) + '7')) + 's', s)
    s = re.sub(r'\bB-(\d\d)s\b', lambda m: 'B ' + two(int(m.group(1))) + 's', s)
    s = re.sub(r'\b0(\d)/(\d\d)/(\d\d)\b', r'oh \1, \2, \3', s)
    s = s.replace('1/64 of', 'one sixty-fourth of').replace('1/200 of', 'one two-hundredth of').replace('10⁻³⁴', '10 to the minus 34')
    s = re.sub(r'(?<=[a-zA-Z])/(?=[a-zA-Z])', ' ', s)                  # go/no-go
    s = re.sub(r'(?<=\d)-(?=\d)', ' ', s)                             # 50-50, 4-9-4
    return re.sub(r'Ø ?(?=\d)', 'diameter ', s)

def spoken(text, rules, het=(), phon=(), words={}, names={}):
    if text in words:
        return '/' + words[text] + '/'   # sounds instead of letters
    s = numbers(text)
    for pat, rep in rules:
        s = re.sub(pat, rep, s)
    for w, say, how, pat in het:   # one spelling, two sounds (live, lead, read, use …): the words around decide
        def one(m):
            win = s[max(0, m.start() - 60):m.start()] + '⟦' + m.group(0) + '⟧' + s[m.end():m.end() + 60]
            hit = re.search(pat, win) is not None
            return (say[0].upper() + say[1:] if m.group(0)[0].isupper() else say) if hit == (how == 'if') else m.group(0)
        s = re.sub(r'\b(?:' + w + r')\b', one, s, flags=re.I)
    s = re.sub(r'<spell>(.*?)</spell>', lambda m: ' '.join('eigh' if c == 'A' else c for c in m.group(1)), s)   # a letter A alone would be read as the article “a”
    fix = ''.join('⦃' + a + '>' + b + '⦄' for pat, a, b in phon if re.search(pat, s, re.I))   # applied to the sounds in render()
    if names:   # a name with its own sounds: ⟪…⟫ goes to the voice as it is; ’s is added in sounds, too
        pat = r'(?<![\w-])(' + '|'.join(re.escape(n) for n in sorted(names, key=len, reverse=True)) + r')(’s)?(?!\w)'
        s = re.sub(pat, lambda m: '⟪' + names[m.group(1)] + (('s' if names[m.group(1)][-1] in 'ptkfθ' else 'ᵻz' if names[m.group(1)][-1] in 'szʃʒ' else 'z') if m.group(2) else '') + '⟫', s)
    return re.sub(r'\s+', ' ', s).strip() + fix

def pieces(s, original=None):
    """Cut a spoken sentence into (text, pause after) pieces. No cut inside numbers (3,000; 6.5) or after abbreviations."""
    out, buf = [], ''
    i = 0
    while i < len(s):
        ch = s[i]
        buf += ch
        nxt = s[i + 1] if i + 1 < len(s) else ''
        pause = None
        if ch == ',' and not (nxt.isdigit() and buf[-2:-1].isdigit()):
            pause = PAUSE_COMMA
        elif ch in ';:—':
            pause = PAUSE_MID
        elif ch in '.?!' and not nxt.isdigit():
            if not (ch == '.' and re.search(ABBR + r'$', buf)):
                pause = PAUSE_STOP
        if pause is not None:
            while i + 1 < len(s) and s[i + 1] in '”"’)':   # keep closing quotes with the piece
                i += 1; buf += s[i]
            if i + 1 >= len(s) or s[i + 1] == ' ':
                if buf.strip(' —'):
                    out.append((buf.strip(' —'), pause))
                buf = ''
        i += 1
    if buf.strip(' —'):
        out.append((buf.strip(' —'), PAUSE_WORD))
    if out and re.search(r'[.?!]["”’)]*$', original or s):   # e.g. "8 p.m." became "8 P M": still a full stop
        out[-1] = (out[-1][0], PAUSE_STOP)
    return out

def trim(a, sr, thr=0.008, keep=0.03):
    import numpy as np
    idx = np.where(np.abs(a) > thr)[0]
    if not len(idx):
        return a[:0]
    k = int(keep * sr)
    return a[max(0, idx[0] - k): idx[-1] + k]

def ensure_model():
    os.makedirs(MODEL_DIR, exist_ok=True)
    for f in FILES:
        p = os.path.join(MODEL_DIR, f)
        if not os.path.exists(p):
            print('downloading', f, '…', flush=True)
            urllib.request.urlretrieve(MODEL_URL + f, p + '.part'); os.replace(p + '.part', p)
    from kokoro_onnx import Kokoro
    return Kokoro(os.path.join(MODEL_DIR, FILES[0]), os.path.join(MODEL_DIR, FILES[1]))

def render(k, text, voice, original=None):
    import numpy as np
    parts, sr = [], 24000
    fix = re.findall('⦃(.*?)>(.*?)⦄', text); text = re.sub('⦃.*?⦄', '', text)
    for t, pause in ([(text, PAUSE_WORD)] if text.startswith('/') and text.endswith('/') else pieces(text, original)):
        if t.startswith('/') or fix or '⟪' in t:
            ph = t.strip('/') if t.startswith('/') else ''.join(x[1:-1] if x[0] == '⟪' else (' ' if x[0] == ' ' else '') + k.tokenizer.phonemize(x, 'en-us') + (' ' if x[-1] == ' ' and x.strip() else '') for x in re.split('(⟪.*?⟫)', t) if x)
            for a0, b0 in fix:
                ph = ph.replace(a0, b0)
            a, sr = k.create(ph, voice=VOICES[voice], speed=SPEED, lang='en-us', is_phonemes=True)
        else:
            a, sr = k.create(t, voice=VOICES[voice], speed=SPEED, lang='en-us')
        a = trim(np.asarray(a, dtype=np.float32), sr)
        parts += [a, np.zeros(int(pause * sr), dtype=np.float32)]
    return np.clip(np.concatenate([np.zeros(int(LEAD * sr), dtype=np.float32)] + parts) * GAIN.get(voice, 1), -1, 1), sr

def to_mp3(a, sr, path):
    import soundfile as sf
    buf = io.BytesIO(); sf.write(buf, a, sr, format='WAV', subtype='PCM_16')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'wav', '-i', 'pipe:0', '-ac', '1', '-ar', str(sr), '-b:a', BITRATE, path + '.part.mp3'], input=buf.getvalue(), check=True)
    os.replace(path + '.part.mp3', path)

def mp3_len(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True, check=True)
    return round(float(r.stdout.strip()), 2)

def write_index(man, shard=None):
    if shard is not None:   # parallel run: each process keeps its own part; a normal run merges them
        with open(os.path.join(AUDIO, f'manifest.part{shard}.json'), 'w') as f:
            json.dump(man, f, ensure_ascii=False)
        return
    for k, v in man.items():   # length in seconds, for the player's time bar (older records had none)
        if 'd' not in v and os.path.exists(os.path.join(AUDIO, k + '.mp3')):
            v['d'] = mp3_len(os.path.join(AUDIO, k + '.mp3'))
    idx = {k: v['v'] + ':' + v['h'][:4] + (':' + str(round(v['d'] * 10)) if 'd' in v else '') for k, v in sorted(man.items())}
    with open(os.path.join(AUDIO, 'index.js'), 'w') as f:
        f.write('// Made by tools/make-audio.py: texts with a recorded AI voice (Kokoro-82M). key = EI.audioKey(text); value = voice (h = Heart, b = Bella, m = Michael, f = Fenrir), version, length in tenths of a second, joined by colons.\n')
        f.write('EI.audioIndex = ' + json.dumps(idx, separators=(',', ':')) + ';\n')
    with open(os.path.join(AUDIO, 'manifest.json'), 'w') as f:
        json.dump(man, f, ensure_ascii=False, indent=0, sort_keys=True)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--merge', action='store_true', help='join the parts of a --shard run and make nothing'); ap.add_argument('--count', action='store_true', help='print how many files have to be made or removed'); ap.add_argument('--only'); ap.add_argument('--check', action='store_true'); ap.add_argument('--limit', type=int, default=0); ap.add_argument('--index-only', action='store_true', help='only rebuild audio/index.js from what exists (keeps part files)'); ap.add_argument('--shard', help='k/n: make every n-th file, for running n processes at once')
    o = ap.parse_args()
    items = json.loads(subprocess.run(['node', os.path.join(ROOT, 'tools', 'audio-items.js')], capture_output=True, check=True, text=True).stdout)
    lex = json.load(open(os.path.join(ROOT, 'tools', 'audio-lexicon.json'))); rules, het = lex['rules'], lex.get('heteronyms', [])
    os.makedirs(AUDIO, exist_ok=True)
    mp = os.path.join(AUDIO, 'manifest.json')
    man = json.load(open(mp)) if os.path.exists(mp) else {}
    parts = [f for f in os.listdir(AUDIO) if f.startswith('manifest.part')]
    for f in parts:
        man.update(json.load(open(os.path.join(AUDIO, f))))
    want = {}
    for it in items:
        sp = spoken(it['text'], rules, het, lex.get('phonemes', []), lex.get('words', {}), lex.get('names', {}))
        want[it['key']] = dict(v=it['voice'], t=it['text'], s=sp, src=it['src'], h=hashlib.sha1((sp + '|' + it['voice'] + '|' + CFG + (f"|{GAIN[it['voice']]}" if it['voice'] in GAIN else '')).encode()).hexdigest()[:10])
    todo = [k for k, w in want.items() if man.get(k, {}).get('h') != w['h'] or not os.path.exists(os.path.join(AUDIO, k + '.mp3'))]
    stale = [k for k in man if k not in want]
    if o.count:
        print(len(todo) + len(stale)); return
    if o.only:
        todo = [k for k in todo if want[k]['src'].startswith(o.only.replace('word:', 'word ')) or (o.only.startswith('word:') and want[k]['src'] == 'example ' + o.only[5:])]
    print(f'{len(want)} texts · {len(todo)} to make · {len(stale)} no longer used', file=sys.stderr if o.count else sys.stdout, flush=True)
    if o.index_only:
        man = {k: v for k, v in man.items() if os.path.exists(os.path.join(AUDIO, k + '.mp3'))}
        write_index(man); print(f'index: {len(man)} files'); return
    if o.check:
        sys.exit(1 if todo or stale else 0)
    if not o.only and not o.shard:
        for k in stale:
            try: os.remove(os.path.join(AUDIO, k + '.mp3'))
            except FileNotFoundError: pass
            man.pop(k)
    if o.merge:
        todo = []
    shard = None
    if o.shard:
        i, n = map(int, o.shard.split('/')); shard = i; todo = todo[i::n]
        man = {}   # this process records only its own files
    if o.limit:
        todo = todo[:o.limit]
    k = ensure_model() if todo else None
    t0 = time.time()
    for n, key in enumerate(todo, 1):
        w = want[key]
        a, sr = render(k, w['s'], w['v'], w['t'])
        to_mp3(a, sr, os.path.join(AUDIO, key + '.mp3'))
        man[key] = {'v': w['v'], 'h': w['h'], 't': w['t'], 'd': round(len(a) / sr, 2)} | ({'s': w['s']} if w['s'] != w['t'] else {})
        if n % 25 == 0 or n == len(todo):
            write_index(man, shard)
            el = time.time() - t0
            print(f'{n}/{len(todo)}  {el/60:.1f} min  ~{el/n*(len(todo)-n)/60:.0f} min left', flush=True)
    write_index(man, shard)
    if shard is not None:
        print('part done'); return
    for f in parts:
        os.remove(os.path.join(AUDIO, f))
    size = sum(os.path.getsize(os.path.join(AUDIO, f)) for f in os.listdir(AUDIO) if f.endswith('.mp3'))
    vc = {v: sum(1 for m in man.values() if m['v'] == v) for v in VOICES}
    print(f'done: {len(man)} files, {size/1e6:.1f} MB, voices {vc}')

if __name__ == '__main__':
    main()
