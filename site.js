'use strict';
const $ = id => document.getElementById(id);
const looks = [
  ['japanese-airy','Coastal air','海风','58% 9%'],
  ['neon-night-walk','Neon walk','霓虹夜行','52% 0%'],
  ['hk-retro','Hong Kong retro','港风复古','44% 0%'],
  ['mono-chic','Monochrome','黑白','50% 0%'],
  ['seaside-breeze','Blue hour','海边蓝调','54% 12%'],
  ['warm-film','Warm film','暖调胶片','18% 56%']
];
const colors = [
  ['#ff9156','Apricot','杏橙'],['#ff507b','Rose','玫红'],['#ae85ff','Lavender','薰衣草紫'],
  ['#56aaff','Sky','天蓝'],['#72f1d0','Mint','薄荷绿'],['#fff5e6','White','暖白']
];
const styles = [['Anime','动漫'],['Manga','漫画'],['Chibi','Q 版'],['Watercolor','水彩'],['Clay','黏土'],['Pixel','像素']];
function initialLanguage() {
  const requested = new URLSearchParams(location.search).get('lang');
  if (['en', 'zh'].includes(requested)) return requested;
  try {
    const saved = localStorage.getItem('miso-language');
    if (['en', 'zh'].includes(saved)) return saved;
  } catch { /* Browser storage is optional. */ }
  return navigator.language.startsWith('zh') ? 'zh' : 'en';
}
let zh = initialLanguage() === 'zh', slide = 0, tint = 0, style = 0;
const copy = [...document.querySelectorAll('[data-zh]')].map(el=>[el,el.textContent]);
function gallery(offset=0) {
  if(offset) resetDemo();
  slide=(slide+offset+looks.length)%looks.length;
  const photo = n => 'images/'+looks[(slide+n+looks.length)%looks.length][0]+'.jpg';
  document.querySelector('.left').src=photo(-1);
  document.querySelector('.right').src=photo(1);
  $('heroPhoto').src=photo(0);
  // Keep the subject in the viewfinder at 2×, including off-center compositions.
  $('heroPhoto').style.transformOrigin=looks[slide][3];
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
// MISO PhotoEffect identifiers also name the rendered samples.
const effects = {
  "digiCam": [
    "Digi Cam",
    "数码相机"
  ],
  "goldenHour": [
    "Golden Hour",
    "黄金时刻"
  ],
  "flash": [
    "Direct Flash",
    "直闪"
  ],
  "backlight": [
    "Backlight",
    "逆光"
  ],
  "dusty": [
    "Amber Dust",
    "琥珀旧片"
  ],
  "denim": [
    "Denim",
    "牛仔蓝"
  ],
  "miami": [
    "Miami",
    "迈阿密"
  ],
  "monroe": [
    "Monroe",
    "梦露"
  ],
  "yesterday": [
    "Yesterday",
    "昨天"
  ],
  "glide": [
    "Glide",
    "流影"
  ],
  "bloom": [
    "Bloom",
    "辉光"
  ],
  "halation": [
    "Halation",
    "胶片红晕"
  ],
  "starburst": [
    "Starburst",
    "星芒"
  ],
  "dreamGlow": [
    "Dream Glow",
    "梦幻柔焦"
  ],
  "motionBlur": [
    "Motion Blur",
    "运动模糊"
  ],
  "prism": [
    "Prism",
    "棱镜"
  ],
  "chromatic": [
    "Chromatic Aberration",
    "色散"
  ],
  "lightLeak": [
    "Light Leak",
    "漏光"
  ],
  "vhs": [
    "VHS",
    "复古录像带"
  ],
  "grain": [
    "Film Grain",
    "胶片颗粒"
  ],
  "dust": [
    "Dust & Scratches",
    "灰尘与划痕"
  ]
};
const groups = [["All 21", "全部 21", ["digiCam", "goldenHour", "flash", "backlight", "dusty", "denim", "miami", "monroe", "yesterday", "glide", "bloom", "halation", "starburst", "dreamGlow", "motionBlur", "prism", "chromatic", "lightLeak", "vhs", "grain", "dust"]], ["Relight", "布光", ["goldenHour", "flash", "backlight", "digiCam", "lightLeak"]], ["Film", "胶片感", ["dusty", "yesterday", "denim", "monroe", "grain", "dust", "halation"]], ["Optical", "光学", ["bloom", "starburst", "dreamGlow", "prism", "chromatic", "motionBlur", "glide"]], ["Retro", "复古", ["vhs", "miami", "digiCam", "yesterday", "chromatic"]]];
let group=0, effect='digiCam';
function showEffect(id) {
  effect=id;
  const name=effects[id][zh?1:0];
  $('fxName').textContent=name;
  $('fxPhoto').alt=name;
  $('fxPhoto').src='images/effects/'+id+'.jpg';
  select('fxList',groups[group][2].indexOf(id));
}
function showGroup(n) {
  group=n;
  const ids=groups[n][2];
  select('fxGroups',n);
  $('fxList').replaceChildren(...ids.map(id=>{
    const button=document.createElement('button');
    button.textContent=effects[id][zh?1:0];
    button.onclick=()=>showEffect(id);
    return button;
  }));
  showEffect(ids.includes(effect)?effect:ids[0]);
}
$('split').oninput=()=>{
  $('comparison').style.setProperty('--split',$('split').value+'%');
  $('split').setAttribute('aria-valuetext',$('split').value+(zh?'% 原片':'% original'));
};
const all = selector => [...document.querySelectorAll(selector)];
const pets = all('.pets button'), commands = all('.commands button'), poses = all('.poses button');
let timer, poseIndex = 0;
function markChoice(buttons,index) {
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===index));
}
function setMenu(open) {
  $('navToggle').setAttribute('aria-expanded', String(open));
  $('mainNav').classList.toggle('open', open);
}
$('navToggle').onclick = event => {
  const open = !$('mainNav').classList.contains('open');
  setMenu(open);
  if (open && !event.detail) $('mainNav').querySelector('a').focus();
};
document.addEventListener('click', event => {
  if (!event.target.closest('#navToggle')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('mainNav').classList.contains('open')) {
    setMenu(false);
    $('navToggle').focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false);
});
window.matchMedia('(max-width: 960px)').addEventListener('change', () => setMenu(false));

$('composition').onclick = () => {
  const show = $('composition').getAttribute('aria-pressed') !== 'true';
  $('composition').setAttribute('aria-pressed', String(show));
  document.querySelector('.face').hidden = !show;
};
const steps = all('.step button');
function showStep(selected) {
  steps.forEach(button => {
    const current = button === selected;
    button.setAttribute('aria-expanded', String(current));
    button.setAttribute('aria-disabled', String(current));
    $(button.getAttribute('aria-controls')).hidden = !current;
    $(button.dataset.example).hidden = !current;
  });
}
steps.forEach(button => button.onclick = () => {
  if (button.getAttribute('aria-expanded') === 'true') return;
  showStep(button);
  if (window.matchMedia('(max-width: 780px)').matches) {
    const text = $(button.getAttribute('aria-controls')).getBoundingClientRect();
    const photo = $(button.dataset.example).getBoundingClientRect();
    if (text.bottom > innerHeight - 12 || photo.bottom < 110) {
      const top = Math.max(photo.top - 12, text.bottom - innerHeight + 18);
      window.scrollBy(0, top);
    }
  }
});
showStep(steps[0]);

function resetDemo(){
  clearInterval(timer);
  $('count').textContent='';
  $('heroPhoto').style.transform='';
  $('heroPhoto').style.filter='';
  $('zoom').textContent='3:4　 1×';
  document.querySelector('.buddy').style.removeProperty('--mood');
  markChoice(commands,-1);
}
pets.forEach((button,i)=>button.onclick=()=>{
  markChoice(pets,i);
  all('.buddy .pet, #composition .pet').forEach(pet => pet.className = button.firstElementChild.className);
  $('petName').textContent=button.textContent;
});
commands.forEach((button,i)=>button.onclick=()=>{
  const active=button.getAttribute('aria-pressed')==='true';
  resetDemo();
  if(active) return;
  markChoice(commands,i);
  document.querySelector('.prints figure').scrollIntoView({block: 'nearest'});
  document.querySelector('.buddy').style.setProperty('--mood', i===2?'100%':'50%');
  if(i===0){
    $('heroPhoto').style.transform='scale(2)';
    $('zoom').textContent='3:4　 2×';
  }else if(i===1){
    $('heroPhoto').style.filter='sepia(.44) saturate(1.35) contrast(1.08)';
  }else{
    let seconds=3;
    $('count').textContent=seconds;
    timer=setInterval(()=>{
      seconds--;
      if(seconds<0) return resetDemo();
      $('count').textContent=seconds||'✓';
    },1000);
  }
});
function poseTip(i) {
  poseIndex=i;
  markChoice(poses,i);
  $('posingTip').textContent=poses[i].dataset[zh?'cnTip':'enTip'];
}
poses.forEach((button,i)=>button.onclick=()=>poseTip(i));
const englishTitle = document.title;
const description = document.querySelector('meta[name="description"]');
const englishDescription = description.content;
function language() {
  poseTip(poseIndex);
  document.title=zh?'MISO AI 相机｜你的随身 AI 摄影师':englishTitle;
  description.content=zh?'让 MISO 在取景时帮你构图，挑出精彩瞬间，再按你的偏好修图。试试 AI 相机指令、跟拍模板、21 种特效和互动打光。':englishDescription;
  $('mainNav').ariaLabel=zh?'主导航':'Navigation';
  $('navToggle').ariaLabel=zh?'菜单':'Menu';
  document.querySelector('.commands').ariaLabel=zh?'试试相机指令':'Try a camera command';
  document.querySelector('.pets').ariaLabel=zh?'选择助手形象':'Choose a companion';
  document.querySelector('.stage img').alt=zh?'黑白人像':'Monochrome studio portrait';
  document.documentElement.lang=zh?'zh-Hans':'en';
  $('language').querySelector('span').textContent=zh?'EN':'中文';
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
  $('split').ariaLabel=zh?'对比原片':'Compare with original';
  $('split').oninput();
  $('fxGroups').ariaLabel=zh?'特效分类':'Effect categories';
  $('fxList').ariaLabel=zh?'选择特效':'Choose an effect';
  $('fxGroups').replaceChildren(...groups.map(([en,cn],n)=>{
    const button=document.createElement('button');
    button.textContent=zh?cn:en;
    button.onclick=()=>showGroup(n);
    return button;
  }));
  showGroup(group);
  color(tint);avatar(style);gallery();
}
$('language').onclick=()=>{
  zh = !zh;
  const choice = zh ? 'zh' : 'en';
  try { localStorage.setItem('miso-language', choice); } catch { /* Private browsing. */ }
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', choice);
    history.replaceState(null, '', url);
  }
  language();
};
markChoice(commands, -1);
language();
