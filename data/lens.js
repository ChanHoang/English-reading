/* The verbs of a sentence. EI.verbs(text) → [{ i, n, t, id, base, pass, neg, q }]: position and length in the text, the words,
   the tense (ids of data/verbs.js, or 'used', 'fip', 'mod', 'modp', 'cond') and the plain verb.
   It only names a verb when the words around it leave no doubt: "a man called William" or "books printed in 1906" are left out.
   Tests: tools/test-lens.js (sentences with known answers); node tools/test-lens.js --sample 80 prints a sample of the stories to read by eye. */
(() => {
  const set = s => new Set(s.split(' '));
  let P = null, PP = null, B = null, REG = null, NOUN = null;
  const AMB = set('read put cut hit hurt let set cost shut split spread quit bet bid cast shed upset burst wound found ground lay left felt saw rose bore light fell');
  const ADJ = set('interested married tired excited worried surprised closed gone done lost broken bored scared frightened annoyed pleased used supposed allowed born called named known located dressed drunk mistaken experienced satisfied disappointed confused shocked ashamed crowded limited advanced finished prepared retired united complicated qualified armed determined committed involved injured engaged connected related alarmed amazed delighted embarrassed left hidden stuck frozen loaded lit torn worn delayed skilled educated ready animated');
  const ADV = set('not never already also still just always often only even soon now then ever probably perhaps usually sometimes really almost finally first again once no longer simply actually certainly quite nearly both all long quickly slowly');
  const SUBJ = set('i he she it they we who you'), PLUR = set('i you we they'), SING = set('he she it');
  const MOD = set('can could may might must should shall'), PN = set('i you he she it we they this that there');
  const norm = w => w.toLowerCase().replace(/’/g, "'");
  const init = () => {
    if (P) return; P = {}; PP = {}; B = new Set(); REG = {}; NOUN = new Set();
    EI.IRR.forEach(([b, p, q]) => { B.add(b); if (p !== b) P[p] = b; PP[q] = b; if (b === 'be') P.were = b; });
    const put = b => { if (B.has(b) && EI.IRR.some(x => x[0] === b && !/ed$/.test(x[1]))) return; B.add(b); const y = /[^aeiou]y$/.test(b), e = /e$/.test(b), d = /^[^aeiou]*[aeiou][bdgmnprt]$/.test(b) || /^(refer|control|prefer|permit|occur|admit|commit|regret|equip|submit|transfer)$/.test(b); const f = e ? b + 'd' : y ? b.slice(0, -1) + 'ied' : d ? b + b.slice(-1) + 'ed' : b + 'ed'; REG[f] = b; PP[f] = PP[f] || b; if (d) { REG[b + 'ed'] = b; } };
    Object.values(EI.W || {}).forEach(e => { const w = e.hw.toLowerCase(), p = e.pos.split(',').map(x => x.trim()); if (/[^a-z]/.test(w)) return; if (p.includes('v')) put(w); if (p.includes('n')) NOUN.add(w); });
    'call play look talk walk open start stop watch study use clean cook wait listen answer change move check measure print test repair arrive visit enjoy decide plan agree receive reply live work love like want need ask help add describe die follow turn join fail pass carry cry try marry worry hurry copy bury jump kick knock laugh smile shout climb count cover drop fill fix hand happen hope invent join land last lift lock miss offer order own pack paint park pick point pour press promise pull push rain reach remember rent rest return save seem serve share sign smell sound stay step stretch suggest surround taste thank touch train travel treat trust wash wave whisper wish wonder wrap yell appear believe belong borrow breathe cause close collect compare complain continue cross dance deliver depend design destroy develop disappear discover divide dress earn encourage end expect explain explode explore express fear finish float fold force form gather greet guard guess guide hate heat hunt hurry imagine improve include increase inform insist introduce invite kill kiss lead learn lick limit list load look manage mark match matter melt mention mix name note notice nod obey object observe open owe pray prefer prepare pretend prevent produce protect prove provide publish punish raise realize recognize record reduce refuse remain remind remove repeat replace report rescue roll rub rule rush sail scare search select separate serve settle shock shop slip slow solve sort spill spoil stare stir store strike struggle suck suffer suit supply support suppose surprise survive swallow tie tire tour trade translate trap type vanish warn waste water weigh welcome whistle fart crash burn die'.split(' ').forEach(put);
  };
  const ingOf = w => { if (!/ing$/.test(w)) return null; const c = w.slice(0, -3); return B.has(c) ? c : B.has(c + 'e') ? c + 'e' : B.has(c.slice(0, -1)) && c.slice(-1) === c.slice(-2, -1) ? c.slice(0, -1) : /y$/.test(c) && B.has(c.slice(0, -1) + 'ie') ? c.slice(0, -1) + 'ie' : null; };
  const s3 = w => { if (!/s$/.test(w) || /ss$/.test(w)) return null; if (w === 'has' || w === 'is' || w === 'does') return null; if (w === 'goes') return 'go'; const a = w.slice(0, -1), b = w.slice(0, -2); return B.has(a) ? a : /ies$/.test(w) && B.has(w.slice(0, -3) + 'y') ? w.slice(0, -3) + 'y' : /es$/.test(w) && B.has(b) ? b : null; };
  EI.verbs = text => {
    init();
    const W = [], re = /[A-Za-z]+(?:[’'][A-Za-z]+)?|[0-9][0-9,.]*|[.,;:!?“”"()—–-]/g; let m; const out = [];
    while ((m = re.exec(text))) W.push({ w: norm(m[0]), i: m.index, e: m.index + m[0].length, x: /[A-Za-z]/.test(m[0]) });
    // he's / they've / I'd / don't → two parts at one place
    const T = []; W.forEach(o => {
      const c = o.w.match(/^(.*)'(s|re|ve|ll|d|m)$/), n = o.w.match(/^(.*)n't$/);
      if (n) { const a = { ca: 'can', wo: 'will' }[n[1]] || n[1]; T.push(Object.assign({}, o, { w: a }), Object.assign({}, o, { w: 'not', in: 1 })); }
      else if (c && (c[2] !== 's' || PN.has(c[1]) || /^(what|who|where|how|let)$/.test(c[1]))) { T.push(Object.assign({}, o, { w: c[1] })); T.push(Object.assign({}, o, { w: { re: 'are', ve: 'have', ll: 'will', d: "'d", m: 'am', s: "'s" }[c[2]], in: 1 })); }
      else T.push(o); });
    const w = k => (T[k] ? T[k].w : ''), adv = k => ADV.has(w(k)) || (/ly$/.test(w(k)) && w(k).length > 4 && !B.has(w(k)));
    const skip = k => { let c = 0; while (T[k] && c < 3 && adv(k)) { k++; c++; } return k; };
    const add = (a, b, id, base, o) => { out.push(Object.assign({ i: T[a].i, n: T[b].e - T[a].i, t: text.slice(T[a].i, T[b].e), id, base, a, b }, o)); return b; };
    const start = k => k === 0 || /^[.!?“”"]$/.test(w(k - 1)) || /^(what|where|when|why|how|who|which)$/.test(w(k - 1));
    // the subject between the helping verb and the main verb of a question: one pronoun, or "the/his + noun"
    const inv = k => { if (PN.has(w(k)) || /^(anybody|anyone|somebody|someone|everybody|everyone|nobody)$/.test(w(k))) return k + 1; if (/^(the|a|an|his|her|their|its|my|your|our|these|those|this|that)$/.test(w(k)) && T[k + 1] && T[k + 1].x) return k + 2; return k; };
    for (let k = 0; k < T.length; k++) {
      const x = w(k); if (!T[k].x && !T[k].in) continue;
      const Q = start(k) && !T[k].in, prev = w(k - 1);
      let j, neg;
      const go = from => { let y = from; if (Q) y = inv(y); const z = skip(y); neg = false; for (let u = k + 1; u < z; u++) if (w(u) === 'not' || w(u) === 'never') neg = true; return z; };
      if (x === 'have' || x === 'has' || x === 'had' || (x === "'d" && PP[w(skip(k + 1))] && !B.has(w(skip(k + 1))) && !/^(better|rather)$/.test(w(k + 1))) || (x === "'s" && /^(been|got|already|become)$/.test(w(k + 1)))) {
        const p = x === 'had' || x === "'d"; j = go(k + 1); const y = w(j);
        if (y === 'been') { const z = skip(j + 1), v = w(z), g = ingOf(v); if (g) { k = add(k, z, p ? 'pfc' : 'ppc', g, { neg, q: Q }); continue; } if (PP[v] && v !== 'been' && !ADJ.has(v)) { k = add(k, z, p ? 'pf' : 'pp', PP[v], { pass: 1, neg, q: Q }); continue; } k = add(k, j, p ? 'pf' : 'pp', 'be', { neg, q: Q }); continue; }
        if (PP[y] && y !== 'been' && !(NOUN.has(y) && j === k + 1 && AMB.has(y)) && !(/^(a|an|the|no|some|to|his|her)$/.test(w(j - 1)))) { k = add(k, j, p ? 'pf' : 'pp', PP[y], { neg, q: Q }); continue; }
        if (x === "'d" || x === "'s") continue;
        if (y === 'to' && B.has(w(j + 1))) { k = add(k, j + 1, 'mod', w(j + 1), { neg, q: Q, m: x + ' to' }); continue; }
        if (prev === 'to' || MOD.has(prev) || prev === 'will' || prev === 'would' || prev === 'not' || prev === 'did') continue;
        if (!Q) add(k, k, p ? 's' : 'ps', 'have', {}); continue;
      }
      if (/^(am|is|are|was|were|'s)$/.test(x)) {
        const p = x === 'was' || x === 'were'; j = go(k + 1); const y = w(j);
        if (y === 'going' && w(j + 1) === 'to' && B.has(w(j + 2)) && w(j + 2) !== 'be') { k = add(k, j + 2, p ? 'fip' : 'g', w(j + 2), { neg, q: Q }); continue; }
        if (y === 'going' && w(j + 1) === 'to' && w(j + 2) === 'be') { const z = skip(j + 3); k = PP[w(z)] ? add(k, z, p ? 'fip' : 'g', PP[w(z)], { pass: 1, neg, q: Q }) : add(k, j + 2, p ? 'fip' : 'g', 'be', { neg, q: Q }); continue; }
        if (y === 'being' && PP[w(skip(j + 1))]) { const z = skip(j + 1); k = add(k, z, p ? 'c' : 'pc', PP[w(z)], { pass: 1, neg, q: Q }); continue; }
        const g = ingOf(y); if (g && !/^(convincing|interesting|surprising|boring|exciting|missing|amazing|willing|frightening|annoying|building|meeting|feeling|painting|drawing|beginning|ending|meaning|thing|king|ring|nothing|something|anything|everything|during|morning|evening|wedding|clothing|ceiling|string|spring|wing|training|warning|printing|cutting|driving|swimming|dancing|singing|cooking|fishing|shopping|reading|writing|engineering|charming|confusing|disappointing|moving|living)$/.test(y)) { k = add(k, j, p ? 'c' : 'pc', g, { neg, q: Q }); continue; }
        if (g && /^(cutting|driving|swimming|dancing|singing|cooking|reading|writing|moving|living|building|painting|drawing)$/.test(y) && SUBJ.has(Q ? w(j - 1) : prev)) { k = add(k, j, p ? 'c' : 'pc', g, { neg, q: Q }); continue; }
        if (PP[y] && y !== 'been' && !ADJ.has(y) && !(AMB.has(y) && !/^(found|cut|set|put|hit|read|left)$/.test(y)) && x !== "'s" && !/^(a|an|the|very|so|too)$/.test(w(j - 1)) && PP[y] !== 'have' && PP[y] !== 'come' && PP[y] !== 'become' && PP[y] !== 'go') { k = add(k, j, p ? 's' : 'ps', PP[y], { pass: 1, neg, q: Q }); continue; }
        if (x !== "'s" || !PP[y]) { add(k, k, p ? 's' : 'ps', 'be', { neg: w(k + 1) === 'not', q: Q }); } continue;
      }
      if (x === 'will' || x === 'would' || MOD.has(x) || x === 'cannot' || (x === "'d" && B.has(w(skip(k + 1))))) {
        if (/^(the|a|his|her|my|their|free|strong|own)$/.test(prev) || (NOUN.has(x) && /^(a|the|of|tin|one)$/.test(prev))) continue;
        const wl = x === 'will', wd = x === 'would' || x === "'d"; j = go(k + 1); let y = w(j);
        if (y === 'have' && w(j + 1) === 'to' && B.has(w(j + 2))) { k = add(k, j + 2, wl ? 'w' : wd ? 'cond' : 'mod', w(j + 2), { neg, q: Q, m: x }); continue; }
        if (y === 'have') { const z = skip(j + 1), v = w(z); if (v === 'been') { const u = skip(z + 1), g = ingOf(w(u)); if (g || (PP[w(u)] && !ADJ.has(w(u)))) { k = add(k, u, wl ? 'fp' : 'modp', g || PP[w(u)], { pass: g ? 0 : 1, neg, q: Q, m: x }); continue; } k = add(k, z, wl ? 'fp' : 'modp', 'be', { neg, q: Q, m: x }); continue; } if (PP[v]) { k = add(k, z, wl ? 'fp' : 'modp', PP[v], { neg, q: Q, m: x }); continue; } }
        if (y === 'be') { const z = skip(j + 1), g = ingOf(w(z)); if (g && !/^(interesting|surprising|boring|nothing|something|anything|missing|willing)$/.test(w(z))) { k = add(k, z, wl ? 'fc' : wd ? 'cond' : 'mod', g, { neg, q: Q, m: x }); continue; } if (PP[w(z)] && !ADJ.has(w(z)) && !AMB.has(w(z))) { k = add(k, z, wl ? 'w' : wd ? 'cond' : 'mod', PP[w(z)], { pass: 1, neg, q: Q, m: x }); continue; } k = add(k, j, wl ? 'w' : wd ? 'cond' : 'mod', 'be', { neg, q: Q, m: x }); continue; }
        if (B.has(y) || y === 'do' || y === 'have') { k = add(k, j, wl ? 'w' : wd ? 'cond' : 'mod', y, { neg, q: Q, m: x }); } continue;
      }
      if (x === 'do' || x === 'does' || x === 'did') {
        j = go(k + 1); const y = w(j);
        if ((neg || Q || w(k + 1) === 'not') && (B.has(y) || y === 'have') && (j > k + 1)) { k = add(k, j, x === 'did' ? 's' : 'ps', y, { neg, q: Q }); continue; }
        if (x === 'did' && !Q && SUBJ.has(prev)) add(k, k, 's', 'do', {}); else if (x !== 'did' && !Q && SUBJ.has(prev)) add(k, k, 'ps', 'do', {}); continue;
      }
      if (x === 'used' && w(k + 1) === 'to' && (B.has(w(k + 2)) || w(k + 2) === 'be') && (() => { let u = k - 1; while (u >= 0 && adv(u)) u--; return SUBJ.has(w(u)) || /^(there|people|this|that|everybody|nobody|and)$/.test(w(u)); })()) { k = add(k, k + 2, 'used', w(k + 2), {}); continue; }
      if (T[k].in) continue;
      // one-word verbs: only after a clear subject, or with a form that can be nothing else
      let q = k - 1; while (q >= 0 && adv(q)) q--; const s = w(q), wh = /^(who|that|which)$/.test(s);
      if (P[x] && x !== 'were' && !PP[x] && x !== 'lay' && x !== 'saw' && x !== 'rose' && x !== 'bore' && x !== 'wound' && x !== 'fell' && s !== 'to') { add(k, k, 's', P[x], {}); continue; }
      if ((x === 'saw' || x === 'fell' || x === 'rose' || x === 'lay') && s !== 'to' && !/^(a|an|the|red|white|one|to|down|hand)$/.test(s)) { add(k, k, 's', { saw: 'see', fell: 'fall', rose: 'rise', lay: 'lie' }[x], {}); continue; }
      const pb = P[x] || REG[x];
      if (pb && x !== 'used' && x !== 'born') {
        const nx = w(k + 1), obj = /^(the|a|an|his|her|their|its|my|our|your|him|them|it|me|us|this|these|that|up|out|away|down|off|back|over|to|into|himself|herself|themselves|everything|nothing|something|everybody|nobody|one|two|three|more|no|very|not)$/.test(nx);
        if (SUBJ.has(s) || /^(nobody|everybody|somebody|everyone|someone|nothing|everything|something)$/.test(s)) { add(k, k, 's', pb, {}); continue; }
        if (wh && !AMB.has(x)) { add(k, k, 's', pb, {}); continue; }
        const last = out[out.length - 1], same = last && last.id === 's' && !last.pass && !T.slice(last.b + 1, k).some(z => /^[.!?;:]$/.test(z.w));
        if ((prev === 'and' || prev === 'then' || prev === 'or' || prev === 'but' || (prev === ',' && w(k - 2) !== ',')) && same) { add(k, k, 's', pb, {}); continue; }
        const cl = (() => { let u = k - 1, c = 0; while (u >= 0 && !/^[.,;:!?“”"()—–]$/.test(w(u)) && !/^(and|but|so|because|when|while|before|after|until|if|although|then|that|as|than|where|who|which)$/.test(w(u))) { if (T[u].x) c++; if (out.some(z => u >= z.a && u <= z.b)) return -1; u--; } return c; })();
        if (cl > 0 && cl < 5 && obj && !/^(called|named|made|based|given|written|known|seen|taken|found|built|sold|sent|held|kept|left|told|paid|bought|brought|lost|won|led|caught|taught|hung|cut|set|put|read|hit|let|cost|hurt|printed|published|painted|used)$/.test(x) && !/^(of|in|on|at|for|with|from|by|to|the|a|an|very|his|her|their)$/.test(prev)) { add(k, k, 's', pb, {}); continue; }
        if (cl > 0 && cl < 5 && /^(told|paid|bought|brought|kept|held|sent|sold|won|lost|led|caught|taught|left|found|built|made|cost)$/.test(x) && /^(the|a|an|his|her|their|its|him|them|it|me|us|this|that|everything|nothing)$/.test(nx) && !/^(of|in|on|at|for|with|from|by|to|the|a|an|very|his|her|their)$/.test(prev)) { add(k, k, 's', pb, {}); continue; }
        continue;
      }
      if (SING.has(s) || (wh && s !== 'that')) { const b = s3(x); if (b) { add(k, k, 'ps', b, {}); continue; } }
      if (PLUR.has(s) && B.has(x) && !P[x] && !Object.values(P).includes(null) && !/^(all|both|like|back|down|out|even|well|right|too|long|close|own|last|clean|dry|open|warm|present|better|welcome|free|slow|cool|clear)$/.test(x) && !(AMB.has(x) && x !== 'let') && !(q > 0 && /^(do|does|did|can|could|will|would|may|might|must|should|shall|let|help|make|made|see|saw|hear|heard|are|were|have|had|to|for|with|of|about|than|if|when)$/.test(w(q - 1)) && !/^(if|when)$/.test(w(q - 1)))) { add(k, k, 'ps', x, {}); continue; }
    }
    return out;
  };
})();
