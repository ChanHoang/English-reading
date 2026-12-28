/* Film for a2-p1-02 (One Man Inside a Wooden Egg). Every line spoken is a sentence of the story.
   The Turtle is drawn after the sketch by F. M. Barber, 1885 (public domain); faces, clothes and distances are imagined, and the page says so. */
EI.film.add('a2-p1-02', K => {
const { X, W, H, PI, sin, cos, cl, L, ea, E, out, back, rnd, INK, Y, LIT, BVP, save, P, el, rr, ln, vg, wave, limb, bub, deep, sky, stars, cloud, txt, person, arrow, cross, soft, fade, at, pop, land, win, desk, town, clk, cal, sheet, ok, no, tag, big, num, bg, day, night, room, water, qm, hand, stage, boat } = K;
/* ---- the Turtle, after F. M. Barber's sketch of 1885. Local units: hull about 300 high, centre 0,0 ---- */
const HULL=new Path2D('M0 -148 C78 -148 132 -92 134 -14 C136 62 84 132 0 168 C-84 132 -136 62 -134 -14 C-132 -92 -78 -148 0 -148Z');
const INN=new Path2D('M0 -134 C70 -134 119 -84 121 -13 C123 54 76 118 0 151 C-76 118 -123 54 -121 -13 C-119 -84 -70 -134 0 -134Z');
function blades(x,y,len,ang,vert){save(()=>{X.translate(x,y);if(vert)X.rotate(-PI/2);P('M-6 -7 C10 -17 46 -15 66 0 C46 15 10 17 -6 7Z','#5b607c');for(const o of[14,42])for(let k=0;k<2;k++){const c=cos(ang+k*PI/2+o*.02);el(o,c*len*.55,8,Math.max(3,Math.abs(c)*len*.5),k?'#8389a6':'#9ba1bb')}rr(20,-9,16,18,4,'#6d7390')})}
function bomb(x,y,s,h,free){save(()=>{X.translate(x,y);X.scale(s,s);if(free){el(0,0,50,80,'#3b3350');save(()=>{X.beginPath();X.ellipse(0,0,50,80,0,0,2*PI);X.clip();el(-10,-34,52,60,'#574c74');el(4,-6,54,74,'#3b3350')});rr(-10,-92,20,16,4,'#b98a2e')}else P('M44 -78 C-8 -84 -44 -58 -46 -4 C-48 50 -14 80 44 78 C52 30 52 -30 44 -78Z','#3b3350');if(!free)P('M44 -78 C-8 -84 -44 -58 -46 -4 C-46 4 -45 12 -43 20 C-44 -40 -4 -66 46 -62Z','#574c74');el(0,0,27,27,'#e8c15a');el(0,0,22,22,'#fff6df');for(let k=0;k<12;k++){const a=k*PI/6;ln([[sin(a)*17,-cos(a)*17],[sin(a)*20,-cos(a)*20]],INK,1.6)}ln([[0,0],[sin(h*2*PI)*16,-cos(h*2*PI)*16]],INK,2.6);const m=h/12+.02;ln([[0,0],[sin(m*2*PI)*10,-cos(m*2*PI)*10]],INK,3.4);el(0,0,2.6,2.6,'#b3331f')})}
function man(o){ // seated, facing right; o: crank, tread, pump
 const cr=o.crank||0,tr=o.tread||0;
 const hx=70+cos(cr)*15,hy=6+sin(cr)*15; // hand on the crank of the front propeller
 // far leg, far arm
 const f2=[56+cos(tr+PI)*9,82+sin(tr+PI)*7];limb(-14,34,f2[0],f2[1],44,44,-1,'#cfc3a4',19);ln([[f2[0]-3,f2[1]+5],[f2[0]+15,f2[1]+5]],'#1d1833',11);
 if(o.pump!=null){const px=84,py=44-o.pump*26;limb(-6,-44,px,py,48,48,1,'#26407a',15);el(px,py,8,8,'#d79f74')}
 rr(-46,30,52,13,6,'#6b3d20'); // seat
 // body
 P('M-30 34 C-38 0 -34 -44 -18 -58 C-4 -66 12 -58 16 -44 C22 -14 14 16 8 34Z','#2f4f94');P('M16 -44 C20 -20 14 14 8 34 L0 34 C6 6 6 -26 2 -54Z','#efe6cf');
 P('M-30 34 C-40 42 -52 46 -60 50 L-34 -10Z','#26407a');
 // head
 rr(-10,-72,18,20,6,'#d79f74');el(2,-86,18,20,'#e6b48a');P('M18 -90 L27 -82 L18 -79Z','#e6b48a');el(9,-89,2.4,3,INK);ln([[10,-75],[17,-76]],'#8a4a35',2.6);
 P('M-18 -80 C-22 -104 -4 -112 10 -108 C18 -106 20 -100 18 -98 C6 -100 -4 -96 -6 -84 C-8 -74 -12 -70 -18 -80Z','#4a2d1c');P('M-15 -76 C-24 -72 -28 -62 -25 -54 C-18 -58 -12 -66 -10 -74Z','#4a2d1c');
 // near leg
 const f1=[56+cos(tr)*9,82+sin(tr)*7];limb(-12,36,f1[0],f1[1],46,46,-1,'#efe6cf',21);ln([[f1[0]-3,f1[1]+5],[f1[0]+17,f1[1]+5]],'#2a2246',12);
 // near arm
 if(o.arm){limb(-4,-40,o.arm[0],o.arm[1],40,40,1,'#3a5eac',17);el(o.arm[0],o.arm[1],9,9,'#e6b48a')}else{limb(-4,-40,hx,hy,44,44,1,'#3a5eac',17);el(hx,hy,9,9,'#e6b48a')}
}
function turtle(x,y,s,o={}){save(()=>{X.translate(x,y);X.rotate(o.rot||0);X.scale(s,s);
 const pf=o.pf||0,pv=o.pv||0,scr=o.scr||0,op=o.open==null?0:o.open;
 // rudder
 ln([[-128,60],[-168,64]],'#4a4f6c',8);P('M-160 40 C-196 38 -226 48 -226 66 C-226 86 -194 94 -160 90Z',o.dim?'#6a4327':'#8a5530');P('M-160 40 C-196 38 -226 48 -226 66 C-210 54 -184 52 -160 54Z','#a86d42');
 if(o.bomb!==false)bomb(-158,-42,1,o.clock||.1);
 ln([[128,-6],[146,-6]],'#4a4f6c',9);blades(146,-6,54,pf);
 ln([[74,-122],[80,-150]],'#4a4f6c',9);blades(80,-150,42,pv,1);
 // the screw for the ship
 save(()=>{X.translate(38,-150-scr*36);ln([[0,46],[0,-26]],'#c8ccdd',6);P('M-7 -20 L0 -46 L7 -20Z','#e6e9f4');for(let k=0;k<5;k++){const q=((k+(o.scrA||0))%5);ln([[-7,-18+q*7],[7,-22+q*7]],'#7d84a3',2.6)}});
 // hatch
 save(()=>{X.translate(-24,-140);rr(-38,-34,76,42,8,'#b98a2e');rr(-38,-34,76,12,6,'#d9ab48');for(const k of[-20,2,24])el(k,-9,7,7,o.lit?'#ffe48a':'#2b2a55','#7d5a18',3);if(o.lid!=null){save(()=>{X.translate(-38,-34);X.rotate(-o.lid*2);rr(0,-9,80,11,5,'#8d671f')})}else rr(-42,-42,84,11,5,'#8d671f')});
 ln([[-68,-118],[-72,-168],[-82,-176],[-90,-168]],'#7a80a0',5);
 // outside
 P(HULL,o.dim?'#7d4b2a':'#a5653a');save(()=>{X.clip(HULL);for(const k of[-104,-66,-24,24,66,104]){X.beginPath();X.ellipse(0,6,Math.abs(k),170,0,k<0?PI/2:-PI/2,k<0?PI*1.5:PI/2);X.strokeStyle='rgba(70,34,14,.55)';X.lineWidth=3.4;X.stroke()}P('M-134 -14 C-132 -92 -78 -148 0 -148 C-60 -120 -98 -70 -100 0 C-100 66 -66 120 0 168 C-84 132 -136 62 -134 -14Z','rgba(255,205,150,.22)');P('M134 -14 C136 62 84 132 0 168 C62 118 98 60 100 -4 C101 -62 60 -118 0 -148 C78 -148 132 -92 134 -14Z','rgba(40,14,30,.25)');for(const k of[-74,4,82]){X.beginPath();X.ellipse(0,k-14,150,26,0,.12,PI-.12);X.strokeStyle='#565c7c';X.lineWidth=10;X.stroke();X.strokeStyle='#858cad';X.lineWidth=3;X.beginPath();X.ellipse(0,k-17,150,26,0,.12,PI-.12);X.stroke()}});
 // inside
 if(op>0)save(()=>{if(op<1){X.beginPath();X.arc(0,10,op*205,0,2*PI);X.clip()}P(HULL,'#6b3d20');P(HULL,null,'#8f5830',5);save(()=>{X.clip(INN);X.fillStyle=vg(-134,151,'#f6dc9a','#e2b86e','#a8743e');X.fillRect(-140,-150,280,310);
  for(const k of[-90,-45,0,45,90])ln([[k,-140],[k*.92,90]],'rgba(110,64,28,.16)',3);
  // tanks with water, and the lead
  const w=o.water||0;P('M-140 96 L140 96 L140 170 L-140 170Z','#8a5a32');save(()=>{X.beginPath();X.rect(-110,99,78,60);X.rect(32,99,78,60);X.clip();X.fillStyle='#4b2d18';X.fillRect(-140,96,280,80);const lv=156-w*50;X.beginPath();X.moveTo(-140,180);for(let q=-140;q<=140;q+=10)X.lineTo(q,lv+sin(q/16+(o.tm||0)*4)*2.2);X.lineTo(140,180);X.closePath();X.fillStyle='#4f9fd8';X.fill()});rr(-30,98,60,60,3,'#545a78');rr(-30,98,60,12,3,'#767d9e');ln([[-140,96],[140,96]],'#5b361b',6);
  // instruments with glowing wood
  for(const[a,b]of[[98,-58],[-92,-46]]){el(a,b,18,18,'rgba(180,255,160,.35)');rr(a-6,b-20,12,40,4,'#fff6df','#7a5a22',3);el(a,b+4-w*14,4.5,4.5,'#7fc255')}
  // tiller
  ln([[-134,60],[-92,58],[-90,6],[-44,4]],'#565c7c',6);
  // crank
  const cr=o.crank||0;ln([[134,-6],[98,-6],[70,6]],'#565c7c',0.1);ln([[134,6],[84,6],[84+0,6]],'#565c7c',7);ln([[84,6],[70+cos(cr)*15,6+sin(cr)*15]],'#3f4461',8);
  // pump
  if(o.pump!=null){rr(78,60,16,44,3,'#7a80a0');ln([[86,62],[86,44-o.pump*26]],'#3f4461',6);ln([[74,44-o.pump*26],[98,44-o.pump*26]],'#3f4461',6)}
  // pedals
  ln([[56,96],[56,82]],'#565c7c',5);man(o)});P(INN,null,'#4b2a14',4)});
})}
function ship(x,y,s,o={}){save(()=>{X.translate(x,y+sin((o.t||0)*.9+x*.01)*4*s);X.rotate(sin((o.t||0)*.7+x)*.008);X.scale((o.flip?-1:1)*s,s);const n=o.night,h1=n?'#17153a':'#4a2f22',h2=n?'#22205180':'#c99b4e',m=n?'#1a183f':'#5b3a25',sl=n?'#4a4a86':'#fbf4e2',sh=n?'#393a72':'#e3d6b8';
 for(const[mx,mh,mw]of[[-150,250,92],[0,300,112],[150,240,88]]){ln([[mx,-40],[mx,-40-mh]],m,9);for(let k=0;k<3;k++){const yy=-40-mh*(.36+k*.24),ww=mw*(1-k*.22),hh=mh*.2;if(o.sails!==0){P(`M${mx-ww} ${yy-hh} Q${mx} ${yy-hh+6} ${mx+ww} ${yy-hh} Q${mx+ww+16} ${yy-hh/2} ${mx+ww*1.08} ${yy} Q${mx} ${yy-18} ${mx-ww*1.08} ${yy} Q${mx-ww+16} ${yy-hh/2} ${mx-ww} ${yy-hh}Z`,sl);P(`M${mx+ww*.3} ${yy-hh+2} L${mx+ww} ${yy-hh} Q${mx+ww+16} ${yy-hh/2} ${mx+ww*1.08} ${yy} L${mx+ww*.35} ${yy-14}Z`,sh)}else rr(mx-ww,yy-hh-6,ww*2,13,6,n?'#5a5a96':'#f1e6cc');ln([[mx-ww-8,yy-hh],[mx+ww+8,yy-hh]],m,5)}}
 ln([[240,-62],[352,-128]],m,9);ln([[352,-128],[150,-270]],m,2);ln([[-150,-290],[-262,-90]],m,2);
 P('M-262 -92 L-250 28 Q0 62 236 26 L262 -64 L200 -52 L-190 -52 L-196 -92Z',h1);P('M-256 -34 L-254 -6 Q0 22 246 -10 L252 -36 Q0 -8 -256 -34Z',n?'#2b2963':'#c99b4e');
 for(let k=0;k<11;k++){const px=-222+k*43,py=-24+Math.sin((k/10)*PI)*12;rr(px,py,17,14,2,n?(o.lit&&rnd(k+3)>.3?'#ffd65c':'#0e0d2a'):'#2a1a14')}
 if(n&&o.lit)for(let k=0;k<3;k++)rr(-252+k*17,-78,11,17,2,'#ffd65c');
 save(()=>{X.translate(-262,-96);ln([[0,0],[-20,-76]],m,5);const w=sin((o.t||0)*4)*5;P(`M-20 -76 Q-54 ${-88+w} -88 ${-74-w} L-84 ${-34-w} Q-50 ${-44+w} -14 -38Z`,n?'#6b2740':'#b3331f');P(`M-20 -76 Q-36 ${-82+w*.5} -52 ${-81} L-50 -59 L-17 -56Z`,n?'#23255a':'#2c3f80')});
})}
function sloop(x,y,s,t){save(()=>{X.translate(x,y+sin(t*1.3+x)*3);X.scale(s,s);ln([[0,0],[0,-120]],'#5b3a25',6);P('M6 -116 L70 -18 L6 -14Z','#fbf4e2');P('M-5 -104 L-52 -16 L-5 -14Z','#e9dcbd');P('M-74 -10 L-56 20 L62 20 L86 -10Z','#6a4327')})}
function head(x,y,s,wv,t){save(()=>{X.translate(x,y);X.scale(s,s); // Lee's head and shoulders in the hatch
 P('M-34 40 C-36 6 -22 -12 0 -14 C22 -12 34 6 34 40Z','#2f4f94');P('M-6 -12 L10 -12 L8 40 L-4 40Z','#efe6cf');if(wv!=null)save(()=>{const a=wv;ln([[24,6],[52,-16],[52+cos(a)*30,-54+sin(a)*4]],'#3a5eac',15);el(52+cos(a)*32,-62+sin(a)*4,9,9,'#e6b48a')});rr(-8,-26,18,18,6,'#d79f74');el(2,-42,20,22,'#e6b48a');P('M20 -46 L30 -38 L20 -34Z','#e6b48a');el(11,-45,2.6,3.2,INK);ln([[11,-30],[19,-31]],'#8a4a35',2.6);P('M-19 -40 C-22 -58 -8 -66 4 -64 L20 -60 C8 -58 -4 -54 -8 -40 C-10 -28 -14 -26 -19 -40Z','#4a2d1c');P('M-30 -58 C-16 -74 24 -76 38 -58 C24 -62 -14 -62 -30 -58Z','#1d1833');P('M-18 -62 C-14 -84 20 -84 24 -62Z','#1d1833')})}

/* ---- scenes: t = seconds since the scene began; sl(k) = when its k-th sentence begins ---- */
const S={
 title(t){const d=.55;deep(t,d,t*46);save(()=>{X.globalAlpha=.9;const x=1330+t*16,y=470+sin(t*.9)*12;turtle(x,y,1.55,{pf:t*7,pv:0,lit:1,rot:sin(t*.8)*.025,clock:.2})});
  const k=E(t,.2,1.1);save(()=>{X.globalAlpha=k;txt('One Man',150,330,'700 128px '+LIT,'#fff');txt('Inside a',150,458,'700 128px '+LIT,'#fff');txt('Wooden Egg',150,586,'700 128px '+LIT,'#fff');txt('A true story from 1776',156,672,'500 40px '+BVP,'#cfd6ff')})},
 harbour(t,sl){sky(vg(0,560,'#f6e7c4','#f3d9a0','#efc887'),[1500,250,86,'#f7c948']);save(()=>{X.globalAlpha=.55;txt('1776',960,440,'800 400px '+LIT,'#e9c078','center')});cloud(360+t*8,170,1.1,'#fff6e2');cloud(1180+t*5,120,.8,'#fff6e2');
  P('M-20 520 C120 470 260 480 380 505 C450 520 520 540 560 560 L-20 560Z','#7f9a6a');for(const[a,b,c]of[[70,470,54],[136,452,64],[214,462,50],[280,478,44]]){rr(a,b,c,60,2,'#b5673f');P(`M${a-8} ${b} L${a+c/2} ${b-34} L${a+c+8} ${b}Z`,'#6a3a2a');rr(a+c/2-6,b+22,12,16,1,'#ffe9a8')}ln([[166,418],[166,372]],'#6a3a2a',7);
  wave(545,5,90,t*.8,'#7aa9c0');
  const s=sl(1),n=13;const row=(lo,hi)=>{for(let i=lo;i<hi;i++){const k=out((t-s+1.0-(i%n)*.2)/2.6);if(k<=0)continue;const f=i<5?0:i<9?1:2,z=[.36,.54,.8][f],y=[552,606,688][f],px=[[760,960,1160,1370,1600],[850,1130,1420,1730],[720,1130,1560]][f][i-[0,5,9][f]];ship(L(W+420,px,k),y,z,{t,flip:1})}};
  row(0,5);sloop(420,566,.8,t);wave(584,7,120,-t*1.0+2,'#5d8fae');row(5,9);sloop(270,630,1,t+1);sloop(520,640,.9,t+2);wave(652,9,150,t*1.1+1,'#43759a');row(9,12);wave(742,11,190,-t*1.1,'#2f5b84');wave(806,10,160,t*1.3+3,'#234a72')},
 desk(t,sl){X.fillStyle=vg(0,H,'#7d4b2a','#5e351c');X.fillRect(0,0,W,H);for(let i=0;i<9;i++)ln([[-10,60+i*104],[W+10,54+i*104]],'rgba(40,18,6,.25)',3);save(()=>{X.translate(960,430);X.rotate(-.015);X.scale(1+t*.004,1+t*.004);X.translate(-960,-430);
  X.fillStyle='rgba(30,10,0,.35)';X.fillRect(318,62,1310,780);X.fillStyle='#f7efdb';X.fillRect(300,44,1310,776);for(let i=1;i<26;i++)ln([[300+i*50,44],[300+i*50,820]],'rgba(60,110,180,.13)',1.5);for(let i=1;i<16;i++)ln([[300,44+i*50],[1610,44+i*50]],'rgba(60,110,180,.13)',1.5);
  const seg=[[.3,1.2,'M380 300 C520 288 620 312 760 300 S1040 288 1180 300 S1420 312 1530 300'],[1.0,2.5,'M640 190 L672 330 C760 400 1090 400 1200 330 L1246 180 M640 190 L1246 180'],[2.3,3.9,'M930 480 C1000 480 1044 530 1046 594 C1048 664 1002 722 930 752 C858 722 812 664 814 594 C816 530 860 480 930 480Z'],[3.7,4.3,'M900 482 L900 452 L952 452 L952 482 M1046 598 L1092 598 M1092 574 L1092 622 M814 650 L770 656']];let tip=null;
  for(const[a,b,d]of seg){const k=E(t,a,b);if(k<=0)continue;const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const l=p.getTotalLength();X.setLineDash([l*k,l]);P(d,null,'#2c3f80',6);X.setLineDash([]);if(k<1){const q=p.getPointAtLength(l*k);tip=[q.x,q.y]}}
  const s=sl(1),a=E(t,s+.5,s+1.5);if(a>0){const y=L(460,404,a);save(()=>{X.globalAlpha=.9;ln([[926,L(446,446,a)],[926,L(446,398,a)]],Y,26);P(`M892 ${L(446,404,a)} L926 ${L(446,358,a)} L960 ${L(446,404,a)}Z`,Y)});const q=E(t,s+1.2,s+1.9);if(q>0)el(926,372,120*q,46*q,null,'#b3331f',7);if(a<1)tip=[926,L(446,360,a)]}
  if(!tip)tip=[1330,560];const T=S._tip=S._tip&&Math.abs(S._tt-t)<.2?[L(S._tip[0],tip[0],.35),L(S._tip[1],tip[1],.35)]:tip;S._tt=t;save(()=>{X.translate(T[0],T[1]);X.rotate(.5);P('M0 0 L-7 -34 L7 -34Z','#201e4b');P('M-7 -34 C-26 -150 -10 -270 40 -350 C52 -250 44 -120 7 -34Z','#fffdf5');P('M7 -34 C30 -110 44 -240 40 -350 C70 -260 60 -110 7 -34Z','#d9d2c0');ln([[0,-34],[34,-330]],'#a79f8c',3)})})},
 shells(t,sl){X.fillStyle=vg(0,H,'#f6ecd6','#ecdcb8');X.fillRect(0,0,W,H);el(960,744,L(760,520,E(t,3.4,4.3)),44,'rgba(90,60,20,.16)');
  const m=E(t,3.5,4.3),pop=back((t-3.7)/.7);
  if(m<1){const k=back((t-.5)/.6);if(t>.5)save(()=>{X.translate(L(560,960,m),470);X.scale(k*(1-m),k*(1-m));X.rotate(sin(t*2)*.03);P('M0 -230 C104 -230 176 -70 176 50 C176 170 100 250 0 250 C-100 250 -176 170 -176 50 C-176 -70 -104 -230 0 -230Z','#eadfc8');X.clip(new Path2D('M0 -230 C104 -230 176 -70 176 50 C176 170 100 250 0 250 C-100 250 -176 170 -176 50 C-176 -70 -104 -230 0 -230Z'));el(-46,-22,178,244,'#fffaf0')});
   const j=back((t-1.7)/.6),c=E(t,2.3,3.0);if(t>1.7)save(()=>{X.translate(L(1370,960,m),470);X.scale(j*(1-m)*1.1,j*(1-m)*1.1);for(const f of[-1,1])save(()=>{X.scale(f,1);X.translate(L(80,6,c),0);P('M0 -190 C120 -180 170 -80 170 0 C170 90 110 180 0 200Z','#6f8f4e');P('M0 -190 C120 -180 170 -80 170 0 C170 20 167 40 161 58 C160 -60 90 -140 0 -150Z','#8fb066');for(const d of['M8 -120 L70 -96 L84 -30 L30 4 L8 -12Z','M8 24 L34 34 L86 6 L104 62 L52 124 L8 118Z','M104 -40 L150 -30 L156 30 L118 44 L102 -4Z'])P(d,'#557338','#44602c',4)})})}
  if(t>3.7){const o=E(t,sl(1)+.1,sl(1)+1.2);save(()=>{const z=L(1.65,1.95,E(t,sl(1),sl(1)+3))*pop;turtle(985,470,z,{pf:t*3,pv:0,open:o,crank:t*1.4*o,tread:0,clock:.2,tm:t,bomb:true})})}
  const lb=E(t,4.2,4.8)*(1-E(t,sl(1)-.3,sl(1)+.1));if(lb>0)save(()=>{X.globalAlpha=lb;txt('the Turtle',1420,300,'700 92px '+LIT,INK);ln([[1400,320],[1270,372]],INK,5)})},
 dive(t,sl){const a=sl(1),b=sl(2),e=sl(3);const down=E(t,.9,a-.4),up=E(t,a+.8,b-.2),d=down*(1-up*.86),go=E(t,b,b+1.2),sx=go*(t-b)*300;const y=452+sin(t*1.1)*8;deep(t,d*.9,sx);
  const sf=L(170,-900,d*1.25);if(sf>-80){save(()=>{X.fillStyle='#e9d5a4';X.beginPath();X.moveTo(-20,-20);X.lineTo(W+20,-20);for(let x=W+20;x>=-20;x-=24)X.lineTo(x,sf+sin(x/90+t*1.4)*10);X.closePath();X.fill();X.beginPath();for(let x=-20;x<=W+20;x+=24)X.lineTo(x,sf+sin(x/90+t*1.4)*10);X.strokeStyle='#e8f6ff';X.lineWidth=9;X.stroke()})}
  const w=L(.12,1,E(t,.6,a-.9))*(1-E(t,a+.5,b-.5)*.8),pm=t>a+.2&&t<b-.1?(sin((t-a)*7)*.5+.5):(t>=a-.3&&t<b+.2?.5:null);const x=960-go*40;
  turtle(x,y,1.88,{open:1,water:w,pump:pm,crank:go?(t-b)*6.5:.4,tread:go?(t-b)*6.5:0,pf:go?(t-b)*13:0,pv:down<1&&t>1?t*6:0,clock:.2,tm:t,rot:sin(t*.9)*.018});
  const fl=(on,dir)=>{for(let i=0;i<9;i++){const p=(t*1.5+i/9)%1,q=dir>0?p:1-p;X.globalAlpha=on*sin(p*PI);el(x-150-(1-q)*170,y+250+(1-q)*46+sin(i*2)*9,7,7,'#9fd4ff')}X.globalAlpha=1};
  const i1=E(t,.5,1)*(1-E(t,a-1,a-.6)),o1=E(t,a+.3,a+.7)*(1-E(t,b-.7,b-.3));if(i1>0)fl(i1,1);if(o1>0)fl(o1,-1);
  const ar=(on,di)=>{if(on<=0)return;save(()=>{X.globalAlpha=on;X.translate(1560,430+di*((t*70)%34));X.scale(1,di);P('M-26 -90 L26 -90 L26 10 L64 10 L0 90 L-64 10 L-26 10Z',Y)})};ar(E(t,1.2,1.7)*(1-E(t,a-.8,a-.3)),1);ar(E(t,a+1,a+1.5)*(1-E(t,b-.6,b-.2)),-1);
  if(go>0)bub(10,x+430,y-10,t,1.1,240,4,70)},
 clock(t){deep(t,.62,t*60);const k=E(t,.2,2.4),z=L(1.6,3.5,k);turtle(L(960,1420,k),L(440,560,k)+sin(t)*6,z,{pf:t*8,clock:.15+t*.02,lit:1,rot:sin(t*.9)*.012});const r=E(t,1.7,2.4);if(r>0)save(()=>{X.beginPath();X.arc(L(960,1420,k)-158*z,L(440,560,k)-42*z+sin(t)*6,150,-PI/2,-PI/2+r*2*PI);X.strokeStyle=Y;X.lineWidth=11;X.lineCap='round';X.stroke()})},
 night(t,sl){const s=sl(1),pan=E(t,s-.5,s+2.4);sky(vg(0,600,'#12113a','#24236a','#4b4790'),null);stars(t);const mx=1450-pan*260;el(mx,170,120,120,'rgba(255,240,190,.10)');el(mx,170,66,66,'#fff3c4');el(mx-18,158,12,12,'#eadb9f');el(mx+20,186,9,9,'#eadb9f');
  save(()=>{X.translate(-pan*560,0);P('M-20 560 L-20 470 C180 440 420 470 640 560Z','#16153f')});
  wave(560,5,100,t*.7,'#2a2b6e');save(()=>{X.globalAlpha=.35;for(let i=0;i<7;i++)rr(mx-60+rnd(i)*20+sin(t*2+i)*14,580+i*24,110-i*10,6,3,'#fff3c4')});
  ship(L(2500,1360,pan),598+sin(t*.7)*4,L(1,1.28,pan),{t,night:1,lit:1,sails:0,flip:1});if(pan>.2)save(()=>{X.globalAlpha=.3*pan;for(let i=0;i<9;i++)rr(L(2500,1100,pan)+i*64,660+(i%3)*18+sin(t*2+i)*3,34,5,2,'#ffd65c')});
  wave(640,7,140,-t*.9,'#212261');const up=E(t,.3,1.0)*(1-E(t,3.0,3.8)),lid=E(t,.1,.7)*(1-E(t,3.6,4.3)),z=L(2.0,1.0,pan),x=L(960,430,pan)+Math.max(0,t-s-2.4)*36,y=L(800,756,pan)+sin(t*1.2)*6;
  if(t>4||up<=0);const hx=x-24*z,hy=y-175*z;save(()=>{X.beginPath();X.rect(0,0,W,hy+6*z);X.clip();if(up>0)head(hx,hy+L(80,10,up)*z*.62,z*.9,null,t)});turtle(x,y,z,{lit:1,lid,dim:1,pf:t*6,clock:.3,rot:sin(t*1.1)*.02});
  wave(L(716,700,pan),9,170,t*1.1,'#191a52');wave(790,10,200,-t*1.1+2,'#12133f')},
 under(t,sl){const s=sl(1);deep(t,.7,t*10,['#27507f','#18346b','#0c1842']);const r=E(t,.2,2.5),sh=t>2.7&&t<s+1.2?sin(t*46)*(t>s?5:1.6):0;
  P('M-40 -20 L1960 -20 L1960 150 C1700 268 1300 300 960 300 C560 300 180 250 -40 120Z','#241a2c');save(()=>{X.beginPath();X.rect(0,0,W,H);X.clip();for(let i=0;i<5;i++)ln([[-40,60+i*46-40],[500,152+i*36-20],[960,170+i*32-20],[1440,150+i*36-20],[1960,60+i*46-40]],'rgba(0,0,0,.35)',4)});
  rr(860,262,250,40,8,'#7d84a3');rr(860,262,250,12,6,'#a7adc8');for(let k=0;k<5;k++)el(884+k*50,284,6,6,'#4a4f6c');
  const z=1.4,x=L(480,932,r)+sh,y=L(860,604,r)+sin(t*1.3)*5*(1-r);turtle(x,y,z,{open:1,water:.6,scr:E(t,2.3,2.9)*.55,scrA:t*6,crank:.4,tread:0,arm:t>2.1?[34+sin(t*9)*8,-96+cos(t*9)*4]:null,pf:t*5*(1-r),pv:t*9,clock:.45,tm:t,rot:sin(t*1.1)*.02*(1-r)});
  if(t>s-.6&&t<s+1.4){const q=(t-s+.6)/2;for(let i=0;i<14;i++){const p=(q*3+rnd(i))%1,a=-PI*rnd(i*3)-.0;X.globalAlpha=1-p;ln([[983+cos(a)*30*p*3,306-sin(a)*22*p*3],[983+cos(a)*(30*p*3+16),306-sin(a)*(22*p*3+12)]],Y,5)}X.globalAlpha=1}
  const c=back((t-s-.45)/.4);if(t>s+.45)save(()=>{X.translate(1210,410);X.scale(c,c);ln([[-44,-44],[44,44]],'#ff7a5c',20);ln([[44,-44],[-44,44]],'#ff7a5c',20)})},
 lost(t){const a=E(t,.1,1.5),b=cl((t-2.4)/2.3),q=b*b,sf=L(-1500,250,ea(b));deep(t,L(.7,0,ea(b)),a*180,b>0?['#7fb0bd','#34679a','#163064']:['#27507f','#18346b','#0c1842']);
  save(()=>{X.translate(-a*300,-ea(b)*-1200);if(b<.6){P('M-40 -20 L2360 -20 L2360 150 C2000 268 1500 300 1160 300 C660 300 180 250 -40 120Z','#241a2c')}});
  if(sf>-80){X.fillStyle=vg(0,300,'#8d86b8','#f0b98c');X.beginPath();X.moveTo(-20,-20);X.lineTo(W+20,-20);for(let x=W+20;x>=-20;x-=24)X.lineTo(x,sf+sin(x/90+t*1.6)*12);X.closePath();X.fill();X.beginPath();for(let x=-20;x<=W+20;x+=24)X.lineTo(x,sf+sin(x/90+t*1.6)*12);X.strokeStyle='#fbeede';X.lineWidth=9;X.stroke()}
  const w=t>1.8?E(t,1.8,2.5):0,rot=w*(sin(t*5.2)*.42)*(1-E(t,4.7,5.8)*.8);const y=L(604,430,ea(b))+sin(t*2)*6;bub(26,930,y+330,t,1.4,-0+L(60,420,b)*-1,9,240);bub(20,930,y+240,t,1.2,-300*b,3,300);
  turtle(L(932,960,a)+w*sin(t*3.1)*60*(1-b*.6),y,L(1.4,1.3,b),{open:1,water:.6*(1-b),scr:.1,crank:t*3,tread:t*3,arm:w>.2?[40+sin(t*8)*20,-70+cos(t*7)*16]:null,pf:t*6,pv:t*14,clock:.5,tm:t*2,rot});
  if(t>4.4){const p=cl((t-4.4)/1.2);for(let i=0;i<26;i++){const an=-PI*(.15+.7*rnd(i)),v=280+rnd(i*3)*330,xx=960+cos(an)*v*p*1.2,yy=sf+sin(an)*v*p+520*p*p;X.globalAlpha=1-p;el(xx,yy,5+rnd(i*7)*10,5+rnd(i*7)*10,'#fff')}X.globalAlpha=1}},
 chase(t,sl){const s=sl(1),pan=E(t,s-.4,s+1);sky(vg(0,560,'#7c79b4','#d99fa0','#f7cf9a'),[330,520,74,'#ffe08a','rgba(255,224,138,.25)']);cloud(700+t*6,170,1.2,'#e9b7ab');cloud(1500+t*4,240,.9,'#e9b7ab');P('M1180 560 C1320 500 1560 480 1940 510 L1940 570 L1180 570Z','#5c5a8c');
  wave(552,5,100,t*.8,'#8a86b4');wave(604,7,130,-t*1,'#6a78ac');
  const bx=L(-420,560,out(t/3.2))-pan*170,by=654+sin(t*2.2)*6,st=1-E(t,s+1.4,s+2.4),r=sin(t*4.4)*st;save(()=>{X.translate(bx,by);X.scale(1.06,1.06);
   for(let i=0;i<6;i++){const x=-190+i*68,le=r*16;ln([[x+4,-12],[x+20-r*34,62]],'#c99b4e',7);save(()=>{X.translate(x+le,0);P('M-22 10 C-24 -26 -14 -46 2 -46 C18 -46 24 -24 22 10Z','#b3331f');P('M0 -46 L8 -46 L10 8 L0 8Z','#efe6cf');el(4,-62,15,17,'#e6b48a');P('M-22 -72 L30 -72 L14 -94 L-8 -94Z','#1d1833');el(11,-64,2,2.6,INK);limb(2,-34,26-r*8,-8,24,24,1,'#cc4a33',11)})}
   P('M-262 -14 C-240 40 -200 52 -160 54 L200 54 C240 50 272 20 290 -26 L250 -8 L-230 -4Z','#7d4b2a');P('M-262 -14 L-230 -4 L250 -8 L290 -26 L286 -12 L250 8 L-236 12Z','#a5653a')});
  const tx=1330+pan*160+Math.max(0,t-s)*26,ty=752+sin(t*1.8)*8,rl=t>s+.9,k=cl((t-s-.9)/3.4);
  if(rl)save(()=>{bomb(L(tx-158*1.15,1010,out(k)),L(ty-60,716,E(k,0,.4))+sin(t*2)*6,L(1.15,1.0,k),.6,1)});
  turtle(tx,ty,1.15,{lit:1,pf:t*12,bomb:!rl,clock:.6,rot:sin(t*1.6)*.04});
  wave(712,9,160,t*1.2,'#4d619b');wave(786,11,190,-t*1.2+1,'#394f8a');if(st<.6)save(()=>{X.globalAlpha=cl(1-st*2);txt('?',bx+250,by-130,'700 110px '+LIT,'#fff');txt('?',bx+60,by-150,'700 84px '+LIT,'#fff')})},
 boom(t){const cut=2.35;if(t<cut){sky(vg(0,520,'#a9c6d8','#f6e2b8'));wave(430,8,130,t,'#5d8fae');bomb(960,470+sin(t*2)*12,2.6,.6+E(t,.1,2.1),1);wave(560,12,170,-t*1.1,'#43759a');wave(700,12,200,t*1.2,'#2f5b84')}
  else{const u=t-cut,sh=u<.9?(1-u/.9)*14:0;save(()=>{X.translate(sin(u*60)*sh,cos(u*47)*sh);sky(vg(0,560,'#a9c6d8','#f6e2b8'),[1540,190,70,'#ffe08a']);P('M-40 560 C200 500 520 500 760 560Z','#7f9a6a');wave(552,5,100,t*.8,'#7aa9c0');for(const[x,z]of[[1330,.34],[1530,.4],[1760,.36]])ship(x+u*26,562,z,{t,sails:1});wave(596,7,130,-t,'#5d8fae');
    const g=out(u/.9),f=E(u,1.6,4.6),h=560*g*(1-f*.85);X.globalAlpha=1-f*.75;P(`M700 700 C720 ${700-h*.5} 760 ${700-h*.8} 790 ${700-h} C830 ${660-h} 880 ${650-h} 910 ${705-h} C950 ${700-h*.75} 980 ${700-h*.45} 1010 700Z`,'#e8f3fb');P(`M770 700 C780 ${700-h*.45} 810 ${700-h*.7} 840 ${715-h} C880 ${700-h*.7} 900 ${700-h*.4} 930 700Z`,'#bcd9ea');
    for(let i=0;i<40;i++){const a=-PI*(.2+.6*rnd(i)),v=(420+rnd(i*3)*520),p=cl(u/2.6);el(855+cos(a)*v*p,690+sin(a)*v*p*1.25+900*p*p,(8+rnd(i*7)*20)*(1-p*.6),(8+rnd(i*7)*20)*(1-p*.6),i%4?'#f4faff':'#a9cbe0')}X.globalAlpha=1;
    wave(676,10,150,t*1.2,'#43759a');for(let i=0;i<3;i++){const p=cl((u-.15*i)/2.4);X.globalAlpha=(1-p)*.7;el(855,712,260+p*900,16+p*50,null,'#eaf6ff',6)}X.globalAlpha=1;wave(770,11,190,-t*1.1,'#2f5b84')});if(u<.22){X.globalAlpha=1-u/.22;X.fillStyle='#fffbe8';X.fillRect(0,0,W,H);X.globalAlpha=1}}},
 home(t){sky(vg(0,580,'#f3a98a','#f8cf8f','#fbe6b0'),[960,L(520,400,E(t,0,6)),130,'#ffdc62','rgba(255,240,170,.35)']);cloud(420+t*8,180,1.2,'#fbd9b0');cloud(1540+t*5,130,1,'#fbd9b0');P('M1120 570 C1300 480 1600 450 1940 440 L1940 600 L1120 600Z','#6d7f62');rr(1620,392,60,70,2,'#a65b3c');P('M1610 392 L1650 352 L1690 392Z','#5c3327');rr(1712,404,54,60,2,'#b5673f');P('M1704 404 L1739 370 L1774 404Z','#5c3327');
  wave(556,5,100,t*.8,'#c99a86');save(()=>{X.globalAlpha=.6;for(let i=0;i<9;i++)rr(960-130+i*7+sin(t*2+i)*16,574+i*26,260-i*16,8,4,'#ffe58c')});wave(640,7,140,-t,'rgba(120,110,150,.8)');
  const x=520+t*48,y=784+sin(t*1.5)*8,z=1.5,hx=x-24*z,hy=y-175*z;save(()=>{X.beginPath();X.rect(0,0,W,hy+6*z);X.clip();head(hx,hy+L(70,8,E(t,.5,1.2))*z*.62,z*.95,t>1.6?-PI/2+sin(t*7)*.55:null,t)});turtle(x,y,z,{pf:t*8,bomb:false,lid:1,rot:sin(t*1.4)*.025});wave(720,9,170,t*1.1,'#58608f');wave(796,10,190,-t*1.1,'#40497c')}
};

const R = (n, f) => Array.from({ length: n }, (_, k) => f(k));
/* the rest of the story */
const col = (x, y, s, o) => person(x, y, s, Object.assign({ top: '#3a5a8a', shirt: '#f4ecd8', leg: '#e6dcc0', hair: '#6b4326', look: 9, shoe: '#2a2246' }, o)), hat = (x, y, s, c = '#23203a') => at(x, y - 312 * s, s, () => P('M-56 10 C-44 -46 44 -46 56 10 C20 -8 -20 -8 -56 10Z', c));   // clothes of the 1770s; the hat sits on a person at x, y, s
const am = (x, y, s, o = {}) => { col(x, y, s, o); hat(x + 2 * s, y, s); }, brit = (x, y, s, o = {}) => am(x, y, s, Object.assign({ top: '#c0392c' }, o));
const seaN = t => { night(t, '#16234c', 520); water(t, 520, ['#2a3f78', '#20325f', '#18264c', '#101a3a']); }, seaD = t => { sky(vg(0, 560, '#f0c4a0', '#f8e4c0'), [1500, 220, 70, '#ffdc62']); water(t, 520); };
return {
  start: 4, poster: 2.6, draw: S,
  // sentence of the story, silence after it, its first words (the content check compares them)
  say: [[0, 0.7, 'In the summer'], [3, 1.0, 'He sent a'], [6, 0.5, 'A young man'], [7, 1.1, 'He wanted to'], [9, 0.6, 'It looked like'], [11, 1.0, 'There was space'], [14, 0.8, 'To go down,'], [15, 0.8, 'To rise again,'], [16, 1.1, 'He moved the'], [19, 1.0, 'Outside, the Turtle'], [21, 0.6, 'The pilot for'], [22, 1.2, 'On the night'], [27, 0.5, 'Lee went down,'], [28, 1.1, 'It would not'], [30, 1.3, 'He tried another'], [34, 0.7, 'Six men in'], [35, 1.2, 'Lee could not'], [37, 2.3, 'About an hour'], [47, 1.6, 'But one man']],
  scenes: [['title'], ['harbour', 0, 3], ['desk', 6, 7], ['shells', 9, 11], ['dive', 14, 16], ['clock', 19, 19], ['night', 21, 22], ['under', 27, 28], ['lost', 30, 30], ['chase', 34, 35], ['boom', 37, 37], ['home', 47, 47]],
  more: [
[1, .6, 'In July, the', (t, w) => { land('#d9c4a0', '#ecdcc0', '#7a5a3c', 720); win(180, 120, 260, 320); sheet(1180, 400, 560, 560, .03, () => { big('July 1776', 0, -190, 84, '#5a3a24'); for (let i = 0; i < 6; i++) rr(-210, -100 + i * 48, 420 - rnd(i) * 90, 11, 4, '#a89a80'); }, { c: '#f4e4be' }); for (let i = 0; i < 3; i++) am(340 + i * 210, 860, 1.65, { ra: [80, -300 + sin(t * 5 + i) * 12], mouth: 'smile' }); }],
[2, .6, 'The king did not', (t) => { stage('#7a2438', '#5a3a2a'); rr(820, 300, 280, 560, 20, '#c98a1c'); rr(850, 330, 220, 500, 14, '#8d2a3a'); person(960, 840, 1.9, { top: '#8d2a3a', shirt: '#fff', leg: '#f4ecd8', hair: '#e8e2d4', look: 5, mouth: 'sad', hd: sin(t * 7) * .12, sit: 1 }); P('M888 246 L880 176 L920 214 L960 160 L1000 214 L1040 176 L1032 246Z', '#ffd43b', '#c98a1c', 5); }],
[4, .7, 'The Americans had a', (t, w) => { day(t, '#8fae6a', 560); water(t, 640); for (let i = 0; i < 5; i++) am(300 + i * 130, 640, .95); const g = w('no ships') - .2; if (t > g) { sloop(1300, 700, 1.1, t); qm(t, g + .6, 1560, 480, 170); } }],
[5, .7, 'How could they', (t) => { seaD(t); for (let i = 0; i < 4; i++) ship(700 + i * 330, 560 + (i % 2) * 60, .75 + (i % 2) * .2, { t, sails: 1 }); am(220, 860, 1.5, {}); qm(t, .8, 440, 340, 260); }],
[8, .7, 'With his brother', (t, w) => { room('#a88a64', '#c9ae86', '#6b4a30', 720, { win: 170, wc: '#cfe4ea' }); turtle(1080, 480, 1.75, { rot: 0 }); col(620, 860, 1.8, { top: '#8a5a34', ra: [100, -230 + Math.abs(sin(t * 6)) * 40], hold: (a, b) => { ln([[a, b], [a + 34, b - 34]], '#6b4326', 9); rr(a + 18, b - 62, 46, 26, 4, '#5a6478'); } }); col(1520, 860, 1.8, { flip: 1, top: '#4a6a5a', hair: '#8a5a2a', ra: [100, -200] }); }],
[10, .7, 'Long pieces of metal', (t, w) => { bg('#c9a878', '#8a5f38'); for (let i = 0; i < 9; i++) rr(i * 220 - 20, -10, 212, H + 20, 0, ['#9a6238', '#8a5530', '#a86c40'][i % 3]); const k = E(t, .2, 1.6); for (let i = 0; i < 2; i++) { rr(-20, 230 + i * 330, (W + 40) * k, 74, 6, '#5f6884'); for (let j = 0; j < 9; j++) if (j * 220 + 90 < W * k) el(j * 220 + 90, 267 + i * 330, 16, 16, '#a8b0c4', '#3f4663', 5); } }],
[12, .7, 'Nobody had ever used', (t) => { deep(t, .5, t * 30); turtle(960, 440 + sin(t) * 8, 1.6, { pf: t * 6, lit: 1 }); qm(t, .7, 430, 330, 240, '#ffd43b'); qm(t, 1, 1500, 330, 240, '#ffd43b'); }],
[13, .5, 'That man had', (t) => { bg('#e8d4a8', '#c9a878'); col(960, 860, 2, { mouth: 'o', m: .3 }); for (let i = 0; i < 5; i++) pop(t, .3 + i * .25, [430, 620, 1310, 1500, 1690][i], [560, 250, 230, 520, 260][i], 1, () => { el(0, 0, 90, 90, '#fff'); if (i === 0) arrow(0, -50, 0, 60, '#3f6a9a', 20); if (i === 1) arrow(0, 50, 0, -60, '#3f6a9a', 20); if (i === 2) arrow(-50, 0, 60, 0, '#3f6a9a', 20); if (i === 3) clk(0, 0, 64, t); if (i === 4) { ln([[0, 40], [0, -40]], '#5a6478', 20); ln([[-36, -40], [36, -40]], '#5a6478', 16); } }); }],
[17, .7, 'The air inside', (t, w) => { deep(t, .6, t * 50); const z = 1.7; turtle(800, 450, z, { open: 1, crank: t * 9, tread: t * 9, pf: t * 18, tm: t }); const k = 1 - .75 * E(t, .4, 4); rr(1390, 170, 120, 520, 20, 'rgba(255,255,255,.25)', '#fff', 7); rr(1402, 182 + 496 * (1 - k), 96, 496 * k, 14, k < .45 ? '#ff7a5c' : '#9fd4ff'); tag(t, .4, 'air', 1450, 760, 70); }],
[18, .7, 'It was dark in', (t, w) => { bg('#0c1026', '#141a34'); const g = w('old wood') - .4, k = E(t, g, g + 1); for (const [x, h] of [[620, 1], [1300, 2]]) { soft(x, 430, 420, '#6fe0a0', .15 + .4 * k); el(x, 430, 190, 190, '#2b2a35', '#6b5a3a', 14); fade(.25 + k * .75, () => { for (let i = 0; i < 12; i++) { const a = i * PI / 6; ln([[x + sin(a) * 140, 430 - cos(a) * 140], [x + sin(a) * 162, 430 - cos(a) * 162]], '#8ff0b8', 9); } ln([[x, 430], [x + sin(h + sin(t) * .1) * 116, 430 - cos(h + sin(t) * .1) * 116]], '#8ff0b8', 12); }); } }],
[20, .8, 'The plan was', (t, w) => { deep(t, .7, 0); P('M-20 -20 L1940 -20 L1940 120 C1500 250 420 250 -20 120Z', '#3a2720'); const g = w('disappear') - .3, k = E(t, g, g + 2.6); bomb(960, 280, .9, .2, 1); fade(1 - k * .95, () => turtle(L(900, 200, k), L(520, 700, k), L(1.05, .5, k), { pf: t * 9, bomb: false })); tag(t, 1.2, '1', 1180, 300, 80); if (t > g) tag(t, g, '2', 1180, 560, 80); }],
[23, .7, 'It belonged to the', (t) => { seaN(t); ship(1200, 600, 1.35, { t, night: 1, lit: 1, sails: 0 }); at(420, 860, 1, () => { brit(0, 0, 1.9, { top: '#22305a', leg: '#f4f0e4', hair: '#e8e2d4' }); rr(-60, -470, 26, 14, 4, '#e8c04a'); rr(36, -470, 26, 14, 4, '#e8c04a'); }); }],
[24, .7, 'The sea moved', (t, w) => { night(t, '#16234c', 420); water(t * 2.4, 470, ['#2a3f78', '#20325f']); const y = 610 + sin(t * 2.6) * 60; turtle(960, y, 1.5, { lit: 1, lid: 0, pf: t * 16, rot: sin(t * 2.6 + 1) * .28 }); wave(700 + sin(t * 2.6) * 30, 40, 170, t * 3, '#18264c'); wave(790, 26, 150, -t * 2.6, '#101a3a'); clk(320, 230, 120, .2 + 2.2 * cl(t / 5), '#fff'); }],
[25, .8, 'At last he was', (t, w) => { seaN(t); P('M700 -20 C760 260 780 420 860 600 L1940 600 L1940 -20Z', '#22182c'); for (let i = 0; i < 4; i++) rr(960 + i * 230, 330, 90, 70, 6, '#ffd65c'); head(420, 560, 1.5, null, t); wave(640, 8, 130, t, '#18264c'); const g = w('hear') - .3; if (t > g) for (let i = 0; i < 3; i++) pop(t, g + i * .3, 1050 + i * 260, 180, 1, () => { rr(-90, -60, 180, 100, 36, '#fff'); P('M-30 30 L-50 90 L20 36Z', '#fff'); for (let k = -1; k < 2; k++) el(k * 40, -10 + sin(t * 8 + k) * 5, 10, 10, INK); }); wave(740, 10, 160, -t, '#101a3a'); }],
[26, .7, 'Nobody saw him', (t) => { seaN(t); P('M-20 300 L1940 300 L1940 560 C1400 640 500 640 -20 560Z', '#2b1f36'); rr(-20, 280, W + 40, 34, 0, '#4a3550'); for (let i = 0; i < 4; i++) brit(360 + i * 400, 300, .85, { back: i % 2, look: 9, flip: i > 1 }); wave(620, 8, 130, t, '#18264c'); turtle(960, 780, .8, { lit: 1, pf: t * 8 }); wave(790, 8, 150, -t, 'rgba(16,26,58,.75)'); }],
[29, .8, 'Perhaps he hit', (t, w) => { bg('#2a1d1a', '#4a3226'); for (let i = 0; i < 6; i++) rr(-20, i * 150, W + 40, 140, 0, i % 2 ? '#5a3a26' : '#50331f'); rr(700, 180, 520, 160, 8, '#8a92a6', '#5f6884', 8); for (let i = 0; i < 4; i++) el(760 + i * 134, 260, 14, 14, '#c9ced8'); save(() => { X.translate(960, 350); for (let i = 0; i < 9; i++) ln([[-26, 20 + i * 40], [26, 36 + i * 40]], '#c9ced8', 12); P('M-20 24 L0 -8 L20 24Z', '#c9ced8'); rr(-14, 20, 28, 400, 4, '#9aa2b4'); }); qm(t, w('nobody') - .1, 1500, 460, 300, '#ffd43b'); }],
[31, .7, 'Now it was nearly', (t) => { seaD(t); turtle(960, 640, 1.2, { lid: 0, pf: t * 5 }); water(t, 700, ['#4f8aa8', '#34688c']); for (let i = 0; i < 3; i++) ship(420 + i * 560, 540, .42, { t, sails: 1 }); }],
[32, .6, 'Lee turned back', (t) => { seaD(t); const x = 1100 - t * 120; turtle(x, 660, 1.2, { pf: t * 12, rot: -.05 }); water(t, 720, ['#4f8aa8', '#34688c']); arrow(1500, 420, 1180, 420, '#fff', 20); }],
[33, .6, 'British soldiers on', (t, w) => { seaD(t); P('M-40 900 L-40 560 C300 480 700 520 860 640 L980 900Z', '#7f9a5a'); for (let i = 0; i < 3; i++) brit(240 + i * 190, 660 + i * 24, 1.2, { ra: i === 1 ? [106, -230] : i === 2 ? [30, -272] : null }); turtle(1480, 700, .62, { pf: t * 5 }); water(t, 730, ['#34688c']); P('M-40 900 L-40 760 C300 700 700 740 980 900Z', '#6a854a'); qm(t, w('strange') - .1, 1480, 460, 180); }],
[36, .7, 'The men saw it', (t, w) => { seaD(t); const g = w('went home') - .3, k = E(t, g, g + 2); boat(L(620, 100, k), 640, 1.35, t, { n: 4, flip: k > 0, p: () => ({ top: '#c0392c' }) }); bomb(1320, 640 + sin(t * 2) * 8, .9, .5, 1); water(t, 700, ['#4f8aa8', '#34688c']); if (t < g) pop(t, w('did not') - .1, 620, 330, 1, () => no(0, 0, 80)); }],
[38, .8, 'It did not destroy', (t, w) => { seaD(t); const g = w('British') - .2, k = E(t, g, g + 4); for (let i = 0; i < 4; i++) ship(L(700, 1500, k) + i * 260 - 300 * (1 - k), 570 + (i % 2) * 50, .62, { t, sails: 1 }); water(t, 660, ['#4f8aa8', '#34688c', '#234c70']); if (t < g + .4) pop(t, .6, 500, 330, 1, () => ok(0, 0, 90)); else arrow(560, 330, 1000, 330, '#c8402c', 22); }],
[39, .7, 'The Turtle tried', (t, w) => { deep(t, .4, t * 40); turtle(960, 460 + sin(t) * 8, 1.4, { pf: t * 8 }); for (let i = 0; i < 2; i++) pop(t, .7 + i * .6, 560 + i * 800, 250, 1, () => { num(String(i + 2), 0, 0, 170, '#fff'); }); const g = w('did not succeed') - .1; for (let i = 0; i < 2; i++) if (t > g) pop(t, g + i * .2, 560 + i * 800, 470, 1, () => no(0, 0, 76)); }],
[40, .8, 'In October, British', (t, w) => { seaD(t); const g = w('sank') - .2, k = E(t, g, g + 3.4); P('M-40 600 L-40 430 C200 380 420 430 520 600Z', '#7f9a5a'); for (let i = 0; i < 2; i++) { rr(200 + i * 150, 420 + i * 20, 110, 32, 12, '#2b2a35'); if (t < g + .6 && t > g - .5) soft(330 + i * 150, 436 + i * 20, 90, '#ffd43b', .9); } save(() => { X.translate(1240, 620 + k * 230); X.rotate(k * .35); sloop(0, 0, 2.6, t); if (k < .95) turtle(-40, -40, .32, {}); }); water(t, 660, ['#4f8aa8', '#34688c', '#234c70']); cal(1700, 220, .8, '1776', 'OCT'); }],
[41, .9, 'Bushnell said that', (t, w) => { bg('#d9c4a0', '#a88a5a'); const g = w('disappeared') - .2, k = E(t, g, g + 1.2); col(480, 860, 2, {}); fade(1 - k, () => turtle(1200, 450, 1.5, {})); if (k > 0) { X.setLineDash([22, 18]); el(1200, 460, 210, 240, null, '#fff', 8); X.setLineDash([]); } qm(t, w('nobody') - .1, 1200, 450, 300); }],
[42, .9, 'George Washington, the', (t, w) => { day(t, '#8fae6a', 640); for (let i = 0; i < 3; i++) P(`M${900 + i * 330} 660 L${1050 + i * 330} 440 L${1200 + i * 330} 660Z`, '#f4ecd8', '#c9b48a', 5); am(560, 860, 2.1, { top: '#22386a', shirt: '#f4e4b0', leg: '#f4e4b0', hair: '#e8e2d4' }); tag(t, w('Washington') - .3, 'George Washington', 560, 90, 74); pop(t, w('effort') - .3, 1300, 330, 1, () => { rr(-400, -110, 800, 200, 60, '#fff'); P('M-360 40 L-440 130 L-250 80Z', '#fff'); big('“an effort of genius”', 0, -10, 78, '#22386a'); }); }],
[43, .7, 'The Americans won', (t) => { day(t, '#8fae6a', 640); for (let i = 0; i < 7; i++) am(200 + i * 255, 850 - (i % 2) * 24, 1.4, { ra: [60, -300 + sin(t * 8 + i) * 16], mouth: 'smile', top: i % 2 ? '#3a5a8a' : '#8a5a34' }); }],
[44, .8, 'Today, many countries', (t, w) => { deep(t, .75, t * 40); at(960 + sin(t * .5) * 20, 450, 1.5, () => { P('M-460 10 C-460 -70 -360 -84 -200 -84 L300 -84 C400 -80 470 -30 480 0 C470 40 400 84 300 84 L-200 84 C-360 84 -460 70 -460 10Z', '#3a4358'); P('M-40 -80 L-20 -190 L110 -190 L130 -80Z', '#333b4e'); ln([[40, -190], [40, -260]], '#5a6478', 10); P('M-450 0 L-530 -80 L-500 0 L-530 80Z', '#333b4e'); blades(-520, 0, 100, t * 9, 0); }); tag(t, w('submarines') - .1, 'submarine', 960, 120, 90); }],
[45, .8, 'Some of them', (t, w) => { land('#e8a070', '#f4d8a8', '#5a6a7a', 640); town(640, { h: 340, n: 14, lit: .3 }); water(t, 660); at(960, 760, .7, () => { P('M-460 10 C-460 -70 -360 -84 -200 -84 L300 -84 C400 -80 470 -30 480 0Z', '#3a4358'); P('M-40 -80 L-20 -190 L110 -190 L130 -80Z', '#333b4e'); }); water(t, 770, ['#234c70']); }],
[46, .7, 'The first one that', (t) => { seaN(t); ship(1250, 580, 1.3, { t, night: 1, lit: 1, sails: 0 }); water(t, 640, ['#20325f', '#18264c']); turtle(520, 670, .8, { lit: 1, pf: t * 5 }); water(t, 720, ['#101a3a']); pop(t, 2.6, 1250, 220, 1, () => ok(0, 0, 76)); }],
[48, 2.6, 'Big ideas do not', (t, w) => { bg('#e8d4a8', '#c9a878'); at(600, 440, 1.3, () => turtle(0, 0, 1, { pf: t * 5 })); const g = w('first time') - .3; for (let i = 0; i < 4; i++) pop(t, g + i * .45, 1060 + i * 190, 420, 1, () => i < 3 ? cross(0, 0, 50, '#c8402c', 22) : ok(0, 0, 74)); }]
  ],
  note: 'Hình minh họa, không đúng tỉ lệ. Tàu Turtle vẽ theo bản phác của F. M. Barber (1885); khuôn mặt và quần áo là tưởng tượng.',
  // b(i) = when the scene of sentence i begins
  sounds: (b, end) => [
    ...R(4, k => [.35 + k * .42, 'tone', [293.7, 440, 349.2, 587.3][k], .07]), ...R(5, k => [end - 1.75 + k * .28, 'tone', [349.2, 440, 523.3, 698.5, 880][k], .06]),
    ...R(9, k => [b(19) + .4 + k * .5, 'tick', .17, k % 2]), ...R(8, k => [b(37) + .15 + k * .27, 'tick', .22, k % 2]),
    ...[[.3, .9], [1, 1.5], [2.3, 1.6], [3.7, .6]].map(([a, d]) => [b(6) + a, 'rub', 2500, 6500, d, .05]),
    ...R(16, k => [b(14) + .5 + rnd(k) * 4, 'bubble', .055]), ...R(20, k => [b(15) + .4 + rnd(k + 40) * 3.6, 'bubble', .055]), ...R(30, k => [b(30) + 1.8 + rnd(k + 80) * 2.8, 'bubble', .055]),
    ...R(4, k => [b(15) + .55 + k * .9, 'rub', 180, 700, .35, .12]), ...R(9, k => [b(16) + .5 + k * .42, 'tick', .045, k % 2]),
    ...R(7, k => [b(27) + 3.3 + k * .28, 'rub', 900, 2600, .16, .06]), ...R(4, k => [b(28) + .1 + k * .42, 'clang', .045]),
    [b(30) + 4.35, 'splash', .3], ...R(5, k => [b(34) + .6 + k * 1.42, 'rub', 300, 2200, .5, .09]), [b(37) + 2.35, 'boom', .55]
  ],
  beds: b => { const q = [[0, 'deep', .09], [b(0), 'sea', .05], [b(6)], [b(14), 'deep', .09], [b(21), 'sea', .04], [b(27), 'deep', .1], [b(30) + 4.4, 'sea', .045], [b(34), 'sea', .05], [b(47), 'sea', .04]]; return T => { let x = q[0]; for (const y of q) if (y[0] <= T) x = y; return { [x[1]]: x[2] }; }; }
};
});
