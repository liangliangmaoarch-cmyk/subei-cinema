'use strict';
(()=>{
const figureIds=["plan", "question", "voices", "seats1963", "current", "section", "axon", "stops", "facadeboard", "floor", "upstairs", "frame", "pairroom", "detail", "gameplate"];
const $=id=>document.getElementById(id),$$=s=>Array.from(document.querySelectorAll(s)),
 ico=k=>'<svg aria-hidden="true"><use href="#i-'+k+'"/></svg>',im=k=>window.assets?.[k]||'assets/'+k+'.webp?v='+((figureIds.includes(k)||k.startsWith('sheet-')||k.startsWith('view-')||k.startsWith('light-')||['front','bench','doors','layout','layout-film','layout-upper','workshop','cover-proposal'].includes(k))?'seat86':'seat79'),
 two=i=>String(i).padStart(2,'0'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,
 memory='subei/story/seat/3',cover=$('cover'),walk=$('walk'),sheet=$('sheet'),content=$('content');
let current=-1,phase=0,version='design',viewer=null,noGL=false,busy=false,free=false,
    hidden=false,progress=new Set(),storyPath='',resumeData=null,toastTimer=0,backAct=null,focused='home',playSound=false,
    context=null,buffer=null,visited=[],toneTimer=null,openTime=0,unlocked=new Set(),savedEnding='';
// Try another sightline without identifying any historical individual's seat.
// Figure 7 documents the two capacities, not the row numbers or the spacings.
let trying=false,seatFloor=0,projectSlide=2,triedTiers=0;
const chairPos=[{r:11,c:17},{r:2,c:16}],picker=$('seatPicker');
const captions=['1951 年 · 开幕合影','1952 年 · 门前合影','1956—1959 年 · 院门'];
const seatZone=()=>{
 const rows=viewer?.rowGrid()?.[seatFloor];if(!rows)return '';
 const f=chairPos[seatFloor],d=(f.r+.5)/rows.length,x=Math.abs((f.c+.5)/rows[0].length-.5);
 return [seatFloor?'楼座':'池座',d<.34?'前段':d>.66?'后段':'中段',x<.15?'近中道':x>.35?'近侧墙':f.c<rows[0].length/2?'偏左':'偏右'].join('·')
};
function paintPicker(){
 const rows=viewer.rowGrid()[seatFloor],n=rows.length,m=rows[0].length;
 const g=picker.getContext('2d'),current=chairPos[seatFloor];
 g.clearRect(0,0,660,416);
 g.strokeStyle='#eed3ab';g.lineWidth=4;g.beginPath();g.moveTo(123,31);g.quadraticCurveTo(330,3,537,31);g.stroke();
 g.textAlign='center';g.fillStyle='#efd2a6';g.font='500 31px "Songti SC",SimSun,serif';g.fillText('银　幕',330,57);
 for(let r=0;r<n;r++){
  for(let c=0;c<m;c++){
   const [x,y]=seatPixel(r,c,n,m);
   g.fillStyle=seatFloor?'#f1ce91':'#ead3ab';
   g.fillRect(x-5.45,y-(seatFloor?7:4.5),10.9,seatFloor?14:9);
  }
 }
 const [x,y]=seatPixel(current.r,current.c,n,m);
 g.fillStyle='#ee3221';g.strokeStyle='#fff3d6';g.lineWidth=4;
 g.beginPath();g.arc(x,y,16.4,0,Math.PI*2);g.fill();g.stroke();
}
function seatPixel(r,c,n,m){
 const delta=c+.5-m*.5;
 return [330+delta*590/m+(delta<0?-15:15),seatFloor?134+34*r:79+r*312/(n-1)]
}
function occupy(reset=true){
 const {r,c}=chairPos[seatFloor];
 if(!viewer?.seated(seatFloor,r,c,projectSlide,reset))return;
 $('seatGround').setAttribute('aria-pressed',String(!seatFloor));
 $('seatUpper').setAttribute('aria-pressed',String(!!seatFloor));
 $('slideCaption').textContent=captions[projectSlide];
 $('seatReadout').textContent=seatZone();
 paintPicker();
 if(!free){triedTiers|=1<<seatFloor;save()}
}
function seatStart(){
 if(searching||trying||busy||pairing||finder||current!==4||!viewer||version!=='past'||!viewer.rowGrid()?.[0]?.length)return;
 trying=true;viewer.lock(true);
 try{history.replaceState(null,'','#'+(free?'view':'walk')+'/5/seats')}catch{}
 document.body.classList.add('trying');$('seating').hidden=false;
 $('stage').setAttribute('aria-label','试坐视野，拖动画面转头。按方向键换座。');
 snap();occupy();$('stage').focus({preventScroll:true})
}
function seatStop(abort=false){
 if(!trying)return;trying=false;
 viewer?.leaveSeat();viewer?.lock(false);
 $('seating').hidden=true;document.body.classList.remove('trying');
 $('stage').setAttribute('aria-label','三维场景，拖动环视，W A S D 行走，单击场景标记可靠近');
 if(!abort&&current===4){
   setPoint('home',0);drawLocation();$('stage').focus({preventScroll:true})
 }
}
function flipSeat(level){
 seatFloor=level;occupy();snap()
}
function mapSelect(e){
 const rect=picker.getBoundingClientRect(),x=(e.clientX-rect.left)*660/rect.width,y=(e.clientY-rect.top)*416/rect.height;
 const rows=viewer.rowGrid()[seatFloor],n=rows.length,m=rows[0].length;
 let closest=Infinity,chosen;
 for(let r=0;r<n;r++)for(let c=0;c<m;c++){
  const [px,py]=seatPixel(r,c,n,m),ds=(px-x)**2+(py-y)**2;
  if(ds<closest){closest=ds;chosen={r,c}}
 }
 const prev=chairPos[seatFloor];
 if(prev.r===chosen.r&&prev.c===chosen.c)return;
 chairPos[seatFloor]=chosen;occupy()
}
picker.onpointerdown=e=>{
 if(!trying||e.button!==0)return;
 picker.setPointerCapture(e.pointerId);mapSelect(e);snap()
};
picker.onpointermove=e=>{if(trying&&picker.hasPointerCapture(e.pointerId))mapSelect(e)};
$('seatUpper').onclick=()=>flipSeat(1);$('seatGround').onclick=()=>flipSeat(0);
$('seatOther').onclick=()=>{
 const f=chairPos[seatFloor],rows=viewer.rowGrid()[seatFloor],m=rows[0].length,n=rows.length;
 f.r=(f.r+Math.ceil(n/3))%n;f.c=(f.c+Math.ceil(m*.39))%m;
 occupy();snap()
};
$('seatNextSlide').onclick=()=>{projectSlide=(projectSlide+1)%3;occupy(false);snap()};
$('seatExit').onclick=()=>seatStop();$('seatTake').onclick=()=>savePicture();
function handleSeatKey(e){
 if(e.key==='Escape'||e.code==='KeyV'||e.code==='KeyE'){
  e.preventDefault();if(!e.repeat)seatStop();return
 }
 if(e.code==='KeyP'){e.preventDefault();if(!e.repeat)savePicture();return}
 if(e.code==='Digit1'||e.code==='Digit2'){e.preventDefault();if(!e.repeat)flipSeat(e.code==='Digit1'?0:1);return}
 if(e.code==='KeyR'){e.preventDefault();occupy();return}
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)$('seatNextSlide').click();return}
 const delta={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1],KeyW:[-1,0],KeyA:[0,-1],KeyS:[1,0],KeyD:[0,1]}[e.code];
 if(!delta)return;
 e.preventDefault();const p=chairPos[seatFloor],rows=viewer.rowGrid()[seatFloor];
 p.r=Math.min(rows.length-1,Math.max(0,p.r+delta[0]));p.c=Math.min(rows[0].length-1,Math.max(0,p.c+delta[1]));occupy()
}
// Both views are rendered from a locked tripod. Hits are calculated in the
// building model, with projected faces, and never use fixed screen hotspots.
let searching=false,foundFilm=0,focusPt=[.25,.45],targets=[],searchReady=false;
const scope=$('pastLens'),pane=$('searchPane'),memo=$('searchGuide'),ring=$('brass');
const filmPrompt='拖动圆窗找银幕和池座，找到后松手。';
const filmDone='原来的银幕在庭院一端。木架和树池一带曾是池座。';
const hintAt=['“别看旁边那片白布。那会儿，我们朝最远的那头看。”','“低头看看。那些树的地方，以前坐的全是人。”'];
const clamp01=x=>Math.max(.014,Math.min(.986,x));

const filmPoints=[[[ -6.4,1.086,-12.045],[6.4,1.086,-12.045],[6.4,7.11,-12.045],[-6.4,7.11,-12.045]],
 [[-8.62,.82,-8.64],[8.62,.82,-8.64],[8.62,.82,1.91],[-8.62,.82,1.91]]];
const filmAim=[[0,4.091,-12.045],[1.305,.82,-2.134]];
function insideFace(q,polygon){
 let [x,y]=q,sign=0;
 for(let i=0;i<polygon.length;i++){
  let a=polygon[i],b=polygon[(i+1)%polygon.length];
  let cross=(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);
  if(Math.abs(cross)<.000001)continue;
  if(sign*cross<0)return false;
  sign=Math.sign(cross)
 }
 return sign!==0
}
function scopeCSS(x,y){
 focusPt=[clamp01(x),clamp01(y)];
 document.documentElement.style.setProperty('--sx',(focusPt[0]*100).toFixed(3)+'%');
 document.documentElement.style.setProperty('--sy',(focusPt[1]*100).toFixed(3)+'%');
 const choice=targets.findIndex(p=>insideFace(focusPt,p));
 ring.classList.toggle('aimed',choice!==-1&&!(foundFilm&(1<<choice)));
 return choice
}
function scopeCursor(e){return scopeCSS(e.clientX/innerWidth,e.clientY/innerHeight)}
function tagPlace(tag,c){
 const [x,y]=viewer.project(c);
 tag.style.left=(x*100)+'%';tag.style.top=(y*100)+'%'
}
function stampMarks(){
 ['frameDot','rowDot'].forEach((id,i)=>{
   const tag=$(id),has=Boolean(foundFilm&(1<<i));
   tag.hidden=!has;
   if(has)tagPlace(tag,filmAim[i]);
   $('markers').children[i].classList.toggle('got',has)
 });
 $('lensPrint').hidden=$('lensSit').hidden=foundFilm!==3;
 $('lensTip').hidden=foundFilm===3
}
function focusPlate(){
 if(!searching||!viewer)return;
 searchReady=false;viewer.place('search',0);
 let tries=0;
 const ready=()=>{
   if(!searching||!viewer)return;
   if((!$('leftTime')||$('leftTime').hidden)&&tries++<30){requestAnimationFrame(ready);return}
   const size=Math.min(innerWidth,innerHeight);
   document.documentElement.style.setProperty('--radius',Math.round(Math.min(238,size*(size<=490?.247:.218)))+'px');
   targets=filmPoints.map(x=>x.map(p=>viewer.project(p)));
   searchReady=true;stampMarks();scopeCSS(...focusPt);
   $('assist').hidden=true
 };
 requestAnimationFrame(()=>requestAnimationFrame(ready))
}
function startScope(){
 if(searching||trying||busy||pairing||finder||current!==4||!viewer||version!=='today'||sheet.open)return;
 viewer.stop();viewer.place('search',0);
 if(!viewer.compare(['past','today']))return;
 searching=true;viewer.lock(true);
 try{history.replaceState(null,'','#'+(free?'view':'walk')+'/5/lens')}catch{}
 document.body.classList.add('seeking');
 scope.hidden=false;$('assist').hidden=true;
 memo.textContent=foundFilm===3?filmDone:filmPrompt;
 focusPt=[.32,.23];scopeCSS(...focusPt);stampMarks();focusPlate();
 pane.focus({preventScroll:true});snap()
}
function stopScope(abort=false){
 if(!searching)return;
 searching=false;searchReady=false;targets=[];
 scope.hidden=true;document.body.classList.remove('seeking');
 if(abort)return;
 viewer?.compare(null);viewer?.lock(false);
 if(current===4){setPoint('home',0);drawLocation();$('stage').focus({preventScroll:true})}
}
function scopeCommit(){
 if(!searching||!searchReady)return;
 const i=scopeCSS(...focusPt),bit=1<<i;
 $('assist').hidden=true;
 if(foundFilm===3){memo.textContent=filmDone;return}
 if(i<0){
  const low=focusPt[1]>.69;
  memo.textContent=low?'这里离窗太近，往远处挪一点。':focusPt[0]<.29?'侧幕是有熊现有的设施。试试顺着屋架往前看。':'再挪一点，圆心变红时松手。';
  return
 }
 if(foundFilm&bit){memo.textContent=i===0?'找到原银幕了。再看看树池周围。':'找到池座了。沿着排椅朝向往前看。';return}
 foundFilm|=bit;stampMarks();scopeCSS(...focusPt);
 snap();pane.classList.remove('latch');void pane.offsetWidth;pane.classList.add('latch');
 memo.textContent=foundFilm===3?filmDone:i===0?'银幕在今天玻璃墙这一端。往下找找外公坐的地方。':'楼下这一片叫池座。顺着椅子的朝向找银幕。';
 if(!free){
   if(foundFilm===3)unlocked.add(3);
   save()
 }
}
function scopeKeys(e){
 if(e.code==='Escape'||e.code==='KeyL'){e.preventDefault();if(!e.repeat)stopScope();return}
 if(e.target.tagName==='BUTTON'&&['Space','Enter'].includes(e.code))return;
 const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.code];
 if(delta){
  e.preventDefault();
  const k=e.shiftKey?.014:.045;
  scopeCSS(focusPt[0]+k*delta[0],focusPt[1]+k*delta[1]);return
 }
 if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(!e.repeat)scopeCommit()}
 if(e.code==='KeyP'&&foundFilm===3&&!e.repeat)scopeExport()
}
window.addEventListener('resize',()=>{if(searching)focusPlate()});
pane.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 e.preventDefault();pane.focus({preventScroll:true});pane.setPointerCapture(e.pointerId);scopeCursor(e)
};
pane.onpointermove=e=>{if(e.isPrimary&&pane.hasPointerCapture(e.pointerId))scopeCursor(e)};
pane.onpointerup=e=>{if(!pane.hasPointerCapture(e.pointerId))return;scopeCursor(e);pane.releasePointerCapture(e.pointerId);scopeCommit()};
$('lensClose').onclick=()=>stopScope();
$('lensSit').onclick=()=>{stopScope();interact('rewind');seatStart()};
$('lensTip').onclick=()=>{
 if(!searchReady)return;
 const i=foundFilm&1?1:0;memo.textContent=hintAt[i];
 const t=$('assist');tagPlace(t,filmAim[i]);t.hidden=false;
 const [x,y]=viewer.project(filmAim[i]);scopeCSS(x,y);
 pane.focus({preventScroll:true});
};
function scopeExport(){
 if(!searchReady||foundFilm!==3||!viewer)return;
 const before=$('leftTime'),after=viewer.capture(0);
 if(!before||!after||before.width<2||before.width!==after.width){flash('两幅画面还在对齐，请再试一次');return}
 const a=document.createElement('canvas'),ctx=a.getContext('2d',{alpha:false});
 // A horizontal crop around the fixed vertical viewing axis only removes sky
 // and blank wall in a portrait viewport. Both periods get the same crop.
 const native=before.width/before.height;
 const stack=native>=1.25,ratio=Math.max(.74,Math.min(2.24,native));
 const w=stack?1904:1080,h=Math.round(w/ratio),gap=22;
 const band=102,off=47,baseH=143,tail=111;
 a.width=(stack?w:2*w+gap)+2*off;a.height=baseH+(stack?2*(h+band)+gap:h+band)+tail;
 const text=(s,x,y,f,c='#f8eaca',align='left')=>{ctx.textAlign=align;ctx.fillStyle=c;ctx.font='600 '+f+'px "Songti SC",SimSun,serif';ctx.fillText(s,x,y)};
 ctx.fillStyle='#181714';ctx.fillRect(0,0,a.width,a.height);ctx.textBaseline='middle';
 text('苏北电影院　/　楼座观察窗',off,77,54);
 text('外公的座位　 ·　 同视点对照',a.width-off,78,35,'#edd09a','right');
 const sw=Math.min(before.width,before.height*ratio),sh=sw/ratio;
 const sx=(before.width-sw)/2,sy=(before.height-sh)/2;
 const tags=[['旧影厅示意','①　原银幕　　 ②　池座'],['今天的大堂示意','①　临庭一端　　 ②　木架与树池']];
 [before,after].forEach((img,j)=>{
   let x=off+(stack?0:j*(w+gap)),y=baseH+(stack?j*(h+band+gap):0);
   ctx.drawImage(img,sx,sy,sw,sh,x,y,w,h);
   for(const [i,pt]of filmAim.entries()){
    let [cx,cy]=viewer.project(pt),X=x+(cx*img.width-sx)*w/sw,Y=y+(cy*img.height-sy)*h/sh;
    ctx.fillStyle='#d92b20';ctx.lineWidth=4;ctx.strokeStyle='#fff2d2';
    ctx.beginPath();ctx.arc(X,Y,28,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.font='bold 34px Arial';ctx.fillStyle='#fff6df';ctx.textAlign='center';ctx.fillText(i+1,X,Y+1)
   }
   ctx.fillStyle='#2e2923';ctx.fillRect(x,y+h,w,band);
   text(tags[j][0],x+26,y+h+band/2,40);
   text(tags[j][1],x+w-26,y+h+band/2,33,'#f7dcb2','right')
 });
 text('广陵路 316 号　　两图采用相同机位和视场角。座位排法与相应位置为模型示意。',off,a.height-57,32);
 const out=document.createElement('a');out.download='苏北电影院_观察窗寻景_同视点对照.jpg';out.href=a.toDataURL('image/jpeg',.965);out.click();snap()
}
$('lensPrint').onclick=scopeExport;

const album=[
 {id:'past',step:'入场',name:'在雨篷下等人',title:'广陵路的旧门面',line:'“瞧，外婆就爱站在海报边。我从树下跑过来，眼睛光顾着往门里看了。”',talk:'外公用铅笔点了点雨篷下的阴影。“我等她的时候，总喜欢在这儿来回走。”',response:'我挑了那张门前的照片。雨篷下站着几个人，抬头正好能看见海报。'},
 {id:'archive',step:'寻座',name:'一千零六个座位',title:'1963 年的座席登记',line:'“七百八十二，加上楼上二百二十四。你看，那么些人，一黑灯，全都不出声了。”',talk:'外公从上衣口袋里摸出老花镜。“池座七百八十二。咱这半张票指定是楼下的，哪一排可记不清了。”',response:'登记表把池座、楼座分开记。池座有 782 席，楼座有 224 席。那片座位在哪里？'},
 {id:'oldhall',step:'看电影',name:'灯灭下去以后',title:'修缮前的观众厅',line:'“你先看屋顶，再往前头看。那时候我一坐下来，眼睛就只盯着那头了。”',talk:'外公把照片朝我转过来。我拿两支笔平放在两侧，顺着屋架的方向，找到原来挂银幕的那头。',response:'这张照片里已经没了座椅。我先认出了屋架。到窗边去，或许还能找到它。'}
];
// A slow connection should show the actual print while the room develops.
// Use just the selected roll. Hold at most the nine original / projector / table images.
const reelCache=new Map();
function prepareRoll(id){
 const key=album.find(a=>a.id===id)?.id||album[0].id;
 for(const part of [key,'view-show'+key,'view-talk'+key]){
  if(reelCache.has(part))continue;
  const a=new Image();a.decoding='async';
  a.fetchPriority=part===key?'high':'low';
  a.src=im(part);reelCache.set(part,a)
 }
}
let printId='';
const selectedPrint=()=>album.find(item=>item.id===printId);
let finder=false;
const heroPhoto=new Image();
heroPhoto.onload=()=>{$('heroPhoto').style.backgroundImage='url("'+heroPhoto.src+'")';$('heroPhoto').classList.add('loaded')};
heroPhoto.fetchPriority='high';
heroPhoto.src=im('cover-then');
const coverAlt=new Image(),today77=document.querySelector('.today77');
coverAlt.onload=()=>{today77.style.backgroundImage='url("'+coverAlt.src+'")'};
coverAlt.src=im('cover-now');
for(const b of $$('[data-cover]'))b.onclick=()=>{
 const shown=b.dataset.cover==='1';
 today77.classList.toggle('seen',shown);
 for(const item of $$('[data-cover]'))item.setAttribute('aria-pressed',String(b===item));
};
$('readSection').onclick=()=>showMap('wipe');
const info=[
 {place:'广陵路门廊',position:'临街正门',title:'半张票根',intro:'从广陵路进入电影展厅',image:'front',modes:[['now','现状'],['design','新门廊']],start:'design',focus:'bench',act:'走到橱窗前'},
 {place:'售票前厅',position:'苏北电影院 · 一层',title:'票上写着池座',intro:'看票窗、档案展桌和检票门',image:'hall',modes:[['now','现状'],['design','看展'],['join','拼桌']],start:'design',focus:'shop',act:'到柜台旁'},
 {place:'二层环廊',position:'苏北电影院 · 二层',title:'原来是前厅',intro:'绕过前厅上方的挑空',image:'upper',modes:[['now','现状'],['design','环廊留空']],start:'design',focus:'atrium',act:'往下看'},
 {place:'胶片展廊',position:'苏北电影院 · 二层',title:'片盒墙的尽头',intro:'走过折面展架，寻找观察窗',image:'gallery',modes:[['now','现状'],['design','折面展架']],start:'design',focus:'shelf',act:'走近老照片'},
 {place:'楼座观察窗',position:'苏北电影院 · 二层',title:'原来是这里',intro:'从楼座附近找原来的座区和银幕',image:'foyer',modes:[['today','今天'],['past','旧影厅']],start:'today',focus:'tree',act:'俯看原池座'},
 {place:'有熊大堂',position:'经西巷另行进入',title:'灯亮起来以后',intro:'绕到西巷，进大堂找外公',image:'soffit',modes:[['today','现状'],['light','疏排木条']],start:'today',focus:'slat',act:'抬头看木架'},
 {place:'街坊放映室',position:'空间试排 · 位置待定',title:'坐在他旁边',intro:'回到公众展区，选择今天的活动',image:'screen',modes:[['show','放映'],['talk','围坐']],start:'show',focus:'aisle',act:'到座位旁'}
];
/* The fictional family narrative is kept separate from building records.
   Each branch has an equally usable keyboard action and a world-space clue. */
const script=[
 [
  ['我','外公电话打来的时候，我正站在电影院门口。“看见红柱子没有？以前约你外婆看电影，我们就在那儿碰头。”',[['看一眼门头','sign'],['去红柱旁等他','bench']]],
  ['外公 · 电话里','“我跑得气都喘不上来了，她还不见人影。回头一看，嘿，就在海报边上站着，看我满门口找她。”',[['看门廊剖面','pair'],['推门进去','next']]],
  ['我','我把相册举起来，正好能把照片里的红星跟屋顶那颗对上。外婆那年站的是左边，还是右边？',[['走到短凳旁','bench'],['进前厅','next']]]
 ],
 [
  ['我','一进门，左手边就有个票窗。可外公说，他以前在东边买票。我把相册摊在桌上，又看了看那半张票。',[['看看检票口','gates'],['摊开旧票','ticket']]],
  ['看相册的阿姨','“池座？楼下这一大片都是。楼上也有座位的，你上去看看，从前坐那儿，底下有多少人看得清清楚楚。”',[['翻看座席登记','register'],['去楼梯口','stair']]],
  ['我','检票口后面，有人在柜台前挑东西。阿姨朝右手边指了指，楼梯就在那儿。',[['试着拼起展桌','join'],['上二楼','next']]],
  ['我','两张桌子拼起来，正好摊开一整张老照片。我拿手压着一角，阿姨帮我把卷起来的那头按平。',[['还原展桌','ungroup'],['去二楼找座','next']]]
 ],
 [
  ['我','楼梯一转弯，我就看见栏杆了。外公说，从楼上能看见底下坐的人。我凑过去瞧了瞧。',[['去临街窗边','seat'],['从栏边往下看','atrium']]],
  ['我','咦，那不是刚才帮我按着照片的阿姨吗？底下还是前厅。看来我得再往里走。',[['到窗边翻相册','seat'],['往片盒那边走','next']]],
  ['我','站在窗前还能看见广陵路。相册里那排座位朝着另一头，我得穿过走廊，到那边再看看。',[['展开剖面','section'],['沿环廊往里走','next']]]
 ],
 [
  ['我','拐过弯，整整一面墙的胶片盒。走到那几个红字跟前，电话又响了。',[['看原来的布置','before'],['停到展架边','shelf']]],
  ['外公 · 电话里','“散场的时候啊，大伙都往中间挤。我跟你外婆走边上，等我们出来，前头那块白布还亮着呢。”',[['对照窗前剖面','axon'],['去尽头的窗边','end']]],
  ['我','窗户底下倒是挺大。可我看来望去，怎么底下种着树呢？',[['靠近看','next']]]
 ],
 [
  ['我','树下有几张桌子，再往前就是一整面玻璃墙。要是把那块银幕挂回去，外公坐的地方在哪儿呢？',[['找原银幕','screen'],['回到旧影厅','rewind']]],
  ['我','原来树底下这一片，全是座位。我想坐到外公坐过的地方，也抬头看一眼。',[['俯看池座','tree'],['回到今天','today']]],
  ['我','再朝刚才挂银幕的地方看过去，透过玻璃，正好看见院子。我得拍张照给外公瞧瞧。',[['同屏找座','split'],['沿西巷走','west'],['去树池边','next']]]
 ],
 [
  ['我','从西边巷子绕进有熊，一眼就看见外公了。他把放在身边的布袋子提起来，拍了拍空出来的位子。',[['去窗边看院子','garden'],['坐到他身边','slat']]],
  ['外公','“你往边上坐一点。对，抬头，看见那几根大梁没有？我刚坐这儿，正好让头顶这块板给挡住了。”',[['看看现有侧幕','side'],['换成五根木条','open']]],
  ['我','抬眼就能从木条缝里看见屋架。外公把我的手机按了下去。“今天你带我来，是拍屋顶，还是看电影呀？”',[['去看侧幕','side'],['回展厅看电影','next']]],
  ['外公','“咦，现在朝这边放了。我们那会儿，得往院子那头看。走，回电影院吧，咱们那场快开了。”',[['回树池边','slat'],['回展厅看电影','next']]],
  ['外公 · 电话里','“从那扇窗可下不来。你先回大街上，出门右拐，我在西边巷口等你。”',[['直接到树池','inside'],['沿巷往里走','stroll']]],
  ['我','右手边门开着，隔着玻璃已经看见那几棵树了。外公朝我招招手。',[['看看巷口','returnWest'],['从侧门进去','enterLobby']]],
  ['我','我回头找了找。刚才趴在二楼往下看的那扇窗，原来这么高啊。',[['回望观察窗','window'],['去他身边','inside']]]
 ],
 [
  ['我','我跟外公沿西巷回到广陵路，从电影院正门进去，登上二楼。有人搬椅子，有人从袋子里摸出老照片。外公叫我挑个位置。',[['围桌聊往事','talk'],['并排看一场','show']]],
  ['外公','“这条巷子，我认得。那家卖炒栗子的，散场时还开着。”他的手指在银幕前比画了两下，又放回膝盖上。',[['换成围坐','talk'],['把票收好','finish']]],
  ['我','帘子一收，大家把桌子围了起来。外公翻过那张旧票，画了条从电影院回家的路。',[['换成放映','show'],['收下这张路线图','finish']]]
 ]
];
const spots=[
 [['bench','等人的短凳',[-4.835,.74,.855]],['door','正门',[.05,2.017,.676]],['sign','红星院名',[.03,9.293,.27]]],
 [['ticket','旧票与相册',[-1.982,1.113,-1.965]],['gates','检票口',[1.908,2.257,-7.415]],['shop','文创售卖',[.402,1.22,-10.291]],['ticketbooth','售票处',[-7.151,2.434,-3.349]],['stair','东侧楼梯',[4.823,1.028,-5.863]]],
 [['atrium','前厅挑空',[-2.578,1,-3.638]],['seat','临街窗',[-1.718,1.184,-.123]],['way','往片盒墙',[.05,2.081,-7.357]]],
 [['shelf','旧照展架',[-1.718,1.435,-11.613]],['reel','胶片罐',[2.218,1.872,-11.913]],['end','观察窗',[2.162,1.926,-17.754]]],
 [['rewind','旧影厅',[.42,2.919,-7.674]],['tree','原池座',[1.526,2.96,1.753]],['screen','原银幕端',[-3.417,4.962,-12.104]],['sideview','现有侧幕',[-8.798,3.65,-6.448]]],
 [['slat','木架下抬头',[3.622,2.894,-1.054]],['garden','临庭玻璃墙',[.178,1.822,-10.986]],['side','现有侧幕',[-8.851,3.51,-5.763]],['wall','电影板画',[.143,2.485,6.054]],['roof','老屋架',[-.061,7.989,-2.021]]],
 [['aisle','留两个座',[1.08,1.024,.443]],['show','看一场',[.02,1.968,-2.293]],['talk','围桌聊往事',[-1.087,1.194,-.327]]]
];
const primary=[['bench','door','bench'],['ticket','stair','stair','stair'],['atrium','way','way'],['shelf','end','end'],['rewind','tree','screen'],['slat','slat','side','slat','stroll','enterLobby','inside'],['show','aisle','aisle']];
const docSets=[
 {id:'front',nm:'广陵路门廊',keys:['facade','front'],labels:['雨篷下的海报','展橱和候场凳 · 南立面'],copy:'红星、院名、竖肋和雕塑都留在原处。门两侧各设一组三折展橱。台阶两头收窄，短凳只放在平台较深的位置。人从巷口走来，先看见斜对街面的那张画，再看见灯下等人入场的座位。',more:['facadeboard','doors','timeline']},
 {id:'hall',nm:'前厅与检票口',keys:['hall','sale'],labels:['前厅横剖面','文创售卖区 · 北墙立面'],copy:'从大门往里看，左边的票窗是今天的陈设，老观众记得从前在东边买票。展桌靠西，登记台收取居民送来的旧照。过了检票口，沿北墙布置售卖区。去二楼的人沿右手边走，选购的人在柜前停。',more:['floor','layout','workshop','saleplan']},
 {id:'upper',nm:'二楼环廊',keys:['balcony','upper'],labels:['从栏杆边俯看前厅','临街窗凳试排 · 未采用'],copy:'环廊下面就是前厅。试排时，沿街窗下的坐凳挤占了过道。方案把坐凳移到观察窗后方，坐下也能朝向原池座。',more:['upstairs','section']},
 {id:'gallery',nm:'胶片展廊',keys:['reel','gallery'],labels:['片盒和红色院名','折架与片盒墙 · 横剖面'],copy:'院名移到尽头的转角。东边留着片盒墙，西边设三组折架，依次讲检票、找座和放映。靠边站在折角里看照片，身后仍有路可走。方案按中间留出 1.80 米试排。',more:['frame','upstairs']},
 {id:'window',nm:'楼座与池座',keys:['lip','sill'],labels:['楼座前排 · 坐姿','观察窗前 · 站姿'],copy:'沿同一段纵剖面看过去。原楼座前缘和今天的观察窗相距约 1.2 米。从这里仍能看清池座的范围。档案记有楼下 782 席、楼上 224 席，至于外公坐在哪一排，凭半张票还找不出来。',more:['section','axon','archive','model']},
 {id:'hotel',nm:'有熊大堂',keys:['bay','bay-light'],labels:['坐席上方的整块覆板','同一格换成五根木条'],copy:'大堂在原池座一带。住客从这里经巷道到各院落的客房。坐在木架下，抬头看屋架得挪个位置。只试着把正中一格的木板换成五根木条，柱子、树池和坐席都不动。侧幕原本就在大堂里，过去的银幕则在今天的玻璃墙那头。',more:['soffit','detail','hotel','lounge','glass']},
 {id:'screen',nm:'街坊放映室',keys:['screen','talk'],labels:['放下银幕 · 十二席','收起银幕 · 六人围坐'],copy:'以 5.40 米见方的空地试排，十二把椅子分三排朝向卷幕。具体房间和席数待复测。看罢短片，拉开帘子，叠起六把椅子，余下的围着一张桌。照片摊在桌上，谁还认得当年广陵路上的店铺？',more:['pairroom','upstairs']}
];
const pictureNames={
 front:'雨篷下的候场空间',facade:'广陵路正门',bench:'折面展橱与木坐凳',hall:'展桌与售票窗',sale:'文创售卖分区',upper:'临街窗凳试排（未采用）',gallery:'折面展架',screen:'放映区试排',talk:'围坐看图试排',hotel:'树池旁的横剖面',
 soffit:'有熊大堂的中央木架',balcony:'环廊与前厅上空',reel:'胶片罐廊与院名装置',foyer:'树池与座位',lounge:'等候区与电影板画',glass:'银幕旧址与玻璃墙',past:'旧时临街门面',archive:'1963 年座席登记',roof:'修缮时的屋架',street:'广陵路片区',lane:'广陵路侧巷',oldhall:'修缮前的影厅',history:'旧影院门前的合影',oldflat:'商铺覆盖临街界面时',picture:'院门前的合影',
 facadeboard:'图9　广陵路南立面',saleplan:'柜台立面与剖面',bay:'木架中间一格 · 现状', 'bay-light':'中间一格 · 改为五根木条',lip:'旧楼座的前排',sill:'今天的观察窗',counter:'售卖区局部纵剖面',model:'模型座位与银幕',plan:'图1　展厅、大堂与西巷',timeline:'立面沿革',section:'图6　新旧观众厅纵剖面',axon:'图7　楼座前缘与观察窗',stops:'图8　从功能分区到布展',floor:'图10　首层与售卖区',layout:'售卖区试排',upstairs:'图11　二层参观路线',frame:'图12　临街窗凳与展廊折架',workshop:'展桌的两种布置',pairroom:'图13　放映与围坐',detail:'图14　大堂木架调整',doors:'门廊与候场坐凳'}
const paperFigures=[{"no":1,"key":"plan","name":"展厅、大堂与西巷","title":"图1　展厅、大堂与西巷","chapter":1,"hint":"红圈表示建筑部位，旁边的图号对应论文附录。展厅由广陵路进入，大堂入口在西巷。","tag":"区位与入口","width":1860,"height":1366,"small":[960,705]},{"no":2,"key":"question","name":"拍照、入馆与停留","title":"图2　拍照、入馆与停留","chapter":1,"hint":"门头能吸引人驻足。进馆之后，什么能让年轻人愿意再待一会儿？","tag":"研究框架","width":2100,"height":907,"small":[960,415]},{"no":3,"key":"voices","name":"两段照片引谈示例","title":"图3　两段照片引谈示例","chapter":4,"hint":"两段情境据照片和公开资料拟写，用来说明怎样询问来访者的去留选择。","tag":"结伴到访","width":1650,"height":507,"small":[1230,378]},{"no":4,"key":"seats1963","name":"从登记座席到大堂休憩","title":"图4　从登记座席到大堂休憩","chapter":5,"hint":"1963 年登记的池座占座席总数的 77.7%。下方照片可看出三组座椅的朝向。","tag":"座席档案","width":2100,"height":1751,"small":[816,681]},{"no":5,"key":"current","name":"展厅与大堂的现状照片对照","title":"图5　展厅与大堂的现状照片对照","chapter":4,"hint":"左列为电影展厅，右列为酒店大堂。红色图号可在论文附录中查到原图。","tag":"11 张更新后照片","width":1890,"height":2462,"small":[550,716]},{"no":6,"key":"section","name":"新旧观众厅纵剖面","title":"图6　新旧观众厅纵剖面","chapter":5,"hint":"红实线标出观看方向，虚线对照原楼座前缘与观察窗。尺寸据发表图纸估读。","tag":"原影厅与大堂","width":2100,"height":1396,"small":[960,638]},{"no":7,"key":"axon","name":"楼座前缘与观察窗","title":"图7　楼座前缘与观察窗","chapter":5,"hint":"前排观众原先面向北端银幕。在今天的观察窗前，还可以向下看见原池座。","tag":"视点对照","width":2100,"height":1056,"small":[960,483]},{"no":8,"key":"stops","name":"从功能分区到展陈设计","title":"图8　从功能分区到展陈设计","chapter":4,"hint":"原楼座划入展区，池座一带改作大堂。两处各自能使用的空间由此不同。","tag":"更新过程","width":2100,"height":1179,"small":[960,539]},{"no":9,"key":"facadeboard","name":"广陵路南立面","title":"图9　广陵路南立面","chapter":1,"hint":"红星、院名、雕塑和竖肋保留。三折展橱贴墙，短凳放在弧形平台较深处。","tag":"门廊方案","width":2100,"height":1029,"small":[2040,1000]},{"no":10,"key":"floor","name":"首层与文创售卖区","title":"图10　首层与文创售卖区","chapter":2,"hint":"三组门向外开启。活动展桌靠西，售卖区沿北墙布置。进门后靠右上楼。","tag":"前厅方案","width":2100,"height":1393,"small":[960,637]},{"no":11,"key":"upstairs","name":"二层展廊与观察窗","title":"图11　二层展廊与观察窗","chapter":4,"hint":"黑线由东梯直达观察窗。沿红虚线绕过挑空，依次经过临街窗和三组折架。","tag":"两条参观路线","width":2100,"height":1466,"small":[1300,907]},{"no":12,"key":"frame","name":"临街窗凳与展廊折架","title":"图12　临街窗凳与展廊折架","chapter":3,"hint":"左图试排的窗凳会挤占过道，方案将座位移到观察窗后方。右图中间留出 1.80 米通道。","tag":"展廊剖面","width":2100,"height":986,"small":[960,451]},{"no":13,"key":"pairroom","name":"放映与围坐","title":"图13　放映与围坐","chapter":7,"hint":"按 5.40 米见方的净空试排。放映时排十二席，看图时六人围坐。房间位置待复核。","tag":"同一净空的两种布置","width":2100,"height":1793,"small":[960,820]},{"no":14,"key":"detail","name":"有熊大堂的木架调整","title":"图14　有熊大堂的木架调整","chapter":6,"hint":"现有侧幕保留。木架只试换中央一格覆板，坐下后能从条缝间看到旧屋架。","tag":"局部改造","width":2100,"height":1782,"small":[960,815]},{"no":15,"key":"gameplate","name":"外公的座位","title":"图15　外公的座位","chapter":5,"hint":"从原楼座的视点切换新旧场景。座区人数取自档案，排数和间距为推定值。","tag":"三维导览","width":2100,"height":1554,"small":[740,548]}];
for(const x of paperFigures)pictureNames[x.key]=x.title;
// Keep the image that is already on screen while the detailed plate is decoding.
function cachedPlate(k){
 return !window.assets && !plateCache84.has(k) && figureIds.includes(k)
}
const plateCache84=new Set();
function smallPlate(k,thumb=false){
 if(!cachedPlate(k))return picture(k);
 return '<img draggable="false" src="preview/'+k+'.webp?v=seat86" '+(thumb?'loading="lazy" decoding="async" fetchpriority="low"':'fetchpriority="high"')+' data-key="'+k+'" alt="'+pictureNames[k]+'">';
}
function plateLoader84(frame,img){
 const k=img.dataset.key;
 if(!k)return {zoom(){},dispose(){}};
 const retry=frame.closest('.figure81').querySelector('.quality84');
 let loading=null,done=false;
 function status(label,canRetry=false){
  retry.textContent=label;retry.hidden=!label;retry.disabled=!canRetry;
 }
 function sharper(){
  if(loading||done||!frame.isConnected)return;
  const hd=new Image();loading=hd;
  status('高清图载入中');
  hd.decoding='async';hd.fetchPriority='high';
  hd.onerror=()=>{if(loading!==hd)return;loading=null;status('重试高清图',true)};
  hd.onload=async()=>{
   try{await hd.decode()}catch{}
   if(loading!==hd||!frame.isConnected)return;
   loading=null;done=true;plateCache84.add(k);
   img.removeEventListener('error',fallback);img.src=hd.src;
   status('');
  };
  hd.src=im(k);
 }
 function fallback(){sharper()}
 retry.onclick=sharper;
 img.addEventListener('error',fallback);
 if(img.complete&&!img.naturalWidth)sharper();
 return {zoom(z){if(z>1)sharper()},dispose(){
  if(loading){const a=loading;loading=null;a.onload=a.onerror=null;a.removeAttribute('src')}
  img.removeEventListener('error',fallback);retry.onclick=null
 }};
}



function figureLink(n){
 if(current!==-1)return;
 try{history.replaceState(null,'',location.pathname+location.search+(n?'#fig/'+n:'#figures'))}catch{}
}
function openFigure(n){
 const data=paperFigures[n];
 if(!data)return;
 const {key,title,chapter,hint,tag,width,height}=data;
 const to=i=>'one/'+figureIds[(i+figureIds.length)%figureIds.length];
 const options=paperFigures.map(x=>'<option value="'+x.no+'"'+(data===x?' selected':'')+'>'+x.title+'</option>').join('');
 const jump=chapter-1;
 const links=(n>=8&&n<=12)?btn('看平面图册','one/'+floorSheets[[2,0,1,1,3][n-8]].id):n===4?btn('查区位','one/plan')+btn('看大堂','go/5'):n===0?btn('现状照片','one/current'):n===5||n===6?btn('叠看剖面','wipe'):n===3?btn('登记原件','one/archive'):'';
 const play=btn(n===4?'看展厅':'第 '+two(chapter)+' 幕　'+info[jump].place,'go/'+jump,'solid');
 openSheet(title,'<div class="plate78 figure81"><div class="plateTop78"><span>'+tag+'<small><button type="button" class="quality84" aria-live="polite" hidden></button><i>'+two(n+1)+' / '+paperFigures.length+'</i></small></span>'+
  '<div><button id="minus78" aria-label="缩小图版">−</button><button id="fit78" aria-label="显示全图">全图</button><button id="plus78" aria-label="放大图版">＋</button></div></div>'+
  '<div class="plateFrame78" tabindex="0" aria-label="点击放大，拖动查看图版。全图时可用左右方向键翻页。">'+smallPlate(key)+'</div>'+
  '<div class="figSelect81"><button data-act="'+to(n-1)+'" aria-label="上一张图">←</button>'+
  '<select id="figSelect81" aria-label="按图号跳转">'+options+'</select>'+
  '<button data-act="'+to(n+1)+'" aria-label="下一张图">→</button></div>'+
  '<p class="plateNote78">'+hint+'</p><div class="bts">'+btn('全部图版','book/2')+links+play+(current<0?'':btn('返回场景','back'))+'</div></div>');
 figureLink(n+1);
 $('figSelect81').onchange=e=>openFigure(+e.target.value-1);
 function turn(dir){openFigure((n+dir+figureIds.length)%figureIds.length);content.querySelector('.plateFrame78').focus({preventScroll:true})}
 connectPlate(width/height,width,turn);
}


const floorSheets=[
 {
  "id": "layout",
  "title": "首层前厅与文创售卖区",
  "note": "门扇向街道开启。展桌靠西分开摆，北墙前设两组展柜和一组收银台，东侧留给上楼的人。",
  "width": 2900,
  "height": 1812,
  "route": "#plans/1",
  "fig": 10
 },
 {
  "id": "layout-upper",
  "title": "二层展廊与观察窗",
  "note": "东侧楼梯通往环廊。临街窄道撤去坐凳，靠观察窗留两组坐凳，窗前预留 2 米。",
  "width": 2900,
  "height": 1812,
  "route": "#plans/2",
  "fig": 11
 },
 {
  "id": "workshop",
  "title": "门廊、展桌与折架",
  "note": "门廊短凳避开门扇和弧形台阶。两张展桌平日相隔 1.50 米，活动时沿长边拼在一起。",
  "width": 2900,
  "height": 1812,
  "route": "#plans/3",
  "fig": 9
 },
 {
  "id": "layout-film",
  "title": "社区放映与旧照共读",
  "note": "虚线是家具试排范围。按 5.40 米见方的净空布置放映和围坐，实际房间、出入口和席数仍需复核。",
  "width": 2900,
  "height": 1812,
  "route": "#plans/4",
  "fig": 13
 }
];
for(const x of floorSheets)pictureNames[x.id]=x.title;
function openLayout(index=0){
 const q=floorSheets[index];
 if(!q)return;
 const next=i=>(index+i+floorSheets.length)%floorSheets.length;
 const turn=i=>openLayout(next(i));
 const entry=i=>'one/'+floorSheets[next(i)].id;
 const options=floorSheets.map((v,i)=>'<option value="'+i+'"'+(index===i?' selected':'')+'>P-'+two(i+1)+'　'+v.title+'</option>').join('');
 const name='P-'+two(index+1)+'　'+q.title;
 const main=paperFigures[q.fig-1];
 openSheet(name,'<div class="plate78 figure81 plans86"><div class="plateTop78"><span>平面图册<small>'+two(index+1)+' / 04</small></span>'+
 '<div><button id="minus78" aria-label="缩小图纸">−</button><button id="fit78" aria-label="显示全图">全图</button><button id="plus78" aria-label="放大图纸">＋</button></div></div>'+
 '<div class="plateFrame78" tabindex="0" aria-label="放大后拖动查看。全图时可用左右方向键翻页。">'+picture(q.id)+'</div>'+
 '<div class="figSelect81"><button data-act="'+entry(-1)+'" aria-label="上一张平面图">←</button>'+
 '<select id="planIndex86" aria-label="选择平面图">'+options+'</select>'+
 '<button data-act="'+entry(1)+'" aria-label="下一张平面图">→</button></div>'+
 '<p class="plateNote78">'+q.note+'</p><div class="bts">'+btn('返回图档','book/2')+btn('对照图'+q.fig,'one/'+main.key)+
 btn('去看场景','go/'+[1,3,0,6][index],'solid')+(current<0?'':btn('返回场景','back'))+'</div></div>');
 if(current===-1){try{history.replaceState(null,'',location.pathname+location.search+q.route)}catch{}}
 $('planIndex86').onchange=e=>openLayout(+e.target.value);
 connectPlate(q.width/q.height,q.width,i=>{turn(i);content.querySelector('.plateFrame78').focus({preventScroll:true})});
}


const catalogue=[['沿途对照',docSets.map(x=>x.id)],['建筑记录',['facade','reel','balcony','soffit','lounge','glass','foyer','roof','oldhall','past','oldflat','history','archive','street']],['论文图版',[...figureIds,'timeline','doors','layout','saleplan','workshop']],['局部详图',['front','bench','hall','sale','counter','upper','gallery','screen','talk','hotel','bay','bay-light','lip','sill','model']]];
const badge=(s)=>'<span class="kicker">'+s+'</span>';
const sheetNames=[
 ['从楼座向北看','旧影厅与今天的大堂','1∶100',4],
 ['广陵路的门头','南立面、平面与雨篷下的展橱','1∶50 · 1∶100',0],
 ['检票口两边','前厅、活动展桌与文创售卖区','1∶50 · 1∶40 · 1∶25',1],
 ['穿过展廊去看一场电影','环廊、胶片廊与放映区试排','1∶40',3],
 ['坐到有熊大堂的木架下','保留大堂侧幕，试换一格覆板','1∶50',5],
 ['从楼座前缘到观察窗','剖面对位与两处座席的视线','1∶50 · 1∶75',4]
];
const sheetKeys=sheetNames.map((s,i)=>'sheet-'+two(i+1));
sheetKeys.forEach((k,i)=>{pictureNames[k]='图纸 '+two(i+1)+'　'+sheetNames[i][0]});
catalogue.push(['A2 图册',sheetKeys]);
let disposePlate=null;
function detachPlate(){if(disposePlate){disposePlate();disposePlate=null}}
function openPlate(n){
 const key=sheetKeys[n],label=sheetNames[n];
 if(!key)return;
 const other=i=>'one/'+sheetKeys[(n+i+sheetKeys.length)%sheetKeys.length];
 const jump=label[3],subset=sheetKeys.map((k,i)=>'<button data-act="one/'+k+'" title="'+sheetNames[i][0]+'" aria-label="图纸 '+(i+1)+'，'+sheetNames[i][0]+'" '+(i===n?'aria-current="page"':'')+'>'+two(i+1)+'</button>').join('');
 openSheet(pictureNames[key],'<div class="plate78"><div class="plateTop78"><span>'+label[1]+'<small>'+label[2]+'</small></span><div><button id="minus78" aria-label="缩小图纸">−</button><button id="fit78" aria-label="显示全图">全图</button><button id="plus78" aria-label="放大图纸">＋</button></div></div>'+
  '<div class="plateFrame78" tabindex="0" aria-label="点细节放大，可拖动图纸或用方向键平移。">'+picture(key)+'</div>'+
  '<div class="plateStrip78"><button data-act="'+other(-1)+'" aria-label="上一张">←</button>'+subset+'<button data-act="'+other(1)+'" aria-label="下一张">→</button></div>'+
  '<p class="plateNote78">点图放大，拖动看细部。图示比例按 A2 原幅印出时计算。</p>'+
  '<div class="bts">'+btn('全部图纸','book/4')+btn('叠看新旧剖面','wipe')+btn('第 '+two(jump+1)+' 幕　'+info[jump].place,'go/'+jump,'solid')+(current<0?'':btn('回到场景','back'))+'</div></div>');
 connectPlate(594/420,3564,dir=>openPlate((n+dir+6)%6));
}
function connectPlate(ratio,pixels,turnPlate){
 const frame=content.querySelector('.plateFrame78'),img=frame.querySelector('img');
 img.style.aspectRatio=String(ratio);
 const quality=plateLoader84(frame,img);
 const minus=$('minus78'),plus=$('plus78'),fit=$('fit78');
 let zoom=1,limit=4,start=null,skip=false;
 const inside=(n,a,b)=>Math.min(b,Math.max(a,n));
 function compute(k,px,py){
  if(!frame.isConnected||!frame.clientWidth)return;
  const box=frame.getBoundingClientRect(),b=img.getBoundingClientRect(),width=Math.min(frame.clientWidth,frame.clientHeight*ratio);
  if(width<1)return;
  limit=Math.max(3,Math.min(14,pixels/width));zoom=inside(k,1,limit);
  const x=px===undefined?box.left+box.width*.5:px,y=py===undefined?box.top+box.height*.5:py;
  const u=inside((x-b.left)/(b.width||width),0,1),v=inside((y-b.top)/(b.height||width/ratio),0,1);
  quality.zoom(zoom);
  img.style.width=(width*zoom)+'px';
  const b1=img.getBoundingClientRect();
  if(zoom===1)frame.scrollTo(0,0);
  else{frame.scrollLeft+=b1.left+b1.width*u-x; frame.scrollTop+=b1.top+b1.height*v-y}
  frame.dataset.detail=zoom>1?'1':'0';
  fit.textContent=zoom<=1?'全图':Math.round(zoom*100)+'%';
  minus.disabled=zoom<=1;plus.disabled=zoom>=limit-.001;
 }
 minus.onclick=()=>compute(zoom/1.6);
 plus.onclick=()=>compute(zoom*1.6);
 fit.onclick=()=>compute(1);
 frame.onpointerdown=e=>{
  skip=false;if(e.button!==0||zoom<=1||e.pointerType==='touch')return;
  start=[e.clientX,e.clientY,frame.scrollLeft,frame.scrollTop];frame.setPointerCapture(e.pointerId)
 };
 frame.onpointermove=e=>{
  if(!start)return;
  const dx=e.clientX-start[0],dy=e.clientY-start[1];
  if(Math.abs(dx)+Math.abs(dy)>4)skip=true;
  if(skip){frame.scrollLeft=start[2]-dx;frame.scrollTop=start[3]-dy}
 };
 frame.onpointercancel=frame.onlostpointercapture=frame.onpointerup=()=>{start=null};
 frame.onclick=e=>{
   if(skip){skip=false;return}
   if(e.target===img||e.detail===0)compute(zoom>1?1:Math.max(2.2,2200/img.clientWidth),e.clientX,e.clientY)
 };
 frame.onkeydown=e=>{
  if(e.key==='+'||e.key==='='){e.preventDefault();plus.click()}
  if(e.key==='-'){e.preventDefault();minus.click()}
  if(e.key==='0'||e.key==='Enter'){e.preventDefault();if(zoom>1)fit.click();else plus.click()}
  if(zoom===1&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();turnPlate(e.key==='ArrowRight'?1:-1)}
 };
 img.onload=()=>{if(frame.isConnected)compute(zoom)};
 let observer=new ResizeObserver(()=>{if(frame.isConnected)compute(zoom);else observer.disconnect()});
 observer.observe(frame);compute(1);
 disposePlate=()=>{quality.dispose();observer.disconnect();img.onload=null};
}

const btn=(label,id,sel='ghost')=>'<button class="'+sel+'" data-act="'+id+'">'+label+'</button>';
const picture=(k,clas='')=>'<img draggable="false" class="'+clas+'" src="'+im(k)+'" alt="'+pictureNames[k]+'">';
function flash(s){clearTimeout(toastTimer);$('snack').textContent=s;$('snack').classList.add('show');toastTimer=setTimeout(()=>$('snack').classList.remove('show'),2800)}
function save(){
 if(free||current<0)return;
 const data={current,phase,version,storyPath,printId,triedTiers,foundFilm,focused,trial:trying?{floor:seatFloor,slide:projectSlide,pos:chairPos.map(p=>({...p}))}:null,progress:[...progress],clues:[...unlocked],ending:savedEnding};
 try{localStorage.setItem(memory,JSON.stringify(data))}catch(e){}
 resumeData=data
}
function updateResume(){
 if(!resumeData){try{resumeData=JSON.parse(localStorage.getItem(memory))}catch(e){}}
 let a=resumeData;if(!a||!Number.isInteger(a.current)||!Number.isInteger(a.phase)||!info[a.current]||!script[a.current][a.phase])return;
 $('resume').hidden=false;$('resume').textContent=a.ending?'再看结局 · '+(a.ending==='talk'?'围坐一桌':'并排坐下'):'继续上次的故事 · '+info[a.current].title
}
updateResume();
// Original environmental sounds only: the ticket stamp and ratchet of a projector.
function audioOn(){
 if(!window.AudioContext&&!window.webkitAudioContext)return false;
 if(!context){context=new (window.AudioContext||window.webkitAudioContext)();buffer=context.createBuffer(1,context.sampleRate*.33,context.sampleRate);let samples=buffer.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1}
 if(context.state==='suspended')context.resume().catch(()=>{});return true
}
function noise(duration,frequency,gain,when=0){
 if(!playSound||!context||document.hidden)return;
 const t=context.currentTime+when,n=context.createBufferSource(),v=context.createGain(),filter=context.createBiquadFilter();
 n.buffer=buffer;filter.type='lowpass';filter.frequency.value=frequency;v.gain.setValueAtTime(.00001,t);v.gain.exponentialRampToValueAtTime(gain,t+.004);v.gain.exponentialRampToValueAtTime(.00001,t+duration);
 n.connect(filter);filter.connect(v);v.connect(context.destination);n.start(t);n.stop(t+duration+.02)
}
function snap(){noise(.12,3100,.159);noise(.14,740,.183,.064)}
function hum(){
 clearInterval(toneTimer);toneTimer=null;
 if(!playSound||sheet.open||cover.hidden===false||!((current===6&&version==='show')||(current===4&&version==='past')))return;
 toneTimer=setInterval(()=>{noise(.092,430,.024);noise(.038,1470,.012,.06)},122)
}
$('audio').onclick=()=>{
 if(!audioOn()){flash('当前浏览器无法播放环境声');return}
 playSound=!playSound;const btn=$('audio'),nm=playSound?'关闭环境声':'开启环境声';
 btn.setAttribute('aria-pressed',String(playSound));btn.setAttribute('aria-label',nm);btn.title=nm;btn.innerHTML=ico(playSound?'sound':'mute');snap();hum();flash(playSound?'已开启脚步、检票与放映机声':'已静音')
};
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else flash('可横屏或添加到主屏幕浏览')}catch(e){flash('当前浏览器限制了全屏显示')}};
document.addEventListener('fullscreenchange',()=>{$('full').innerHTML=ico(document.fullscreenElement?'min':'full');$('full').setAttribute('aria-label',document.fullscreenElement?'退出全屏':'全屏')});
$('book').setAttribute('aria-label','建筑图档');$('photos').setAttribute('aria-label','影像对照');


function fallback(){
 if(searching)stopScope(true);
 if(trying)seatStop(true);
 $('leftTime')?.remove();document.body.classList.add('no-3d');
 if(finder)findMode(false);
 if(pairing)split(false);$('compareView').hidden=true;
 if(noGL)return;
 noGL=true;viewer?.pause();viewer=null;
 $('stage').replaceChildren();$('spots').replaceChildren();$('move').hidden=true;$('refocus').hidden=true;
 $('hint').innerHTML='图像导览　·　设备未开启三维加速';
 $('action').hidden=true;
 if(current>=0)flatView()
}
function flatView(){
 const model=([ {now:'facade',design:focused==='bench'?'view-bench':'view-front'},
  {now:'view-first',design:({shop:'view-sale',prop:'view-desk',stair:'view-stairs'})[focused]||'view-hall',join:'view-joined'},
  {now:'balcony',design:focused==='atrium'?'view-void':focused==='seat'?'view-seat':'view-upper'},
  {now:'reel',design:focused.startsWith('print')&&printId?printId:({corner:'view-case',end:'view-end',back:'view-end',portal:'view-entry'})[focused]||'view-gallery'},
  {today:'view-now',past:'view-then'},
  {today:({side:'view-side',garden:'glass',lobby:'view-lobby',arrival:'view-arrive',lane:'view-lane',overlook:'view-window',slat:'view-slat'})[focused]||'view-foyer',light:focused==='side'?'view-side':'view-slats'},
  {show:phase||printId?'view-show'+(printId||'past'):'view-screen',talk:'view-talk'+(printId||'past')}
  ])[current];
 const k=model?.[version]||info[current].image;
 $('back').style.backgroundImage='url("'+im(k)+'")';
 $('back').style.backgroundSize=catalogue[2][1].includes(k)||k==='archive'||k==='oldhall'||k==='past'?'contain':'cover';$('back').style.backgroundRepeat='no-repeat'
}
function openViewer(){
 if(!viewer&&!noGL)try{
   viewer=window.CinemaViewer({im,point:interact,pass:crossing,note:flash,lost:fallback,reduced});
   if(!viewer)fallback();else viewer.footstep(()=>noise(.22,450,.149))
 }catch(error){console.error(error);fallback()}
}
let skipped=false;
function crossing(n){
 if(busy)return;
 if(n==='lobby'||n==='lane'){
  if(current===5){
   if(n==='lane'){phase=5;focused='arrival'}
   else {phase=6;focused='lobby'}
   drawLocation()
  }
  return
 }
 if(current===n||!info[n])return;
 if(current===3&&n===6){go(6,0,'show',false,false,'door');return}
 if(current===6&&n===3){go(3,2,'design',false,false,'back');return}
 if(current===3&&n===4){go(n,0,info[n].start,false);return}
 const same=(n===0&&current===1)||(n===1&&current===0)||(n===2&&current===3)||(n===3&&current===2);
 const m=version==='now'&&info[n].modes.some(([k])=>k==='now')?'now':info[n].start;
 go(n,0,m,same,same)
}
function setPoint(name='home',ms=550){
 focused=name;
 if(noGL)flatView();else viewer?.place(name,ms)
}
function switchTo(m,key=null){
 if(!info[current].modes.some(x=>x[0]===m))return;
 version=m;if(key)focused=key;
 if(noGL)flatView();else viewer?.switchTo(m,key);
 snap();hum();save();drawState();drawPinList()
}
const outside=()=>current===5&&phase>=4&&phase<=5;
const sight=()=>outside()?(phase===4?'lane':'arrival'):current===5&&phase===6?'lobby':'home';
function drawState(){
 $('state').innerHTML=info[current].modes.map(([v,name])=>'<button data-ver="'+v+'" class="'+(v===version?'sel':'')+'" aria-pressed="'+(v===version)+'">'+name+'</button>').join('');
 const a=$('action'),t=info[current];$('compareView').hidden=noGL;
 a.hidden=noGL;a.innerHTML=ico('eye')+'<span>'+t.act+'</span>';a.onclick=()=>{if(!busy)interact(t.focus)};
 if(outside()){
  $('state').textContent='';$('compareView').hidden=true;
  a.lastElementChild.textContent=phase===4?'沿巷往里走':'从侧门进去';a.onclick=()=>interact(phase===4?'stroll':'enterLobby')
 }
 if(current===4&&version==='today'){a.lastElementChild.textContent='观察窗寻景';a.onclick=startScope}
 if(current===4&&version==='past'){a.lastElementChild.textContent='试坐旧影厅';a.onclick=seatStart}
 if(current===6){a.lastElementChild.textContent=version==='talk'?'走到桌旁':'坐下看电影'}
 if(current===3&&version==='design'&&(focused==='shelf'||focused.startsWith('print')||phase===1)){
   a.lastElementChild.textContent=printId?'再挑一张':'挑一张旧照';a.onclick=()=>{if(!busy)interact('print')}
 }
 if(current===3&&focused==='corner'&&version==='design'){a.lastElementChild.textContent='去窗前坐坐';a.onclick=()=>interact('portal')}
 if(current===3&&focused==='portal'&&version==='design'){a.lastElementChild.textContent='看放映方案';a.onclick=()=>interact('portal')}
 if(current===6&&focused==='print'){
   a.lastElementChild.textContent='看整间放映室';a.onclick=()=>{if(!busy){setPoint('home');drawState();drawPinList();save()}}
 }
 if(current===1&&focused==='shop'){a.lastElementChild.textContent='看上楼通道';a.onclick=()=>{if(!busy)interact('stair')}}
}
$('state').onclick=e=>{
 const b=e.target.closest('[data-ver]');if(!b||busy)return;
 const m=b.dataset.ver;
 if(m==='past'&&current===4&&!free){phase=1;switchTo(m);drawDialogue();return}
 if(m==='today'&&current===4&&phase===1&&!free){phase=2;switchTo(m);drawDialogue();return}
 if(current===5&&m==='today'&&phase===2&&!free){phase=1;switchTo(m,'slat');drawDialogue();return}
 if(current===5&&m==='light'&&!free){phase=2;switchTo(m,'slat');drawDialogue();return}
 if(current===6&&!free){interact(m);return}
 if(m==='join'&&current===1){switchTo(m,'table');if(!free){phase=3;drawDialogue()}return}
 if(current===1&&version==='join'&&phase===3&&!free)phase=0;
 if(current===3&&phase===1&&m==='now'&&!free)phase=0;
 if(current===1&&m==='now'&&['prop','shop','table'].includes(focused)&&!free)phase=0;
 const returnToEntry=current===1&&m==='now'&&['prop','shop','table'].includes(focused)||current===3&&m==='now'&&focused.startsWith('print');
 switchTo(m,returnToEntry?'home':null);drawDialogue()
};
function drawPinList(){
 if(!viewer||current<0)return;
 let hot=primary[current]?.[phase],groups=spots[current].map(([key,label,pt])=>({key,label,pt,hot:!free&&key===hot}));
 if(current===0&&version==='now'){groups[0].label='海报橱窗';groups[0].key='poster';groups[0].pt=[-5.607,1.864,.12]}
 if(current===0){groups[2].pt=[.03,10.741,.177];if(innerWidth<=370)groups[0].pt=[-4.683,2.823,.804]}
 if(current===1){
  if(innerWidth<=370&&focused==='home')groups[0].pt=[-1.572,1.196,-2.175];
  if(version==='now')groups=groups.filter(a=>!['ticket','shop'].includes(a.key));
  if(focused==='prop'&&version==='design')groups=!free?[{key:'note',label:'翻看背面',pt:[-1.907,1.132,-2.034],hot:false}]:[];
  if(focused==='ticket'||focused==='table'||focused==='ticketbooth')groups=groups.filter(a=>a.key!=='ticket');
  if(!['shop','stair','gates'].includes(focused))groups=groups.filter(a=>a.key!=='stair');
  if(version==='join')groups=groups.map(p=>p.key==='ticket'?{...p,key:'tableOnly',label:'长桌',pt:[-2.18,1,-3.42]}:p)
 }
 if(current===2&&innerWidth<=370)groups[0].pt=[-1.191,1.107,-3.621];
 if(current===2&&version==='now'){groups[1].label='窗下展台';groups[1].key='windowCase'}
 if(current===2&&version==='design')groups[1].pt=[-1.872,.662,-.596];
 if(current===3&&version==='design'&&(phase===1||focused==='shelf'||focused.startsWith('print'))){
  groups=groups.filter(a=>a.key!=='shelf');
  groups.unshift({key:'print',label:printId?'翻相册':'挑一张照片',pt:[-1.85,1.154,-9.105-(Math.max(0,album.findIndex(i=>i.id===printId)))*2.332],hot:!free})
 }
 if(current===3&&focused.startsWith('print')&&version==='design')groups=[];
 if(current===3&&version==='design'&&!focused.startsWith('print')){
   if(focused!=='corner'&&focused!=='portal')groups.push({key:'corner',label:'院名转角',pt:[-2.142,1.871,-16.352]});
   if(focused==='corner')groups=[{key:'portal',label:'去窗前坐坐',pt:[-1.026,.573,-15.95],hot:true},{key:'end',label:'观察窗',pt:[2.441,1.576,-17.62]}];
   else groups.push({key:'portal',label:focused==='portal'?'看放映方案':'观察窗后座位',pt:[-1.023,.53,-15.866],hot:focused==='portal'})
 }
 if(current===3&&version==='now'){groups[0].label='院名装置';groups[0].key='redName';groups[0].pt=[-.728,1.234,-9.364]}
 if(current===4){
  if(version==='today'){groups[0].pt=[.509,4.736,-3.62];groups[0].label='看旧影厅';groups[1].pt=[.041,3.587,-.079];groups[1].label='树池上方';groups[2].label='临庭玻璃墙'}
  else{groups[0].key='today';groups[0].label='回到今天';groups[1].label='池座试坐';groups[1].key='sit';groups[1].pt=[-1.893,1.573,-4.626];groups=groups.filter(p=>p.key!=='sideview')}
 }
 if(current===5){groups=groups.filter(a=>(a.key!=='roof'||focused==='slat'||free)&&(a.key!=='side'||focused==='side'||focused==='garden'||focused==='foyer'||free))}
 if(outside()){
   groups=phase===4?[{key:'stroll',label:'沿巷往北',pt:[-11.618,1.106,16.334],hot:true}]:
    [{key:'enterLobby',label:'由西侧入内',pt:[-9.887,1.678,1.406],hot:true}]
 }
 if(current===5&&phase===6)groups=[{key:'inside',label:'走到树池旁',pt:[-2.926,1.238,-.896],hot:true},{key:'window',label:'回望二楼',pt:[-.021,5.753,6.445]}];
 if(current===6){
  if(focused==='print')groups=[];
  else if(version==='show'){
   groups=groups.filter(a=>a.key!=='talk');
   if(free||phase>0)groups=groups.map(a=>a.key==='show'?{...a,key:'print',label:'换张旧照'}:a)
  }else groups=[{key:'print',label:'桌上的照片',pt:[.051,.836,.18],hot:!free}];
  if(focused!=='print'&&(free||focused==='exit'||focused==='door'||phase>0))groups.push({key:'exit',label:'回展廊',pt:[2.892,1.473,-1.753]})
 }
 viewer.drawPins(groups.sort((a,b)=>Number(b.hot)-Number(a.hot)))
}

// Five observations go onto the back of a narrative prop. They never gate the visit.
const clues=[
 ['等人','广陵路两根红柱','外婆会躲在海报旁边，等外公找她。',0],
 ['买票','前厅的旧票窗','池座是楼下一整片座位的叫法。排号还是看不清。',1],
 ['认路','环廊的栏杆','第一次朝下看，看到的是检票口。再往里走才是楼座。',2],
 ['找座','原厅观察窗','树池就在当年的池座区。远处那面玻璃，原来是银幕那一端。',4],
 ['见面','有熊大堂','外公挪开布袋子，给我留了个位子。',5]
];
function collect(){
 if(free)return;
 const n=current===0&&phase===1?0:current===1&&phase===1?1:current===2&&phase===1?2:current===4&&phase>=1?3:current===5&&phase>=1&&phase<=3?4:-1;
 const tag=$('stub');
 if(n>=0&&!unlocked.has(n)){
  unlocked.add(n);tag.classList.remove('inked');void tag.offsetWidth;tag.classList.add('inked')
 }
 tag.querySelector('b').textContent=unlocked.size+' / 5'
}
function showClues(){
 if(current<0||free)return;
 const rows=clues.map(([name,title,msg,i],n)=>{
  const got=unlocked.has(n);
  return '<button class="clueitem '+(got?'found':'')+'" data-act="go/'+i+'"><strong>'+(got?'✓':two(n+1))+'</strong><span><b>'+name+'　'+title+'</b><small>'+(got?msg:'去'+info[i].place+'看看')+'</small></span>'+ico('next')+'</button>'
 }).join('');
 openSheet('半张电影票　/　找到 '+unlocked.size+' 处线索','<div class="notebook"><section><button data-act="flip" id="prop" aria-label="翻转半张电影票" aria-pressed="false"><span class="stubface"><i>★　广 陵 路　★</i><strong>蘇北電影院</strong><b>池　座<em>　　排　　 座</em></b><small>SUBEI CINEMA</small></span><span class="stubface verso">下回，<br>换你带我去。</span></button><button class="flip-it" data-act="flip">翻到背面　↻</button><p class="aside">排号磨掉了。外公坐过的地方，还认得出来吗？</p></section><section>'+rows+'</section></div><div class="bts">'+btn('继续导览','back','solid')+btn('看座席登记','one/archive')+btn('看导览地图','map')+'</div>')
}
$('stub').onclick=showClues;

function drawDialogue(){
 collect();
 const d=$('dialogue');d.hidden=free||hidden;$('expand').hidden=free||!hidden;
 $('freebar').hidden=!free;
 $('freebar').querySelector('span').textContent=two(current+1)+' / 07　'+info[current].place;
 $('prev').setAttribute('aria-label','上一站');$('next').setAttribute('aria-label','下一站');
 if(!free){
  let [who,text,options]=script[current][phase];
  if(current===0&&phase===2&&version==='now')text='屋顶是红星和院名，雨篷下面两侧各有一组海报。我试着找外公当年等人的位置。';
  if(current===1&&version==='now'&&phase===2)text='检票口后面就是片盒墙，楼梯藏在右手。要是往这里放个售卖柜，上楼的人还走得过去吗？';
  if(current===2&&version==='now'&&phase===2)text='窗下展柜一字排开。外公当年坐的地方，还得往北走。';
  if(current===3&&version==='now'&&phase===0)options=[['走近红字','redName'],['看看新布置','shelf']];
  if(current===0&&version==='now'&&phase!==1)options=[['看一眼门头','sign'],['看海报橱窗','poster']];
  if(current===1&&version==='now'&&phase===0)options=[['看看检票口','gates'],['从展桌找票','ticket']];
  if(current===4&&phase===0&&version==='today'&&!noGL){
    options=[[foundFilm===3?'再看圆窗':'用圆窗找座','lens'],['回到旧影厅','rewind']];
    if(foundFilm===3)text='我把银幕和池座都对上了。那张被撕掉一半的票，总算有了着落。我想在那排椅子里挑一把坐坐。'
  }
  if(current===4&&phase===1&&version==='past'&&!noGL){
    options=[['换座试坐','sit'],['回到今天','today']];
    if(triedTiers===3)text='楼上看得见整片池座。坐到楼下才发现，一排排椅背全朝着同一块银幕。';
    else if(triedTiers===1)text='外公那张票只能认出是池座，排号已经磨掉了。我想去楼上坐一次，看看跟楼下差多少。';
    else if(triedTiers===2)text='从楼上看，底下一排排椅子一直伸到台前。外公当年就坐在那儿。我也想下去坐坐。'
  }
  if(current===4&&version==='today'&&focused==='screen')text='远处那排玻璃正对着我们。从前坐在楼下看的银幕，大致就在那一端。';
  if(current===4&&version==='today'&&focused==='across')text='靠边的白色幕布是有熊大堂已有的设施。过去整座影厅共用的银幕，在远处那道玻璃墙的一端。';
  if(current===5&&phase===0&&version==='light')text='从木条缝里再往上看，那几根老梁露出来了。';
  if(current===3&&version==='design'&&phase===1){
    const item=selectedPrint();
    if(item){who='我 · 相册';text=item.response}
    options=[['看剖面','axon'],[item?'换一张':'挑张旧照','print'],['到窗边','end']]
  }
  if(current===3&&version==='design'&&focused==='corner'){
   who='我';text='转过这几个红字，前面就是窗了。外公叫我挑一张照片，说等会儿可以把它放大了看。';
   options=[['去窗前坐坐','portal'],['去观察窗','end']]
  }
  if(current===3&&version==='design'&&focused==='portal'){
   who='我';text='坐在这里能看见底下的大厅。我给外公打电话，他说想把带来的照片投到银幕上去。';
   options=[['先看放映方案','portal'],['走近观察窗','end']]
  }
  if(current===3&&focused==='back'){
    who='我';text='我又回到展廊。透过观察窗，能看见一道道木梁横穿大厅。';
    options=[['回展架','shelf'],['从窗口看','next']]
  }
  if(current===6){
   const item=selectedPrint();
   if(phase===0&&item)text='我从相册里拿出《'+item.title+'》。放映员正试着对焦，外公问我，想上银幕看，还是摊在桌上看？';
   if(phase===0&&focused==='door')text='我先替外公留了位置。刚坐下就听他在门口喊我。我们并排看，还是围着桌子聊？';
   if(phase===1||phase===2){
    const talk=phase===2,s=item||album[0];
    text=talk?s.talk:s.line;who=talk?'我':'外公';
    options=[['换张旧照','print'],[talk?'看放映':'去围坐',talk?'show':'talk'],['收好票根','finish']]
   }
  }
  if(current===6&&focused==='exit'){who='我';text='外公还在收照片。我想再去展廊，从窗边往下看一眼。';options=[['留下来','show'],['走回展廊','exit']]}
  if(noGL)flatView();
  $('who').textContent=who;$('line').textContent=text;
  $('options').innerHTML=options.map(([t,k],i)=>'<button data-do="'+k+'">'+(k==='split'&&noGL?'对照剖面':t)+(i===options.length-1?ico('next'):'')+'</button>').join('')
 }
 drawPinList();save()
}
function drawLocation(){
 $('station').innerHTML='<b>'+two(current+1)+'</b>'+(outside()?'西侧巷道':info[current].place)+ico('down');
 $('progress').innerHTML=info.map((s,i)=>'<button class="'+(i===current?'active':progress.has(i)?'done':'')+'" title="'+two(i+1)+' '+s.place+'" aria-label="前往'+s.place+'" data-step="'+i+'"></button>').join('');
 document.title=info[current].place+' · 外公的座位';
 const code='#'+(free?'view':'walk')+'/'+(current+1)+(outside()?'/lane':'');
 try{history.replaceState(null,'',code)}catch(e){}
 if(!noGL)$('hint').lastElementChild.textContent=innerWidth<680?'摇杆行走　·　拖动画面环视':'拖动环视　·　点击地面或用 WASD 行走　·　红点推进剧情';
 drawState();drawDialogue()
}

// Matched-camera overlays. The mask moves independently from the orbit gesture.
const pairs=[
 ['now','design','现状门头','候场门廊'],['now','design','中部陈列','西侧展桌'],
 ['now','design','临窗展柜','环廊留空'],['now','design','原有陈列','折面展架'],
 ['past','today','旧影厅','今天的大堂'],['today','light','连续覆板','疏排木条'],
 ['show','talk','十二席放映','六人围坐']
];
let pairing=false,pct=50;
const slider=$('wipeHandle');
function setCut(t){
 pct=Math.max(4,Math.min(96,Math.round(t*10)/10));
 document.documentElement.style.setProperty('--wipe',pct+'%');
 slider.setAttribute('aria-valuenow',String(pct));slider.setAttribute('aria-valuetext','左侧 '+two(Math.round(pct))+'%')
}
function split(on){
 if(on===pairing)return;
 if(on&&(!viewer||busy||current<0||noGL||outside()))return;
 const [a,b,aa,bb]=pairs[current]||[];
 if(on){
   let room=current===1&&version==='join';
   if(!viewer.compare([room?'design':a,room?'join':b]))return;
   $('eraL').textContent=room?'日常展桌':aa;$('eraR').textContent=room?'合桌共读':bb;setCut(50)
 }else viewer?.compare(null);
 pairing=on;$('compareDock').hidden=!on;walk.classList.toggle('pairing',on);
 document.body.classList.toggle('compare-on',on);$('compareView').setAttribute('aria-pressed',String(on));
 if(on)slider.focus({preventScroll:true});else{$('stage').focus({preventScroll:true});viewer?.renew()}
}
$('compareView').onclick=()=>split(!pairing);$('endCompare').onclick=()=>split(false);
slider.onpointerdown=e=>{if(e.button!==0)return;slider.setPointerCapture(e.pointerId);e.preventDefault();setCut(e.clientX/innerWidth*100)};
slider.onpointermove=e=>{if(slider.hasPointerCapture(e.pointerId))setCut(e.clientX/innerWidth*100)};
slider.ondblclick=()=>setCut(50);
slider.onkeydown=e=>{
 let d={Home:4,End:96,ArrowLeft:pct-3,ArrowRight:pct+3,ArrowUp:pct+3,ArrowDown:pct-3}[e.key];
 if(d!=null){e.preventDefault();e.stopPropagation();setCut(d)}
};

function go(n,step=0,v,immediate=false,keep=false,resumeKey=''){
 if(searching)stopScope();
 if(trying)seatStop(true);
 if(finder)findMode(false);
 if(pairing)split(false);
 if(busy||!info[n])return;
 savedEnding='';
 const first=current===-1;$('snack').classList.remove('show');
 if(sheet.open)sheet.close();
 if(!v||!info[n].modes.some(([m])=>m===v))v=info[n].start;
 if(!script[n][step])step=0;
 busy=true;hidden=false;viewer?.stop();
 const cut=$('cut'),instant=reduced||immediate;
 cut.firstElementChild.textContent='第 '+two(n+1)+' 幕　/　'+info[n].position;
 cut.querySelector('b').textContent=info[n].title;
 cut.lastElementChild.textContent=current===3&&n===6?'切换到放映区试排，和外公一起看电影。':current===6&&n===3?'回到展廊，去看原来的池座。':n===5?'下楼回到广陵路，绕行西巷，由酒店入口进入。':n===6?'从西巷回到广陵路，经电影院正门上二楼。':info[n].intro;
 if(!instant){cut.classList.add('fade');snap()}
 const begin=()=>{
  const prev=current;current=n;phase=step;if(n===6||(n>=3&&printId))prepareRoll(printId);version=v;focused='home';progress.add(n);
  cover.hidden=true;walk.hidden=false;document.body.dataset.screen='walk';
  focused=resumeKey&&/^[a-z]+[012]?$/.test(resumeKey)?resumeKey:sight();openViewer();
  if(viewer)try{
   viewer.setPrint(printId);viewer.set(n,v,focused,keep);
   if(!keep&&prev===1&&n===2&&free)focused='home'
  }catch(e){console.error(e);fallback()}
  if(noGL)flatView();drawLocation();hum();
  function end(){
   busy=false;cut.classList.remove('fade');if(viewer)viewer.renew();
   if(!keep)$('stage').focus({preventScroll:true})
  }
  if(instant)end();else setTimeout(end,first||n===5||n===6?860:565)
 };
 if(instant)begin();else setTimeout(begin,225)
}
function interact(k){
 if(busy||current<0)return;
 $('snack').classList.remove('show');
 if(!free&&hidden)hidden=false;
 if(!free)savedEnding='';
 const look=(pos,nextStep,m,ms=600)=>{
   if(m&&m!==version)switchTo(m);
   setPoint(pos,ms);
   if(!free&&nextStep!=null)phase=nextStep;
   drawState();drawDialogue()
 };
 if(k==='lens'){startScope();return}
 if(k==='sit'){seatStart();return}
 if(k==='next'){go(current+1);return}
 if(k==='west'){go(5,4,'today');return}
 if(k==='poster'){look('bench',1,'now',830);return}
 if(k==='corner'){look('corner',null,'design',960);return}
 if(k==='portal'){
   if(focused==='portal')crossing(6);
   else look('portal',null,'design',935);
   return
 }
 if(k==='exit'){if(focused==='exit')crossing(3);else look('exit',null);return}
 if(k==='redName'){look('shelf',0,'now');return}
 if(k==='windowCase'){look('seat',2,'now');return}
 if(k==='tableOnly'){look('table',3,'join');return}
 if(k==='print'){openAlbum();return}
 if(k==='note'){showClues();$('prop')?.click();return}
 if(k==='pair'){showPair(current);return}
 if(k==='split'){if(noGL)showPair(current);else split(true);return}
 if(k==='section'){showMap('wipe');return}
 if(k==='axon'||k==='register'){showOne(k==='register'?'archive':k);return}
 if(k==='finish'){finale(version);return}
 snap();
 switch(current){
 case 0:
  if(k==='sign')look('sign',2);
  if(k==='bench')look('bench',1,'design',900);
  if(k==='door'){
    if(free||phase===1||focused==='door')go(1);
    else look('door',1,null,910)
  }
  break;
 case 1:
  if(k==='ticket')look('prop',1,'design');
  if(k==='ticketbooth')look('ticket',1);
  if(k==='join')look('table',3,'join');
  if(k==='ungroup')look('table',1,'design');
  if(k==='gates')look('gates',null);
  if(k==='shop')look('shop',2,'design');
  if(k==='stair'){
   if(focused==='stair')go(2);
   else look('stair',2,'design')
  }
  break;
 case 2:
  if(k==='seat')look('seat',2,'design');
  if(k==='atrium')look('atrium',1);
  if(k==='way'){if(free||phase===1||phase===2||focused==='way')go(3);else look('atrium',1)}
  break;
 case 3:
  if(k==='before'){look('home',0,'now');flash('对照现状　·　大字装置占用通道的一侧')}
  if(k==='shelf')look('shelf',1,'design');
  if(k==='reel')look('reel',1);
  if(k==='end'){if(focused==='end')go(4);else look('end',2,null,930)}
  break;
 case 4:
  if(k==='rewind')look('home',1,'past');
  if(k==='today')look('home',2,'today');
  if(['screen','tree','across','sideview'].includes(k))look(k==='sideview'?'across':k,null);
  break;
 case 5:
  if(k==='stroll'){
    const done=()=>{if(current!==5||phase!==4)return;phase=5;focused='arrival';drawLocation()};
    if(!viewer){done();flatView();break}
    viewer.place('bend',3330,()=>{if(current===5&&phase===4)viewer.place('arrival',1870,done)});break
  }
  if(k==='returnWest'){phase=4;setPoint('lane',0);drawLocation();break}
  if(k==='enterLobby'){
    const done=()=>{if(current!==5)return;phase=6;focused='lobby';drawLocation()};
    if(viewer)viewer.place('lobby',1740,done);else done();break
  }
  if(k==='window'){setPoint('overlook');save();break}
  if(k==='inside'){
    const joined=phase===6;phase=0;setPoint('home',joined?990:0);drawLocation();break
  }
  if(k==='slat')look('slat',version==='light'?2:1);
  if(k==='side')look('side',3);
  if(k==='open')look('slat',2,'light');
  if(['garden','wall','roof'].includes(k))look(k,null);
  break;
 case 6:
  if(k==='talk'||k==='show'){storyPath=k;look(printId?'print':'home',k==='talk'?2:1,k);save()}
  if(k==='aisle')look(version==='talk'?'print':'aisle',version==='talk'?2:1);
  break;
 }
}
function home(){
 if(searching)stopScope();
 if(trying)seatStop(true);
 if(finder)findMode(false);
 if(pairing)split(false);
 if(busy)return;
 if(sheet.open)sheet.close();
 viewer?.pause();current=-1;document.body.dataset.screen='cover';cover.hidden=false;walk.hidden=true;
 document.title='外公的座位 · 苏北电影院 3D 导览';hum();updateResume();
 try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
}
function replay(n=0,isFree=false){triedTiers=seatFloor=foundFilm=0;projectSlide=2;chairPos[0]={r:11,c:17};chairPos[1]={r:2,c:16};progress=new Set();unlocked=new Set();free=isFree;storyPath='';savedEnding='';printId='';go(n)}
$('home').onclick=home;$('play').onclick=()=>replay();
$('freedom').onclick=()=>replay(0,true);
$('resume').onclick=()=>{
 if(!resumeData)return;
 reopenStory(resumeData)
};
$('progress').onclick=e=>{let s=e.target.closest('[data-step]');if(s)go(+s.dataset.step)};
$('options').onclick=e=>{let s=e.target.closest('[data-do]');if(s)interact(s.dataset.do)};
$('collapse').onclick=()=>{hidden=true;drawDialogue()};
$('expand').onclick=()=>{hidden=false;drawDialogue()};
$('refocus').onclick=()=>{setPoint(sight());drawState();drawPinList()};
$('prev').onclick=()=>go((current+6)%7);$('next').onclick=()=>go((current+1)%7);
window.addEventListener('keydown',e=>{
 if(sheet.open||busy||current<0||e.metaKey||e.ctrlKey||e.altKey)return;
 if(searching){scopeKeys(e);return}
 if(trying){handleSeatKey(e);return}
 if(e.code==='KeyL'&&!e.repeat){startScope();return}
 if(e.code==='KeyV'&&!e.repeat){seatStart();return}
 if(e.code==='KeyP'&&!e.repeat&&!noGL){
  e.preventDefault();if(pairing)savePicture();else findMode(!finder);return
 }
 if(finder){
   if(e.key==='Escape'){e.preventDefault();findMode(false)}
   if(e.code==='KeyR'&&!e.repeat)setPoint(sight());
   if((e.code==='Space'||e.key==='Enter')&&!e.repeat&&e.target.tagName!=='BUTTON'){e.preventDefault();savePicture()}
   return
 }
 if(e.code==='KeyC'&&!e.repeat){split(!pairing);return}
 if(pairing){if(e.key==='Escape'||e.code==='KeyE'||e.key==='Enter')split(false);return}
 if(e.key==='Escape'&&!free){hidden=!hidden;drawDialogue()}
 if(e.code==='KeyH')showHelp();
 if(e.code==='KeyT'&&!e.repeat)showClues();
 if(e.code==='KeyR')$('refocus').click();
 if(e.code==='KeyM')showMap();
 if(e.code==='KeyF')showPair(current);
 if(e.code==='KeyE'&&!e.repeat&&!free){$('options').lastElementChild?.click()}
 if(e.code==='KeyE'&&free)$('next').click()
});
window.addEventListener('resize',()=>{if(current>=0&&viewer){$('hint').lastElementChild.textContent=innerWidth<680?'摇杆行走　·　拖动画面环视':'拖动环视　·　点击地面或用 WASD 行走　·　红点推进剧情';viewer.renew()}});


const stageNotes=()=>{
 if(trying)return ['旧影厅试坐','历史座区示意',seatZone()];
 const part=outside()?'西侧巷道':info[current].place;
 let status=outside()?'路径示意':version==='past'?'历史复原示意':['now','today'].includes(version)?'现状示意':'设计提案';
 const choice=outside()?'另行入内':info[current].modes.find(([k])=>k===version)?.[1];
 if(pairing)status=current===6||current===1&&version==='join'?'提案两用':current===4?'历史及现状示意':'现状示意与设计提案';
 return [part,status,pairing?$('eraL').textContent+'  /  '+$('eraR').textContent:choice]
};
function findMode(on){
 if(on&&(current<0||busy||pairing||noGL))return;
 finder=on;document.body.classList.toggle('finder',on);
 $('cameraBar').hidden=!on;viewer?.lock(on);
 if(on){
   const [place,status,mode]=stageNotes(),bar=$('cameraBar');
   bar.querySelector('b').textContent=two(current+1)+'　'+place;
   bar.querySelector('span').textContent=status+(['现状','今天'].includes(mode)?'':' · '+mode)
 }
 $('stage').focus({preventScroll:true});viewer?.renew()
}
function savePicture(){
 const art=viewer?.capture(pct*.01);if(!art){flash('画面还在加载，请稍后再拍');return}
 const [place,kind,variant]=stageNotes(),w=art.width,h=art.height,unit=Math.max(10,Math.min(w*.023,h*.047)),bar=Math.round(unit*(w>h?3.79:4.43));
 const a=document.createElement('canvas');a.width=w;a.height=h+bar;
 const q=a.getContext('2d',{alpha:false});q.fillStyle='#211d18';q.fillRect(0,0,w,h+bar);q.drawImage(art,0,0);
 const margin=Math.round(unit*1.17);
 if(pairing){q.fillStyle='#ec3326';const line=Math.max(2,Math.round(w/490));q.fillRect(Math.round(w*(pct/100)-line*.5),0,line,h)}
 q.fillStyle='#b73123';q.fillRect(margin,h+bar*.25,Math.max(2,unit*.116),bar*.5);
 q.textBaseline='middle';q.textAlign='left';q.fillStyle='#fff6dd';
 q.font='bold '+unit+'px "Songti SC",SimSun,serif';
 q.fillText('苏北电影院　/　'+place,margin*1.63,h+bar*.52,w*.48);
 q.textAlign='right';q.fillStyle='#dfcbab';q.font='500 '+unit*.726+'px Arial,"Songti SC",SimSun,serif';
 q.fillText(two(current+1)+'　'+kind,w-margin,h+bar*.35,w*.402);
 q.fillStyle='#fff4de';q.font='600 '+unit*.863+'px "Songti SC",SimSun,serif';q.fillText(variant,w-margin,h+bar*.665,w*.402);
 const link=document.createElement('a');link.download='苏北电影院_'+two(current+1)+'_'+place+'_'+(pairing?'同屏对照':kind)+'_'+Math.floor(Date.now()/1000)+'.jpg';
 try{
   link.href=a.toDataURL('image/jpeg',.965);link.click();snap();
   document.body.classList.remove('savedFilm');void document.body.offsetWidth;document.body.classList.add('savedFilm');
   setTimeout(()=>document.body.classList.remove('savedFilm'),360)
 }catch(e){flash('当前浏览器限制了图片保存')}
}
$('cameraMode').onclick=()=>findMode(true);
$('turnBack').onclick=()=>findMode(false);
$('viewReset').onclick=()=>setPoint(sight());
$('shutter').onclick=$('saveCompare').onclick=savePicture;
function openSheet(title,text){
 detachPlate();
 if(pairing)split(false);
 viewer?.stop();viewer?.lock(true);clearInterval(toneTimer);
 $('sheetName').textContent=title;content.innerHTML=text;
 if(!sheet.open)sheet.showModal();
 $('close').focus({preventScroll:true});content.scrollTop=0;
}
function closeSheet(){if(sheet.open)sheet.close()}
$('close').onclick=closeSheet;
sheet.addEventListener('close',()=>{
 if(current===-1&&/^#(?:fig|plans)/.test(location.hash)&&!sheet.open){try{history.replaceState(null,'',location.pathname+location.search)}catch{}}
 if(!sheet.open){detachPlate();viewer?.lock(false);hum()}
});
sheet.addEventListener('click',e=>{if(e.target===sheet){let a=sheet.getBoundingClientRect();if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)closeSheet()}});
content.onclick=e=>{
 let a=e.target.closest('[data-act]')?.dataset.act;if(!a)return;
 let [k,str]=a.split('/'),i=Number(str);
 if(k==='choose'&&album[i]){
   printId=album[i].id;prepareRoll(printId);viewer?.setPrint(printId);closeSheet();snap();
   if(current===3){
     if(version!=='design')switchTo('design');
     if(!free)phase=1;
     setPoint('print'+i,670)
   }else if(current===6){
     if(!free)phase=version==='talk'?2:1;
     setPoint('print',560)
   }
   drawState();drawDialogue();save()
 }
 if(k==='go'){closeSheet();if(current<0)free=true;go(i)}
 if(k==='lane'){closeSheet();if(current<0)free=true;go(5,4,'today')}
 if(k==='book')showBook(i);
 if(k==='one')showOne(str);
 if(k==='pair')showPair(i);
 if(k==='map')showMap();
 if(k==='wipe')showMap('wipe');
 if(k==='help')showHelp();
 if(k==='about')about();
 if(k==='home')home();
 if(k==='back')closeSheet();
 if(k==='free'){
  const n=Math.max(0,current);
  if(current<0)replay(n,true);
  else{free=true;go(n,outside()||current===5&&phase===6?phase:0,version,true,true)}
 }
 if(k==='story'){
   if(current<0)replay(0);
   else{free=false;savedEnding='';go(current,0,info[current].start,true)}
 }
 if(k==='alt'){
   closeSheet();savedEnding='';interact(version==='show'?'talk':'show')
 }
 if(k==='zoom')e.target.classList.toggle('zoomin');
 if(k==='card')downloadTicket();
 if(k==='flip'){
   let card=$('prop'),on=card.classList.toggle('turned');
   card.setAttribute('aria-pressed',String(on));content.querySelector('.flip-it').textContent=on?'回到正面　↻':'翻到背面　↻';snap()
 }
};
// Section extent and register are shared by the CAD plates, the A2 prints and this reader.
const frameX=x=>((x+5.65)/51.2*1240),frameY=y=>52+(12.729-y)*1240/51.2;
const stops77=[
 [-1.41,1.02,103,424,'门廊','雨篷',-1.41,1.0],
 [3.496,1.33,285,424,'售票前厅','前厅',3.43,1.18],
 [4.188,4.298,217,26,'二层环廊','放映室',3.87,5.15],
 [12.859,4.56,426,26,'胶片展廊','楼座',12.816,5.31],
 [19.044,4.801,621,26,'观察窗','楼座前排',17.86,4.78],
 [27.836,1.491,846,424,'有熊大堂','池座',27.843,1.06],
 [16.006,4.263,482,424,'放映试排','楼座旁',15.694,5.106]
];
let mapMode=0,regPos=48;
const stopImage=['view-bench','view-hall','view-upper','view-gallery','view-then','view-lobby','view-showpast'];
function routeMap(){
 return '<div class="secrail"><div class="secside"><b>南 北 纵 剖 面</b><span>广陵路在左，庭院在右</span></div><div class="field77" role="group" aria-label="切换剖面">'+
 ['今天','旧影厅','叠看'].map((s,i)=>'<button type="button" data-sec="'+i+'" aria-pressed="'+(mapMode===i)+'">'+s+'</button>').join('')+
 '</div><button class="big77" type="button" aria-label="放大建筑剖面" aria-pressed="false">放大  ＋</button></div>'+
 '<div id="scope77" tabindex="0" class="rail77" aria-label="可左右滚动的南北纵剖面"><div class="drawing77"><img class="cad77" src="'+im('section-new')+'" alt="现状纵剖面，观察窗下方是原池座区"><img class="cad77 old77" src="'+im('section-old')+'" alt="旧影厅纵剖面，楼座与池座都面向北端银幕">'+
 '<svg class="route" viewBox="0 0 1240 452" role="group" aria-label="七处行走位置及原座区"></svg>'+
 '<button type="button" role="slider" aria-label="新旧剖面分界线，左边为旧厅" aria-valuemin="0" aria-valuemax="100" aria-valuenow="48" class="blade77"><b>‹  ›</b></button></div></div>'+
 '<div class="meta77"><span id="secNote" aria-live="polite"></span><button data-act="one/axon">楼座局部 ↗</button></div>'
}
function mountSection(){
 const wrap=$('scope77'),stage=wrap.querySelector('.drawing77'),v=stage.querySelector('.route'),blade=stage.querySelector('.blade77'),big=content.querySelector('.big77');
 const aX=frameX(17.86),bX=frameX(19.03);
 const highlight=n=>progress.has(n)?'#536d60':'#1b2122';
 let zoom=false;
 function marks(){
  function ray(x,y,u,h){
   return '<path d="M'+frameX(x)+' '+frameY(y)+'L'+frameX(u)+' '+frameY(h)+'" fill="none" stroke="#fff" stroke-width="6"/><path d="M'+frameX(x)+' '+frameY(y)+'L'+frameX(u)+' '+frameY(h)+'" fill="none" stroke="#e82116" stroke-width="3.4" stroke-linecap="round"/>';
  }
  const lab=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#121919" style="font:700 21px var(--serif);paint-order:stroke;stroke:white;stroke-width:6px;stroke-linejoin:round">'+t+'</text>';
  const mark=(x,y,c)=>'<circle r="5.5" stroke="#fff" stroke-width="2.2" fill="'+c+'" cx="'+frameX(x)+'" cy="'+frameY(y)+'"/>';
  let old=mapMode===1;
  let inks=mapMode===2?
    '<g fill="#171919">'+lab(119,34,'旧影厅')+lab(1109,34,'今天')+
    '<path d="M'+aX+' 44V376 M'+bX+' 44V376" stroke="#e52114" stroke-width="2.2" stroke-dasharray="8 6"/>'+
    '<path stroke="#e52114" stroke-width="3" d="M'+aX+' 372H'+bX+'"/>'+lab((aX+bX)/2,428,'楼座前缘与窗台相距约 1.2 米')+'</g>':
    old?ray(17.16,4.75,36.85,2.56)+ray(24.08,.98,36.85,2.56)+mark(36.85,2.56,'#ed2916'):ray(18.77,4.79,26.015,.55)+mark(26.015,.55,'#ed2916');
  if(mapMode!==2){
   inks+=lab(1007,26,old?'银幕':'玻璃墙')+'<path d="M1007 37L'+frameX(36.939)+' '+frameY(4.734)+'" stroke="#1e2425" fill="none" stroke-width="1.7"/>'+mark(36.94,4.731,'#101919');
   inks+=stops77.map(([x,y,u,w,t,ot,ox,oy],n)=>{
    if(old&&n===6)return '';
    if(old){x=ox;y=oy;t=ot}
    let a=frameX(x),b=frameY(y),mx=u+(n===6?37:0),color=current===n?'#eb271b':highlight(n),y2=w===26?54:396,sy=w===26?45:405;
    if(n===6)t+='＊';
    let d='M'+mx+' '+sy+' V'+y2+' L'+a+' '+b;
    return '<g data-act="go/'+n+'" tabindex="0" role="button" aria-label="第'+(n+1)+'幕，'+info[n].place+'" class="secPin">'+
    (n===6?'':'<path d="'+d+'" stroke="#fff" fill="none" stroke-width="4.8"/><path d="'+d+'" stroke="'+color+'" fill="none" stroke-width="1.85" '+(n===6?'stroke-dasharray="6 4"':'')+'/>'+mark(x,y,color))+
    '<rect x="'+(u-87)+'" y="'+(w-24)+'" width="174" height="48" fill="transparent"/><circle class="secBadge" fill="'+color+'" cx="'+(u-47)+'" cy="'+w+'" r="19"/>'+
    '<text x="'+(u-47)+'" y="'+(w+7)+'" text-anchor="middle" fill="#fff" style="font:bold 19px Arial">'+two(n+1)+'</text>'+
    '<text x="'+(u-19)+'" y="'+(w+7)+'" fill="'+color+'" style="font:700 22px var(--serif)">'+t+'</text></g>'
   }).join('')
  }
  v.innerHTML=inks;
  stage.dataset.mode=mapMode;
  blade.hidden=mapMode!==2;
  const messages=['点编号进入场景。＊第七幕为家具试排，未指定房间。','以前坐在楼上或楼下，看的都是北端那块银幕。','左右拖动红线，比较原楼座与今天的观察窗。'];
  $('secNote').textContent=messages[mapMode];
  for(const b of content.querySelectorAll('[data-sec]'))b.setAttribute('aria-pressed',String(+b.dataset.sec===mapMode));
  splitAt(regPos)
 }
 function splitAt(p){
  regPos=Math.min(100,Math.max(0,p));stage.style.setProperty('--fold',regPos+'%');
  blade.setAttribute('aria-valuenow',String(Math.round(regPos)));blade.setAttribute('aria-valuetext','旧影厅 '+Math.round(regPos)+'%')
 }
 function align(force=false){
  const x=mapMode===2?regPos/100:current>=0?frameX(stops77[current][0])/1240:.442;
  if(!force&&wrap.scrollWidth<=wrap.clientWidth)return;
  wrap.scrollLeft=wrap.scrollWidth*x-wrap.clientWidth/2
 }
 for(const b of content.querySelectorAll('[data-sec]'))b.onclick=()=>{mapMode=+b.dataset.sec;if(mapMode===2)regPos=48;marks();if(mapMode===2)align()};
 big.onclick=()=>{zoom=!zoom;stage.classList.toggle('wide77',zoom);big.textContent=zoom?'还原  −':'放大  ＋';big.setAttribute('aria-pressed',String(zoom));big.setAttribute('aria-label',zoom?'还原建筑剖面':'放大建筑剖面');align(true)};
 blade.onpointerdown=e=>{blade.setPointerCapture(e.pointerId);e.preventDefault();blade.focus({preventScroll:true})};
 blade.onpointermove=e=>{
   if(!blade.hasPointerCapture(e.pointerId))return;
   const b=stage.getBoundingClientRect();splitAt((e.clientX-b.left)/b.width*100)
 };
 blade.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();e.stopPropagation();splitAt(e.key==='Home'?0:e.key==='End'?100:regPos+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?10:2));align()
 };
 marks();align(true)
}
content.addEventListener('keydown',e=>{
 const turn=e.target.closest('g[data-act]');
 if(turn&&['Enter',' '].includes(e.key)){e.preventDefault();turn.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
});
function showMap(ev){
 mapMode=ev==='wipe'?2:0;regPos=48;
 openSheet('剖面导览　/　七幕','<div class="atlas77">'+routeMap()+
 '<div class="stations77">'+info.map((s,n)=>'<button data-act="go/'+n+'" class="chapter '+(n===current?'focus':'')+'"><b>'+two(n+1)+'</b><img src="'+im(stopImage[n])+'" alt=""><span>'+s.place+'<small>'+s.title+'</small></span></button>').join('')+'</div>'+
 '<div class="bts">'+btn(current<0||free?'跟着剧情走':'自由漫游',current<0||free?'story':'free','solid')+btn('看区位图','one/plan')+btn('从西巷进大堂','lane')+btn('六张 A2 图纸','book/4')+btn('操作说明','help')+'</div></div>');
 mountSection()
}


function openAlbum(){
 const take=current===3;
 const choose=take?'夹进相册':version==='talk'?'放上桌面':'投到银幕';
 openSheet(take?'折面展架　/　夹一张复制件进相册':'街坊放映室　/　换一张旧照',
  '<section class="selectprint"><p>'+(take?'挑一张带给外公。在最后一幕，可以把这张影像投上银幕，也可以围着桌子细看。':'这是第四幕三组展架上的资料。选一张，听听外公还记得什么。')+'</p><div class="proofs">'+album.map((a,i)=>
  '<button data-act="choose/'+i+'" aria-pressed="'+(a.id===printId)+'"><figure>'+picture(a.id)+'</figure><span><small>'+two(i+1)+'　'+a.step+'</small><b>'+a.name+'</b><em>'+a.title+'</em><strong>'+(a.id===printId?'已选　·　':'')+choose+ico('next')+'</strong></span></button>').join('')+'</div></section>')
}
function showBook(t=0){
 if(t===2)figureLink(0);
 let entries=catalogue[t][1],tabs=catalogue.map(([s,list],i)=>btn(s,'book/'+i,i===t?'sel':'')).join('');
 openSheet('建筑图档','<div class="tabs">'+tabs+btn('平面图册','one/layout','')+btn('新旧叠看','wipe','')+btn('关于与资料','about','')+'</div><div class="libr">'+entries.map((k,i)=>{
  const a=t===0?docSets[i]:null;
  return '<button class="tile '+(t>=2?'plan':t===0?'plan pair77':'')+'" data-act="'+(a?'pair/'+i:'one/'+k)+'">'+(a?'<img src="'+im(stopImage[i])+'" alt="'+a.nm+'">':smallPlate(k,true))+'<small>'+(a?'第 '+two(i+1)+' 幕　·　'+info[i].position:t===4?'A2　/　'+sheetNames[i][2]:t===2?(paperFigures.find(x=>x.key===k)?.tag||'图纸　/　点开放大'):t===1?'历史与现状　/　公开资料':'建筑图纸　/　点开放大')+'</small><b>'+(a?a.nm:pictureNames[k])+'</b></button>'
 }).join('')+'</div>')
}
function showPair(n){
 const entry=docSets[n],keys=entry.keys,labels=entry.labels;
 let paired=[4,5,6].includes(n);
 let panel=paired?'<div class="compare pairCAD77 pair'+n+'">'+picture(keys[1])+picture(keys[0],'first')+'<span>'+labels[0]+'</span><span>'+labels[1]+'</span><b></b><input type="range" min="0" max="100" value="45" aria-label="拖动分界线查看两幅图像"></div>':
   '<div class="double archPair">'+keys.map((k,i)=>'<figure><button style="width:100%" data-act="one/'+k+'">'+picture(k,catalogue[3][1].includes(k)?'cadMat':'')+'</button><figcaption class="caption77">'+labels[i]+'</figcaption></figure>').join('')+'</div>';
 openSheet('图档对读　/　'+entry.nm,
  '<div class="tabs">'+btn('全部图档','book/0','')+btn('上一站','pair/'+((n+6)%7),'')+btn('下一站','pair/'+((n+1)%7),'')+'</div>'+panel+'<p>'+entry.copy+'</p>'+
  '<p class="note">'+(paired?'拖动红线对照同一位置的两幅剖面。':'点照片或图纸可看大图。')+(n===4?' 距离按刊载图纸估读。':n===5?' 更换前须核查覆板构造。':'')+'</p>'+
  '<div class="bts">'+(n===current?btn('返回场景','back','solid'):btn('进入这一幕','go/'+n,'solid'))+(n===4?btn('新旧纵剖叠看','wipe'):'')+[...keys,...entry.more,sheetKeys[[1,2,3,3,5,4,3][n]]].map(k=>btn(pictureNames[k].replace(/^图.*?　/,''),'one/'+k)).join('')+'</div>');
 const rule=content.querySelector('.compare input');
 if(rule)rule.oninput=()=>rule.parentNode.style.setProperty('--pos',rule.value+'%')
}
function showOne(k){
 const p86=floorSheets.findIndex(x=>x.id===k);if(p86!==-1)return openLayout(p86);
 if(figureIds.includes(k))return openFigure(figureIds.indexOf(k));
 if(sheetKeys.includes(k))return openPlate(sheetKeys.indexOf(k));
 let tab=catalogue.findIndex(([,list],i)=>i>0&&list.includes(k));if(tab===-1)tab=1;
 const arr=catalogue[tab][1],j=arr.indexOf(k);
 let d=docSets.findIndex(a=>a.keys.includes(k)||a.more.includes(k));
 const obj=picture(k,tab>1?'cadMat':'').replace('<img ','<img data-act="zoom" ');
 openSheet(pictureNames[k],'<div class="zoomp">'+obj+'</div><div class="pagearrows">'+btn('←','one/'+arr[(j-1+arr.length)%arr.length])+
 '<p>'+(k==='plan'?'黄为展厅，蓝为大堂，土黄为西北侧客房。':k==='archive'?'1963 年登记中，楼座 224 个、池座 782 个。':'点图放大，再次点按还原。')+'</p>'+btn('→','one/'+arr[(j+1)%arr.length])+'</div><div class="bts">'+btn('返回图档','book/'+tab)+btn('A2 图册','book/4')+(k==='section'||k==='axon'?btn('新旧剖面叠看','wipe'):'')+(d===-1?'':btn('看这一组','pair/'+d))+(current<0?'':btn('回到场景','back','solid'))+'</div>')
}
function showHelp(){
 const k=current===-1?'story':'back';
 openSheet('操作说明','<div class="short"><h2>跟着红点走</h2><p>点红色标记或对白旁的按钮，故事就会往前走。白色标记可以带你走近建筑。点对白右上角的箭头，能暂时收起字幕。</p><p>拖动场景转身，点地面向前走。手机可用左下角的摇杆。小屏竖放时，点对白右上角的箭头就能露出摇杆。电脑可用 WASD 行走，左右方向键转身，滚轮拉近或拉远。</p><p>第五幕点“观察窗寻景”或按 L，拖动圆窗找到旧银幕和池座，红心出现时松手。也可按方向键移动，空格定格。两处都找到可以保存对照图。</p><p>切到“旧影厅”，点“换座试坐”或按 V。点座位图或按箭头键换座，1 和 2 切换池座与楼座，空格换照片，Esc 回到观察窗。登记表只记总数，座位排法根据总数推定。</p><p>想看看设计改在哪里，点左上角的状态切换。按 C 或点“同屏对照”，拉动红线看同一位置的两种布置。右上角的影像对照可以看现状、提案和图纸。剖面导览能跳到任意一幕，也能切换自由漫游。</p><p>点“票根”可翻看背面的字，也能回看沿途找到的五处线索。第四幕停在展架前可挑一张复制件。第七幕把它投上银幕或铺在桌上。</p><p>点相机或按 P 进入取景，按空格拍摄，Esc 返回。对照时可直接保存双图。用 E 继续剧情，T 翻票，R 回到推荐视点，F 打开影像，M 查看地图，Esc 关闭详情或收起对白。</p><div class="bts">'+btn('知道了',k,'solid')+btn('查看地图','map')+'</div></div>')
}
function about(){
 openSheet('关于导览','<div class="feature">'+picture('bench')+'<div>'+badge('城市与建筑遗产保护概论　·　扬州')+'<h2>外公的座位</h2><p>票面只剩“池座”两个字。我和外公沿着旧票找回了广陵路。人物与对白为虚构。真实的线索在建筑里，沿着门廊、环廊和观察窗，一直延伸到有熊酒店的大堂。</p><p>纵剖面据已刊建筑图纸按比例重绘。模型中的排数、间距和侧幕位置，按照片和座席总数作近似复原。门廊、展架、放映区与木架调整为课程方案。模型用于讲述参观过程，布置尺寸见平面图册，放映区的位置尚待核实。进度保存在这台设备上。</p><div class="bts">'+btn('看建筑图档','book/0','solid')+btn('操作说明','help')+'</div></div></div>'+
 '<div class="short"><h3>建筑与影像资料</h3><p>平剖面与空间关系据《建筑学报》2026 年第 6 期扬州实践特集，影厅座数参照<a target="_blank" rel="noreferrer" href="https://www.jsxc.gov.cn/whwy/whcc/202510/t20251024_87396.shtml">江苏宣传网刊载的影院登记</a>。旧影厅的走道参照<a target="_blank" rel="noreferrer" href="https://finance.sina.com.cn/jjxw/2023-02-22/doc-imyhpvzx1796809.shtml">扬州本地回忆</a>。</p><p>现状摄影与项目说明见 <a target="_blank" rel="noreferrer" href="https://b-l-u-e.net/zh/works-cn/jiangnan-house-yangzhou-guangling_cn/">B.L.U.E. 建筑设计事务所</a>与《建筑学报》项目图版。图像权利归各自作者。</p><p>三维场景使用 Three.js。'+(window.assets?'离线版本内含 MIT 许可。':'<a href="THREE-LICENSE.txt" target="_blank" rel="noreferrer">查看 MIT 许可</a>')+'</p></div>')
}
$('map').onclick=$('station').onclick=showMap;$('help').onclick=showHelp;$('book').onclick=()=>showBook(0);$('about').onclick=about;$('photos').onclick=()=>showPair(current);
// The three archival prints have different aspect ratios. Fit, never crop.
function finale(k){
 savedEnding=k;save();snap();
 const talk=k==='talk',item=selectedPrint()||album[0],image='view-'+(talk?'talk':'show')+item.id;
 const copy=({
  past:talk?['迟到的那个人','外公指着照片边上的海报，笑了起来。“那天你外婆压根儿没迟到。她早就到了，看我找不着她呢。”我在照片背面写下了他们第一次碰头的地方。']:['旁边还有一把椅子','门前的照片放到最后，外公一直没起身。我把今天的票夹在那半张旧票旁边。这一次，换我在门口等他。'],
  archive:talk?['不用再猜排号了','外公把手指从“池座”移到那串数上。“底下那么多椅子，反正我每次都找你外婆。”我在相册里给这张登记表留了一整页。']:['一千零六个座位','楼下七百八十二，楼上二百二十四。念到这里，他把那半张票放到我手里。“哪排哪座我真忘了。”今天他坐在我旁边，这一回我记得。'],
  oldhall:talk?['他在纸上画了一条线','外公用铅笔沿着屋架画到尽头，在那里横着一划。“银幕挂在这边。”我也画了一条，标上今天的玻璃墙。']:['灯亮起来以后','屋架的照片慢慢暗下去。“散场了？”外公问。我说，再坐一会儿吧。我终于知道他记得那么清楚的那片亮光，原来在哪一头。']
 })[item.id];
 const frame='<div class="lastscene"><button id="frameFlip" aria-pressed="false"><strong id="frameName" style="font:600 22px var(--serif);letter-spacing:.12em;color:#f2dab1">'+item.title+'</strong><img class="roomStill" src="'+im(image)+'" alt="'+(talk?'桌上的':'投影中的')+item.title+'"><img id="heldPrint" alt="'+item.title+'" src="'+im(item.id)+'" hidden><span>'+ico('pic')+'<b>看原图</b></span></button><div><strong>'+item.title+'</strong><i>'+(talk?'看图会':'街坊放映')+'　/　家具试排</i></div></div>';
 const label=badge(talk?'结局二　/　围坐一桌':'结局一　/　并排坐下')+'<h2>'+copy[0]+'</h2><p>'+copy[1]+'</p>';
 const stamp='<button id="printTicket" title="保存这张纪念票"><img class="printPreview" width="2000" height="770" alt="苏北电影院导览纪念票，'+item.title+'，'+(talk?'围坐一桌':'并排坐下')+'"><canvas id="lastPrint" hidden aria-hidden="true" width="2000" height="770"></canvas></button>';
 const controls='<div class="bts">'+btn('收藏纪念票','card','solid')+btn('另一个结局','alt')+btn('回到片头','home')+btn('自由漫游','free')+'</div>';
 openSheet('散场　/　坐在他旁边','<div class="feature lastPanel">'+frame+'<div>'+label+stamp+controls+'</div></div>');
 const link=$('frameFlip'),print=$('heldPrint'),ticket=$('lastPrint'),still=link.querySelector('.roomStill');
 const pview=content.querySelector('.printPreview');
 $('printTicket').onclick=downloadTicket;
 const render=()=>{
  if(!ticket.isConnected)return;
  ticketArt(ticket,item,talk,print.naturalWidth?print:null);
  pview.src=ticket.toDataURL('image/png')
 };
 let compareOld=false;
 const buttonText=link.querySelector('b'),tip=link.querySelector('span');
 const onFrame=()=>{
   if(!link.isConnected)return;
   const artReady=!!print.naturalWidth,sceneReady=!!still.naturalWidth;
   const old=artReady&&(compareOld||!sceneReady);
   link.disabled=!(sceneReady&&artReady);
   print.hidden=!old;still.hidden=old||!sceneReady;
   $('frameName').hidden=old||sceneReady;
   tip.hidden=!artReady&&!sceneReady;
   buttonText.textContent=link.disabled?(artReady?'相册原图':'方案画面'):old?(talk?'回到桌旁':'回到放映'):'看原图';
   link.setAttribute('aria-pressed',String(old));
 };
 still.onload=still.onerror=onFrame;
 print.onload=print.onerror=()=>{onFrame();render()};
 link.onclick=()=>{compareOld=!compareOld;onFrame();snap()};
 onFrame();render()
}
function ticketArt(t,item,talk,print){
 const q=t.getContext('2d'),w=t.width,h=t.height,red='#842e20',ink='#42291f',carmine='#be2c1c',paper='#f1debb',id=album.indexOf(item);
 const line=(ax,ay,bx,by,c=red,th=3)=>{q.strokeStyle=c;q.lineWidth=th;q.beginPath();q.moveTo(ax,ay);q.lineTo(bx,by);q.stroke()};
 const arc=(cx,cy,r,c,th=4)=>{q.beginPath();q.arc(cx,cy,r,0,Math.PI*2);q.strokeStyle=c;q.lineWidth=th;q.stroke()};
 const label=(s,x,y,size,c=red,font='serif',max=1800)=>{
  q.fillStyle=c;q.textAlign='center';q.textBaseline='middle';
  q.font='bold '+size+'px '+(font==='serif'?'"Songti SC",SimSun,serif':'Arial, sans-serif');q.fillText(s,x,y,max)
 };
 q.clearRect(0,0,w,h);q.fillStyle=paper;q.fillRect(0,0,w,h);
 // Fixed paper grain so that the on-screen ticket and the download match.
 let seed=1067;
 const rng=()=>{seed=Math.imul(seed,1664525)+1013904223>>>0;return seed/4294967296};
 for(let i=0;i<38000;i++){
   q.fillStyle=i%2?'#6c341110':'#fffcdf37';q.fillRect(w*rng(),h*rng(),1+rng()*2,1.3)
 }
 q.strokeStyle=red;q.lineWidth=7;q.strokeRect(33,33,w-66,h-66);
 q.lineWidth=2;q.strokeRect(47,47,w-94,h-94);
 q.setLineDash([11,12]);line(1584,36,1584,731,red,3.2);q.setLineDash([]);
 q.fillStyle=ink;q.fillRect(88,92,497,492);
 q.fillStyle=paper;
 for(let i=0;i<12;i++){
  q.fillRect(100+i*40,103,25,17);q.fillRect(100+i*40,555,25,17)
 }
 if(print){
   const scale=Math.min(464/print.naturalWidth,408/print.naturalHeight),iw=print.naturalWidth*scale,ih=print.naturalHeight*scale;
   q.drawImage(print,336.5-iw/2,338-ih/2,iw,ih);
 }else label('相 册　0'+(id+1),336,329,69,paper);
 label(item.title,337,650,45,ink,'serif',493);
 label('扬州　广陵路 316 号',1076,126,45,red);
 line(661,123,817,123);line(1339,123,1496,123);
 label('苏北电影院',1075,285,165,red,'serif',914);
 line(649,402,1503,402,red,4);line(649,414,1503,414,red,2);
 label('外公的座位　/　'+(talk?'围坐一桌':'并排坐下'),1075,498,65,ink,'serif',875);
 const credit=triedTiers?'试坐　'+['','池座','楼座','池座与楼座'][triedTiers]:'广陵路　·　楼座观察窗';
 const trail=foundFilm===3?'银幕与池座已对照':foundFilm===1?'找到了原银幕':foundFilm===2?'找到了池座':'苏北电影院旧址';
 label(credit+'　 /　 '+trail,1075,604,37,red,'serif',874);
 label('SUBEI   CINEMA     /     YANGZHOU',1075,681,29,red,'sans');
 label('导览纪念票',1776,139,49,red,'serif',323);
 q.save();q.translate(1776,353);q.rotate(-.159);arc(0,0,137,carmine,5);arc(0,0,126,carmine,3);
 label('留念',0,0,89,carmine);
 for(let k of [-1,1]){line(-85,66*k,85,66*k,carmine,3);label('★',0,95*k,27,carmine)}q.restore();
 label('仅供收藏',1776,588,46,ink);label('SB   '+two(id+1)+'  /  '+(talk?'B':'A'),1776,665,34,red,'sans');
 q.save();q.globalCompositeOperation='destination-out';q.fillStyle='black';
 for(let [x,y,r] of [[0,385,31],[2000,385,31],[1584,0,19],[1584,770,19]]){
  q.beginPath();q.arc(x,y,r,0,2*Math.PI);q.fill()
 }
 q.restore()
}
function downloadTicket(){
 const t=$('lastPrint');if(!t)return;
 const exportArt=()=>{
   const a=document.createElement('a');
   a.download='苏北电影院_导览纪念票_'+(version==='talk'?'围坐':'放映')+'.png';
   a.href=t.toDataURL('image/png');a.click();snap()
 };
 exportArt()
}
// Preserve a chosen print and the back of the ticket when entering via the
// paper's links. A new visit still begins with a fresh album at 持票入场.
function rememberAlbum(o){
 if(!o||typeof o!=='object')return;
 const ids=(v,n)=>Array.isArray(v)?v.filter(x=>Number.isInteger(x)&&x>=0&&x<n):[];
 triedTiers=(Number(o.triedTiers)||0)&3;
 foundFilm=(Number(o.foundFilm)||0)&3;
 progress=new Set(ids(o.progress,7));unlocked=new Set(ids(o.clues,5));
 storyPath=['show','talk'].includes(o.storyPath)?o.storyPath:'';
 printId=album.some(a=>a.id===o.printId)?o.printId:'';
}
function reopenStory(o){
 if(!o||!Number.isInteger(o.current)||!Number.isInteger(o.phase)||!script[o.current]?.[o.phase])return false;
 free=false;rememberAlbum(o);
 go(o.current,o.phase,o.version,true,false,o.focused);
 if(o.current===6&&['talk','show'].includes(o.ending))finale(o.ending);
 return true
}
function routeFromAddress(code,reload=false){
 const plan86=code.match(/^#plans(?:\/([1-4]))?$/);
 if(plan86){openLayout(+(plan86[1]||1)-1);return}
 if(code==='#figures'){showBook(2);return}
 const figure=code.match(/^#fig\/(0?[1-9]|1[0-5])$/);
 if(figure){openFigure(+figure[1]-1);return}
 if(code==='#plates'){showBook(4);return}
 const folio=code.match(/^#plates\/([1-6])$/);if(folio){openPlate(+folio[1]-1);return}
 if(code==='#section'){showMap('wipe');return}
 if(code==='#atlas'){showMap();return}
 const link=code.match(/^#(view|walk)\/([1-7])(?:\/(lane|lens|seats))?$/);
 if(!link){
  if(code==='#walk')replay();
  else if(!code&&current!==-1)home();
  return
 }
 if(busy){setTimeout(()=>{if(location.hash===code)routeFromAddress(code,reload)},170);return}
 const n=+link[2]-1,part=link[3],o=resumeData,roam=link[1]==='view';
 if(searching)stopScope();
 if(trying)seatStop(true);
 if(!roam&&reload&&n===o?.current&&(!part||(n===5&&part==='lane'&&[4,5].includes(o.phase)))&&reopenStory(o))return;
 free=roam;
 if(!free)rememberAlbum(o);
 if(n===4&&part==='lens'){
   go(n,0,'today',true);
   if(!noGL)startScope();
   else flash('当前为图像导览。可用影像对照查看旧厅剖面。');
   return
 }
 if(n===4&&part==='seats'){
   if(reload&&o?.trial&&!roam){
    const trial=o.trial;seatFloor=trial.floor===1?1:0;projectSlide=[0,1,2].includes(trial.slide)?trial.slide:2;
    for(let j of [0,1]){
     const p=trial.pos?.[j];
     if(Number.isInteger(p?.r)&&Number.isInteger(p?.c)&&p.r>=0&&p.c>=0&&p.r<(j?7:23)&&p.c<(j?32:34))chairPos[j]={r:p.r,c:p.c}
    }
   }
   go(n,1,'past',true);
   if(!noGL)seatStart();else flash('当前为图像导览。启用三维加速可换座。');
   return
 }
 go(n,n===5&&part==='lane'?4:0,undefined,true);
}
let reloading=false;
try{reloading=performance.getEntriesByType('navigation')[0]?.type==='reload'}catch{}
window.addEventListener('hashchange',()=>routeFromAddress(location.hash));
routeFromAddress(location.hash,reloading);
})();
