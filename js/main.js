let last=performance.now();
function frame(now){
  try{
    const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
    if(state==='play')update(dt);
    else if(state==='over'&&(overT-=dt)<=0)finish();
    if(state!=='pause')effects(dt);
    draw();
  }catch(e){console.error(e);window.__err&&__err(e)}
  requestAnimationFrame(frame);
}
new ResizeObserver(resize).observe(cv);
resize();requestAnimationFrame(frame);
