/* Usage: node tools/test-lens.js            the sentences below must give these verbs
          node tools/test-lens.js --sample N  N random sentences of the stories with the verbs found, to read by eye
          node tools/test-lens.js --count     how many verbs of each tense there are in the stories */
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..');
const ctx = { window: {}, console, localStorage: { getItem: () => null, setItem() {} } }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx); run('js/core.js'); ctx.EI = ctx.window.EI; run('data/manifest.js');
const EI = ctx.EI; EI.files.filter(f => !f.startsWith('audio/')).forEach(run); EI.index();
const show = s => EI.verbs(s).map(v => v.t + '=' + v.id + (v.pass ? 'p' : '')).join('; ');
const A = process.argv; if (A[2] === '--sample') { const all = EI.R.flatMap(r => r.S.map(o => [r.id, o.plain])); let x = +(A[4] || 7); for (let i = 0; i < +A[3]; i++) { x = (x * 1103515245 + 12345) % 2147483648; const [id, s] = all[x % all.length]; console.log(s + '\n    ' + show(s)); } process.exit(0); }
if (A[2] === '--count') { const n = {}; let no = 0, all = 0; EI.R.forEach(r => r.S.forEach(o => { const v = EI.verbs(o.plain); all++; if (!v.length) no++; v.forEach(z => { const k = z.id + (z.pass ? 'p' : ''); n[k] = (n[k] || 0) + 1; }); })); console.log(n, 'sentences ' + all + ', without a verb found ' + no); process.exit(0); }
const T = `He had forgotten to make a tail.|had forgotten=pf
Rats had eaten the barley in their fields, and winter was coming.|had eaten=pf; was coming=c
The tables were moved yesterday.|were moved=sp
A man called William lived in the same abbey.|
Books printed in 1906 are old.|are=ps
They have been building the castle since 1997.|have been building=ppc
The painting has already been stolen.|has already been stolen=ppp
Did he try again?|Did he try=s
Nobody knows what he does.|he=x
He used to live here.|used to live=used
She was going to call him.|was going to call=fip
We are going to visit France.|are going to visit=g
If I had known, I would have come.|had known=pf; would have come=modp
You should have checked it.|should have checked=modp
They don’t want to go.|don’t want=ps
I’ll be waiting for you at ten.|I’ll be waiting=fc
By Friday they will have finished the job.|will have finished=fp
He went home and opened the door.|went=s; opened=s
She is interested in history.|is=ps
It’s been a long day.|It’s been=pp
He’d met the man before.|He’d met=pf
The bridge will be built next year.|will be built=wp
He can swim, but he cannot fly.|can swim=mod; cannot fly=mod
There used to be a gravestone here.|used to be=used
What does it mean?|does it mean=ps
The king had a dog.|had=s
They had to wait.|had to wait=mod
He was wearing a red hat.|was wearing=c
The part is being measured now.|is being measured=pcp`.split('\n').filter(l => !/=x$/.test(l));
let bad = 0; T.forEach(l => { const [s, w] = l.split('|'), g = show(s); if (g !== w) { bad++; console.log('FAIL ' + s + '\n  want ' + w + '\n  got  ' + g); } });
console.log((T.length - bad) + '/' + T.length + ' sentences right'); process.exit(bad ? 1 : 0);
