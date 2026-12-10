/* كل الشخصيات: اللون، النقاط، الحجم، السرعة. عدّل هنا لتغيير توازن اللعبة */
const KINDS={
  panda:{col:'#e9dcff',rim:'#7a5cff',pts:20,size:1,spin:1,sp:1},
  cat:{col:'#ffb35c',rim:'#c58bff',pts:20,size:1,spin:1.2,sp:1.1},
  dog:{col:'#ffb52e',rim:'#ffae2b',pts:20,size:1,spin:1,sp:1.05},
  husky:{col:'#aab4d8',rim:'#6f8cff',pts:20,size:1,spin:1,sp:1.12},
  elephant:{col:'#6f8cff',rim:'#3aa8ff',pts:20,size:1.08,spin:0.5,sp:0.86},
  penguin:{col:'#9db4ff',rim:'#4d7bff',pts:30,size:1,spin:1.4,sp:1.2},
  frog:{col:'#8be33a',rim:'#ffe14d',pts:30,size:1,spin:1.4,sp:1.15},
  duck:{col:'#ffe23d',rim:'#ffe14d',pts:20,size:0.96,spin:1.6,sp:1.08},
  cow:{col:'#ffd0dc',rim:'#ff9de0',pts:20,size:1.05,spin:0.7,sp:0.9},
  unicorn:{col:'#ffb3ec',rim:'#ff8ad0',pts:30,size:1.05,spin:0.8,sp:1.14},
  shark:{col:'#4d8dff',rim:'#4dc3ff',pts:30,size:1.12,spin:1,sp:1.18},
  octopus:{col:'#e25cff',rim:'#e25cff',pts:20,size:1.05,spin:1.3,sp:0.95},
  fox:{col:'#ff8a2b',rim:'#ff9a3c',pts:20,size:1,spin:1.2,sp:1.16},
  sheep:{col:'#fff0d8',rim:'#ffd9a0',pts:20,size:1.04,spin:0.7,sp:0.9},
  koala:{col:'#b9b4d8',rim:'#a98cff',pts:20,size:1.12,spin:0.8,sp:0.92},
  king:{col:'#ffd23d',rim:'#ffd23d',pts:40,size:1.05,spin:1,sp:1.2},
  dino:{col:'#7ee04a',rim:'#9dff5a',pts:30,size:1.12,spin:0.8,sp:1},
  lion:{col:'#ffc93c',rim:'#ff9a1f',pts:50,size:1.18,spin:.5,sp:.92,glow:'#ffc93c',tag:'\u200e2x'},
  lioness:{col:'#7fe4ff',rim:'#7fe4ff',pts:50,size:1.1,spin:.5,sp:.92,glow:'#7fe4ff',tag:'بطء'},
  rabbit:{col:'#d68bff',rim:'#e08bff',pts:50,size:1.04,spin:.8,sp:.95,glow:'#d68bff',tag:'موجة'},
  monkey:{col:'#8a4a2c',rim:'#ff5a1f',pts:-200,size:1.2,spin:.7,sp:.9,bomb:true}
};
KINDS.bomb={col:'#ff6a1f',rim:'#ff2f4f',pts:0,size:1.1,spin:.5,sp:.95,bomb:true};
const NORMAL=['panda','cat','dog','husky','elephant','penguin','frog','duck','cow','unicorn','shark','octopus','fox','sheep','koala','king','dino'];
