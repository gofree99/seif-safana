/* ---------- الصوت ---------- */
let ac,noise,muted=false;
function audio(){
  if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();noise=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){}}
  if(ac&&ac.state==='suspended')ac.resume();
  loadSfx();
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

/* ---------- ملفات الصوت (wav) ---------- */
const SFX_FILES={
  music:'assets/sfx/music_loop.wav',laugh:'assets/sfx/monkey_laugh.wav',sting:'assets/sfx/monkey_sting.wav',
  swoosh:'assets/sfx/swoosh.wav',pop:'assets/sfx/slice_pop.wav',combo:'assets/sfx/combo_chime.wav',
  bombwarn:'assets/sfx/bomb_warning.wav',down:'assets/sfx/score_down.wav'
};
const sfxBuf={},sfxLast={};
let sfxLoading=false,musicSrc=null,musicGain=null,musicWanted=false,musicDuckLevel=1;
const MUSIC_VOL=.45;
function loadSfx(){
  if(!ac||sfxLoading)return;sfxLoading=true;
  for(const k in SFX_FILES)
    fetch(SFX_FILES[k]).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>ac.decodeAudioData(b,ok,no)))
      .then(buf=>{sfxBuf[k]=buf;if(k==='music'&&musicWanted)startMusic()}).catch(()=>{});
}
/* يرجع true إذا تم تشغيل الملف، وإلا false (فنستعمل الصوت المولَّد القديم) */
function sfx(name,vol=1,delay=0){
  if(!ac||muted)return !!sfxBuf[name];
  const b=sfxBuf[name];if(!b)return false;
  const now=performance.now();if(now-(sfxLast[name]||0)<45)return true;sfxLast[name]=now;
  const s=ac.createBufferSource(),v=ac.createGain();s.buffer=b;v.gain.value=vol;
  s.connect(v).connect(ac.destination);s.start(ac.currentTime+delay);return true;
}
function musicLevel(){return muted?0:MUSIC_VOL*musicDuckLevel}
function startMusic(){
  musicWanted=true;
  if(!ac||musicSrc||!sfxBuf.music)return;
  musicGain=ac.createGain();musicGain.gain.setValueAtTime(0,ac.currentTime);
  musicGain.gain.linearRampToValueAtTime(musicLevel(),ac.currentTime+.6);
  musicSrc=ac.createBufferSource();musicSrc.buffer=sfxBuf.music;musicSrc.loop=true;
  musicSrc.connect(musicGain).connect(ac.destination);musicSrc.start();
}
function stopMusic(){
  musicWanted=false;if(!musicSrc)return;
  const s=musicSrc,gn=musicGain;musicSrc=musicGain=null;
  gn.gain.cancelScheduledValues(ac.currentTime);gn.gain.setValueAtTime(gn.gain.value,ac.currentTime);
  gn.gain.linearRampToValueAtTime(0,ac.currentTime+.4);try{s.stop(ac.currentTime+.45)}catch(e){}
}
function duckMusic(level){
  musicDuckLevel=level;
  if(musicGain){musicGain.gain.cancelScheduledValues(ac.currentTime);musicGain.gain.setTargetAtTime(musicLevel(),ac.currentTime,.12)}
}
function applyMute(){duckMusic(musicDuckLevel)}
