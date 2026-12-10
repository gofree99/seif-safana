/* كل الشخصيات: اللون، النقاط، الحجم، السرعة. عدّل هنا لتغيير توازن اللعبة */
const KINDS={
  /* الزهور القابلة للقطع (الصور في assets/flowers/) */
  bird:{dir:'flowers',col:'#ff8a2b',rim:'#ff9a3c',pts:40,size:1.08,spin:1.1,sp:1.12},
  protea:{dir:'flowers',col:'#ff5a7a',rim:'#ff4f8b',pts:30,size:1.08,spin:.8,sp:1},
  daffodil:{dir:'flowers',col:'#ffe23d',rim:'#ffd23d',pts:20,size:1,spin:1.3,sp:1.1},
  iris:{dir:'flowers',col:'#7a5cff',rim:'#7a5cff',pts:30,size:1.04,spin:1,sp:1.05},
  calla:{dir:'flowers',col:'#fff0b8',rim:'#ffe08a',pts:30,size:1.04,spin:.8,sp:.95},
  lily:{dir:'flowers',col:'#ff5a7a',rim:'#ff6a8f',pts:20,size:1.06,spin:1.2,sp:1.1},
  daisy:{dir:'flowers',col:'#ffffff',rim:'#ffe14d',pts:20,size:1,spin:1.5,sp:1.15},
  hydrangea:{dir:'flowers',col:'#6fa8ff',rim:'#4d8dff',pts:20,size:1.08,spin:.6,sp:.9},
  tulip:{dir:'flowers',col:'#a02fd0',rim:'#a24dff',pts:20,size:1.02,spin:.9,sp:1},
  fuchsia:{dir:'flowers',col:'#ff3fa8',rim:'#c58bff',pts:30,size:1.04,spin:1,sp:1.08},
  morning:{dir:'flowers',col:'#3a8dff',rim:'#4dc3ff',pts:20,size:1.04,spin:1.1,sp:1.05},
  lotus:{dir:'flowers',col:'#ff8ad0',rim:'#ff8ad0',pts:30,size:1.06,spin:.9,sp:1},
  pansy:{dir:'flowers',col:'#a24dff',rim:'#ffe14d',pts:20,size:1,spin:1.2,sp:1.1},
  thistle:{dir:'flowers',col:'#c35cff',rim:'#8be33a',pts:20,size:1.04,spin:.9,sp:1.05},
  lavender:{dir:'flowers',col:'#9a7cff',rim:'#b79cff',pts:20,size:1.1,spin:1.4,sp:1.12},
  rose:{dir:'flowers',col:'#ff2f4f',rim:'#ff2f4f',pts:30,size:1.06,spin:.8,sp:1},
  marigold:{dir:'flowers',col:'#ff9a1f',rim:'#ffb03a',pts:20,size:1.04,spin:.9,sp:1},
  /* الزهور الخاصة: المفاتيح lion/lioness/rabbit قديمة لكن الصور زهور (عباد الشمس، زهرة الذرة الزرقاء ice_flower، أوركيد بنفسجي) */
  lion:{dir:'flowers',col:'#ffc93c',rim:'#ff9a1f',pts:50,size:1.18,spin:.5,sp:.92,glow:'#ffc93c',tag:'\u200e2x'},
  lioness:{dir:'flowers',file:'ice_flower',col:'#7fe4ff',rim:'#7fe4ff',pts:50,size:1.1,spin:.5,sp:.92,glow:'#7fe4ff',tag:'بطء'},
  rabbit:{dir:'flowers',col:'#d68bff',rim:'#e08bff',pts:50,size:1.04,spin:.8,sp:.95,glow:'#d68bff',tag:'موجة'},
  monkey:{col:'#ff2fa0',rim:'#ff2fa0',pts:-200,size:1.2,spin:.7,sp:.9,bomb:true}
};
KINDS.bomb={col:'#ff6a1f',rim:'#ff2f4f',pts:0,size:1.1,spin:.5,sp:.95,bomb:true};
const NORMAL=['bird','protea','daffodil','iris','calla','lily','daisy','hydrangea','tulip','fuchsia','morning','lotus','pansy','thistle','lavender','rose','marigold'];
