/* المراحل. الهدف: score نقاط، cut زهور، combo أطول كومبو، gold زهور ذهبية
   time مدة المرحلة، speed السرعة، gap ثوانٍ بين الدفعات، count عدد الزهور في الدفعة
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
  L(75,['score',4500],1.32,.8, [2,4], 4.5,9,12,['lion','lioness','rabbit']),
  /* ---- المراحل 11 إلى 30: تتصاعد الصعوبة تدريجياً ---- */
  L(60,['cut',80],     1.15,.95,[2,3],7,  12,0, ['lion','lioness','rabbit']),
  L(60,['gold',4],     1.18,1,  [2,3],8,  12,6, ['lioness','rabbit']),
  L(65,['score',3500], 1.2, .9, [2,3],6,  10,12,['lion','lioness','rabbit']),
  L(60,['combo',10],   1.22,.9, [2,4],7,  11,0, ['rabbit','lion']),
  L(70,['cut',100],    1.25,.85,[2,4],5.5,10,14,['lion','lioness','rabbit']),
  L(65,['gold',5],     1.25,.9, [2,3],6,  10,6, ['lion','rabbit']),
  L(70,['score',5500], 1.28,.85,[2,4],5,  9, 10,['lion','lioness','rabbit']),
  L(60,['combo',12],   1.3, .85,[3,4],6,  10,0, ['rabbit','lioness','lion']),
  L(75,['cut',130],    1.32,.8, [2,4],4.5,9, 12,['lion','lioness','rabbit']),
  L(75,['score',6500], 1.35,.8, [3,4],4.2,8.5,10,['lion','lioness','rabbit']),
  L(70,['gold',6],     1.35,.8, [2,4],5,  9, 5, ['lion','rabbit']),
  L(65,['combo',14],   1.38,.78,[3,4],5,  9, 0, ['rabbit','lioness','lion']),
  L(80,['cut',160],    1.4, .75,[3,4],4.2,8.5,11,['lion','lioness','rabbit']),
  L(80,['score',7500], 1.42,.75,[3,5],4,  8, 10,['lion','lioness','rabbit']),
  L(75,['gold',7],     1.42,.75,[3,4],4.5,8, 5, ['lion','rabbit','lioness']),
  L(70,['combo',16],   1.45,.72,[3,5],4.5,8, 0, ['rabbit','lioness','lion']),
  L(85,['cut',190],    1.47,.7, [3,5],4,  7.5,10,['lion','lioness','rabbit']),
  L(85,['score',9000], 1.5, .68,[3,5],3.8,7.5,9, ['lion','lioness','rabbit']),
  L(80,['gold',8],     1.5, .68,[3,5],4,  7.5,4.5,['lion','rabbit','lioness']),
  L(90,['score',11000],1.52,.65,[3,5],3.6,7,  8, ['lion','lioness','rabbit'])
].map((l,i)=>({...l,id:i+1}));
const goalText=([k,n])=>k==='score'?`اجمع ${n} نقطة`:k==='cut'?`اقطع ${n} زهرة`:k==='combo'?`حقق كومبو ${n}`:`اقطع ${n} زهرات ذهبية`;
