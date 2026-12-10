/* ---------- الصوت ---------- */
let ac,noise,muted=false;
function audio(){
  if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();noise=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){}}
  if(ac&&ac.state==='suspended')ac.resume();
}
function tone(f,to,dur,vol=.15,type='sine',delay=0){
  if(!ac||muted)return;const t=ac.currentTime+delay,o=ac.createOscillator(),v=ac.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+dur);
  v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+dur);
}
function hiss(f,to,dur,vol){
  if(!ac||muted)return;const t=ac.currentTime,s=ac.createBufferSource(),q=ac.createBiquadFilter(),v=ac.createGain();
  s.buffer=noise;q.type='bandpass';q.Q.value=1.4;q.frequency.setValueAtTime(f,t);q.frequency.exponentialRampToValueAtTime(to,t+dur);
  v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(q).connect(v).connect(ac.destination);s.start(t);s.stop(t+dur);
}
