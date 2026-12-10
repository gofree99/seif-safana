const $=id=>document.getElementById(id);
const cv=$('game'),g=cv.getContext('2d');
const DOUBLE=8,SLOW=6,TAU=Math.PI*2;
const INK='#2a1840';
let W=0,H=0,R=40,DPR=1,bg;
const rnd=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.random()*a.length|0];
