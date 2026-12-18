'use strict';
const $ = id => document.getElementById(id);
const looks = [
  ['japanese-airy','Coastal air','海风'],
  ['neon-night-walk','Neon walk','霓虹夜行'],
  ['hk-retro','Hong Kong retro','港风复古'],
  ['mono-chic','Monochrome','黑白'],
  ['seaside-breeze','Blue hour','海边蓝调'],
  ['warm-film','Warm film','暖调胶片']
];
const colors = [
  ['#ff9156','Apricot','杏橙'],['#ff507b','Rose','玫红'],['#ae85ff','Lavender','薰衣草紫'],
  ['#56aaff','Sky','天蓝'],['#72f1d0','Mint','薄荷绿'],['#fff5e6','White','暖白']
];
const styles = [['Anime','动漫'],['Manga','漫画'],['Chibi','Q 版'],['Watercolor','水彩'],['Clay','黏土'],['Pixel','像素']];
let zh = navigator.language.startsWith('zh'), slide = 0, tint = 0, style = 0;
const copy = [...document.querySelectorAll('[data-zh]')].map(el=>[el,el.textContent]);
function gallery(offset=0) {
  slide=(slide+offset+looks.length)%looks.length;
  const photo = n => 'images/'+looks[(slide+n+looks.length)%looks.length][0]+'.jpg';
  document.querySelector('.left').src=photo(-1);
  document.querySelector('.right').src=photo(1);
  $('heroPhoto').src=photo(0);
  $('heroPhoto').alt=looks[slide][zh?2:1];
  $('look').textContent='0'+(slide+1)+' / 06　'+$('heroPhoto').alt;
}
$('prev').onclick=()=>gallery(-1);
$('next').onclick=()=>gallery(1);
const stage=$('stage');
let x=32,y=33;
function position(a,b) {
  x=Math.min(95,Math.max(5,a));
  y=Math.min(95,Math.max(5,b));
  stage.style.setProperty('--x',x+'%');
  stage.style.setProperty('--y',y+'%');
}
function move(e) {
  const box=stage.getBoundingClientRect();
  position(100*(e.clientX-box.left)/box.width,100*(e.clientY-box.top)/box.height);
}
stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);move(e)};
stage.onpointermove=e=>{if(stage.hasPointerCapture(e.pointerId))move(e)};
$('pin').onkeydown=e=>{
  const delta={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]}[e.key];
  if(delta){e.preventDefault();position(x+delta[0],y+delta[1])}
};
function select(id,n) {
  [...$(id).children].forEach((el,i)=>el.setAttribute('aria-pressed',String(i===n)));
}
function color(n) {
  tint=n;
  stage.style.setProperty('--tint',colors[n][0]);
  select('palette',n);
}
$('strength').oninput=()=>stage.style.setProperty('--power',$('strength').value/100);
$('reset').onclick=()=>{position(32,33);color(0);$('strength').value=78;$('strength').oninput()};
function avatar(n) {
  style=n;
  $('avatar').src='images/'+styles[n][0]+'.jpg';
  $('avatar').alt=zh?styles[n][1]+'头像示例':styles[n][0]+' avatar example';
  select('styles',n);
}
function language() {
  document.documentElement.lang=zh?'zh-Hans':'en';
  $('language').textContent=zh?'EN':'中文';
  $('language').lang=zh?'en':'zh-Hans';
  copy.forEach(([el,en])=>el.textContent=zh?el.dataset.zh:en);
  $('prev').ariaLabel=zh?'上一个模板':'Previous template';
  $('next').ariaLabel=zh?'下一个模板':'Next template';
  $('pin').ariaLabel=zh?'用方向键移动光源':'Move the light with the arrow keys';
  $('palette').ariaLabel=zh?'灯光颜色':'Light color';
  $('palette').replaceChildren(...colors.map(([hex,en,cn],i)=>{
    const el=document.createElement('button');
    el.style.background=hex;el.ariaLabel=el.title=zh?cn:en;el.onclick=()=>color(i);return el;
  }));
  $('styles').replaceChildren(...styles.map(([en,cn],i)=>{
    const el=document.createElement('button');
    el.textContent=zh?cn:en;el.onclick=()=>avatar(i);return el;
  }));
  color(tint);avatar(style);gallery();
}
$('language').onclick=()=>{zh=!zh;language()};
language();
