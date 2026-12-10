/* ---------- الشخصيات ---------- */
const S=240;
const asset=(k,file)=>(window.ART&&ART[k])||file;
const load=src=>{const i=new Image();i.src=src;return i.decode().then(()=>i)};
/* إذا نقصت صورة لا تتعطل اللعبة: نرسم دائرة بديلة ونسجل اسم الملف الناقص */
const MISSING=[];
async function loadKind(k){
  const src=asset(k,`assets/${KINDS[k].dir||'animals'}/${k}.png`);
  try{return await load(src)}catch(e){
    MISSING.push(src);console.warn('صورة ناقصة:',src);
    const c=document.createElement('canvas');c.width=c.height=200;const x=c.getContext('2d');
    x.fillStyle=KINDS[k].col;x.beginPath();x.arc(100,100,90,0,TAU);x.fill();
    x.fillStyle=INK;x.font='bold 30px sans-serif';x.textAlign='center';x.fillText(k,100,110);return c;
  }
}
function sticker(draw,rim){
  const c=document.createElement('canvas');c.width=c.height=S;
  const x=c.getContext('2d');x.shadowColor=rim;x.shadowBlur=16;draw(x);x.shadowBlur=6;draw(x);return c;
}
const IMG={},GOLD={};let backdrop=null;
const ready=Promise.all(Object.keys(KINDS).map(async k=>{
  const src=await loadKind(k),m=200/Math.max(src.width,src.height),w=src.width*m,h=src.height*m;
  IMG[k]=sticker(x=>x.drawImage(src,(S-w)/2,(S-h)/2,w,h),KINDS[k].rim);
})).then(()=>{
  for(const k of NORMAL){const c=sticker(x=>x.drawImage(IMG[k],0,0),'#ffe14d'),x=c.getContext('2d');
    const mask=document.createElement('canvas');mask.width=mask.height=S;mask.getContext('2d').drawImage(c,0,0);
    x.shadowBlur=0;x.globalCompositeOperation='color';x.fillStyle='#ffbf00';x.fillRect(0,0,S,S);
    x.globalCompositeOperation='screen';
    const f=x.createLinearGradient(40,40,200,200);[[0,'#554400'],[.42,'#221800'],[.52,'#bba860'],[.62,'#221800'],[1,'#332000']].forEach(s=>f.addColorStop(...s));
    x.fillStyle=f;x.fillRect(0,0,S,S);
    x.globalCompositeOperation='destination-in';x.drawImage(mask,0,0);GOLD[k]=c}
  IMG.gold=GOLD.rose;
}).then(()=>load(asset('bg','assets/bg.jpg')).catch(()=>{MISSING.push('assets/bg.jpg');return null})).then(i=>{
  backdrop=i;if(W)paintBg();
  try{document.querySelectorAll('li canvas').forEach(c=>{c.width=c.height=S;c.getContext('2d').drawImage(IMG[c.dataset.k],0,0)})}catch(e){console.warn(e)}
  if(MISSING.length){const p=document.createElement('p');p.dir='ltr';p.style.cssText='color:#ff6a7a;font-size:13px;word-break:break-all';
    p.textContent='Missing files: '+MISSING.join(' , ');document.querySelector('#startScreen .card').prepend(p)}
  $('start').disabled=false;
});

/* ---------- الخلفية ---------- */
function paintBg(){
  bg=document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;
  const x=bg.getContext('2d');x.fillStyle='#1a0b6a';x.fillRect(0,0,bg.width,bg.height);
  if(!backdrop)return;
  const k=Math.max(bg.width/backdrop.width,bg.height/backdrop.height),w=backdrop.width*k,h=backdrop.height*k;
  x.drawImage(backdrop,(bg.width-w)/2,bg.height-h,w,h);
}
function resize(){
  const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
  const k=W?[w/W,h/H]:null;
  W=w;H=h;DPR=Math.min(devicePixelRatio||1,2);cv.width=W*DPR;cv.height=H*DPR;
  R=Math.max(24,Math.min(42,Math.min(W,H*.6)*.07));
  if(k)for(const a of animals){a.x*=k[0];a.y*=k[1]}
  paintBg();
}
