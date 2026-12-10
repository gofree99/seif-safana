/* المراحل. الهدف: score نقاط، cut حيوانات، combo أطول كومبو، gold حيوانات ذهبية
   time مدة المرحلة، speed السرعة، gap ثوانٍ بين الدفعات، count عدد الحيوانات في الدفعة
   bomb / evil / gold: كل كم ثانية تظهر (0 = لا تظهر) */
const L=(time,goal,speed,gap,count,bomb,evil,gold,specials)=>({time,goal,speed,gap,count,bomb,evil,gold,specials});
const LEVELS=[
  L(45,['score',300], .9, 1.3, [1,1], 0, 0, 0, []),
  L(45,['cut',30],    .95,1.2, [1,2], 0, 0, 0, ['lion']),
  L(50,['score',900], 1,  1.2, [1,2], 11,0, 0, ['lion']),
  L(50,['combo',4],   1,  1.2, [2,3], 12,0, 0, ['rabbit','lion']),
  L(60,['score',1500],1.07,1.1,[1,3], 9, 15,0, ['lion','lioness']),
  L(60,['cut',60],    1.1, 1,  [2,3], 8, 0, 0, ['lion','lioness','rabbit']),
  L(60,['gold',3],    1.12,1.1,[1,2], 9, 13,7, ['lioness']),
  L(60,['score',3000],1.19,.95,[2,3], 6, 12,14,['lion','lioness','rabbit']),
  L(60,['combo',8],   1.2, .95,[2,4], 7, 11,0, ['rabbit','lioness']),
  L(75,['score',4500],1.32,.8, [2,4], 4.5,9,12,['lion','lioness','rabbit'])
].map((l,i)=>({...l,id:i+1}));
const goalText=([k,n])=>k==='score'?`اجمع ${n} نقطة`:k==='cut'?`اقطع ${n} حيواناً`:k==='combo'?`حقق كومبو ${n}`:`اقطع ${n} حيوانات ذهبية`;
