/* English Improve: films drawn in the page. Loaded only when a story with a film is on screen (EI.FILMS in core.js; how to add one: CONTENT_GUIDE.md).
   A film is a function of time: draw(T) paints one moment, so it can stop, jump and change speed. The voice is the recorded voice of the
   story's own sentences; the film waits for it. Background sounds are made in the browser, there are no sound or video files. */
(function () {
'use strict';
const C = document.createElement('canvas'), X = C.getContext('2d', { alpha: false }), W = 1920, H = 864, PI = Math.PI, A = EI.audio;   // one canvas for all films: it moves along when the page is drawn again
C.setAttribute('role', 'img');

/* ---------- drawing kit, in units of a picture 1920 × 864 ---------- */
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x, L=(a,b,k)=>a+(b-a)*k, ea=k=>{k=cl(k);return k*k*(3-2*k)}, E=(t,a,b)=>ea((t-a)/(b-a)), out=k=>1-Math.pow(1-cl(k),3), back=k=>{k=cl(k);const c=1.7;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)}, sin=Math.sin,cos=Math.cos;
const rnd=s=>{let x=sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const INK='#201e4b',Y='#ffd43b';
function save(f){X.save();f();X.restore()}
function P(d,fill,st,lw){const p=d instanceof Path2D?d:new Path2D(d);if(fill){X.fillStyle=fill;X.fill(p)}if(st){X.strokeStyle=st;X.lineWidth=lw||4;X.lineJoin='round';X.lineCap='round';X.stroke(p)}return p}
function el(x,y,a,b,fill,st,lw,r){X.beginPath();X.ellipse(x,y,Math.abs(a),Math.abs(b),r||0,0,2*PI);if(fill){X.fillStyle=fill;X.fill()}if(st){X.strokeStyle=st;X.lineWidth=lw||4;X.stroke()}}
function rr(x,y,w,h,r,fill,st,lw){X.beginPath();X.roundRect(x,y,w,h,r);if(fill){X.fillStyle=fill;X.fill()}if(st){X.strokeStyle=st;X.lineWidth=lw||4;X.stroke()}}
function ln(pts,st,lw){X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.strokeStyle=st;X.lineWidth=lw;X.lineCap='round';X.lineJoin='round';X.stroke()}
const gc={};function vg(y0,y1,...cs){const k=y0+'|'+y1+cs;if(!gc[k]){const g=X.createLinearGradient(0,y0,0,y1);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));gc[k]=g}return gc[k]}
function wave(y,amp,len,ph,fill){X.beginPath();X.moveTo(-60,H+60);for(let x=-60;x<=W+60;x+=24)X.lineTo(x,y+sin(x/len+ph)*amp+sin(x/len*2.3+ph*1.7)*amp*.35);X.lineTo(W+60,H+60);X.closePath();X.fillStyle=fill;X.fill()}
// two-bone limb: from a to b with bend side s
function limb(ax,ay,bx,by,l1,l2,s,col,w){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy);const m=l1+l2-.5;if(d>m){bx=ax+dx/d*m;by=ay+dy/d*m;dx=bx-ax;dy=by-ay;d=m}const a=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),b=Math.atan2(dy,dx)+a*s,kx=ax+cos(b)*l1,ky=ay+sin(b)*l1;ln([[ax,ay],[kx,ky],[bx,by]],col,w);return[bx,by]}
function bub(n,x,y,t,sp,hh,seed,wd=40){for(let i=0;i<n;i++){const p=(t*sp*(.7+rnd(i+seed)*.6)+rnd(i*3+seed))%1,r=(3+rnd(i*7+seed)*9)*(.6+p*.6);X.globalAlpha=cl((1-p)*1.4)*.75;el(x+(rnd(i*5+seed)-.5)*wd+sin(t*3+i)*8*p,y-p*hh,r,r,null,'#d6ecff',2.5)}X.globalAlpha=1}
function deep(t,d,sx,cs){ // background under water; d = depth 0..1, sx = distance travelled
 X.fillStyle=vg(0,H,...(cs||['#2f7197','#1b4478','#0f1f4d']));X.fillRect(0,0,W,H);X.fillStyle='rgba(7,10,42,'+(d*.42)+')';X.fillRect(0,0,W,H);
 save(()=>{X.globalAlpha=(1-d*.75)*.16;for(let i=0;i<6;i++){const x=((i*380-sx*.3)%2280+2280)%2280-180,w=70+rnd(i)*90;P(`M${x} -20 L${x+w} -20 L${x+w-240} ${H} L${x-w*1.4-240} ${H}Z`,'#dff4ff')}});
 for(let i=0;i<46;i++){const z=.4+rnd(i)*.9,x=((rnd(i*3)*2100-sx*z+t*6)%2100+2100)%2100-60,y=((rnd(i*9)*1000-d*900*z+sin(t+i)*6)%1000+1000)%1000-60;X.globalAlpha=.16+z*.22;el(x,y,2.6*z,2.6*z,'#dcecff')}X.globalAlpha=1}
function sky(c,sun){X.fillStyle=c;X.fillRect(0,0,W,H);if(sun){el(sun[0],sun[1],sun[2]*1.5,sun[2]*1.5,sun[4]||'rgba(255,212,59,.18)');el(sun[0],sun[1],sun[2],sun[2],sun[3])}}
function stars(t){for(let i=0;i<70;i++){X.globalAlpha=.35+.5*Math.abs(sin(t*.8+i));el(rnd(i*2)*W,rnd(i*5)*430,1.5+rnd(i)*2,1.5+rnd(i)*2,'#fff')}X.globalAlpha=1}
function cloud(x,y,s,c){save(()=>{X.translate(x,y);X.scale(s,s);P('M-150 20 C-170 -10 -130 -34 -104 -24 C-96 -62 -34 -70 -14 -38 C10 -66 66 -54 70 -20 C110 -34 150 -8 136 20Z',c)})}
function txt(s,x,y,f,c,al){X.font=f;X.fillStyle=c;X.textAlign=al||'left';X.fillText(s,x,y)}
/* people. person(): whole figure, feet at 0,0, about 320 high, facing right (flip: left). bust(): head and shoulders, face centre at 0,0, face about 250 high */
const SK = ['#e6b48a', '#c98a5a', '#8a5636', '#5f3a26'];
function person(x, y, s, o = {}) {
  if ((o.skin === SK[2] || o.skin === SK[3]) && (!o.hair || HAIR.indexOf(o.hair) < 5)) o = Object.assign({}, o, { hair: '#17120f' });
  save(() => {
    X.translate(x, y); X.scale(o.flip ? -s : s, s); if (o.rot) X.rotate(o.rot);
    const sk = o.skin || SK[0], top = o.top || '#3a5eac', leg = o.leg || '#2b2a4f', shoe = o.shoe || '#1d1833', shorts = o.shorts || (leg === sk ? '#2b2a4f' : 0), w = o.walk, sit = o.sit, hip = sit ? -100 : -140 + (w != null ? Math.abs(cos(w)) * -5 : 0), hd = o.hd || 0;
    const f1 = sit ? [62, 0] : w != null ? [sin(w) * 40, -Math.max(0, cos(w)) * 16] : [17, 0], f2 = sit ? [48, 0] : w != null ? [-sin(w) * 40, -Math.max(0, -cos(w)) * 16] : [-17, 0], sw = w != null ? sin(w) * 34 : 0;
    const far = o.la || [w != null ? 12 + sw : sit ? 46 : -44, sit ? -92 : -134], near = o.ra || [w != null ? 6 - sw : sit ? 52 : 44, sit ? -96 : -134], dk = 'rgba(20,14,50,.2)', d = sit ? -140 : -140 - hip;
    const lg = (f, dim) => { limb(sit ? 4 : f[0] > 0 && w == null ? 12 : w == null ? -12 : 0, hip + 2, f[0], f[1] - 8, sit || w != null ? 68 : 65.6, sit || w != null ? 70 : 65.6, sit || w != null ? -1 : f[0] > 0 ? -1 : 1, leg, 25); if (shorts) { const hx = sit ? 4 : f[0] > 0 && w == null ? 12 : w == null ? -12 : 0, hy = hip + 2, l1 = sit || w != null ? 68 : 65.6, l2 = sit || w != null ? 70 : 65.6, dx = f[0] - hx, dy = f[1] - 8 - hy, q = Math.min(l1 + l2 - .5, Math.hypot(dx, dy)), b = Math.atan2(dy, dx) + Math.acos(cl((l1 * l1 + q * q - l2 * l2) / (2 * l1 * q), -1, 1)) * (sit || w != null || f[0] > 0 ? -1 : 1); ln([[hx, hy], [hx + cos(b) * l1 * .62, hy + sin(b) * l1 * .62]], shorts, 33); }   // bare legs: shorts on top
      ln([[f[0] - 3, f[1] - 5], [f[0] + 17, f[1] - 5]], shoe, 13); };
    if (!o.robe) { lg(f2); lg(f1); } else { ln([[f2[0] - 3, f2[1] - 5], [f2[0] + 15, f2[1] - 5]], shoe, 12); ln([[f1[0] - 3, f1[1] - 5], [f1[0] + 15, f1[1] - 5]], shoe, 12); }
    const Y0 = hip - 96;   // shoulders
    limb(-24, Y0 + 14, far[0], far[1], 54, 54, o.lb || -1, top, 20); limb(-24, Y0 + 14, far[0], far[1], 54, 54, o.lb || -1, dk, 20); el(far[0], far[1], 11, 11, sk);
    if (o.hs === 'long') save(() => { X.translate(2, Y0 - 10); X.rotate(hd); P('M-34 -40 C-44 -6 -44 26 -36 44 L30 44 C40 20 40 -10 34 -42Z', o.hair || '#3a2417'); });
    if (o.robe) P(`M-34 ${Y0 + 6} C-46 ${Y0 + 70} -52 -60 ${-50 - sw * .3} -16 L${50 - sw * .3} -16 C52 -60 46 ${Y0 + 70} 34 ${Y0 + 6} C20 ${Y0 - 8} -20 ${Y0 - 8} -34 ${Y0 + 6}Z`, top);
    else P(`M-34 ${Y0 + 8} C-38 ${Y0 + 50} -30 ${hip - 20} -30 ${hip + 12} L30 ${hip + 12} C30 ${hip - 20} 38 ${Y0 + 50} 34 ${Y0 + 8} C20 ${Y0 - 6} -20 ${Y0 - 6} -34 ${Y0 + 8}Z`, top);
    if (o.shirt) P(`M-10 ${Y0 - 2} L12 ${Y0 - 2} L2 ${Y0 + 46}Z`, o.shirt); if (o.tie) P(`M-2 ${Y0} L6 ${Y0} L8 ${Y0 + 38} L2 ${Y0 + 46} L-4 ${Y0 + 38}Z`, o.tie); if (o.belt) rr(-34, hip - 26, 68, 11, 4, o.belt);
    save(() => { X.translate(2, Y0 - 10); X.rotate(hd); rr(-10, -8, 20, 24, 8, sk); rr(-10, 4, 20, 8, 4, dk); const hy = -36, lk = o.look == null ? 5 : o.look, hc = o.hair || '#3a2417';
      if (o.back) { el(0, hy, 30, 34, o.hs === 'none' ? sk : hc); if (o.hs === 'long') P(`M-31 ${hy} C-40 ${hy + 40} -36 ${hy + 66} -28 ${hy + 76} L28 ${hy + 76} C36 ${hy + 66} 40 ${hy + 40} 31 ${hy}Z`, hc); if (o.cap) P(`M-34 ${hy - 6} C-40 ${hy - 46} 40 ${hy - 46} 34 ${hy - 6}Z`, o.cap); return; }   // seen from behind
      el(0, hy, 29, 33, sk); el(lk > 0 ? -24 : 24, hy + 3, 6, 8, sk); if (o.red) { X.globalAlpha = o.red * .75; el(lk + 12, hy + 9, 10, 7, '#e2482f'); el(lk - 14, hy + 9, 9, 7, '#e2482f'); X.globalAlpha = 1; }
      if (o.eyes === 0) { ln([[lk + 5, hy], [lk + 13, hy]], INK, 2.6); ln([[lk - 13, hy], [lk - 6, hy]], INK, 2.6); } else { el(lk + 9, hy - 1, 3, o.eyes || 4, INK); el(lk - 10, hy - 1, 3, o.eyes || 4, INK); }
      const m = o.mouth || 'n'; if (m === 'smile') { X.beginPath(); X.arc(lk, hy + 10, 9, .2, PI - .2); X.strokeStyle = '#8a3a2c'; X.lineWidth = 3; X.stroke(); } else if (m === 'sad') { X.beginPath(); X.arc(lk, hy + 21, 8, PI + .3, -.3); X.strokeStyle = '#8a3a2c'; X.lineWidth = 3; X.stroke(); } else if (m === 'o') el(lk, hy + 16, 5, 4 + 4 * (o.m == null ? .6 : o.m), '#7a2a24'); else ln([[lk - 6, hy + 16], [lk + 6, hy + 16]], '#8a3a2c', 2.8);
      if (o.beard) P(`M-27 ${hy + 4} C-26 ${hy + 40} -12 ${hy + 48} 4 ${hy + 46} C22 ${hy + 44} 30 ${hy + 28} 29 ${hy + 4} C22 ${hy + 14} 12 ${hy + 10} ${lk} ${hy + 10} C-8 ${hy + 10} -18 ${hy + 14} -27 ${hy + 4}Z`, o.beard);
      if (o.hs !== 'none') P(`M-31 ${hy + 2} C-36 ${hy - 30} -16 ${hy - 40} 2 ${hy - 40} C22 ${hy - 40} 36 ${hy - 26} 31 ${hy - 4} C24 ${hy - 14} 20 ${hy - 20} 8 ${hy - 19} C-6 ${hy - 18} -20 ${hy - 18} -24 ${hy - 6}Z`, hc);
      if (o.glasses) { el(lk + 9, hy - 1, 9, 8, null, INK, 2.4); el(lk - 10, hy - 1, 9, 8, null, INK, 2.4); ln([[lk - 1, hy - 1], [lk, hy - 1]], INK, 2.4); }
      if (o.turban) { P(`M-36 ${hy - 8} C-40 ${hy - 44} -14 ${hy - 56} 4 ${hy - 54} C30 ${hy - 52} 42 ${hy - 32} 36 ${hy - 8} C14 ${hy - 20} -14 ${hy - 20} -36 ${hy - 8}Z`, o.turban); ln([[-32, hy - 18], [6, hy - 34], [34, hy - 20]], 'rgba(60,40,20,.22)', 4); ln([[-26, hy - 34], [10, hy - 46]], 'rgba(60,40,20,.22)', 4); P(`M-34 ${hy - 10} C-44 ${hy + 10} -40 ${hy + 40} -30 ${hy + 50} L-18 ${hy + 46} C-28 ${hy + 26} -30 ${hy + 8} -26 ${hy - 8}Z`, o.turban); }
      if (o.cap) { P(`M-34 ${hy - 14} C-40 ${hy - 46} 30 ${hy - 52} 38 ${hy - 26} L32 ${hy - 12} C10 ${hy - 20} -14 ${hy - 20} -34 ${hy - 14}Z`, o.cap); P(`M-6 ${hy - 17} C14 ${hy - 20} 34 ${hy - 16} 46 ${hy - 8} C30 ${hy - 6} 10 ${hy - 8} -6 ${hy - 11}Z`, '#14122e'); if (o.badge !== 0) el(8, hy - 32, 6, 6, '#e8c04a'); } });
    limb(24, Y0 + 14, near[0], near[1], 54, 54, o.rb || 1, top, 20); el(near[0], near[1], 11, 11, sk); if (o.hold) o.hold(near[0], near[1]);
  });
}
function bust(x, y, s, o = {}) {
  save(() => {
    X.translate(x, y); X.scale(o.flip ? -s : s, s); X.rotate(o.rot || 0);
    const sk = o.skin || SK[0], hc = o.hair || '#3a2417', red = o.red || 0, lx = o.lx || 0, ly = o.ly || 0, long = o.hs === 'long', RC = o.rc || '#e03c28', op = o.open == null ? 1 : o.open;
    const blot = (bx, by, r, a) => { if (a <= 0) return; save(() => { X.translate(bx, by); const g = X.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, RC); g.addColorStop(.45, RC + 'cc'); g.addColorStop(1, RC + '00'); X.globalAlpha = a; X.fillStyle = g; X.fillRect(-r, -r, 2 * r, 2 * r); }); };
    if (long) P('M-112 -40 C-140 60 -140 170 -118 230 L118 230 C140 170 140 60 112 -40Z', hc);
    P('M-210 330 C-210 220 -150 196 -60 176 L60 176 C150 196 210 220 210 330Z', o.top || '#3a5eac'); P('M-44 90 L44 90 L46 176 C40 206 -40 206 -46 176Z', sk); P('M-44 112 C-20 140 20 140 44 112 L44 128 C18 158 -18 158 -44 128Z', 'rgba(20,14,50,.14)');
    if (o.neck) { save(() => { X.beginPath(); X.rect(-46, 100, 92, 100); X.clip(); blot(0, 100 + o.neck * 30, 90, o.neck * .75); }); }
    if (o.shirt) P('M-60 176 L0 236 L60 176 L84 190 L20 290 L0 250 L-20 290 L-84 190Z', o.shirt);
    for (const k of [-1, 1]) { el(k * 104, 6, 20, 28, sk); if (red) { X.globalAlpha = red * .8; el(k * 104, 6, 20, 28, RC); X.globalAlpha = 1; } el(k * 106, 8, 9, 15, 'rgba(120,50,30,.25)'); }
    P('M-102 -30 C-108 60 -70 128 0 130 C70 128 108 60 102 -30 C100 -110 50 -136 0 -136 C-50 -136 -100 -110 -102 -30Z', sk);
    if (red) save(() => { X.clip(new Path2D('M-102 -30 C-108 60 -70 128 0 130 C70 128 108 60 102 -30 C100 -110 50 -136 0 -136 C-50 -136 -100 -110 -102 -30Z')); blot(-56, 34, 78, red * .85); blot(56, 34, 78, red * .85); blot(0, 24, 44, red * .5); blot(0, 60, 150, red * .28); });
    for (const k of [-1, 1]) { const ex = k * 40; if (op < .15) { X.beginPath(); X.arc(ex, -16, 20, .25, PI - .25); X.strokeStyle = INK; X.lineWidth = 5; X.lineCap = 'round'; X.stroke(); } else { el(ex, -10, 21, 17 * op * (o.wide ? 1.3 : 1), '#fffdf6'); save(() => { X.beginPath(); X.ellipse(ex, -10, 21, 17 * op * (o.wide ? 1.3 : 1), 0, 0, 2 * PI); X.clip(); el(ex + lx * 9, -10 + ly * 7, 10, 11, INK); el(ex + lx * 9 + 3, -14 + ly * 7, 3, 3, '#fff'); }); }
      const br = o.brow || 0; ln([[ex - k * 24, -44 - br * 12], [ex + k * 22, -44 + (o.sad ? 8 : 0) - br * 6]], hc, 7); }
    P('M-4 0 C-10 22 -14 30 -4 34 L8 33', null, 'rgba(120,60,35,.5)', 5);
    const m = o.mouth || 'n', mc = '#8a3a2c'; if (m === 'smile') { X.beginPath(); X.arc(0, 52, 30, .3, PI - .3); X.strokeStyle = mc; X.lineWidth = 6; X.lineCap = 'round'; X.stroke(); } else if (m === 'sad') { X.beginPath(); X.arc(0, 98, 26, PI + .5, -.5); X.strokeStyle = mc; X.lineWidth = 6; X.lineCap = 'round'; X.stroke(); } else if (m === 'o') { el(0, 76, 14 + 8 * (o.m || 0), 6 + 20 * (o.m == null ? .5 : o.m), '#6d211d'); } else P('M-22 74 C-8 70 8 70 22 74', null, mc, 6);
    if (o.beard) P('M-100 0 C-104 90 -60 190 0 196 C60 190 104 90 100 0 C88 40 60 52 40 54 C20 46 -20 46 -40 54 C-60 52 -88 40 -100 0Z M-24 78 C-10 88 10 88 24 78 C10 72 -10 72 -24 78Z', o.beard);
    if (o.hs !== 'none') P(long ? 'M-108 10 C-124 -90 -80 -160 0 -160 C80 -160 124 -90 108 10 C96 -40 80 -80 30 -92 C-10 -60 -80 -60 -108 10Z' : 'M-108 -10 C-126 -100 -70 -164 6 -160 C80 -158 124 -100 108 -10 C100 -50 90 -74 70 -84 C30 -70 -40 -76 -72 -88 C-92 -70 -100 -46 -108 -10Z', hc);
    if (o.glasses) { el(-40, -10, 32, 28, null, INK, 5); el(40, -10, 32, 28, null, INK, 5); ln([[-9, -12], [9, -12]], INK, 5); }
  });
}
// a sheet of small signs used in many films
const arrow = (x0, y0, x1, y1, c, w) => { const a = Math.atan2(y1 - y0, x1 - x0), h = w * 2.6; ln([[x0, y0], [x1 - cos(a) * h * .7, y1 - sin(a) * h * .7]], c, w); save(() => { X.translate(x1, y1); X.rotate(a); P(`M0 0 L${-h} ${-h * .62} L${-h} ${h * .62}Z`, c, c, 3); }); };
const cross = (x, y, r, c, w) => { ln([[x - r, y - r], [x + r, y + r]], c, w); ln([[x + r, y - r], [x - r, y + r]], c, w); };
const speech = (x, y, w, h, tx, ty, c) => { rr(x, y, w, h, Math.min(w, h) * .3, c || '#fff'); P(`M${cl(tx, x + 30, x + w - 60)} ${ty > y ? y + h - 4 : y + 4} L${tx} ${ty} L${cl(tx, x + 30, x + w - 60) + 44} ${ty > y ? y + h - 4 : y + 4}Z`, c || '#fff'); };
const say_ = (s, x, y, f, c, al) => { X.textBaseline = 'middle'; txt(s, x, y, f, c, al || 'center'); X.textBaseline = 'alphabetic'; };
const soft = (x, y, r, c, a) => save(() => { if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; X.translate(x, y); const g = X.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, c); g.addColorStop(1, c + '00'); X.globalAlpha *= a == null ? 1 : a; X.fillStyle = g; X.fillRect(-r, -r, 2 * r, 2 * r); });   // a glow; c = #rrggbb

const fade = (a, f) => { if (a > 0) save(() => { X.globalAlpha *= Math.min(1, a); f(); }); }, at = (x, y, s, f) => save(() => { X.translate(x, y); X.scale(s, s); f(); });
const pop = (t, s, x, y, z, f, d) => { if (t > s) at(x, y, z * back((t - s) / (d || .4)), f); };   // f appears at the moment s
const pill = (s, x, y, z, o = {}) => { const f = (o.w || 700) + ' ' + z + 'px ' + (o.f || LIT); X.font = f; const w = X.measureText(s).width + z * .9, h = z * 1.62; rr(x - w / 2, y - h / 2, w, h, z * .32, o.bg || '#fff'); say_(s, x, y + z * .04, f, o.c || INK); };   // a word on a label
const CLOUD = new Path2D('M-380 20 C-440 -120 -330 -230 -200 -210 C-150 -300 40 -310 100 -240 C220 -290 370 -200 340 -90 C430 -20 370 130 240 120 C180 200 0 210 -60 150 C-190 200 -350 130 -380 20Z');
const think = (x, y, s, f, tx, ty, bg) => { at(x, y, s, () => { P(CLOUD, bg || '#fff'); save(() => { X.clip(CLOUD); f(); }); }); if (tx != null) { el(L(x, tx, .72), L(y, ty, .72), 32 * s, 26 * s, bg || '#fff'); el(L(x, tx, .9), L(y, ty, .9), 17 * s, 14 * s, bg || '#fff'); } };   // a thought; the dots go towards tx, ty
const seq = q => T => { let x = q[0]; for (const y of q) if (y[0] <= T) x = y; return x[1] ? { [x[1]]: x[2] } : {}; }, times = (n, f) => Array.from({ length: n }, (_, k) => f(k));

/* ---------- things used in many films: places, vehicles, signs. x, y = middle of the ground line unless said ---------- */
const land = (a, b, g, y = 640) => { X.fillStyle = vg(0, y, a, b); X.fillRect(0, 0, W, y + 1); X.fillStyle = g; X.fillRect(0, y, W, H - y); };   // sky and ground, or wall and floor
const win = (x, y, w, h, c = '#a9d4e6', f = '#fff') => { rr(x, y, w, h, 6, c, f, 14); ln([[x + w / 2, y], [x + w / 2, y + h]], f, 8); ln([[x, y + h / 2], [x + w, y + h / 2]], f, 8); };   // x, y = corner
const desk = (x, y, w, c = '#8a5a34', d = '#6b4326') => { rr(x - w / 2 + 30, y + 10, 26, H - y, 0, d); rr(x + w / 2 - 56, y + 10, 26, H - y, 0, d); rr(x - w / 2, y, w, 30, 6, c); };   // y = top
const tree = (x, y, s, c = '#4c8a4c', d = '#3f7a44') => at(x, y, s, () => { P('M-16 0 L-10 -150 L10 -150 L16 0Z', '#7a5230'); el(-54, -190, 74, 66, d); el(56, -186, 74, 64, d); el(0, -240, 92, 84, c); });
const pine = (x, y, s, c = '#2f6b4a') => at(x, y, s, () => { rr(-10, -50, 20, 50, 0, '#6b4326'); for (let i = 0; i < 3; i++) P(`M${-86 + i * 18} ${-40 - i * 70} L0 ${-170 - i * 66} L${86 - i * 18} ${-40 - i * 70}Z`, c); });
const house = (x, y, s, c = '#e8c9a0', r = '#a8503c', lit) => at(x, y, s, () => { rr(-140, -210, 280, 210, 0, c); P('M-170 -205 L0 -330 L170 -205Z', r); rr(-30, -110, 60, 110, 4, '#6b4326'); for (const k of [-100, 56]) { rr(k, -160, 50, 56, 3, lit ? '#ffe27a' : '#a9d4e6', '#fff', 6); } });
const town = (y, o = {}) => { const n = o.n || 14, w = W / n; for (let i = 0; i < n; i++) { const h = (o.h || 260) * (.55 + rnd(i * 3 + (o.seed || 0)) * .7); rr(i * w - 4, y - h, w + 6, h, 0, (o.c || ['#5b6488', '#6a739a', '#525a7c'])[i % (o.c || [1, 2, 3]).length]); for (let r = 0; r < h / 62 - 1; r++) for (let q = 0; q < 3; q++) { const on = rnd(i * 31 + r * 7 + q) < (o.lit == null ? .4 : o.lit); rr(i * w + w * (.16 + q * .27), y - h + 24 + r * 62, w * .15, 30, 2, on ? '#ffe27a' : 'rgba(20,20,60,.25)'); } } };
const nape = (x, y, s, c, sk = SK[0], h = '#3a2417', long) => at(x, y, s, () => { P('M-80 0 C-80 -90 -46 -120 0 -120 C46 -120 80 -90 80 0Z', c); rr(-15, -142, 30, 34, 10, sk); el(0, -172, 40, 44, h); if (long) P('M-40 -172 C-46 -130 -40 -104 -30 -96 L30 -96 C40 -104 46 -130 40 -172Z', h); });   // a person from behind
const COL = ['#8d3b4a', '#3f6b8a', '#c98a2c', '#3f6b5a', '#7a4f9a', '#c0562c', '#4a5a86', '#d9c9a8'], HAIR = ['#3a2417', '#17120f', '#8a5a2a', '#c9a24a', '#6b3a22', '#8a8578'];
const crowd = (y, s, n, t = 0, k = 0, up) => { for (let i = 0; i < n; i++) { const j = i + k; nape((i + .5) * W / n + (rnd(j) - .5) * 30, y + (up ? -Math.abs(sin(t * 5 + j * 1.3)) * up : 0), s * (.92 + rnd(j * 3) * .16), COL[(j * 5) % 8], SK[(j * 3) % 4], HAIR[(j * 7) % 6], rnd(j * 9) > .55); } };
const clk = (x, y, r, h, c = '#fff', f = '#4a4a66') => { el(x, y, r, r, c, f, r * .09); for (let i = 0; i < 12; i++) ln([[x + sin(i * PI / 6) * r * .76, y - cos(i * PI / 6) * r * .76], [x + sin(i * PI / 6) * r * .86, y - cos(i * PI / 6) * r * .86]], f, r * .045); const a = h * PI / 6, b = h * 2 * PI; ln([[x, y], [x + sin(a) * r * .46, y - cos(a) * r * .46]], INK, r * .1); ln([[x, y], [x + sin(b) * r * .72, y - cos(b) * r * .72]], INK, r * .06); };   // h = time in hours
const cal = (x, y, s, a, b, c = '#c8402c') => at(x, y, s, () => { rr(-130, -140, 260, 280, 16, '#fff', '#d3d6e4', 4); rr(-130, -140, 260, 76, [16, 16, 0, 0], c); say_(a, 0, -100, '700 44px ' + BVP, '#fff'); say_(b, 0, 42, '800 ' + (String(b).length > 2 ? 88 : 130) + 'px ' + BVP, INK); });   // a calendar page
const sheet = (x, y, w, h, a, f, o = {}) => save(() => { X.translate(x, y); X.rotate(a || 0); rr(-w / 2, -h / 2, w, h, 5, o.c || '#fffaf0', '#c9bfa8', 4); if (o.n) for (let i = 0; i < o.n; i++) rr(-w * .4, -h * .36 + (o.y || 0) + i * (o.g || 34), w * (.5 + rnd(i + w) * .3), 9, 4, '#b9b0a0'); if (f) f(); });   // paper; n = lines of writing
const news = (x, y, s, head, a, f) => sheet(x, y, 520 * s, 620 * s, a, () => { X.scale(s, s); say_('NEWS', 0, -252, '900 60px ' + LIT, INK); ln([[-226, -208], [226, -208]], INK, 5); (Array.isArray(head) ? head : [head]).forEach((q, i) => say_(q, 0, -154 + i * 62, '700 54px ' + LIT, INK)); const y0 = -100 + (Array.isArray(head) ? head.length - 1 : 0) * 62; if (f) save(() => { X.beginPath(); X.rect(-226, y0, 452, 210); X.clip(); f(); }); for (let c = 0; c < 2; c++) for (let i = 0; i < 6; i++) rr(-226 + c * 236, y0 + 230 + i * 24, 216 - rnd(i + c * 7) * 50, 8, 3, '#b9b0a0'); });
const ok = (x, y, r) => { el(x, y, r, r, '#39a86b'); ln([[x - r * .46, y + r * .04], [x - r * .12, y + r * .38], [x + r * .48, y - r * .36]], '#fff', r * .24); }, no = (x, y, r) => { el(x, y, r, r, '#d13a26'); cross(x, y, r * .4, '#fff', r * .22); };
const tagP = (t, s, a, x, y, z, o) => pop(t, s, x, y, 1, () => pill(a, 0, 0, z, o)), word = (t, s, a, x, y, z, c, f) => pop(t, s, x, y, 1, () => say_(a, 0, 0, '700 ' + z + 'px ' + (f || LIT), c || INK));   // a label, or a bare word, that appears at the moment s
const car = (x, y, s, t, o = {}) => at(x, y, s, () => { if (o.flip) X.scale(-1, 1); const c = o.c || '#c8402c'; if (o.old) { rr(-190, -100, 170, 66, 10, c); rr(-30, -150, 200, 116, 12, c); P('M-50 -150 L-20 -250 L170 -250 L186 -150', null, '#2b2a35', 9); P('M-30 -258 C40 -276 130 -276 190 -258 L186 -240 L-24 -240Z', '#2b2a35'); el(-196, -92, 18, 22, '#ffe9a8', '#2b2a35', 5); } else { P('M-220 -40 C-224 -100 -190 -110 -130 -114 L-76 -176 C-60 -190 80 -190 100 -176 L150 -116 C206 -110 224 -90 220 -40Z', c); P('M-104 -116 L-62 -164 L8 -166 L8 -116Z', '#bfe0ee'); P('M22 -116 L22 -166 L88 -164 L122 -116Z', '#bfe0ee'); el(-208, -78, 10, 14, '#ffe9a8'); } for (const k of o.old ? [-130, 110] : [-128, 128]) { el(k, -34, 40, 40, '#1d1b2a'); el(k, -34, 20, 20, '#c9ced8'); const a = t * 6 * (o.v == null ? 1 : o.v); for (let i = 0; i < 3; i++) ln([[k + cos(a + i * 2.09) * 18, -34 + sin(a + i * 2.09) * 18], [k, -34]], '#6f7688', 4); } });   // drives to the left; flip: to the right
const steam = (x, y, t, n = 6, c = '#fff', w = 1) => { for (let i = 0; i < n; i++) { const p = (t * .45 + i / n) % 1; fade((1 - p) * .75, () => el(x + p * 90 * w + sin(p * 6 + i) * 14, y - p * 170, 18 + p * 50, 16 + p * 40, c)); } };
const train = (x, y, s, t, o = {}) => at(x, y, s, () => { const c = o.c || '#2f5a4a', d = o.d || '#a8402c', n = o.n == null ? 3 : o.n; if (o.flip) X.scale(-1, 1); if (o.old !== 0) { rr(-10, -190, 250, 110, 50, c); rr(-120, -240, 130, 180, 8, c); rr(-134, -256, 158, 22, 6, d); rr(-92, -214, 74, 66, 4, '#ffe9b0'); P('M180 -186 L172 -270 L222 -270 L214 -186Z', '#2b2a35'); rr(-120, -84, 370, 30, 4, d); P('M250 -84 L290 -20 L236 -20Z', d); for (const [q, r] of [[-70, 44], [30, 44], [130, 44], [212, 28]]) { el(q, -r + 6, r, r, '#1d1b2a'); el(q, -r + 6, r * .7, r * .7, null, '#c9402c', 6); for (let i = 0; i < 4; i++) { const a = t * 5 + i * PI / 4; ln([[q + cos(a) * r * .66, -r + 6 + sin(a) * r * .66], [q - cos(a) * r * .66, -r + 6 - sin(a) * r * .66]], '#c9402c', 4); } } steam(196, -280, t, 6, '#eef0f6', -1.6); } for (let k = 0; k < n; k++) { const q = -160 - k * 390; rr(q - 360, -230, 360, 180, 14, o.cars || '#8d3b2f'); rr(q - 366, -246, 372, 22, 8, '#3a3040'); for (let i = 0; i < 4; i++) rr(q - 330 + i * 82, -200, 56, 70, 5, '#ffe9b0'); ln([[q, -56], [q + 46, -56]], '#2b2a35', 9); for (const w of [-300, -60]) { el(q + w, -28, 32, 32, '#1d1b2a'); el(q + w, -28, 14, 14, '#c9ced8'); } } });   // runs to the right; y = rails
const ship = (x, y, s, t, o = {}) => at(x, y + sin(t * 1.4 + x) * 5, s, () => { if (o.flip) X.scale(-1, 1); const c = o.c || '#2b3350'; rr(-190, -150, 360, 84, 8, '#f4f0e6'); rr(-130, -206, 240, 60, 8, '#f4f0e6'); for (let i = 0; i < 7; i++) el(-160 + i * 50, -108, 11, 11, '#4a5a86'); for (let i = 0; i < (o.f == null ? 2 : o.f); i++) { rr(-80 + i * 90, -300, 50, 98, 4, o.fc || '#c8402c'); rr(-80 + i * 90, -300, 50, 22, 4, '#2b2a35'); steam(-55 + i * 90, -310, t + i, 5, '#8a8f9f', -1); } P('M-290 -76 L300 -76 L246 40 L-240 40Z', c); rr(-262, 0, 520, 14, 0, '#c8402c'); });   // steams to the right; y = water line
const plane = (x, y, s, t, o = {}) => at(x, y, s, () => { if (o.rot) X.rotate(o.rot); if (o.flip) X.scale(-1, 1); const c = o.c || '#eef0f6', d = o.d || '#c8402c'; if (o.jet) { P('M-200 -8 C-180 -40 130 -44 200 -10 C220 0 200 20 160 24 L-150 24 C-190 22 -206 6 -200 -8Z', c); P('M-190 -10 L-236 -84 L-196 -84 L-140 -22Z', d); P('M20 8 L-70 92 L-26 92 L88 12Z', '#cfd4e2'); for (let i = 0; i < 9; i++) el(-120 + i * 30, -8, 6, 7, '#4a6a9a'); } else { P('M-160 -10 C-60 -34 60 -40 130 -28 C160 -20 160 24 130 30 C60 36 -60 24 -160 2Z', c); P('M-166 -6 L-196 -66 L-156 -66 L-120 -12Z', d); rr(-50, -112, 150, 16, 8, d); rr(-44, 26, 150, 16, 8, d); for (const k of [-24, 70]) ln([[k, -98], [k + 8, 30]], '#6b4326', 6); rr(140, -8, 24, 14, 4, '#4a4a66'); const h = 60 * Math.abs(sin(t * 30)) + 8; el(166, 0, 6, h, 'rgba(90,90,110,.55)'); ln([[30, 40], [20, 74]], '#4a4a66', 7); el(22, 82, 20, 20, '#1d1b2a'); if (o.pilot !== 0) { el(0, -46, 17, 19, '#e6b48a'); P('M-19 -48 C-20 -74 18 -74 19 -50Z', '#6b4326'); } } });   // flies to the right
const snow = (t, n = 60, v = 60) => { for (let i = 0; i < n; i++) el((rnd(i) * W + sin(t + i) * 24 + W) % W, (rnd(i * 3) * H + t * v * (.6 + rnd(i * 7))) % H, 3 + rnd(i * 5) * 5, 3 + rnd(i * 5) * 5, 'rgba(255,255,255,.85)'); }, rain = (t, n = 70) => { X.beginPath(); for (let i = 0; i < n; i++) { const y = (rnd(i * 3) * H + t * 900 * (.8 + rnd(i) * .4)) % (H + 80) - 40, x = rnd(i * 7) * (W + 200) - y * .12; X.moveTo(x, y); X.lineTo(x - 7, y + 46); } X.strokeStyle = 'rgba(200,220,255,.5)'; X.lineWidth = 4; X.stroke(); };
const notes = (t, x0, x1, y0, y1, c, n = 6) => { for (let i = 0; i < n; i++) { const p = (t * .4 + i / n) % 1; fade(sin(p * PI), () => say_(i % 2 ? '♪' : '♫', L(x0, x1, rnd(i * 3)) + sin(p * 8 + i) * 40, L(y0, y1, p), '700 90px ' + BVP, c)); } };
const rays = (x, y, r, t, c = '#ffd43b', n = 16, w = 10) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + t * .3, q = r + 12 * sin(t * 5 + i * 2); ln([[x + cos(a) * q, y + sin(a) * q], [x + cos(a) * (q + r * .22), y + sin(a) * (q + r * .22)]], c, w); } };   // light round a thing
const coins = (x, y, n, s = 1) => { for (let i = 0; i < n; i++) { const c = Math.floor(i / 7), k = i % 7; el(x + c * 84 * s, y - k * 16 * s, 38 * s, 13 * s, '#ffd43b', '#c98a1c', 4 * s); } }, bill = (x, y, s, a = 0, c = '#6fae7c') => save(() => { X.translate(x, y); X.rotate(a); rr(-90 * s, -44 * s, 180 * s, 88 * s, 6 * s, c, '#3f7a52', 5 * s); el(0, 0, 25 * s, 25 * s, '#cfe8d2'); });
const bars = (x, y, q, o = {}) => q.forEach(([h, c, a, b], i) => { const w = o.w || 130, g = o.g || 190; rr(x + i * g, y - h, w, h, [8, 8, 0, 0], c); if (a != null) say_(a, x + i * g + w / 2, y + 38, '600 ' + (o.z || 42) + 'px ' + BVP, o.c || INK); if (b != null && h > 4) say_(b, x + i * g + w / 2, y - h - 40, '800 ' + (o.z2 || 56) + 'px ' + BVP, o.c || INK); });   // [height, colour, name, number]
const tomb = (x, y, s, a) => at(x, y, s, () => { P('M-70 0 L-70 -120 C-70 -190 70 -190 70 -120 L70 0Z', '#a9aebc', '#8a8f9f', 5); if (a) say_(a, 0, -90, '700 40px ' + LIT, INK); });
const phone = (x, y, s, f) => at(x, y, s, () => { rr(-190, -370, 380, 740, 46, '#14122e'); rr(-170, -346, 340, 692, 30, '#f4f6fb'); if (f) save(() => { X.beginPath(); X.roundRect(-170, -346, 340, 692, 30); X.clip(); f(); }); });
const tv = (x, y, s, f, o = {}) => at(x, y, s, () => { rr(-280, -200, 560, 400, 34, o.c || '#6b4326'); rr(-250, -172, o.k === 0 ? 500 : 410, 344, 24, '#1c2230'); save(() => { X.beginPath(); X.roundRect(-250, -172, o.k === 0 ? 500 : 410, 344, 24); X.clip(); X.translate(o.k === 0 ? 0 : -45, 0); f(); }); if (o.k !== 0) { for (const q of [-90, 10]) el(220, q, 26, 26, '#c9b48a'); ln([[-60, -200], [-120, -300]], '#8a92a6', 7); ln([[60, -200], [130, -300]], '#8a92a6', 7); } });

const horse = (x, y, s, w, o = {}) => at(x, y, s, () => { if (o.flip) X.scale(-1, 1); const c = o.c || '#8a5a3a', d = o.d || '#3a2417', g = w == null ? null : w; for (const [a, k, q] of [[-92, 0, 'b'], [84, 2.4, 'b'], [-74, 3.1, 0], [102, 5.5, 0]]) { const p = g == null ? 0 : sin(g + k) * 40, u = g == null ? 0 : Math.max(0, cos(g + k)) * 16; limb(a, -126, a + p, -8 - u, 66, 62, a < 0 ? 1 : -1, c, 23); if (q) limb(a, -126, a + p, -8 - u, 66, 62, a < 0 ? 1 : -1, 'rgba(20,10,30,.22)', 23); el(a + p + 5, -7 - u, 15, 9, d); } P('M-130 -170 C-136 -222 -70 -226 -10 -214 C50 -220 92 -226 120 -262 L156 -330 L176 -356 L186 -330 C212 -318 238 -286 250 -262 C246 -242 224 -240 206 -250 C190 -214 172 -160 140 -128 C70 -104 -80 -104 -124 -124Z', c); P('M112 -262 C126 -300 146 -340 174 -352 C160 -310 150 -262 118 -226Z', d); el(200, -300, 5, 6, INK); P(`M-128 -190 C-170 -180 -186 -120 ${-176 + (g == null ? 0 : sin(g) * 10)} -60 C-150 -90 -132 -130 -122 -160Z`, d); });   // w = phase of the walk
const cat = (x, y, s, o = {}) => at(x, y, s, () => { if (o.flip) X.scale(-1, 1); const c = o.c || '#1d1b2a'; P('M-70 0 C-84 -90 -50 -150 0 -156 C50 -150 84 -90 70 0Z', c); P(`M58 -10 C130 -10 140 -80 ${112 + (o.t || 0)} -110`, null, c, 18); el(0, -190, 54, 48, c); P('M-52 -204 L-46 -262 L-12 -230Z M52 -204 L46 -262 L12 -230Z', c); for (const k of [-1, 1]) { el(k * 21, -194, 10, o.eyes === 0 ? 2 : 11, o.e || '#ffd43b'); if (o.eyes !== 0) el(k * 21, -194, 3, 9, INK); ln([[k * 16, -172], [k * 62, -178]], 'rgba(255,255,255,.6)', 2.5); ln([[k * 16, -168], [k * 60, -160]], 'rgba(255,255,255,.6)', 2.5); } P('M-6 -180 L6 -180 L0 -172Z', '#e08a9a'); });   // sitting, seen from the front
const folk = (n, x, dx, y, s, o) => { for (let i = 0; i < n; i++) person(x + i * dx, y - (i % 2) * 14, s, Object.assign({ top: COL[(i * 5 + 1) % 8], robe: i % 2, hs: i % 2 ? 'long' : 'short', hair: HAIR[(i * 5 + 2) % 6], skin: SK[(i * 3) % 4], look: 9 }, typeof o === 'function' ? o(i) : o)); };   // different people in a row
const door = (x, y, s, c = '#6b4326', k = 0) => at(x, y, s, () => { rr(-84, -300, 168, 300, 4, '#2b1d24'); save(() => { X.translate(-84, 0); X.scale(1 - k * .8, 1); rr(0, -300, 168, 300, 4, c, 'rgba(0,0,0,.25)', 5); rr(24, -270, 120, 100, 4, null, 'rgba(0,0,0,.25)', 5); rr(24, -146, 120, 116, 4, null, 'rgba(0,0,0,.25)', 5); el(146, -152, 8, 8, '#ffd43b'); }); });   // k = how far it is open
const cart = (x, y, s, t, c = '#8a5a34') => at(x, y, s, () => { rr(-190, -150, 380, 80, 6, c); for (const k of [-110, 110]) { el(k, -52, 52, 52, null, '#3a2417', 12); for (let i = 0; i < 4; i++) { const a = t * 3 + i * PI / 4; ln([[k + cos(a) * 48, -52 + sin(a) * 48], [k - cos(a) * 48, -52 - sin(a) * 48]], '#3a2417', 6); } } });
const inC = (x, y, r, c, f, b = '#fff') => { el(x, y, r, r, b); save(() => { X.beginPath(); X.arc(x, y, r, 0, 2 * PI); X.clip(); f(); }); el(x, y, r, r, null, c, r * .06); };   // a picture in a circle
const big = (s, x, y, z, c) => say_(s, x, y, '700 ' + z + 'px ' + LIT, c || INK), num = (s, x, y, z, c) => say_(s, x, y, '800 ' + z + 'px ' + BVP, c || INK), bg = (...c) => { X.fillStyle = vg(0, H, ...c); X.fillRect(0, 0, W, H); }, NT = { f: '"Be Vietnam Pro"', w: 800 };

const ttl = (q, o = {}) => { const z = o.z || 108, x = o.x || 110, y = o.y || 230; if (o.bg) { X.font = '700 ' + z + 'px ' + LIT; const w = Math.max(...q.map(s => X.measureText(s).width)); rr(x - 45, y - z * 1.1, w + 90, q.length * z * 1.08 + z * .5, 28, o.bg); } q.forEach((s, i) => txt(s, x, y + i * z * 1.08, '700 ' + z + 'px ' + LIT, o.c || INK)); };   // the name of the film
const jing = (end, a, b, v = .055) => [...a.map((f, k) => [.4 + k * .4, 'tone', f, v]), ...b.map((f, k) => [end - 2 + k * .28, 'tone', f, v * .9])];   // a few notes at the start and at the end

// paper grain, drawn once
const G = document.createElement('canvas'); G.width = 960; G.height = 432; { const g = G.getContext('2d'), d = g.createImageData(960, 432); for (let i = 0; i < d.data.length; i += 4) { const v = rnd(i * .37) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 13; } g.putImageData(d, 0, 0); }
const LIT = 'Literata,Georgia,serif', BVP = '"Be Vietnam Pro",sans-serif';
const kit = { X, W, H, PI, sin, cos, cl, L, ea, E, out, back, rnd, INK, Y, LIT, BVP, save, P, el, rr, ln, vg, wave, limb, bub, deep, sky, stars, cloud, txt, SK, person, bust, arrow, cross, speech, mid: say_, soft, fade, at, pop, pill, think, seq, times, ttl, jing,
  land, win, desk, tree, pine, house, town, nape, COL, HAIR, crowd, clk, cal, sheet, news, ok, no, tag: tagP, word, car, steam, train, ship, plane, snow, rain, notes, rays, coins, bill, bars, tomb, phone, tv, horse, cat, folk, door, cart, inC, big, num, bg, NT };

/* ---------- sounds, made in the browser ---------- */
let ac = null, bus = null, NZ = null;
const SND = EI.filmSound = (ctx, dest) => {   // also used by the test with an OfflineAudioContext
  const sr = ctx.sampleRate; if (!NZ || NZ.sampleRate !== sr) { NZ = ctx.createBuffer(1, sr * 4, sr); const d = NZ.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const gn = v => { const g = ctx.createGain(); g.gain.value = v; return g; };
  const noise = (lo, hi, loop) => { const s = ctx.createBufferSource(), a = ctx.createBiquadFilter(), b = ctx.createBiquadFilter(), g = gn(.25 / (.577 * Math.sqrt((hi - lo) * 1.15 / (sr / 2)))); s.buffer = NZ; s.loop = true; a.type = 'highpass'; a.frequency.value = Math.max(10, lo); b.type = 'lowpass'; b.frequency.value = hi; s.connect(a); a.connect(b); b.connect(g); if (loop) s.start(0, Math.random() * 3); return [s, g]; };
  const env = (g, t, a, peak, d) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.setTargetAtTime(0, t + a, d); };   // fast rise, slow fall
  const puff = (g, t, d, peak) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + d / 2); g.gain.linearRampToValueAtTime(0, t + d); };
  const nz = (t, lo, hi, d, f) => { const [s, n] = noise(lo, hi), g = gn(0); f(g); n.connect(g); g.connect(dest); s.start(t, Math.random() * 3); s.stop(t + d); };
  const osc = (t, f, d, f2, fn) => { const o = ctx.createOscillator(), g = gn(0); o.frequency.setValueAtTime(f, t); if (f2) o.frequency.linearRampToValueAtTime(f2, t + d); fn(g); o.connect(g); g.connect(dest); o.start(t); o.stop(t + d); };
  const one = {
    tone: (t, f, v) => [[1, 1, .7], [2, .35, .1], [3.01, .12, .05]].forEach(([m, a, d]) => osc(t, f * m, d * 5, 0, g => env(g, t, .005, v * a, d))),
    tick: (t, v, hi) => { nz(t, 1500, 5200, .06, g => env(g, t, .001, v * 1.4, .008)); osc(t, hi ? 2300 : 1800, .05, 0, g => env(g, t, .001, v * .5, .006)); },
    bubble: (t, v) => { const f = 420 + Math.random() * 560; osc(t, f, .1, f * 1.55, g => puff(g, t, .1, v)); },
    rub: (t, lo, hi, d, v) => nz(t, lo, hi, d, g => puff(g, t, d, v)),
    splash: (t, v) => nz(t, 250, 4200, 1.8, g => env(g, t, .03, v, .35)),
    clang: (t, v) => [[523, 1], [1187, .6], [1933, .4], [2710, .25]].forEach(([f, a]) => osc(t, f, .7, 0, g => env(g, t, .001, v * a, .14))),
    boom: (t, v) => { nz(t, 20, 160, 3.4, g => env(g, t, .004, v * 1.6, .75)); osc(t, 62, 1.8, 30, g => env(g, t, .004, v * .55, .45)); nz(t + .08, 300, 3800, 3.4, g => env(g, t + .08, .12, v * .28, .8)); }
  };
  const bed = { sea: [120, 900], deep: [30, 190], wind: [200, 700] }, on = {};
  return {
    fire: (k, t, a) => one[k](t, ...a),
    beds: (lv, t) => { for (const k in bed) { const v = lv[k] || 0; if (!on[k]) { if (!v) continue; const [, n] = noise(...bed[k], 1), g = gn(0), m = gn(1), l = ctx.createOscillator(), q = gn(.3); l.frequency.value = .19; l.connect(q); q.connect(m.gain); l.start(); n.connect(m); m.connect(g); g.connect(dest); on[k] = g; } on[k].gain.setTargetAtTime(v, t, .25); } }
  };
};
let fx = null;
const wake = () => { if (EI.S.settings.fsnd === 0) return; try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); bus = ac.createGain(); bus.gain.value = .6; bus.connect(ac.destination); fx = SND(ac, bus); } ac.resume(); } catch (e) { ac = null; } };
const hush = () => { if (ac) ac.suspend().catch(() => {}); };

/* ---------- one film: its time line and its picture ---------- */
const DEF = {}, LEAD = .35, FD = .45;   // LEAD: a scene starts this long before its first sentence; FD: length of a scene change
EI.film = { add: (id, f) => { DEF[id] = f; }, has: id => !!DEF[id] };
function make(id, r) {
  const D = EI.filmRows(DEF[id](kit)), sl = []; let t = D.start;
  D.say.forEach(([i, gap]) => { const o = r.S[i], d = A.dur(o.plain).s; sl.push({ i, o, d, t0: t, t1: t + d + gap }); t += d + gap; });
  const at = i => sl.find(s => s.i === i), sc = D.scenes.map(a => ({ n: a[0], a: a[1] == null ? 0 : at(a[1]).t0 - LEAD, b: a[1] == null ? 0 : at(a[2]).t1 - LEAD, s: a[1] == null ? [] : sl.filter(s => s.i >= a[1] && s.i <= a[2]).map(s => s.t0), q: a[1] == null ? [] : sl.filter(s => s.i >= a[1] && s.i <= a[2]) }));
  if (!sc[0].b) sc[0].b = sc[1].a;
  // sl(k): when the k-th sentence of the scene begins; sl.w(k, 'word'): about when that word is said
  sc.forEach(c => { c.f = k => (c.s[k] == null ? c.b : c.s[k]) - c.a; c.f.w = (k, w) => { const x = c.q[k]; if (!x) return c.b - c.a; const j = x.o.plain.toLowerCase().indexOf(w.toLowerCase()); return x.t0 - c.a + Math.max(0, j) / x.o.plain.length * x.d * .97; }; });
  const total = sc[sc.length - 1].b, b = i => at(i).t0 - LEAD;
  const ev = D.sounds(b, total).sort((p, q) => p[0] - q[0]), beds = D.beds(b, total);
  const paint = (c, t) => save(() => { X.beginPath(); X.rect(0, 0, W, H); X.clip(); D.draw[c.n](t, c.f, c.b - c.a); });
  return { id, sl, total, ev, beds, poster: D.poster, note: D.note, title: r.title, draw: T => {
    T = Math.max(0, Math.min(T, total - .001)); const n = Math.max(0, sc.findIndex(c => T < c.b)), c = sc[n], p = sc[n - 1], q = T - c.a; paint(c, q);
    if (p && q < FD) { const e = W * ea(q / FD) * 1.12 - 60; save(() => { X.beginPath(); X.moveTo(e, 0); for (let y = 0; y <= H; y += 24) X.lineTo(e + sin(y / 70 + 3) * 26, y); X.lineTo(W, H); X.lineTo(W, 0); X.closePath(); X.clip(); paint(p, p.b - p.a + q * .3); }); }
    X.drawImage(G, 0, 0, W, H); } };
}

/* ---------- player ---------- */
let F = null, T = 0, on = false, box = null, raf = 0, last = 0, tag = 0, cur = null, voice = null, hook = {}, ei = 0, lim = 0;
const $ = q => box && box.querySelector(q), mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const slotAt = t => F.sl.find(s => t >= s.t0 - .12 && t < s.t1 - .12) || null;
function size() { const w = Math.min(W, Math.round((C.clientWidth || 640) * Math.min(3, window.devicePixelRatio || 1))), h = Math.round(w * H / W); if (C.width !== w || C.height !== h) { C.width = w; C.height = h; } X.setTransform(w / W, 0, 0, w / W, 0, 0); X.globalAlpha = 1; }
function show() {   // picture, caption and position for the time T
  if (!F || !box) return; size(); F.draw(T);
  const s = slotAt(T); if (s !== cur || !$('.fc.on')) { box.querySelectorAll('.fc.on').forEach(x => x.classList.remove('on')); const x = $('.fc[data-k="' + (s ? F.sl.indexOf(s) : -1) + '"]'); if (x) x.classList.add('on'); cur = s; }
  if (s) box.querySelectorAll('.fc.on .tg').forEach(x => x.classList.toggle('lit', T >= s.t0 + x.dataset.f * s.d * .97));
  const k = $('.fseek'); if (k) k.value = T.toFixed(1); const m = $('.ftime'); if (m) m.textContent = mmss(T) + ' / ' + mmss(F.total);
}
function say(s, from) {
  const v = voice = { s, at: performance.now(), end: false, file: !!A.fileFor(s.o.plain) }, k = F.sl.indexOf(s);
  A.say(s.o.plain, { start: from > .15 && v.file ? from : 0, next: F.sl.slice(k + 1, k + 3).map(x => x.o.plain), onend: ok => { if (voice !== v) return; v.end = true; if (ok) T = Math.max(T, s.t0 + s.d - .15); } });
  tag = A.tag;
}
function step(now) {
  if (!on) return; if (!box || !box.isConnected) { stop(); return; }
  if (A.tag !== tag) { stop(true); return; }   // something else on the page speaks now
  const dt = Math.min(.1, (now - last) / 1000) * (EI.S.settings.rate || 1), was = T; last = now;
  const v = voice, s = v && !v.end ? v.s : null; let n = T + dt;
  if (s) {   // the voice leads
    const p = A.pos();
    if (p != null) { const g = s.t0 + p - n; n = Math.abs(g) > .3 ? s.t0 + p : Math.max(T, n + g * .15); }
    else if (v.file && now - v.at < 2500) n = Math.min(n, Math.max(T, s.t0 + .25));   // still loading
    n = Math.min(n, s.t0 + s.d);
  } else { const x = F.sl.find(q => q.t0 > T - .001 && q.t0 <= n && !(v && v.s === q)); if (x) { n = x.t0; T = n; say(x, 0); } }
  T = n;
  if (ac && fx && EI.S.settings.fsnd !== 0) { while (ei < F.ev.length && F.ev[ei][0] <= T) { const e = F.ev[ei++]; if (e[0] > was - .4) fx.fire(e[1], ac.currentTime + .01, e.slice(2)); } fx.beds(F.beds(T), ac.currentTime); }
  show();
  if (lim && T >= lim) { T = lim; lim = 0; stop(); return; }   // one scene only (Review)
  if (T >= F.total - .02) { T = F.total; stop(true); box.classList.add('fin'); if (hook.end) hook.end(); return; }
  raf = requestAnimationFrame(step);
}
function paint() { if (!box) return; box.classList.toggle('playing', on); const b = $('.fctl [data-a=fPlay]'); if (b) b.innerHTML = hook.icon(on ? 'pause' : 'play'); }
function stop(quiet) { if (!on) return; on = false; cancelAnimationFrame(raf); if (!quiet) A.stop(); voice = null; hush(); paint(); }
function play() {
  if (on || !F) return; if (T >= F.total - .05) T = 0; box.classList.remove('fin'); box.classList.add('begun');
  if (hook.before) hook.before(); A.prime(); wake(); on = true; last = performance.now(); voice = null; ei = F.ev.findIndex(e => e[0] >= T); if (ei < 0) ei = F.ev.length;
  A.ahead(F.sl.filter(s => s.t1 > T).slice(0, 2).map(s => s.o.plain)); tag = A.tag;
  const s = F.sl.find(x => T >= x.t0 && T < x.t0 + x.d - .25); if (s) say(s, T - s.t0);
  paint(); raf = requestAnimationFrame(step);
}
function seek(t) { const p = on; stop(); lim = 0; T = Math.max(0, Math.min(F.total, t)); box.classList.remove('fin'); box.classList.add('begun'); show(); if (p) play(); }
Object.assign(EI.film, {
  play, stop, seek, on: () => on, time: () => T, total: () => F ? F.total : 0, slots: () => F ? F.sl : [], draw: t => { T = t; show(); }, show: () => show(), note: () => F ? F.note : '', data: () => F, canvas: C,
  toggle: () => on ? stop() : play(),
  clip: i => { const s = F && F.sl.find(x => x.i === i); if (!s) return; seek(Math.max(0, s.t0 - .5)); lim = Math.min(F.total, s.t1); play(); },   // only the moment of this sentence
  sentence: d => { const xs = F.sl, k = xs.findIndex(s => T < s.t1 - .12), i = k < 0 ? xs.length - 1 : k, s = xs[i]; seek(d < 0 ? (T > s.t0 + 1.2 || i === 0 ? s.t0 : xs[i - 1].t0) - .1 : d ? (T < s.t0 - .12 ? s : xs[Math.min(xs.length - 1, i + 1)]).t0 - .1 : s.t0 - .1); },
  sound: () => { if (EI.S.settings.fsnd === 0) hush(); else if (on) wake(); },
  mount: (b, r, h) => {   // the page was drawn (again): put the canvas in its place; a film that is running goes on
    hook = h; box = b; if (!F || F.id !== r.id || F.voice !== A.rec()) { on = false; F = make(r.id, r); F.voice = A.rec(); T = 0; }
    cur = null; b.querySelector('.fpic').prepend(C); C.setAttribute('aria-label', r.title + ': drawn film');
    if (T > 0) b.classList.add('begun'); if (T >= F.total) b.classList.add('fin'); const k = $('.fseek'); if (k) k.max = F.total.toFixed(1);
    const go = () => { if (box !== b) return; const t = T; if (!t && !on) T = F.poster; show(); if (!t && !on) { T = 0; const m = $('.ftime'); if (m) m.textContent = mmss(F.total); if (k) k.value = 0; const c = b.querySelector('.fc.on'); if (c && c.dataset.k !== '-1') { c.classList.remove('on'); } } };
    go(); paint(); Promise.all(['700 80px Literata', '800 80px Literata', '500 40px "Be Vietnam Pro"'].map(f => document.fonts.load(f, 'A'))).then(go, () => {});
  },
  resize: () => { if (F && box && box.isConnected && !on) { const t = T; if (!t && !box.classList.contains('begun')) { size(); F.draw(F.poster); } else show(); } }
});
window.addEventListener('resize', () => EI.film.resize());
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') stop(); });
})();
