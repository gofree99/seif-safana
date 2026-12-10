/* حفظ التقدم في المتصفح. في المرحلة الثالثة نستبدل هذا الملف بـ Supabase دون تغيير باقي اللعبة */
const store={
  get(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch(e){return fallback}},
  set(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch(e){}}
};
