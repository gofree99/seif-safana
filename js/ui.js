/* ---------- الشاشات ---------- */
const SCREENS=['startScreen','levelScreen','pauseScreen','endScreen'];
function show(id){for(const s of SCREENS)$(s).hidden=s!==id}
const progress=()=>({score,cut,combo:bestCombo,gold:golds})[level.goal[0]];
function showGoal(){$('goal').textContent=`المرحلة ${level.id}: ${goalText(level.goal)} (${Math.min(progress(),level.goal[1])}/${level.goal[1]})`}
const unlocked=l=>l.id===1||stars[l.id-1]>0;

function start(lv=null){
  audio();lockLandscape();startMusic();duckMusic(1);level=lv;state='play';won=false;golds=0;
  animals=[];halves=[];bits=[];texts=[];trail=[];queue=[];slashes=[];rings=[];bag=[];
  t=score=cut=bestCombo=specials=dbl=slow=chain=flash=lastSec=energy=shake=0;
  lives=3;stage=1;comboM=1;ts=1;down=false;
  const c=settings();
  spawnIn=.4;specialIn=level?6:9;bombIn=Math.min(6,c.bomb);evilIn=level?c.evil*.8:13;goldIn=level?c.gold*.8:14;
  hearts();meter();addScore(0);show(null);$('hud').hidden=false;$('super').hidden=false;
  $('goal').hidden=!level;
  if(level){showGoal();say(W/2,H*.35,goalText(level.goal),'#ffe14d',30)}
}
function finish(){
  stopMusic();endChain();state='end';down=false;slashes=[];rings=[];
  const success=!!level&&won&&lives>0,next=level&&LEVELS[level.id];
  let line;
  if(level){
    if(success){stars[level.id]=Math.max(stars[level.id]||0,lives);store.set('safariStars',stars)}
    line=success?'★'.repeat(lives)+'☆'.repeat(3-lives):goalText(level.goal);
  }else{
    const record=score>best;if(record){best=score;store.set('safariBest',best)}
    line=record?'رقم قياسي جديد!':'أفضل نتيجة لك: '+best;
  }
  $('endTitle').textContent=success?'نجحت!':!lives?'انتهت أرواحك':level?'لم تكمل الهدف':'انتهى الوقت';
  $('final').textContent=score;$('bestLine').textContent=line;
  $('fCut').textContent=cut;$('fCombo').textContent=bestCombo;$('fSpec').textContent=specials;
  $('nextLevel').hidden=!(success&&next);
  $('again').textContent=level?'أعد المرحلة':'جولة جديدة';
  animals=[];queue=[];texts=[];dbl=slow=flash=shake=0;$('hud').hidden=true;$('super').hidden=true;show('endScreen');
  [523,659,784].forEach((f,i)=>tone(f,f,.3,.12,'triangle',i*.14));
}
function openLevels(){
  stopMusic();state='menu';animals=[];halves=[];bits=[];texts=[];queue=[];slashes=[];rings=[];dbl=slow=flash=shake=0;$('hud').hidden=true;$('super').hidden=true;
  $('levelList').replaceChildren(...LEVELS.map(l=>{
    const b=document.createElement('button'),n=stars[l.id]||0;b.className='level';b.disabled=!unlocked(l);
    b.innerHTML=`<b>${unlocked(l)?l.id:'🔒'}</b><span>${goalText(l.goal)}</span><em>${'★'.repeat(n)}${'☆'.repeat(3-n)}</em>`;
    b.onclick=()=>start(l);return b;
  }));
  show('levelScreen');
  const cur=[...$('levelList').children].find((b,i)=>!b.disabled&&!(stars[i+1]>0));
  if(cur)cur.scrollIntoView({block:'center'});
}
function pause(){if(state!=='play')return;duckMusic(.15);endChain();down=false;state='pause';show('pauseScreen')}

$('start').disabled=$('levels').disabled=true;
ready.then(()=>$('levels').disabled=false);
$('start').onclick=()=>start();
$('levels').onclick=openLevels;
$('restart').onclick=$('again').onclick=()=>start(level);
$('nextLevel').onclick=()=>start(LEVELS[level.id]);
$('quit').onclick=$('menuBtn').onclick=()=>level?openLevels():(stopMusic(),state='menu',$('hud').hidden=$('super').hidden=true,animals=[],show('startScreen'));
$('back').onclick=()=>show('startScreen');
$('resume').onclick=()=>{audio();duckMusic(1);state='play';show(null)};
$('pause').onclick=pause;
$('super').onclick=superSlash;
$('mute').onclick=e=>{muted=!muted;applyMute();e.currentTarget.classList.toggle('off',muted)};
addEventListener('keydown',e=>{if(e.key==='Escape')pause();if(e.code==='Space'&&state==='play'){e.preventDefault();superSlash()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});

/* الوضع الأفقي: نحاول القفل (يعمل على أندرويد فقط)، وإلا نوقف اللعبة عند التدوير العمودي */
function lockLandscape(){try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}
{const mq=matchMedia('(orientation:portrait) and (pointer:coarse)'),on=e=>{if(e.matches)pause()};mq.addEventListener?mq.addEventListener('change',on):mq.addListener&&mq.addListener(on)}

/* زر ملء الشاشة (يخفى إذا لم يدعمه المتصفح، مثل iPhone) */
{const b=$('fs'),de=document.documentElement,req=de.requestFullscreen||de.webkitRequestFullscreen;
 if(!req)b.hidden=true;
 b.onclick=()=>{const on=document.fullscreenElement||document.webkitFullscreenElement;
  if(on)(document.exitFullscreen||document.webkitExitFullscreen).call(document);
  else Promise.resolve(req.call(de)).then(lockLandscape).catch(()=>{})}}
