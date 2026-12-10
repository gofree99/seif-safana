/* ---------- حالة الجولة ---------- */
let state='menu',animals=[],halves=[],bits=[],texts=[],trail=[],queue=[];
let t=0,score=0,cut=0,bestCombo=0,specials=0,dbl=0,slow=0,ts=1,spawnIn=0,specialIn=0,bombIn=0,evilIn=0,bag=[],lastSec=0,flash=0,flashCol='#fff',shake=0;
let lives=3,energy=0,stage=1,comboM=1,goldIn=0,overT=0,slashes=[],rings=[];
const NEED=18;
let level=null,won=false,golds=0;
let down=false,px=0,py=0,chain=0,chainT=0,lastSwoosh=0;
let best=store.get('safariBest',0),stars=store.get('safariStars',{});

function launch(kind,fromSide){
  const K=KINDS[kind],r=R*K.size*(K.glow||K.bomb?1:rnd(.93,1.06)),grav=H*.85;
  const boost=settings().speed*K.sp;
  let x,y,vx,vy;
  if(fromSide){
    const s=Math.random()<.5?1:-1;x=s>0?-r:W+r;y=H*rnd(.52,.78);
    vx=s*W*rnd(.26,.42);vy=-Math.sqrt(2*grav*H*rnd(.14,.3));
  }else{
    x=W*rnd(.1,.9);y=H+r;
    const air=rnd(.4,.8);vy=-Math.sqrt(2*grav*(H*air+r));
    vx=(Math.max(W*.08,Math.min(W*.92,x+W*rnd(-.3,.3)))-x)/(-2*vy/grav);
  }
  // السرعة الأعلى تقصّر زمن الطيران وتُبقي المسار نفسه
  animals.push({kind,x,y,vx:vx*boost,vy:vy*boost,g:grav*boost*boost,r,rot:rnd(-.4,.4),vr:rnd(-1,1)*K.spin,age:0,ph:rnd(0,TAU),wave:!K.bomb&&Math.random()<.25?rnd(1.5,3)*R:0});
}
let deck=[];
const deal=()=>{if(!deck.length)deck=[...NORMAL].sort(()=>Math.random()-.5);return deck.pop()};
function laugh(delay=0){
  if(sfx('laugh',.9,delay))return;
  [0,1,2,3,4,5].forEach(i=>{const f=430-i*34;tone(f,f*.62,.11,.2,'sawtooth',i*.13);tone(f*1.5,f*.9,.09,.07,'square',i*.13)});
}
function evil(){
  const r=R*KINDS.monkey.size;
  animals.push({kind:'monkey',x:W*rnd(.2,.8),y:H*rnd(.4,.62),vx:rnd(-.12,.12)*W,vy:-H*.17,g:H*.17,r,rot:0,vr:0,age:0,ph:0,wave:0,pop:.6});
  say(W/2,H*.3,'هاهاهاها!','#ff3b30',40);if(!sfx('sting',.9))tone(120,60,.4,.2,'sawtooth');laugh(.5);flash=.35;flashCol='#7a0030';
}
// الجولة الحرة تتسارع على 4 فترات، أما المرحلة فإعداداتها ثابتة في levels.js
function settings(){
  if(level)return level;
  const i=stage-1;
  return{time:90,speed:[.95,1.07,1.19,1.32][i],gap:[1.25,1.1,.95,.8][i],count:[[1,2],[1,2],[2,3],[2,4]][i],
    bomb:[9,7,5.5,4.2][i],evil:13-stage,gold:14,specials:['lion','lioness','rabbit']};
}
function spawner(dt){
  const c=settings(),end=c.time-3;
  spawnIn-=dt;
  if(spawnIn<=0){
    const[lo,hi]=c.count,n=lo+(Math.random()*(hi-lo+1)|0);
    for(let i=0;i<n;i++)queue.push({in:i*rnd(.07,.16),kind:deal()});
    spawnIn=c.gap*rnd(.85,1.15);
  }
  if(c.bomb&&(bombIn-=dt)<=0&&t<end){launch('bomb',false);bombIn=c.bomb*rnd(.8,1.2);sfx('bombwarn',.8)||tone(1500,300,.3,.07,'square')}
  if(c.evil&&(evilIn-=dt)<=0&&t<end){evil();evilIn=c.evil*rnd(.9,1.2)}
  if(c.gold&&(goldIn-=dt)<=0&&t<end){launch(pick(NORMAL),false);const a=animals[animals.length-1];a.gold=true;a.vx*=1.15;a.vy*=1.15;a.g*=1.32;goldIn=c.gold*rnd(.85,1.2);tone(1319,2093,.25,.1,'triangle')}
  if(c.specials.length&&(specialIn-=dt)<=0&&t<end){
    if(!bag.length)bag=[...c.specials].sort(()=>Math.random()-.5);
    launch(bag.shift(),false);specialIn=rnd(7,10);
    tone(660,990,.12,.08,'triangle');tone(990,1320,.14,.08,'triangle',.1);
  }
}
function say(x,y,str,col,size=26){texts.push({x:Math.max(W*.1,Math.min(W*.9,x)),y:Math.max(H*.2,y),str,col,size,life:1})}
function addScore(v){score+=v;$('score').textContent=score}

function hearts(){$('lives').innerHTML='♥'.repeat(lives)+'<s>'+'♥'.repeat(3-lives)+'</s>'}
function meter(){
  const full=energy>=NEED,b=$('super');b.classList.toggle('full',full);b.disabled=!full;
  b.firstElementChild.style.transform=`scaleX(${Math.min(1,energy/NEED)})`;
  b.lastElementChild.textContent=full?'⚡ اضغط الآن!':'الضربة الخارقة';
}
function boom(a){
  endChain();
  const bomb=a.kind==='bomb';
  if(bomb){lives--;hearts();say(a.x,a.y-a.r,'خسرت روحاً!','#ff3b4f',32);if(!lives){overT=.9;state='over';down=false}}
  else{addScore(Math.max(-score,-200));sfx('down',.9);laugh(.15);
    texts.push({x:Math.max(W*.1,Math.min(W*.9,a.x+a.r*.5)),y:Math.max(H*.22,a.y+a.r),str:'\u200e-200',col:'#ff3b30',size:44,life:1.3,arrow:true})}
  flash=.75;flashCol=bomb?'#ffd27a':'#ff3a1f';shake=.5;rings.push({x:a.x,y:a.y,r:R*6,col:'#ffb03a',life:1});
  for(let i=0;i<50;i++){const d=rnd(0,TAU),v=rnd(2,11)*R,smoke=i%4===0;
    bits.push({x:a.x,y:a.y,vx:Math.cos(d)*v*(smoke?.35:1),vy:Math.sin(d)*v*(smoke?.35:1),r:smoke?rnd(12,22):rnd(3,8),col:smoke?'#f1c9ea':pick(['#4a2418','#ffd23d','#ff6a1f']),life:rnd(.5,.9),rock:!smoke,smoke})}
  hiss(700,60,.55,.9);tone(180,40,.5,.3,'sawtooth');
}
function slice(a,ang,fromSuper){
  const K=KINDS[a.kind];
  if(K.bomb){boom(a);return}
  const nx=-Math.sin(ang),ny=Math.cos(ang),push=R*3.2;
  for(const s of[-1,1])halves.push({img:a.gold?GOLD[a.kind]:IMG[a.kind],x:a.x,y:a.y,r:a.r,rot:a.rot,cut:ang-a.rot,side:s,vx:a.vx*.4+nx*push*s,vy:a.vy*.3+ny*push*s-R*2,vr:s*rnd(1.2,3),life:1.1});
  for(let i=0;i<14;i++){const d=ang+(Math.random()<.5?0:Math.PI)+rnd(-.9,.9),v=rnd(2,9)*R;
    bits.push({x:a.x,y:a.y,vx:Math.cos(d)*v,vy:Math.sin(d)*v,r:rnd(3,7),col:Math.random()<.3?'#fff6df':K.col,life:rnd(.4,.8),star:i%3===0})}
  cut++;chain++;chainT=.65;bestCombo=Math.max(bestCombo,chain);
  const was=comboM;comboM=chain>=6?3:chain>=3?2:1;
  if(comboM>was){say(W/2,H*.22,'كومبو '+chain+' — نقاطك \u200e×'+comboM,'#ff8ad0',34);sfx('combo',.8)||tone(600,600+comboM*400,.25,.14,'square')}
  const pts=a.gold?150:K.pts,mult=(dbl>0?2:1)*comboM,got=pts*mult;
  addScore(got);say(a.x,a.y-a.r*.6,'\u200e+'+got,mult>1||a.gold?'#ffc93c':'#fff6df',mult>1||a.gold?32:24);
  if(!fromSuper&&energy<NEED){energy++;meter();if(energy===NEED){tone(500,1500,.4,.15,'triangle')}}
  rings.push({x:a.x,y:a.y,r:a.r*(a.gold?4:2.4),col:a.gold?'#ffe14d':K.rim,life:1});
  if(a.gold){golds++;say(W/2,H*.3,'الزهرة الذهبية!','#ffe14d',38);flash=.4;flashCol='#ffd23d';
    for(let i=0;i<28;i++){const d=rnd(0,TAU),v=rnd(3,10)*R;bits.push({x:a.x,y:a.y,vx:Math.cos(d)*v,vy:Math.sin(d)*v,r:rnd(3,7),col:pick(['#fff6a8','#ffc21a']),life:rnd(.6,1.1),star:true})}
    [1047,1319,1568,2093].forEach((f,i)=>tone(f,f,.2,.1,'triangle',i*.06))}
  if(!sfx('pop',.9)){hiss(5200,1400,.13,.5);tone(rnd(480,620),170,.11,.12,'triangle')}
  if(K.glow){
    specials++;flash=.45;flashCol=K.glow;
    if(a.kind==='lion'){dbl=DOUBLE;say(W/2,H*.3,'النقاط مضاعفة!','#ffc93c',38);[523,659,784,1047].forEach((f,i)=>tone(f,f,.18,.12,'square',i*.07))}
    if(a.kind==='lioness'){slow=SLOW;say(W/2,H*.37,'تجمّد!','#7fe4ff',38);[1568,1175,880].forEach((f,i)=>tone(f,f*.97,.35,.1,'sine',i*.09))}
    if(a.kind==='rabbit'){say(W/2,H*.44,'موجة زهور!','#d68bff',38);for(let i=0;i<14;i++)queue.push({in:.1+i*.06,kind:deal()});tone(200,900,.5,.12,'sawtooth')}
  }
}
function endChain(){chain=0;chainT=0;comboM=1}
function superSlash(){
  if(state!=='play'||energy<NEED)return;
  energy=0;meter();flash=.8;flashCol='#fff';shake=.35;
  for(let i=0;i<7;i++){const y=H*rnd(.1,.9),d=rnd(-.3,.3)*H;slashes.push({y1:y+d,y2:y-d,life:1+i*.08})}
  say(W/2,H*.4,'الضربة الخارقة!','#fff',46);hiss(500,6000,.45,.8);tone(120,1800,.45,.2,'sawtooth');
  for(const a of animals.splice(0)){
    if(a.y>H+a.r)continue;
    if(a.kind==='bomb'||a.kind==='monkey'){rings.push({x:a.x,y:a.y,r:a.r*3,col:'#fff',life:1});continue}
    slice(a,rnd(-.6,.6),true);
  }
}
function swipe(x,y){
  const dx=x-px,dy=y-py,L=Math.hypot(dx,dy);
  if(L<3)return;
  const now=performance.now();
  trail.push({x1:px,y1:py,x2:x,y2:y,at:now});
  if(L>R*.7&&now-lastSwoosh>220){sfx('swoosh',.6)||hiss(900,3200,.16,.16);lastSwoosh=now}
  const ang=Math.atan2(dy,dx);
  const hit=[];
  for(const a of animals){
    if(a.pop>0)continue;
    const u=Math.max(0,Math.min(1,((a.x-px)*dx+(a.y-py)*dy)/(L*L)));
    if(Math.hypot(a.x-px-dx*u,a.y-py-dy*u)<a.r*1.15)hit.push([u,a]);
  }
  hit.sort((p,q)=>p[0]-q[0]);
  px=x;py=y;
  for(const[,a]of hit){const i=animals.indexOf(a);if(i<0||state!=='play')continue;animals.splice(i,1);slice(a,ang)}
}
const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!e.isPrimary)return;e.preventDefault();down=true;[px,py]=pos(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(down&&e.isPrimary&&state==='play')swipe(...pos(e))});
const up=e=>{if(!e.isPrimary)return;down=false};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- التحديث والرسم ---------- */
function update(dt){
  t+=dt;
  const left=Math.max(0,settings().time-t),sec=Math.ceil(left);
  if(sec!==lastSec){lastSec=sec;$('time').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
    $('timeBox').classList.toggle('hot',sec<=15);if(sec<=15&&sec>0)tone(sec<=5?1200:850,sec<=5?1200:850,.07,.12,'square');
    }
  const st=level?1:t<22?1:t<45?2:t<68?3:4;
  if(st!==stage){stage=st;say(W/2,H*.25,st===4?'المرحلة الأخيرة!':'المرحلة '+st+' — أسرع!',st===4?'#ff5a4f':'#7fe4ff',36);tone(400,1200,.3,.12,'square')}
  dbl=Math.max(0,dbl-dt);slow=Math.max(0,slow-dt);
  ts+=((slow>0?.32:1)-ts)*Math.min(1,dt*8);
  const sdt=dt*ts;
  spawner(sdt);
  for(let i=queue.length-1;i>=0;i--){const q=queue[i];q.in-=dt;if(q.in<=0){launch(q.kind,q.side);queue.splice(i,1)}}
  for(let i=animals.length-1;i>=0;i--){const a=animals[i];
    a.age+=sdt;
    if(a.pop>0){a.pop-=sdt;continue}
    if(a.wave)a.x+=Math.cos(a.age*5+a.ph)*a.wave*sdt;
    if(a.gold&&Math.random()<dt*25)bits.push({x:a.x+rnd(-a.r,a.r),y:a.y+rnd(-a.r,a.r),vx:0,vy:0,r:rnd(2,5),col:'#ffe76a',life:.45,star:true});
    if(a.kind==='bomb'&&Math.random()<dt*30)bits.push({x:a.x+a.r*.75,y:a.y-a.r*.9,vx:rnd(-2,2)*R,vy:rnd(-3,0)*R,r:rnd(2,4),col:'#ffd23d',life:.3});
    a.vy+=a.g*sdt;a.x+=a.vx*sdt;a.y+=a.vy*sdt;a.rot=Math.sin(a.age*2.4+a.ph)*.22*KINDS[a.kind].spin;
    if(a.vy>0&&a.y>H+a.r*2||a.age>1&&(a.x<-a.r*3||a.x>W+a.r*3))animals.splice(i,1)}
  if(chain&&(chainT-=dt)<=0)endChain();
  $('p2').hidden=!dbl;$('ps').hidden=!slow;
  $('p2').firstElementChild.style.transform=`scaleX(${dbl/DOUBLE})`;
  $('ps').firstElementChild.style.transform=`scaleX(${slow/SLOW})`;
  if(level){
    showGoal();
    if(state==='play'&&progress()>=level.goal[1]){won=true;state='over';overT=1;down=false;say(W/2,H*.4,'أحسنت!','#ffe14d',54);[659,784,1047].forEach((f,i)=>tone(f,f,.25,.14,'triangle',i*.1))}
  }
  if(left<=0&&state==='play')finish();
}
