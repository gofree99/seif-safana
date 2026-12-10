function effects(dt){
  const grav=H*.9;
  for(const h of halves){h.vy+=grav*dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.rot+=h.vr*dt;h.life-=dt}
  for(const b of bits){b.vy+=grav*.8*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=1-dt*1.5;b.life-=dt}
  for(const s of texts){s.y-=36*dt;s.life-=dt*.85}
  halves=halves.filter(h=>h.life>0);bits=bits.filter(b=>b.life>0);texts=texts.filter(s=>s.life>0);
  flash=Math.max(0,flash-dt*1.6);
  for(const r of rings)r.life-=dt*2.6;rings=rings.filter(r=>r.life>0);
  for(const s of slashes)s.life-=dt*2.4;slashes=slashes.filter(s=>s.life>0);shake=Math.max(0,shake-dt);
}
function draw(){
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);const jit=shake&&!matchMedia('(prefers-reduced-motion:reduce)').matches?shake*16:0;
  g.setTransform(DPR,0,0,DPR,rnd(-jit,jit),rnd(-jit,jit));
  const now=performance.now(),K_=Math.max(.55,Math.min(1.25,H/720));
  for(const a of animals){
    const K=KINDS[a.kind],d=a.r*3;
    g.save();g.translate(a.x,a.y);
    if(a.pop>0){const s=1-a.pop/.6;g.scale(.3+.7*s,.3+.7*s);g.globalAlpha=.4+.6*s}
    if(K.bomb){g.strokeStyle='#ff2f4f';g.lineWidth=3;g.globalAlpha=.6+.4*Math.sin(now/90);g.beginPath();g.arc(0,0,a.r*1.4,0,TAU);g.stroke();g.globalAlpha=1}
    if(a.gold){const pr=a.r*2,gr=g.createRadialGradient(0,0,a.r*.6,0,0,pr);gr.addColorStop(0,'rgba(255,225,77,.9)');gr.addColorStop(1,'rgba(255,225,77,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,pr,0,TAU);g.fill()}
    if(K.glow){
      const pr=a.r*(1.75+Math.sin(now/130)*.12),gr=g.createRadialGradient(0,0,a.r*.8,0,0,pr);
      gr.addColorStop(0,K.glow);gr.addColorStop(1,K.glow+'00');g.fillStyle=gr;g.beginPath();g.arc(0,0,pr,0,TAU);g.fill();
      g.strokeStyle='#fff';g.lineWidth=3;g.setLineDash([9,10]);g.lineDashOffset=-now/40;g.beginPath();g.arc(0,0,a.r*1.4,0,TAU);g.stroke();g.setLineDash([]);
    }
    g.rotate(a.rot);g.drawImage(a.gold?GOLD[a.kind]:IMG[a.kind],-d/2,-d/2,d,d);g.restore();
    if(K.tag){g.font=`800 ${15*K_}px Cairo,Tahoma`;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
      const w=g.measureText(K.tag).width+18*K_,y=a.y+a.r*1.5;
      g.fillStyle=INK;g.beginPath();g.roundRect?g.roundRect(a.x-w/2,y-12*K_,w,24*K_,12*K_):g.rect(a.x-w/2,y-12*K_,w,24*K_);g.fill();
      g.fillStyle=K.glow;g.fillText(K.tag,a.x,y+1)}
  }
  g.globalCompositeOperation='lighter';
  for(const r of rings){const k=1-r.life,rad=r.r*(.35+k);g.globalAlpha=r.life;
    const gr=g.createRadialGradient(r.x,r.y,0,r.x,r.y,rad*.7);gr.addColorStop(0,'#fff');gr.addColorStop(.35,r.col);gr.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=gr;g.beginPath();g.arc(r.x,r.y,rad*.7,0,TAU);g.fill();
    g.strokeStyle=r.col;g.lineWidth=5*r.life;g.beginPath();g.arc(r.x,r.y,rad,0,TAU);g.stroke()}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
  for(const h of halves){
    const d=h.r*3;
    g.save();g.globalAlpha=Math.min(1,h.life*1.6);g.translate(h.x,h.y);g.rotate(h.rot);
    g.rotate(h.cut);g.beginPath();g.rect(-d,h.side>0?0:-d,d*2,d);g.clip();g.rotate(-h.cut);
    g.drawImage(h.img,-d/2,-d/2,d,d);
    g.rotate(h.cut);g.strokeStyle='#fff6df';g.lineWidth=4;g.beginPath();g.moveTo(-h.r*.85,0);g.lineTo(h.r*.85,0);g.stroke();
    g.restore();
  }
  for(const b of bits){g.globalAlpha=Math.min(1,b.life*2.5)*(b.smoke?.7:1);g.fillStyle=b.col;g.beginPath();
    if(b.rock){for(let i=0;i<5;i++){const a=i*TAU/5+b.life*6;g.lineTo(b.x+Math.cos(a)*b.r*1.3,b.y+Math.sin(a)*b.r*1.3)}}else if(b.star){for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?b.r*.5:b.r*1.5;g.lineTo(b.x+Math.cos(a)*r,b.y+Math.sin(a)*r)}}else g.arc(b.x,b.y,b.r,0,TAU);g.fill()}
  g.globalAlpha=1;
  trail=trail.filter(s=>now-s.at<150);
  g.lineCap='round';
  for(const[col,wd]of[['rgba(127,228,255,.55)',17],['#fff',6]]){g.strokeStyle=col;
    for(const s of trail){g.lineWidth=wd*(1-(now-s.at)/150);g.beginPath();g.moveTo(s.x1,s.y1);g.lineTo(s.x2,s.y2);g.stroke()}}
  for(const s of slashes){const a=Math.min(1,s.life);
    for(const[col,wd]of[['rgba(255,201,60,.6)',26],['#fff',8]]){g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=wd*a;g.beginPath();g.moveTo(-20,s.y1);g.lineTo(W+20,s.y2);g.stroke()}}
  g.globalAlpha=1;
  if(animals.some(a=>a.kind==='monkey')){const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.4,W/2,H/2,Math.hypot(W,H)*.55);
    gr.addColorStop(0,'rgba(255,0,40,0)');gr.addColorStop(1,'rgba(255,0,40,'+(.45+.2*Math.sin(now/110))+')');g.fillStyle=gr;g.fillRect(0,0,W,H)}
  if(slow>0){
    const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.hypot(W,H)*.55);
    gr.addColorStop(0,'rgba(127,228,255,0)');gr.addColorStop(1,'rgba(200,245,255,.7)');
    g.globalAlpha=Math.min(1,slow);g.fillStyle=gr;g.fillRect(0,0,W,H);g.globalAlpha=1;
  }
  if(dbl>0){g.globalAlpha=Math.min(1,dbl);g.strokeStyle='#ffc93c';g.lineWidth=8;g.strokeRect(4,4,W-8,H-8);g.globalAlpha=1}
  if(flash>0){g.globalAlpha=flash*.6;g.fillStyle=flashCol;g.fillRect(0,0,W,H);g.globalAlpha=1}
  g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.lineJoin='round';
  for(const s of texts){g.globalAlpha=Math.min(1,s.life*2);g.font=`800 ${s.size*K_}px Cairo,Tahoma`;
    g.lineWidth=6*K_;g.strokeStyle=s.arrow?'#fff':INK;g.strokeText(s.str,s.x,s.y);g.fillStyle=s.col;g.fillText(s.str,s.x,s.y);
    if(s.arrow){const ax=s.x,ay=s.y-62*K_;g.beginPath();[[-10,-24],[10,-24],[10,2],[22,2],[0,28],[-22,2],[-10,2]].forEach(([i,j])=>g.lineTo(ax+i*K_,ay+j*K_));g.closePath();g.lineWidth=6;g.strokeStyle='#fff';g.stroke();g.fill()}}
  g.globalAlpha=1;
}
