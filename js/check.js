/* "Check my text" (v0.22): finds mistakes that Vietnamese learners often make, and words that look misspelled.
   Everything runs in the browser; nothing is sent anywhere. The rules only speak when they are nearly sure, so a text without
   remarks is not proved right. tools/test-check.js runs the rules over every sentence of the stories (all correct English:
   there must be almost no remarks) and over the wrong sentences of the grammar lessons.
   EI.check(text) -> [{ i, n, fix, vi, g }]: position, length, suggested text ('' = remove, null = no single answer), reason, grammar lesson. */
(function () {
'use strict';
const EI = window.EI;
const set = s => new Set(s.trim().split(/\s+/));
// base past participle
const IRR = `be was been|become became become|begin began begun|bend bent bent|bite bit bitten|blow blew blown|break broke broken|bring brought brought|build built built|burn burned burned|buy bought bought|catch caught caught|choose chose chosen|come came come|cost cost cost|cut cut cut|dig dug dug|do did done|draw drew drawn|drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feed fed fed|feel felt felt|fight fought fought|find found found|fly flew flown|forget forgot forgotten|freeze froze frozen|get got gotten|give gave given|go went gone|grow grew grown|hang hung hung|have had had|hear heard heard|hide hid hidden|hit hit hit|hold held held|hurt hurt hurt|keep kept kept|know knew known|lead led led|leave left left|lend lent lent|let let let|lose lost lost|make made made|mean meant meant|meet met met|pay paid paid|put put put|quit quit quit|bet bet bet|beat beat beaten|bind bound bound|light lit lit|lay laid laid|lie lay lain|seek sought sought|swear swore sworn|sweep swept swept|spin spun spun|wind wound wound|read read read|ride rode ridden|ring rang rung|rise rose risen|run ran run|say said said|see saw seen|sell sold sold|send sent sent|set set set|shake shook shaken|shoot shot shot|show showed shown|shut shut shut|sing sang sung|sink sank sunk|sit sat sat|sleep slept slept|speak spoke spoken|spend spent spent|split split split|spread spread spread|stand stood stood|steal stole stolen|stick stuck stuck|strike struck struck|swim swam swum|take took taken|teach taught taught|tear tore torn|tell told told|think thought thought|throw threw thrown|understand understood understood|wake woke woken|wear wore worn|win won won|write wrote written`.split('|').map(x => x.split(' '));
const PAST = {}, PP = {}, BASE = {}; IRR.forEach(([b, p, q]) => { BASE[b] = [p, q]; if (p !== b) PAST[p] = b; if (q !== b) PP[q] = b; });
const REG = 'work live like love want need ask call help play look talk walk open close start finish stop watch learn study use try clean cook wait listen answer change move check measure send print test repair arrive visit enjoy decide plan agree inspect report confirm receive reply attach update fix install explain discuss happen invent produce improve create believe remember travel carry return'.split(' ');
const NOUNY = set('work love help play look talk walk start finish stop watch study use try cook change move check measure print test repair visit plan report reply update fix need call answer return cut hit cost show run ride drink drive fall fight find hold lead read ring rise set shake shot sleep split spread stand stick strike swim tear throw wear win open close clean travel own let hurt burn wake left mean like feed sink catch break bend bite blow leave steal shoot shut feel leave');
let VB = null, NN = null, ADJ = null, FORMS = null; const ADV = new Set('later even still yet both also next first last soon better well fast hard long right lower most just only'.split(' '));
const isB = w => VB.has(w) && !PAST[w];
const YU = /^(uni([^nm]|$)|us[aeiu]|uti|uto|ura|ure|uro|uk|ufo|eu|ewe|one|once|ubi|unan)/;
const init = () => {
  if (VB) return; VB = new Set([...Object.keys(BASE), ...REG]); NN = new Set(); ADJ = new Set(); const other = new Set();
  Object.values(EI.W).forEach(e => { const w = e.hw.toLowerCase(); if (/[^a-z]/.test(w)) return; const p = e.pos.split(',').map(x => x.trim()); if (p.includes('v') && !PAST[w]) VB.add(w); if (p.includes('n')) NN.add(w); if (p.includes('adj')) ADJ.add(w); if (p.includes('adv')) ADV.add(w); if (!p.includes('v')) other.add(w); });
  'good bad big small new old hot cold happy sad busy late early ready sick ill tired hungry angry afraid sorry sure free nice kind tall short long high low fast slow easy hard difficult important expensive cheap young strong weak heavy light clean dirty full empty beautiful famous friendly interested married able wrong right careful'.split(' ').forEach(w => ADJ.add(w));
  'time number size warm cool light part box car book day week month year hour minute machine report file drawing problem person company customer supplier mold sample tool table phone computer house school friend teacher student worker manager engineer job shift picture question word story line hole edge point plate piece result country city'.split(' ').forEach(w => NN.add(w));
  'time number warm cool lower water present last film train model project price face center own can place cost trip jump limit broadcast hand stop'.split(' ').forEach(w => { other.add(w); NOUNY.add(w); });
  VONLY = new Set([...VB].filter(w => !NOUNY.has(w) && !other.has(w) && !NN.has(w) && !ADJ.has(w)));
};
let VONLY = null;
const forms = () => {
  if (FORMS || !EI.forms) return FORMS; FORMS = new Set(); let p = '';
  EI.forms.split(' ').forEach(x => { p = p.slice(0, parseInt(x[0], 36)) + x.slice(1); FORMS.add(p); }); return FORMS;
};
const s3 = v => v === 'have' ? 'has' : v === 'be' ? 'is' : v === 'do' ? 'does' : v === 'go' ? 'goes' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : /(s|x|z|ch|sh|o)$/.test(v) ? v + 'es' : v + 's';
const ing = v => v === 'be' ? 'being' : /ie$/.test(v) ? v.slice(0, -2) + 'ying' : /[^eoy]e$/.test(v) ? v.slice(0, -1) + 'ing' : dbl(v) ? v + v.slice(-1) + 'ing' : v + 'ing';
const dbl = v => /^[^aeiou]*[aeiou][bdgmnprt]$/.test(v) && !/^(open|happen|visit|listen)$/.test(v) || /^(begin|forget|admit|refer|control|prefer|permit|occur)$/.test(v);
const past = v => BASE[v] ? BASE[v][0] : /e$/.test(v) ? v + 'd' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ied' : dbl(v) ? v + v.slice(-1) + 'ed' : v + 'ed';
const pp = v => BASE[v] ? BASE[v][1] : past(v);
const un3 = w => { for (const c of [w === 'has' ? 'have' : w === 'does' ? 'do' : w === 'goes' ? 'go' : '', w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, '')]) if (c && c !== w && VB.has(c)) return c; return null; };
const unEd = w => { if (PAST[w]) return PAST[w]; if (!/ed$/.test(w)) return null; for (const c of [w.slice(0, -1), w.slice(0, -2), w.slice(0, -3) + 'y', w.slice(0, -3)]) if (VB.has(c) && past(c) === w) return c; return null; };
const plural = n => ({ person: 'people', man: 'men', woman: 'women', child: 'children', foot: 'feet', tooth: 'teeth', mouse: 'mice' }[n]) || (/[^aeiou]y$/.test(n) ? n.slice(0, -1) + 'ies' : /(s|x|z|ch|sh)$/.test(n) ? n + 'es' : /[^o]fe?$/.test(n) && /^(life|knife|wife|half|shelf|leaf)$/.test(n) ? n.replace(/fe?$/, 'ves') : n + 's');
const UNC = { equipments: 'equipment', informations: 'information', advices: 'advice', furnitures: 'furniture', homeworks: 'homework', softwares: 'software', knowledges: 'knowledge', feedbacks: 'feedback', luggages: 'luggage', machineries: 'machinery', researches: null, evidences: 'evidence', staffs: 'staff', traffics: 'traffic', trainings: null, datas: 'data', stuffs: 'stuff', slangs: 'slang' };
const SAMEPL = set('fish sheep deer species aircraft series means people children men women feet teeth data staff police folk bacteria craft media criteria sigma crew cattle');
const UNCN = set('water information equipment advice furniture homework software knowledge feedback money time news music work traffic research evidence energy air food paper glass metal plastic steel oil bread rice gold silver');
const DAYS = set('monday tuesday wednesday thursday friday saturday sunday january february april june july september october november december english vietnamese american british chinese japanese korean german french');
const cap = w => w[0].toUpperCase() + w.slice(1);
const V = { pp: 'present-perfect', ps: 'past-simple', sv: 'present-simple-vs-continuous', mo: 'modals-obligation', art: 'articles', q: 'quantifiers', cmp: 'comparatives', ger: 'gerund-infinitive', lnk: 'linking', con: 'contrast-linkers', pas: 'passive', pur: 'purpose-and-patterns', rs: 'reported-speech', te: 'too-enough' };

/* patterns on the plain text: [expression, suggested text (or a function; undefined = no remark), reason, grammar lesson] */
const OBJ = '(?:me|him|her|us|them)', JOB = 'engineer|teacher|student|doctor|worker|manager|operator|technician|driver|nurse|supplier|customer|inspector|leader';
const an = w => (/^[aeiou]/i.test(w) && !YU.test(w.toLowerCase()) ? 'an ' : 'a ') + w;
const ppAny = v => { v = v.toLowerCase(); return isB(v) && pp(v) !== v && !ADJ.has(v) ? pp(v) : PAST[v] && BASE[PAST[v]] && BASE[PAST[v]][1] !== v && !NN.has(v) && !/^(was|were|got|lay)$/.test(v) ? BASE[PAST[v]][1] : null; };
const PASSV = 'check|measure|repair|test|change|update|report|move|damage|order|plan|ship|need|drive|run|paint|print|record|design|use|mark|label|load|pack|sign|return|cut|store|control|process';
const COUNTRY = 'France|Japan|China|Vietnam|Germany|Korea|Taiwan|Thailand|England|Italy|Spain|India|Singapore|Malaysia|Indonesia|America|Australia|Mexico|Canada|Hanoi|Saigon';
const DET = '(?:the|this|that|my|your|our|his|her|their|its|each|every|one)', COLL = set('team police staff family group number majority lot rest public company government couple variety range series news pair crew audience percent half data people media none kind sort type set will can may it');
const sing = w => NN.has(w) && !/s$/.test(w) && !SAMEPL.has(w) && !COLL.has(w) && !ADJ.has(w), plur = w => /s$/.test(w) && !NN.has(w) && !SAMEPL.has(w) && !UNC[w] && NN.has(w.replace(/ies$/, 'y')) | NN.has(w.replace(/s$/, '')) | NN.has(w.replace(/es$/, '')) && !/(ss|us|is)$/.test(w) && !NN.has(w);
const RX = [
  [/\b(be|been|being) (?!like\b|home\b)([a-z]+)\b(?! \w+ing\b)/g, (m, t) => { const v = m[2], x = ppAny(v); if (!x || !(VONLY.has(v) || PAST[v] || (m[1] !== 'be' && new RegExp('^(' + PASSV + ')$').test(v)))) return undefined; return m[1] === 'being' || PAST[v] || /\b(to|must|should|can|could|has|have|will|would|may|might|cannot|not) $/.test(t.slice(0, -m[0].length)) && m[1] === 'be' ? m[1] + ' ' + x : null; }, 'Sau be / been / being là V3 (bị, được làm) hoặc V-ing (đang làm), không phải động từ nguyên mẫu.', 'passive-tenses'],
  [/\b(is|are|was|were|wasn't|weren't|isn't|aren't) ([a-z]+)\b/g, m => { const v = m[2]; if (/^(come|become|let|put|set|agree)$/.test(v)) return undefined; const x = ppAny(v); return x && (VONLY.has(v) || PAST[v]) ? (PAST[v] ? m[1] + ' ' + x : null) : undefined; }, 'Sau be là V3 (bị, được làm) hoặc V-ing (đang làm), không phải dạng này.', 'pas'],
  [/\b(must|should|could|might|may|would|can't|couldn't|will|shouldn't) have ([a-z]+)\b/g, m => { const v = m[2], x = v === 'be' ? 'been' : ppAny(v); return x && (VONLY.has(v) || PAST[v] || v === 'be' || new RegExp('^(' + PASSV + '|leave|finish)$').test(v) && v !== 'control') ? m[1] + ' have ' + x : undefined; }, 'have + V3 sau must / should / could / will….', 'past-modals'],
  [/(?<!\b(?:[Hh]ow|[Ww]hy) )\b(will|can|must|should|could|would|might) (\w{2,}ing)\b/g, m => { const c = m[2].slice(0, -3); return [c, c + 'e', c.slice(0, -1)].some(x => isB(x)) && !/^(bring|sing|ring|swing|cling|spring)$/.test(m[2]) ? m[1] + ' be ' + m[2] : undefined; }, 'Sau động từ khuyết thiếu dùng động từ nguyên mẫu, hoặc be + V-ing (sẽ đang làm).', 'future-continuous-perfect'],
  [/\b(did not|didn't|does not|doesn't|do not|don't) (\w{2,})ing\b/g, m => { const c = [m[2], m[2] + 'e', m[2].slice(0, -1)].find(x => isB(x)); return c && !/^(br|s|r|sw|cl|spr)$/.test(m[2]) ? m[1] + ' ' + c : undefined; }, 'Sau do / does / did not dùng động từ nguyên mẫu.', 'sv'],
  [/\bhaves\b/g, 'has', 'have → has.', 'sv'],
  [/\b(everyone|everybody|nobody|someone|somebody|no one|everything|nothing|something) (have|are|were|do|don't)\b/gi, (m, t) => /\b(did|does|do|can|could|will|would|should|may|might|must|let|make|if|help|has|had|of|see|to|didn't|doesn't)\b[^.!?]*$/i.test(t.slice(0, -m[0].length).split(/[.!?]/).pop()) ? undefined : m[1] + ' ' + { have: 'has', are: 'is', were: 'was', do: 'does', "don't": "doesn't" }[m[2].toLowerCase()], 'Everyone, nobody, something… đi với động từ số ít.', 'sv'],
  [/\b(I|you|we|they) doesn't\b/gi, m => m[1] + " don't", 'I / you / we / they + don’t.', 'sv'],
  [/\b(more|most) (cheap|fast|big|small|thin|thick|wide|old|long|high|low|tall|easy|heavy|strong|young|hot|cold|new)(?=[.!?,]| cover| one| part| way| and| but| in)/g, (m, t) => { if (m[1] === 'most' && !/the most $/.test(t.slice(0, -m[2].length))) return undefined; const w = m[2], x = /y$/.test(w) ? w.slice(0, -1) + 'i' : /^(big|hot|thin)$/.test(w) ? w + w.slice(-1) : /e$/.test(w) ? w.slice(0, -1) : w; return x + (m[1] === 'more' ? 'er' : 'est'); }, 'Tính từ ngắn thêm -er / -est, không dùng more / most.', 'cmp'],
  [/\b(good|bad|important|expensive|difficult|beautiful|careful|useful|modern)(er|est)\b/g, m => m[1] === 'good' ? (m[2] === 'er' ? 'better' : 'best') : m[1] === 'bad' ? (m[2] === 'er' ? 'worse' : 'worst') : (m[2] === 'er' ? 'more ' : 'most ') + m[1], 'good → better, bad → worse; tính từ dài dùng more / most.', 'cmp'],
  [/\b(better|worse|cheaper|faster|bigger|smaller|higher|lower|longer|shorter) that (?=(?:ours|yours|mine|his|hers|theirs|me|him|us|them|the other|before|last)\b)/gi, m => m[1] + ' than ', 'So sánh hơn dùng than.', 'cmp'],
  [/\bin spite (?!of\b)/gi, m => m[0] + 'of ', 'in spite of + danh từ.', 'con'],
  [/\beven although\b/gi, m => (m[0][0] === 'E' ? 'Even' : 'even') + ' though', 'even though.', 'con'],
  [/(^|[.!?]\s+)Although,/g, m => m[1] + 'However,', 'Đứng một mình trước dấu phẩy dùng However.', 'con'],
  [/\b(if|when) (I|you|we|they|he|she|it|the \w+|your \w+) will (\w+)/g, (m, t) => /\b(know|knew|ask|asked|tell|told|wonder|see|sure|say|decide|question|clear|matter|out|check|know|idea|predict|guess|learn|asks|about|of|on|day|time|moment)[ ,]+$|, $/i.test(t.slice(0, -m[0].length)) || /^(not|probably|soon|always|never)$/.test(m[3]) ? undefined : m[1] + ' ' + m[2] + ' ' + (/^(he|she|it)$|^(the|your) \w*[^s]$/.test(m[2]) ? s3(m[3]) : m[3]), 'Sau if / when nói về tương lai vẫn dùng hiện tại đơn, không có will.', 'first-conditional'],
  [/\b(I am|I'm|I was|we were|we are|they were|they are|he was|he is|she was|she is) about (\w+)ing\b/gi, m => { const c = [m[2], m[2] + 'e', m[2].slice(0, -1)].find(x => isB(x)); return c ? m[1] + ' about to ' + c : undefined; }, 'be about to + động từ: sắp làm gì.', 'future-in-the-past'],
  [/\b(keep|keeps|kept|stop|stopped|finish|finished|avoid|enjoy|enjoys|enjoyed) (get|make|do|go|receive|send|find|ask|tell|write|produce|happen|say|have|forget)\b/g, m => m[1] + ' ' + ing(m[2]), 'Sau động từ này dùng V-ing.', 'ger'],
  [/\b(is|are|was|were) (said|known|expected|believed|supposed|allowed|required|asked|told) (\w+)\b/g, m => isB(m[3]) && (VONLY.has(m[3]) || /^(open|cause|start|arrive|close|change|work|help|check)$/.test(m[3])) ? m[1] + ' ' + m[2] + ' to ' + m[3] : undefined, 'be said / expected / known… to + động từ.', 'passive-reporting'],
  [/\b[Ii]t (is|was) (hope|say|think|expect|believe|report) that\b/g, m => m[0].slice(0, 2) + ' ' + m[1] + ' ' + pp(m[2]) + ' that', 'It is said / hoped / reported that ….', 'passive-reporting'],
  [new RegExp('\\bthe (' + COUNTRY + ')(?=[.!?,]| and | to | in | is | on | for | last| next| every)', 'g'), m => m[1], 'Tên nước và thành phố không có the (trừ the US, the UK, the Philippines…).', 'art'],
  [/\b(\w+) maybe (\w+)\b/g, m => isB(m[2]) && VONLY.has(m[2]) | /^(know|need|have|be|change|stop|work)$/.test(m[2]) && !/^(and|or|but|so|then|,)$/i.test(m[1]) ? m[1] + ' may ' + m[2] : undefined, 'maybe là trạng từ đứng đầu câu; trước động từ dùng may.', 'modals-deduction'],
  [/\b(am|is|are|was|were) be (\w+ed|made|sent|built|done|kept)\b/g, m => m[1] + ' being ' + m[2], 'Đang được làm: be + being + V3.', 'passive-tenses'],
  [/\bDid (anyone|anybody|someone|everyone|everybody|the \w+|your \w+) (\w+)\b/g, m => PAST[m[2]] && !NN.has(m[2]) && !/^(was|were|had|found|left)$/.test(m[2]) ? 'Did ' + m[1] + ' ' + PAST[m[2]] : undefined, 'Sau did dùng động từ nguyên mẫu.', 'ps'],
  [/\b[Nn]ot only (they|he|she|we|you|I|it) (must|can|are|is|have|has|do|does|did|will|were|was)\b/g, m => m[0].slice(0, 8) + ' ' + m[2] + ' ' + m[1], 'Not only đứng đầu → đảo trợ động từ.', 'inversion'],
  [/(^|[.!?]\s+|, |\b(?:when|if|because|and|but|so|while|that) )((?:The|These|Those|Your|Our|My|All|Some|Many|His|Her|Their|the|these|those|your|our|my|all|some|many|his|her|their|two|three|four|five)(?: \w+)?) (\w+) (was|is|has|doesn't)\b/g, (m, t) => { const w = m[3].toLowerCase(), b = (m[2].split(' ')[1] || '').toLowerCase(); return plur(w) && !/^(one|each|number|of|name|lack)$/.test(b) && !/^(in|on|at|of|for|and|or|with|to|by)$/.test(b) && !/^(two|three|four|five)/i.test(m[2]) && !/United/.test(m[2]) && !(m[1] === ', ' && /\b(and|or)\b/.test(t)) && !(/^(and|or|that) $/.test(m[1])) ? m[1] + m[2] + ' ' + m[3] + ' ' + { was: 'were', is: 'are', has: 'have', "doesn't": "don't" }[m[4]] : undefined; }, 'Chủ ngữ số nhiều → động từ số nhiều.', 'sv'],
  [new RegExp('(^|[.!?]\\s+|\\b(?:when|if|because|but|so|while|If|When|Because) )(' + DET + '|The|This|My|Your|Our|His|Her|Their|Each|Every) (\\w+) (are|have|don\'t|were)\\b', 'g'), (m, t) => sing(m[3].toLowerCase()) && !(m[4] === 'were' && /\bif\b/i.test(m[0] + t)) ? m[1] + m[2] + ' ' + m[3] + ' ' + { are: 'is', have: 'has', "don't": "doesn't", were: 'was' }[m[4]] : undefined, 'Chủ ngữ số ít → động từ số ít.', 'sv'],
  [new RegExp('(^|[.!?]\\s+|\\b(?:when|if|because|If|When|Because|before|after|until) )(' + DET + '|The|This|My|Your|Our|His|Her|Their|Each|Every) (\\w+) (\\w+)\\b', 'g'), (m, t) => { const v = m[4]; return sing(m[3].toLowerCase()) && isB(v) && VONLY.has(v) && !(BASE[v] && BASE[v][0] === v) && !/\b(did|does|do|let|make|made|help|see|saw|suggest|recommend|ask)\b/i.test(t.split(/[.!?]/).slice(-1)[0]) ? m[1] + m[2] + ' ' + m[3] + ' ' + s3(v) : undefined; }, 'Hiện tại đơn, chủ ngữ số ít: động từ thêm s / es (chuyện đã xong thì dùng quá khứ).', 'sv'],
  [/\b(am|is|are|was|were|been) (knowing|believing|owning|belonging|liking|wanting|needing|understanding)\b/gi, m => { const v = m[2].slice(0, -3); return m[1].toLowerCase() === 'been' ? (/ing$/.test(m[2]) ? pp(VB.has(v) ? v : v + 'e') : undefined) : /^(was|were)$/i.test(m[1]) ? past(VB.has(v) ? v : v + 'e') : null; }, 'Động từ chỉ trạng thái (know, like, want, need…) không dùng ở thì tiếp diễn.', 'sv'],
  [/(^|[.!?]\s+|\b(?:and|but|because|when|so|while) )(He|She|It|They|We|I|he|she|they|we) ([a-z]+ing)\b/g, m => { const v = m[3].slice(0, -3); if (![v, v + 'e', v.slice(0, -1)].some(x => VB.has(x)) || /^(bring|sing|ring|swing|cling|spring|sting|fling)$/.test(m[3])) return undefined; return m[1] + m[2] + (m[2] === 'I' ? ' am ' : /^(They|We)$/i.test(m[2]) ? ' are ' : ' is ') + m[3]; }, 'V-ing cần động từ be đứng trước: is / are / was / were + V-ing.', 'past-continuous'],
  [/(^|[.!?]\s+)(It|This|These) (made|produced|designed|built|sold|used) (in|by|for)\b/g, m => m[1] + m[2] + (m[2] === 'These' ? ' are ' : ' is ') + m[3] + ' ' + m[4], 'Bị động cần be + V3: It is made in Vietnam.', 'pas'],
  [/\b(is|are|was|were|be|been|being) ([a-z]+) (?=(?:in|by|on|at|from|to|every|yesterday|last|again|before|after|this|tomorrow|today)\b)/gi, m => { const v = m[2].toLowerCase(); if (!isB(v) || pp(v) === v || ADJ.has(v) || v === 'lower' || v === 'agree' || !(VONLY.has(v) || /^(check|measure|repair|test|change|update|clean|report|move)$/.test(v) && /^(be|been)$/i.test(m[1]))) return undefined; return m[1] + ' ' + pp(v) + ' '; }, 'Bị động: be + V3 (quá khứ phân từ).', 'pas'],
  [/\bwho (he|she|they) (\w+) (it|them)\b/gi, m => 'who ' + m[2], 'who đã là chủ ngữ, bỏ ' + 'he / she và it.', 'relative-clauses'],
  [/\b(machines?|parts?|reports?|tools?|molds?|box|boxes|books?|cars?|gauges?|samples?|drawings?|files?) who\b/gi, m => m[1] + ' that', 'who chỉ dùng cho người; đồ vật dùng that / which.', 'relative-clauses'],
  [/\bthe (?!fact|idea|news|belief|day|time|way|moment|hope|claim|story|rumor)(\w+) (that|which) (I|we|he|she|they) (\w+) it(?=[.!?])/gi, m => 'the ' + m[1] + ' ' + m[2] + ' ' + m[3] + ' ' + m[4], 'that / which đã thay cho danh từ, bỏ it.', 'relative-clauses'],
  [/\bfor (measure|check|test|repair|clean|open|make|control|improve|protect|keep) (?=(?:the|a|an|my|our|your|it|them|this|these)\b)/gi, m => 'to ' + m[1] + ' ', 'Chỉ mục đích: to + động từ (hoặc for + V-ing khi nói công dụng).', 'pur'],
  [/\bwhen (have|has) (you|we|they|he|she|it)\b/gi, m => (m[0][0] === 'W' ? 'When' : 'when') + ' did ' + m[2], 'Hỏi thời điểm (When…) → quá khứ đơn: When did you …?', 'present-perfect-vs-past-simple'],
  [/(^|[.!?]\s+)(I|He|She|We|They|You) going to\b/g, m => m[1] + m[2] + (m[2] === 'I' ? ' am' : /^(He|She)$/.test(m[2]) ? ' is' : ' are') + ' going to', 'be going to: thiếu be.', 'will-vs-going-to'],
  [/(^|[.!?]\s+)(If|When|After|Before|As soon as|Until) (I|you|he|she|it|we|they|the \w+) will (\w+)/g, m => m[4] !== 'be' && !/ly$/.test(m[4]) && !ADV.has(m[4]) || m[4] === 'be' ? m[1] + m[2] + ' ' + m[3] + ' ' + (/^(he|she|it)$|^the \w*[^s]$/.test(m[3]) ? s3(m[4]) : m[4] === 'be' ? (m[3] === 'I' ? 'am' : 'are') : m[4]) : undefined, 'Sau if / when / after / before… nói về tương lai vẫn dùng hiện tại đơn, không có will.', 'first-conditional'],
  [/\bin case (it|he|she|they|we|you|I) will (\w+)/gi, m => m[2] !== 'be' && !/ly$/.test(m[2]) ? 'in case ' + m[1] + ' ' + (/^(it|he|she)$/i.test(m[1]) ? s3(m[2]) : m[2]) : undefined, 'Sau in case dùng hiện tại đơn.', 'purpose-clauses'],
  [new RegExp('\\b(he|she|I) (am|is|was) (' + JOB + ')\\b(?! \\w+s\\b)', 'gi'), m => m[1] + ' ' + m[2] + ' ' + an(m[3]), 'Nghề nghiệp số ít cần a / an.', 'art'],
  [/\bfew (time|water|information|money|equipment|work|energy|news|advice)\b/gi, m => 'little ' + m[1], 'Danh từ không đếm được → little.', 'q'],
  [/\b(I|we|they|he|she|you) use to (\w+)/gi, (m, t) => VB.has(m[2]) && !/\b(did|didn't|what|that|which|thing|tool)\b[^.!?]*$/i.test(t.slice(0, -m[0].length) + ' ') && !/did/i.test(t.slice(-30)) ? m[1] + ' used to ' + m[2] : undefined, 'Thói quen trong quá khứ: used to + động từ.', 'used-to'],
  [/\b(I|we|they|he|she|you) used to (\w+)ing\b/gi, m => { const v = VB.has(m[2]) ? m[2] : VB.has(m[2] + 'e') ? m[2] + 'e' : null; return v ? m[1] + ' used to ' + v : undefined; }, 'used to + động từ nguyên mẫu (thói quen cũ). “quen với việc gì” mới là be used to + V-ing.', 'used-to'],
  [/(^|[.!?]\s+)(How long|How often|How|Where|When|Why|What) (you|he|she|they|we|it) (have|has|are|is|were|was|do|does|did|can|will|should)\b(?=[^.!?]*\?)/g, m => m[1] + m[2] + ' ' + m[4] + ' ' + m[3], 'Câu hỏi: trợ động từ đứng trước chủ ngữ.', 'present-perfect-continuous'],
  [/(^|[.!?]\s+)If (I|you|he|she|it|we|they) would (?!like|please|rather|just|kindly)(\w+)( \w+)?/g, m => m[3] === 'have' && (PP[(m[4] || '').trim()] || unEd((m[4] || '').trim())) ? m[1] + 'If ' + m[2] + ' had' + m[4] : VB.has(m[3]) ? m[1] + 'If ' + m[2] + ' ' + past(m[3]) + (m[4] || '') : undefined, 'Mệnh đề if không dùng would: If I had …, I would ….', 'second-conditional'],
  [/\bif I (am|was) you\b/gi, 'If I were you', 'If I were you (giả định).', 'second-conditional'],
  [new RegExp('\\basked (' + OBJ + ' )?(where|when|why|what|how) (did|do|does|is|are|was|were) (I|he|she|we|they|you|it)\\b', 'gi'), null, 'Câu hỏi tường thuật: chủ ngữ đứng trước động từ, không đảo: She asked me where I lived.', 'rs'],
  [/\b(he|she|they|I|we) told that\b/gi, m => m[1] + ' said that', 'say that … / tell someone that ….', 'rs'],
  [/\b(interested in|good at|bad at|tired of|afraid of|instead of|thank you for|thanks for|sorry for|used for) (\w+)(?= (?:the|a|an|my|our|your|it|me|us|this|that|these|english)\b)/gi, m => { const v = m[2].toLowerCase(); return isB(v) && !NN.has(v) && !/^(work|change|study|report|check)$/.test(v) ? m[1] + ' ' + ing(v) : undefined; }, 'Sau giới từ dùng V-ing.', 'ger'],
  [/(?<!\b(?:a|the|this|that|her|his|my|own|\w+'s) )\b(can|could|must|should|will|would|may|might) (is|are|am|was|were)\b/g, m => m[1] + ' be', 'Sau động từ khuyết thiếu dùng be.', 'mo'],
  [/\bwish (I|we) (have|am|can|will|would)\b/gi, m => 'wish ' + m[1] + ' ' + { have: 'had', am: 'were', can: 'could', will: 'could', would: 'could' }[m[2].toLowerCase()], 'wish + quá khứ (điều không có thật ở hiện tại).', 'wish'],
  [/\b(is|was|are|were) so (an?) (\w+)/gi, m => m[1] + ' such ' + m[2] + ' ' + m[3], 'such a + tính từ + danh từ; so + tính từ.', 'so-such'],
  [/\bsuch (many|much|few)\b/gi, m => 'so ' + m[1], 'so many / so much / so few.', 'so-such'],
  [/\b(is|are|was|were) such (\w+)(?=[.!?,])/gi, m => ADJ.has(m[2].toLowerCase()) && !NN.has(m[2].toLowerCase()) ? m[1] + ' so ' + m[2] : undefined, 'so + tính từ; such + (a) + tính từ + danh từ.', 'so-such'],
  [/\btoo much (\w+)(?=[.!?,]| today| now| for| to)/gi, m => ADJ.has(m[1].toLowerCase()) && !NN.has(m[1].toLowerCase()) ? 'too ' + m[1] : undefined, 'too + tính từ, không có much.', 'te'],
  [/\b(you|we|they|he|she)\b[^.!?]*, isn't it\?/gi, null, 'Câu hỏi đuôi phải theo chủ ngữ và trợ động từ: You like coffee, don’t you?', 'question-tags'],
  [/\b(den(?:y|ies|ied)|admit(?:s|ted)?|consider(?:s|ed)?|practi[cs](?:e|ed)) to (\w+)/gi, m => VB.has(m[2]) && m[2] !== 'be' ? m[1] + ' ' + ing(m[2]) : undefined, 'Sau động từ này dùng V-ing.', 'reporting-verbs'],
  [new RegExp('\\b(suggest(?:s|ed)?) ' + OBJ + ' to\\b', 'gi'), null, 'suggest + V-ing, hoặc suggest that someone + động từ (không có “suggest me to”).', 'reporting-verbs'],
  [/\b(accus(?:e|ed|es)) (\w+) for\b/gi, m => m[1] + ' ' + m[2] + ' of', 'accuse someone of doing something.', 'reporting-verbs'],
  [/\bin order to not\b/gi, 'in order not to', 'in order not to + động từ.', 'purpose-clauses'],
  [/\bso that to\b/gi, 'so as to', 'so as to / to + động từ; so that + mệnh đề.', 'purpose-clauses'],
  [/(^|[.!?]\s+)(Never|Rarely|Seldom|Hardly) (I|we|you|he|she|they|the \w+) (?!before)/g, null, 'Never / Rarely đứng đầu câu thì đảo trợ động từ: Never have I seen ….', 'inversion'],
  [/, (one|two|three|some|many|most|all|both|none) of them (is|are|was|were|have|has)\b/gi, (m, t) => /^(in|on|at|during|after|before|by|since|for|when|while|as|if|although|because|from|with|of|among)\b/i.test(t.split(/[.!?;:]\s*/).pop()) ? undefined : ', ' + m[1] + ' of which ' + m[2], 'Hai mệnh đề nối bằng dấu phẩy: dùng of which (vật) / of whom (người), hoặc thêm and.', 'relative-prepositions'],
  [/\b('d|would) rather to\b/gi, m => m[1] + ' rather', 'would rather + động từ nguyên mẫu, không có to.', 'unreal-past'],
  [/\b(was|were) (occurred|appeared|died|existed)\b/gi, m => m[2], 'Nội động từ, không dùng bị động.', 'pas'],
  [/\b(to|with|for|from|about) who (?=(?:I|we|you|he|she|they)\b)/gi, m => m[1] + ' whom ', 'Sau giới từ dùng whom.', 'relative-prepositions'],
  [/\bbeing not\b/gi, 'not being', 'not đứng trước V-ing.', 'passive-advanced'],
  [/\b(yesterday|last (?:week|month|year|night)),? (I|we|he|she|they) must (?!have)(\w+)/gi, m => m[1] + ' ' + m[2] + ' had to ' + m[3], 'Quá khứ của must là had to.', 'mo'],
  [/\b(have|has) (\w+) (?:[\w' ]+ )?in (1\d\d\d|200\d|201\d|202[0-4])(?=[.!?])/gi, (m, t) => m[2] !== 'been' && (unEd(m[2]) || PP[m[2]]) && !/\b(since|would|could|must|might|may|should|to have)\b/i.test(t.split(/[.!?]\s*/).slice(-2).join(' ')) ? null : undefined, 'Có năm cụ thể đã qua → quá khứ đơn, không dùng have + V3.', 'present-perfect-vs-past-simple'],
  [new RegExp('(^|[.!?]\\s+|\\b(?:think|when|if|because|that|and|so) )(' + DET + '|The|This|My|Your|Our|His|Her|Their|Each|Every) (\\w+) (need|want) (?=to\\b)', 'g'), (m, t) => sing(m[3].toLowerCase()) && !/\b(did|does|do)\b/i.test(t.split(/[.!?]/).pop()) ? m[1] + m[2] + ' ' + m[3] + ' ' + m[4] + 's ' : undefined, 'Hiện tại đơn, chủ ngữ số ít: động từ thêm s / es.', 'sv'],
  [new RegExp('\\b(' + DET + ' \\w+|I|you|we|they|he|she|it) not (\\w+)\\b', 'gi'), (m, t) => (/^(I|you|we|they|he|she|it)$/i.test(m[1]) || sing(m[1].split(' ')[1].toLowerCase())) && isB(m[2]) && (VONLY.has(m[2]) || /^(break|work|fall|start|stop|open|close|change|use|need|show|check|measure)$/.test(m[2])) && !/\b(do|does|did|can|could|will|would|should|must|may|might|why|if|had|have)\b[^.!?,]*$/i.test(t.slice(0, -m[0].length).split(/[.!?]/).pop()) ? null : undefined, 'Phủ định cần trợ động từ: do not / does not / did not + động từ.', 'ps'],
  [/\bIts (?=(?:a|an|the|because|not|very|too|also|been|important|possible|necessary|ok|okay)\b)/gi, m => (m[0][0] === 'I' ? "It's " : "it's "), 'It’s = It is; its = của nó.'],
  [new RegExp('\\b(work|works|worked|working|job) as ((?:quality|process|design|sales|project|FAI|metrology|mechanical|senior|new) )?(' + JOB + ')\\b', 'gi'), m => m[1] + ' as ' + (m[2] ? an(m[2].trim()) + ' ' + m[3] : an(m[3])), 'Nghề nghiệp số ít cần a / an.', 'art'],
  [/\bon (tomorrow|yesterday|today)\b(?!')/gi, m => m[1], 'tomorrow / today / yesterday không có on.'],
  [/\beveryday(?=,? (?:I|we|he|she|they|you|the|my|at|in|from)\b)/gi, m => (m[0][0] === 'E' ? 'Every' : 'every') + ' day', 'every day (trạng từ: mỗi ngày); everyday là tính từ.'],
  [/\b(needs?) to (repair|check|fix|change|update|replace|clean|measure)(?=[.!?,]| again\b| before\b| after\b)/gi, (m, t) => /\b(I|we|you|they|he|she|who|customer|engineer|team)\b[^.!?,]*$/i.test(t.slice(0, -m[0].length)) && !/\b(mold|machine|part|report|drawing|gauge|file|tool)s? $/i.test(t.slice(0, -m[0].length)) ? undefined : m[1] + ' to be ' + pp(m[2]), 'Đồ vật “cần được làm”: need to be + V3.', 'passive-advanced'],
  // work emails
  [/\b(find|see|check|open) attached file\b/gi, m => m[1] + ' the attached file', 'the attached file (file đã xác định).', 'art'],
  [/\bas attached file\b/gi, 'in the attached file', 'in the attached file / as attached.'],
  [/\bfeedback (me|us)\b/gi, m => 'give ' + m[1] + ' feedback', 'feedback là danh từ: give me feedback.'],
  [/\binform (to|for) (?=(?:you|me|us|them|him|her|the)\b)/gi, 'inform ', 'inform someone (of / that …), không có to.'],
  [/\bconfirm (me|us)\b/gi, m => 'confirm to ' + m[1], 'confirm something to someone, hoặc confirm that ….'],
  [/\bdiscuss with (you|them|us|him|her|the customer|the supplier) about\b/gi, null, 'discuss something with someone: discuss the report with you.'],
  [/\baccording (?=(?:your|the|my|our|their|this)\b)/gi, m => m[0] + 'to ', 'according to.'],
  [/(?<!\b(?:the|a|its|this|wide|solid) )\bbase on (?=(?:the|your|our|my|this|these)\b)/gi, m => (m[0][0] === 'B' ? 'B' : 'b') + 'ased on ', 'based on.'],
  [/\b(regarding) (to|about|of)\b/gi, m => m[1], 'regarding + danh từ, không có giới từ.'],
  [/\bin the next time\b/gi, 'next time', 'next time.'],
  [/\bplease to (\w+)/gi, m => VB.has(m[1]) ? 'please ' + m[1] : undefined, 'please + động từ, không có to.'],
  [/\b(could|can|would|will) (you|we|they|he|she|I) (please )?(\w+)\b/gi, m => { const v = m[4].toLowerCase(), b = !VB.has(v) && (PAST[v] || (/ed$/.test(v) && unEd(v))); return b && b !== 'be' ? m[1] + ' ' + m[2] + ' ' + (m[3] || '') + b : undefined; }, 'Sau trợ động từ dùng động từ nguyên mẫu.', 'mo'],
  [/\bneither ((?:the |a |my |our )?\w+) or\b/gi, m => 'neither ' + m[1] + ' nor', 'neither … nor.', 'quantifiers-b2'],
  [/\breturn back\b/gi, 'return', 'return đã có nghĩa “lại”, không cần back.'],
  [/ ,/g, ',', 'Không có khoảng trắng trước dấu phẩy.'],
  [/,(?=[a-z]{2,})/g, ', ', 'Sau dấu phẩy có một khoảng trắng.']
];
EI.check = text => {
  init(); const out = [], src = String(text || '').replace(/[’‘]/g, "'"), T = []; let m; const re = /\p{L}+(?:'\p{L}+)*(?:-\p{L}+)*|\d+(?:[.,:/]\d+)*%?|[^\s\p{L}\d]/gu;
  while ((m = re.exec(src))) T.push({ s: m[0], w: m[0].toLowerCase(), i: m.index, e: m.index + m[0].length, a: /^[A-Za-z'-]+$/.test(m[0]) && /[A-Za-z]/.test(m[0]) });
  const END = { s: '', w: '', i: src.length, e: src.length, a: false }, at = k => T[k] || END;
  // n0..n1 = first and last token of the mistake
  const add = (k0, k1, fix, vi, g) => { const a = at(k0), b = at(k1); if (!out.some(x => a.i < x.i + x.n && b.e > x.i)) out.push({ i: a.i, n: b.e - a.i, fix, vi, g: g ? V[g] || g : null }); };
  const keep = (t, w) => /^[A-Z]/.test(t.s) ? cap(w) : w;
  // sentences
  const abbr = k => at(k).s === '.' && k > 0 && (/^(\p{L}|inc|jr|sr|dr|mr|mrs|ms|st|no|vs|etc|approx|fig|ltd|co|e|i)$/iu.test(at(k - 1).s) && at(k + 1).s !== '' && at(k - 1).s !== 'I' || at(k + 1).i === at(k).e && at(k + 1).a);
  let ss = [], from = 0; T.forEach((t, k) => { if (/^[!?]$/.test(t.s) || (t.s === '.' && !abbr(k)) || k === T.length - 1) { ss.push([from, k]); from = k + 1; } });
  const PRON3 = set('he she it'), PRONP = set('we they'), SUBJ = set('i you he she it we they');
  for (const [a, b] of ss) {
    const has = (...ws) => { for (let k = a; k <= b; k++) if (ws.includes(at(k).w)) return true; return false; };
    const str = src.slice(at(a).i, at(b).e).toLowerCase(), quest = at(b).s === '?';
    const pastTime = /\b(yesterday|last (?:week|month|year|night|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|(?:day|week|month|year|hour|minute)s? ago)\b/.test(str);
    for (let k = a; k <= b; k++) {
      const t = at(k), n = at(k + 1), n2 = at(k + 2), p = k > a ? at(k - 1) : END, w = t.w, nw = n.w, pw = p.w;
      if (!t.a) { if (/^([2-9]|[1-9]\d+)$/.test(t.s) && !/^(1\d|20)\d\d$/.test(t.s) && p.e !== t.i && nw !== 'it' && n.i - t.e === 1 && NN.has(nw) && !/s$/.test(nw) && !SAMEPL.has(nw) && !UNCN.has(nw) && !ADJ.has(nw) && !/^(percent|million|billion|thousand|hundred|dozen|degree|class|grade|type|no|january|february|march|april|may|june|july|august|september|october|november|december)$/.test(nw) && (!n2.a || /^(in|on|at|of|for|to|from|with|and|or|but|is|are|was|were|have|has|had|that|which|every|each|per|before|after|by)$/.test(n2.w)) && !/^(a|an|line|level|category|type|class|grade|zone|cavity|part|no|number|version|chapter|page|station|room|day|in|of|at|figure|step|machine|mold|section|,|:|\/|-)$/.test(pw)) add(k + 1, k + 1, plural(nw), 'Sau số từ 2 trở lên, danh từ ở số nhiều: ' + plural(nw) + '.', 'q'); continue; }
      if (w === nw && !/^(that|had|very|really|long|so|no|bye|ha|many|more|on|in|is)$/.test(w)) add(k, k + 1, t.s, 'Từ này bị lặp hai lần.');
      if (t.s === 'i' && p.s !== '.' && n.s !== '.') add(k, k, 'I', '“I” (tôi) luôn viết hoa.');
      if (DAYS.has(t.s)) add(k, k, cap(t.s), 'Tên thứ, tháng, ngôn ngữ và quốc tịch viết hoa.');
      if (UNC[w] !== undefined && UNC[w]) add(k, k, keep(t, UNC[w]), UNC[w] + ' là danh từ không đếm được, không thêm s.', 'q');
      // did / does / do not + verb form
      const aux = /^(did|does|do|didn't|doesn't|don't)$/.test(w) ? w : null;
      if (aux && !/^(who|that|which)$/.test(pw)) {
        let j = k + 1; if (at(j).w === 'not') j++; else if (!/n't$/.test(w) && SUBJ.has(at(j).w)) j++; else if (!/n't$/.test(w)) j = 0;
        const v = j && at(j), bs = v && v.a && (unEd(v.w) || (v.w !== 'has' && v.w !== 'does' && v.w.length < 4 ? null : un3(v.w)));
        if (bs && !VB.has(v.w) && !(quest && /^(and|or)$/.test(at(j + 1).w))) add(j, j, bs, 'Sau ' + (/n't$/.test(w) || at(k + 1).w === 'not' ? w.replace(/n't$/, '') + ' not' : w) + ' động từ ở dạng nguyên mẫu: ' + bs + '.', /^did/.test(w) ? 'ps' : 'sv');
        if (v && /^(was|were|is|are|am)$/.test(v.w) && j > k + 1 && /^did/.test(w)) add(k, j, null, 'Với be, câu hỏi và phủ định không dùng did: Was he …? / He was not ….', 'ps');
      }
      // subject + verb
      if (PRON3.has(w) && n.a) {
        const inv = /^(did|does|do|can|could|will|would|shall|should|may|might|must|let|make|made|makes|making|help|helped|helps|helping|see|saw|seen|hear|heard|watch|watched|have|had|didn't|doesn't|don't|can't|couldn't|won't|wouldn't|shouldn't|to|suggest|suggested|recommend|recommended|insist|demand|required|feel|felt|than|or|of|for|in|on|with|at|by|from|about)$/;
        const CL = k === a || /^(and|but|because|when|while|so|if|that|then|although|after|before|as|where|once|until|,|:|;|"|“)$/.test(pw), before = (w === 'it' && !CL) || inv.test(pw) || (k - a >= 2 && /^(did|does|do|can|could|will|would|should|may|might|must|let|make|made|help|helped|suggest|suggested|recommend|recommended|demand|demanded|insist|insisted|ask|asked|require|required|important|necessary|essential)$/.test(at(k - 2).w)) || quest || has('let', 'suggest', 'recommend', 'demand', 'insist', 'essential', 'vital', 'importantly') || /\b(did|does|will|would|can|could|should|must|might|may)\b[^,.;]*$/.test(src.slice(at(a).i, t.i).toLowerCase());
        if (!before && VB.has(nw) && BASE[nw] && BASE[nw][0] === nw) { /* cost, put, read … may be the past */ }
        else if (!before && nw === 'have') add(k + 1, k + 1, 'has', 'He / she / it đi với has.', 'sv');
        else if (!before && /^(don't|do)$/.test(nw)) add(k + 1, k + 1, nw === 'do' ? 'does' : 'doesn\'t', 'He / she / it đi với does / doesn’t.', 'sv');
        else if (!before && nw !== 'be' && isB(nw) && (w !== 'it' || CL || VONLY.has(nw) || /^(work|need|help|show|cost|open|close|start|stop|run)$/.test(nw)) && !(ADJ.has(nw) && !/^(open|clean)$/.test(nw)) && !(pastTime)) add(k + 1, k + 1, s3(nw), 'Hiện tại đơn: he / she / it + động từ thêm s/es' + (has('yesterday') ? '' : '; nếu là chuyện đã xong thì dùng quá khứ: ' + past(nw)) + '.', 'sv');
        else if (!before && pastTime && isB(nw) && nw !== 'be') add(k + 1, k + 1, past(nw), 'Chuyện đã xong trong quá khứ (yesterday, last…, ago) → quá khứ đơn.', 'ps');
        if (/^(are|were|am)$/.test(nw) && !(w === 'it' && !CL) && !/^(if|wish|though|and|or|than|as|of)$/.test(pw) && !(nw === 'were' && has('if', 'wish', 'though', 'rather', 'would'))) add(k + 1, k + 1, nw === 'were' ? 'was' : 'is', cap(w) + ' đi với ' + (nw === 'were' ? 'was' : 'is') + '.', 'sv');
      }
      if (/^(i|you|we|they)$/.test(w) && n.a && !/^(of|for|to|with|by|from|and|or|than|between|about|let|like)$/.test(pw) && !(w === 'you' && k > a && p.a && !/^(and|but|because|when|if|that|so|while|then|what|how|as)$/.test(pw))) {
        const v = nw.length > 3 || /^(has|is|does)$/.test(nw) ? (nw === 'is' ? 'be' : un3(nw)) : null;
        if (nw === 'was' && w !== 'i') add(k + 1, k + 1, 'were', cap(w) + ' đi với were.', 'ps');
        else if (nw === 'is') add(k + 1, k + 1, w === 'i' ? 'am' : 'are', cap(w) + ' đi với ' + (w === 'i' ? 'am' : 'are') + '.', 'sv');
        else if (v && !VB.has(nw) && !(NN.has(nw)) && (/^(has|does|goes)$/.test(nw) || !/^(always|perhaps|sometimes|besides|others|afterwards|yes|thanks|guys|towards|this|its|as|across|less|nowadays|unless|plus|times)$/.test(nw))) add(k + 1, k + 1, v, 'Hiện tại đơn: ' + w.replace('i', 'I') + ' + động từ nguyên mẫu, không thêm s.', 'sv');
        else if (pastTime && !/^(remember|think|believe|know|hope|guess|regret|mean|understand|love|like|want|need)$/.test(nw) && VB.has(nw) && !/^(be|have|do|let|remember|think|believe|know|hope|guess|regret|mean|understand)$/.test(nw) && BASE[nw] ? BASE[nw][0] !== nw : pastTime && REG.includes(nw)) { if (!has('did', "didn't", 'if', 'when') && !quest && !NOUNY.has(pw)) add(k + 1, k + 1, past(nw), 'Chuyện đã xong trong quá khứ (yesterday, last…, ago) → quá khứ đơn: ' + past(nw) + '.', 'ps'); }
      }
      if (/^(people|these|those|they|we)$/.test(w) && /^(is|was)$/.test(nw) && (w !== 'people' || k === a || (k === a + 1 && /^(the|many|some|most|these|young|old|other|all)$/.test(pw))) && !/^(what|which|who|why|that|of)$/.test(pw)) add(k + 1, k + 1, nw === 'is' ? 'are' : 'were', w + ' là số nhiều → ' + (nw === 'is' ? 'are' : 'were') + '.', 'sv');
      if (w === 'there' && /^(have|has)$/.test(nw) && !/^(been|to)$/.test(n2.w) && at(k + 3).w !== 'been' && !quest) add(k, k + 1, keep(t, 'there') + ' is / are', '“Có” ở đây là there is (số ít) / there are (số nhiều), không dùng have.');
      if (w === 'there' && /^(is|was)$/.test(nw) && /^(many|several|two|three|four|five|six|ten|some)$/.test(n2.w) && /s$/.test(at(k + 3).w) && !/ss$/.test(at(k + 3).w)) add(k + 1, k + 1, nw === 'is' ? 'are' : 'were', 'Danh từ số nhiều đi sau → there ' + (nw === 'is' ? 'are' : 'were') + '.');
      if (/^(i|you|we|they|he|she)$/.test(w) && nw === 'no' && VB.has(n2.w)) add(k + 1, k + 1, PRON3.has(w) ? 'does not' : 'do not', 'Phủ định dùng do not / does not + động từ, không dùng no.', 'sv');
      // be + base verb, be + agree
      if (/^(am|is|are|was|were|'m)$/.test(w) || /'(m|re)$/.test(w)) {
        if (nw === 'agree') add(k, k + 1, 'agree', '“agree” là động từ: I agree, không có am.', 'sv');
        else if (SUBJ.has(pw) && !quest && isB(nw) && (VONLY.has(nw) || /^(work|help|play|talk|walk|study|check|measure|test|repair)$/.test(nw)) && !/^(let|put|set|cut|hit|read|hurt|shut|spread|split|become|come|run)$/.test(nw)) add(k + 1, k + 1, ing(nw), 'Sau be không dùng động từ nguyên mẫu: đang làm → ' + ing(nw) + '; bị/được làm → ' + pp(nw) + '; thói quen → bỏ be.', 'sv');
        else if (/^(was|were|is|are)$/.test(w) && nw === 'happened') add(k, k + 1, 'happened', '“happen” không dùng ở bị động: the accident happened.', 'pas');
      }
      if (/^(i|he|she|we|they)$/.test(w) && k === a && n.a && ((ADJ.has(nw) && !VB.has(nw) && !NN.has(nw) && !unEd(nw) && !/ed$/.test(nw)) || /^(very|an?)$/.test(nw) && !(nw === 'very' && VB.has(n2.w))) && !ADV.has(nw) && !/^(only|just|kindly|first|last|early|likely|daily)$/.test(nw)) add(k, k, keep(t, w === 'i' ? 'I am' : w + (PRON3.has(w) ? ' is' : ' are')), 'Thiếu động từ be: ' + (w === 'i' ? 'I am' : w + (PRON3.has(w) ? ' is' : ' are')) + ' ….');
      // modals
      if (/^(can|could|must|should|will|would|may|might|cannot|can't|couldn't|won't|shouldn't|mustn't|wouldn't)$/.test(w) && n.a && t.s !== 'May' && !(/^(can|will|might|must)$/.test(w) && /^(or|and)$/.test(pw))) {
        if (nw === 'to' && VB.has(n2.w)) add(k, k + 1, t.s, 'Sau ' + w + ' dùng ngay động từ nguyên mẫu, không có to.', 'mo');
        else if (nw === 'of' && /^(have|been|\w+ed|told|gone|known)$/.test(n2.w)) add(k + 1, k + 1, 'have', w + ' have + V3 (không phải “of”).', 'past-modals');
        else { let j = k + 1; if (/^(not|also|always|never|only|still|just)$/.test(nw)) j++; const v = at(j), bs = v.a && !VB.has(v.w) && (PAST[v.w] || (/ed$/.test(v.w) ? unEd(v.w) : v.w === 'has' ? 'have' : v.w.length > 3 ? un3(v.w) : null));
          if (bs && bs !== 'be' && !NN.has(v.w) && !/^(will|may|might|can)$/.test(pw) && !(quest && j === k + 1) && !(/^(will|can|may|might|must)$/.test(w) && /^(the|a|his|her|my|their|own|this|free|good|strong|last|in|of)$/.test(pw))) add(j, j, bs, 'Sau ' + w + ' động từ ở dạng nguyên mẫu: ' + bs + '.', 'mo'); }
      }
      // to + past
      if (w === 'to' && PAST[nw] && !/^(lay|left|found|saw|felt|ground|lit|fed|shot|bent|met|wound|led|cut|bit|told|sold|known|built|stuck|split|made|lost)$/.test(nw) && !/^(used|due|thanks|according|next|close|similar|compared|reaction|and|related|from)$/.test(pw)) add(k + 1, k + 1, PAST[nw], 'Sau to là động từ nguyên mẫu: to ' + PAST[nw] + '.', 'pur');
      // perfect
      if (/^(have|has|had|haven't|hasn't|hadn't|'ve|i've|we've|they've|you've)$/.test(w)) {
        let j = k + 1; if (/^(not|already|just|never|ever|also|always|recently)$/.test(at(j).w)) j++; const v = at(j), P2 = PAST[v.w], had = BASE[P2];
        if (P2 && had && had[1] !== v.w && !NN.has(v.w) && !/^(was|were|got|lay)$/.test(v.w)) add(j, j, had[1], 'have / has / had + V3: ' + had[1] + '.', 'pp');
        else if (j > k + 1 && VB.has(v.w) && VONLY.has(v.w) && pp(v.w) !== v.w && !/^(have|has|had)$/.test(v.w)) add(j, j, pp(v.w), 'have / has / had + V3: ' + pp(v.w) + '.', 'pp');
        else if (j === k + 1 && SUBJ.has(pw) && new RegExp('^(' + PASSV + '|receive|finish|complete|find|send|make)$').test(v.w) && !/^(design|control|record|need|plan|order|damage)$/.test(v.w) && (/^\d/.test(at(j + 1).s) || /^(the|a|an|all|some|many|this|these|your|our|my|it|them|two|three|four|five|ten)$/.test(at(j + 1).w))) add(j, j, pp(v.w), 'have / has / had + V3: ' + pp(v.w) + '.', 'pp');
        else if (j === k + 1 && VONLY.has(v.w) && PRON3.has(pw) && pp(v.w) !== v.w) add(j, j, pp(v.w), 'have / has / had + V3: ' + pp(v.w) + '.', 'pp');
        const q = at(j); if (/^(have|has|i've|we've|he's|they've)$/.test(w) && SUBJ.has(pw) && (PP[q.w] || unEd(q.w)) && !/^(i've|got)$/.test(q.w) && /\b(yesterday|last (?:week|month|year|night)|(?:day|week|month|year|hour)s? ago)\b/.test(src.slice(q.e, at(b).e).toLowerCase()) && !has('since')) add(k, j, past(PP[q.w] || unEd(q.w)), 'Có mốc thời gian đã qua (yesterday, last…, ago) → quá khứ đơn, không dùng have + V3.', 'present-perfect-vs-past-simple');
      }
      // since / articles / numbers
      if (w === 'since' && !/\b(have|has|had|haven't|hasn't|been|it's|'ve|'s)\b/.test(str) && (/^(19|20)\d\d/.test(n.s) || /^(last|yesterday|monday|january|february|march|april|may|june|july|august|september|october|november|december|then)$/.test(nw)) && /\b(am|is|are|work|works|live|lives|know|knows|use|uses|study|studies|learn|learns)\b/.test(src.slice(at(a).i, t.i).toLowerCase())) add(k, k + 1, null, 'Việc bắt đầu trong quá khứ và còn tiếp tục (since…) → have / has + V3, hoặc have been + V-ing.', 'pp');
      if (w === 'a' && (t.s === 'a' || k === a) && n.a && nw.length > 1 && /^[aeiou]/.test(nw) && !YU.test(nw) && !/^[A-Z]{2,}$/.test(n.s) && n.i - t.e === 1) add(k, k, keep(t, 'an'), 'Trước âm nguyên âm dùng an: an ' + nw + '.', 'art');
      if (w === 'a' && /^(hour|honest|honor|heir)/.test(nw)) add(k, k, keep(t, 'an'), 'h câm: an ' + nw + '.', 'art');
      if (w === 'an' && n.a && nw.length > 1 && n.i - t.e === 1 && !/^[A-Z]{2,}|^[A-Z]$/.test(n.s) && (/^[^aeiouh]/.test(nw) || YU.test(nw) || /^h(?!our|onest|onor|eir|erb)/.test(nw)) && !/^(x-|mri|sms|fbi|led|nba|f-|l-|m-|n-|s-|r-)/.test(nw)) add(k, k, keep(t, 'a'), 'Trước âm phụ âm dùng a: a ' + nw + '.', 'art');
      if ((/^(many|several|few|two|three|four|five|six|seven|eight|nine|ten|these|those|both)$/.test(w)) && NN.has(nw) && !/s$/.test(nw) && !SAMEPL.has(nw) && !ADJ.has(nw) && !VB.has(nw)) {
        const stop = !n2.a || /^(in|on|at|of|for|to|from|with|and|or|but|is|are|was|were|have|has|had|that|which|who|every|each|per|last|yesterday|today|because|when|before|after|by)$/.test(n2.w);
        if (UNCN.has(nw) || nw === 'equipment') { if (w === 'many' && stop) add(k, k + 1, 'much ' + n.s, nw + ' không đếm được → much / a lot of.', 'q'); }
        else if (stop && !/^(hundred|thousand|million|dozen|percent|billion)$/.test(nw) && n2.s !== '-' && !(w === 'both' && n2.w === 'and')) add(k + 1, k + 1, plural(nw), 'Sau ' + w + ' danh từ ở số nhiều: ' + plural(nw) + '.', 'q');
      }
      if (w === 'one' && nw === 'of' && /^(the|my|our|your|his|her|their|these|those)$/.test(n2.w)) { const q = at(k + 3), q2 = at(k + 4); if (NN.has(q.w) && !ADV.has(q.w) && !/s$/.test(q.w) && !SAMEPL.has(q.w) && !UNCN.has(q.w) && !ADJ.has(q.w) && (!q2.a || /^(in|on|at|of|for|to|from|with|and|is|was|that|which|who)$/.test(q2.w))) add(k + 3, k + 3, plural(q.w), 'one of + danh từ số nhiều: one of ' + n2.w + ' ' + plural(q.w) + '.', 'q'); }
      if (/^(this|that|each|every|another)$/.test(w) && w !== 'that' && /s$/.test(nw) && NN.has(nw.replace(/s$/, '')) && !NN.has(nw) && !VB.has(nw.replace(/s$/, ''))) add(k + 1, k + 1, nw.replace(/s$/, ''), 'Sau ' + w + ' danh từ ở số ít' + (w === 'this' ? ' (hoặc these + số nhiều)' : '') + '.', 'q');
      if (w === 'much' && /^(parts|people|times|things|problems|customers|machines|samples|reports|boxes|days|hours|books|friends|cars|mistakes|questions)$/.test(nw) && !(nw === 'people' && pw === 'how' && !quest)) add(k, k, keep(t, 'many'), 'Danh từ đếm được số nhiều → many.', 'q');
      // comparison
      if (/^(more|most)$/.test(w) && n.a) {
        const c = nw.replace(/(er|est)$/, ''), b0 = [c, c.replace(/i$/, 'y'), c.replace(/(.)\1$/, '$1'), c + 'e'].find(x => ADJ.has(x));
        if (/(er|est)$/.test(nw) && b0 && !ADJ.has(nw) && !NN.has(nw)) add(k, k + 1, nw, 'Tính từ ngắn đã có -er / -est thì không thêm ' + w + '.', 'cmp');
        else if (/^(big|small|fast|old|new|long|short|high|low|cheap|tall|easy|heavy|hot|cold|strong|young|near)$/.test(nw) && pw === 'the' && w === 'most') { const x = /y$/.test(nw) ? nw.slice(0, -1) + 'i' : /^(big|hot)$/.test(nw) ? nw + nw.slice(-1) : nw; add(k, k + 1, x + 'est', 'Tính từ ngắn: ' + x + 'est, không dùng most.', 'cmp'); }
        else if (/^(big|small|fast|old|long|high|low|cheap|tall|easy|heavy|strong|young)$/.test(nw) && n2.w === 'than') { const x = /y$/.test(nw) ? nw.slice(0, -1) + 'i' : /^(big|hot)$/.test(nw) ? nw + nw.slice(-1) : nw; add(k, k + 1, x + 'er', 'Tính từ ngắn: ' + x + 'er than.', 'cmp'); }
      }
      if (/^\w{3,}er$/.test(w) && /^(that|then)$/.test(nw) && ADJ.has(w.replace(/er$/, '')) && SUBJ.has(n2.w) | /^(me|him|her|us|them)$/.test(n2.w) && !NN.has(w)) add(k + 1, k + 1, 'than', 'So sánh hơn dùng than.', 'cmp');
      if (w === 'enough' && ADJ.has(nw) && !NN.has(nw) && /^(is|are|was|were|not|am|isn't|aren't)$/.test(pw) && !NN.has(n2.w) && n2.w !== 'housing') add(k, k + 1, nw + ' enough', 'enough đứng sau tính từ: ' + nw + ' enough.', 'te');
      if (w === 'very' && /^(like|love|enjoy|want|hate|need)$/.test(nw) && SUBJ.has(pw)) add(k, k + 1, 'really ' + nw, 'very không đứng trước động từ: I really like … / I like … very much.');
      // fixed patterns
      if (w === 'despite' && nw === 'of') add(k, k + 1, keep(t, 'despite'), 'despite + danh từ (không có of), hoặc in spite of.', 'con');
      if (w === 'despite' && SUBJ.has(nw)) add(k, k, keep(t, 'although'), 'Trước một mệnh đề (chủ ngữ + động từ) dùng although.', 'con');
      if (/^discuss(ed|es|ing)?$/.test(w) && nw === 'about') add(k, k + 1, t.s, 'discuss something, không có about.');
      if (/^(depend|depends|depended)$/.test(w) && /^(of|in|to)$/.test(nw)) add(k + 1, k + 1, 'on', 'depend on.');
      if (/^(interested)$/.test(w) && /^(on|about|with|for)$/.test(nw)) add(k + 1, k + 1, 'in', 'interested in.');
      if (/^(listen|listens|listened|listening)$/.test(w) && /^(me|him|her|us|them|music|it)$/.test(nw)) add(k, k, t.s + ' to', 'listen to.');
      if (/^(wait|waiting|waited|waits)$/.test(w) && /^(me|him|her|us|them|you|your|my)$/.test(nw)) add(k, k, t.s + ' for', 'wait for someone / something.');
      if (/^(explain|explained|explains)$/.test(w) && /^(me|him|us|them)$/.test(nw)) add(k, k, t.s + ' to', 'explain something to someone.');
      if (/^(reply|replied|replies)$/.test(w) && /^(me|him|us|them|your|you|the|my)$/.test(nw)) add(k, k, t.s + ' to', 'reply to someone / something.');
      if (/^(said|say|says)$/.test(w) && /^(me|him|us|them)$/.test(nw)) add(k, k, w === 'said' ? 'told' : w === 'says' ? 'tells' : 'tell', 'say something, tell someone something.', 'rs');
      if (/^(married)$/.test(w) && nw === 'with') add(k + 1, k + 1, 'to', 'married to someone.');
      if (/^(arrive|arrived|arrives)$/.test(w) && nw === 'to') add(k + 1, k + 1, 'at', 'arrive at (nơi chốn) / arrive in (thành phố, nước).');
      if (/^(contact|contacted|contacting)$/.test(w) && nw === 'with' && /^(to|will|can|please|must|should|i|we|you|they|not)$/.test(pw)) add(k, k + 1, t.s, 'contact someone, không có with (khi contact là động từ).');
      if (w === 'forward' && nw === 'to' && VB.has(n2.w) && /^look/.test(pw) && !/^(work|visit|call|reply|report)$/.test(n2.w)) add(k + 2, k + 2, ing(n2.w), 'look forward to + V-ing.', 'ger');
      if (/^(enjoy|enjoys|enjoyed|finish|finished|avoid|avoided|suggest|suggested|mind)$/.test(w) && nw === 'to' && VB.has(n2.w)) add(k + 1, k + 2, ing(n2.w), w + ' + V-ing.', 'ger');
      if (/^(want|wants|wanted|decide|decided|hope|hoped|agree|agreed|promise|promised|refuse|refused)$/.test(w) && /ing$/.test(nw) && VB.has(nw.slice(0, -3)) | VB.has(nw.slice(0, -3) + 'e') && !NN.has(nw) && !ADJ.has(nw)) { const c = VB.has(nw.slice(0, -3)) ? nw.slice(0, -3) : nw.slice(0, -3) + 'e'; add(k + 1, k + 1, 'to ' + c, w + ' + to + động từ.', 'ger'); }
      if (/^(for|of|without|before|after|by|about)$/.test(w) && VONLY.has(nw) && !/^(let|become)$/.test(nw) && !(w === 'for' && /^(sale|free)$/.test(nw)) && (n2.a && /^(the|a|an|my|your|our|his|her|their|it|them|this|these|all|each)$/.test(n2.w))) add(k + 1, k + 1, ing(nw), 'Sau giới từ (' + w + ') động từ thêm -ing' + (w === 'for' ? '; nếu nói mục đích thì dùng to ' + nw : '') + '.', w === 'for' ? 'pur' : 'ger');
      if (w === 'for' && nw === 'to' && VB.has(n2.w)) add(k, k + 1, 'to', 'Chỉ mục đích: to + động từ, không có for.', 'pur');
      if (/^(in|at)$/.test(w) && /^(monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/.test(nw)) add(k, k, keep(t, 'on'), 'Trước thứ trong tuần dùng on.');
      if (w === 'at' && nw === 'the' && /^(morning|afternoon|evening)$/.test(n2.w)) add(k, k, keep(t, 'in'), 'in the morning / afternoon / evening.');
      if (w === 'in' && nw === 'night') add(k, k, keep(t, 'at'), 'at night.');
      if (/^(have|has|am)$/.test(w) && /^\d+$/.test(n.s) && /^years?$/.test(n2.w) && at(k + 3).w === 'old' && w !== 'am') add(k, k, pw === 'i' ? 'am' : 'is', 'Nói tuổi dùng be: I am 30 years old.');
    }
    // two linking words for one idea
    const f = at(a).w, comma = T.slice(a, b + 1).findIndex(t => t.s === ','); const c1 = comma > 0 ? a + comma + 1 : 0;
    if (c1 && /^(although|though)$/.test(f) && at(c1).w === 'but') add(c1, c1, '', 'Đã có ' + f + ' thì bỏ but.', 'lnk');
    if (c1 && /^(because|since)$/.test(f) && at(a + 1).a && at(c1).w === 'so') add(c1, c1, '', 'Đã có ' + f + ' thì bỏ so.', 'lnk');
    if (at(a).a && /^[a-z]/.test(at(a).s) && at(a).s !== 'i' && (a === 0 || at(a).i > at(a - 1).e)) add(a, a, cap(at(a).s), 'Đầu câu viết hoa.');
  }
  RX.forEach(([re2, fix, vi, g]) => { re2.lastIndex = 0; let q; while ((q = re2.exec(src))) {
    const f = typeof fix === 'function' ? fix(q, src.slice(0, q.index + q[0].length)) : fix; if (f === undefined) continue;
    const lead = (typeof q[1] === 'string' && q[0].startsWith(q[1]) && /^(?:[.!?]\s+|, |(?:when|if|because|and|but|so|while|that|before|after|until|think) )$/i.test(q[1])) ? q[1].length : 0, x = { i: q.index + lead, n: q[0].length - lead, fix: f == null ? null : lead ? f.slice(lead) : f, vi, g: g ? V[g] || g : null }; if (x.fix && / $/.test(x.fix) && src[x.i + x.n - 1] === ' ') { x.fix = x.fix.slice(0, -1); x.n--; }
    for (let j = out.length - 1; j >= 0; j--) { const o = out[j]; if (x.i < o.i + o.n && x.i + x.n > o.i && o.fix == null && x.fix != null) out.splice(j, 1); }
    if (!out.some(o => x.i < o.i + o.n && x.i + x.n > o.i)) out.push(x); } });
  const last = T[T.length - 1]; if (last && T.length > 4 && !/^[.!?:"')]$/.test(last.s) && !/\n[^\n]{0,30}$/.test(src)) out.push({ i: last.e, n: 0, fix: '.', vi: 'Cuối câu cần dấu chấm.', g: null });
  // spelling
  const F = forms();
  if (F) T.forEach((t, k) => {
    if (!t.a || t.w.length < 4 || /[A-Z]/.test(t.s)) return;   // names are left alone
    t.w.split('-').forEach(w0 => { const w = w0.replace(/'s?$/, ''); if (w.length < 4 || /'/.test(w) || known(F, w)) return; const c = near(F, w); if (c) add(k, k, t.w.includes('-') ? null : keep(t, c), 'Kiểm tra chính tả: có phải bạn muốn viết “' + c + '”?'); });
  });
  return out.sort((x, y) => x.i - y.i);
};
const known = (F, w) => F.has(w) || EI.W[w] || [[/s$/, ''], [/es$/, ''], [/ies$/, 'y'], [/ed$/, ''], [/ed$/, 'e'], [/ied$/, 'y'], [/ing$/, ''], [/ing$/, 'e'], [/er$/, ''], [/er$/, 'e'], [/ers$/, ''], [/ly$/, ''], [/(.)\1ing$/, '$1'], [/(.)\1ed$/, '$1'], [/^(un|re|non|pre|over|under|out|mis|sub|super|micro|multi)/, ''], [/able$/, ''], [/able$/, 'e'], [/ness$/, ''], [/less$/, ''], [/n't$/, ''], [/'(ll|re|ve|d|m)$/, '']].some(([r, x]) => r.test(w) && w.replace(r, x).length > 2 && F.has(w.replace(r, x)));
// the nearest accepted word: one letter added, left out, changed or swapped (two for long words); words of the site first
const AZ = 'abcdefghijklmnopqrstuvwxyz';
const edits = w => { const o = []; for (let i = 0; i <= w.length; i++) { if (i < w.length) o.push(w.slice(0, i) + w.slice(i + 1)); if (i < w.length - 1) o.push(w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2)); for (const c of AZ) { if (i < w.length) o.push(w.slice(0, i) + c + w.slice(i + 1)); o.push(w.slice(0, i) + c + w.slice(i)); } } return o; };
const MIS = Object.fromEntries('hight:high recieve:receive recieved:received wich:which becuase:because thier:their untill:until definately:definitely seperate:separate occured:occurred tommorow:tomorrow tommorrow:tomorrow tomorow:tomorrow adress:address buisness:business begining:beginning beleive:believe comming:coming diffrent:different enviroment:environment goverment:government grammer:grammar happend:happened intresting:interesting knowlege:knowledge lenght:length heigth:height widht:width witdh:width weigth:weight strenght:strength mesure:measure mesurement:measurement measurment:measurement neccessary:necessary posible:possible recomend:recommend sucess:success succes:success truely:truly usefull:useful writting:writing tolerence:tolerance dimention:dimension demension:dimension equiqment:equipment infomation:information quanlity:quality suplier:supplier custormer:customer attched:attached wheather:whether alright:alright plesae:please pleae:please thankyou:thank recived:received usualy:usually realy:really finaly:finally'.split(' ').map(x => x.split(':')));
const near = (F, w) => { if (MIS[w]) return MIS[w]; const same = x => x.length === w.length && [...x].sort().join('') === [...w].sort().join(''), sc = x => (EI.W[x] ? 0 : VB.has(x) || PAST[x] || PP[x] ? 1 : 2) + (x[0] === w[0] ? 0 : 2) - (same(x) ? 1.5 : 0) + (Math.abs(x.length - w.length)) * 0.2, best = xs => xs.sort((a, b) => sc(a) - sc(b))[0]; const e1 = edits(w), h = [...new Set(e1.filter(x => F.has(x) && x.length > 2))]; if (h.length) return best(h); if (w.length < 7) return null; const h2 = new Set(); e1.forEach(x => { if (x[0] === w[0]) edits(x).forEach(y => { if (F.has(y)) h2.add(y); }); }); return h2.size && h2.size < 4 ? best([...h2]) : null; };
// the text with one remark applied
EI.checkFix = (text, x) => { const a = text.slice(0, x.i), b = text.slice(x.i + x.n); return x.fix === '' ? a.replace(/\s$/, '') + b : a + x.fix + b; };
})();
