'use strict';
(()=>{
const $=id=>document.getElementById(id),$$=s=>Array.from(document.querySelectorAll(s)),
 ico=k=>'<svg aria-hidden="true"><use href="#i-'+k+'"/></svg>',im=k=>window.assets?.[k]||'assets/'+k+'.webp?v=seat75',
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
 {id:'archive',step:'寻座',name:'一千零六个位置',title:'1963 年的座席登记',line:'“七百八十二，加上楼上二百二十四。你看，那么些人，一黑灯，全都不出声了。”',talk:'外公从上衣口袋里摸出老花镜。“池座七百八十二。咱这半张票指定是楼下的，哪一排可记不清了。”',response:'登记表把池座、楼座分开记。池座有 782 席，楼座有 224 席。那片座位在哪里？'},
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
heroPhoto.src=im('front');
const info=[
 {place:'广陵路门廊',position:'临街正门',title:'半张票根',intro:'从广陵路进入电影展厅',image:'front',modes:[['now','现状'],['design','新门廊']],start:'design',focus:'bench',act:'走到橱窗前'},
 {place:'售票前厅',position:'苏北电影院 · 一层',title:'相册里空着一页',intro:'看票窗、档案展桌和检票门',image:'hall',modes:[['now','现状'],['design','看展'],['join','拼桌']],start:'design',focus:'shop',act:'看售卖分区'},
 {place:'二层环廊',position:'苏北电影院 · 二层',title:'找错了楼下',intro:'绕过前厅上方的挑空',image:'upper',modes:[['now','现状'],['design','窗边坐读']],start:'design',focus:'atrium',act:'往下看'},
 {place:'胶片展廊',position:'苏北电影院 · 二层',title:'藏在片盒后面',intro:'走过折面展架，寻找观察窗',image:'gallery',modes:[['now','现状'],['design','折面展架']],start:'design',focus:'shelf',act:'走近老照片'},
 {place:'楼座观察窗',position:'苏北电影院 · 二层',title:'原来是这里',intro:'从楼座前沿看池座与原银幕端',image:'foyer',modes:[['today','今天'],['past','旧影厅']],start:'today',focus:'tree',act:'俯看原池座'},
 {place:'有熊大堂',position:'经西巷另行进入',title:'灯亮起来以后',intro:'从西巷进大堂，坐到树池旁',image:'soffit',modes:[['today','现状'],['light','中央开缝']],start:'today',focus:'slat',act:'抬头看木架'},
 {place:'街坊放映室',position:'回到电影院 · 二层提案',title:'再坐一场',intro:'回到公众展区，选择今天的活动',image:'screen',modes:[['show','放映'],['talk','围坐']],start:'show',focus:'aisle',act:'到座位旁'}
];
/* The fictional family narrative is kept separate from building records.
   Each branch has an equally usable keyboard action and a world-space clue. */
const script=[
 [
  ['我','外公在电话里说，“你先到那两根红柱子底下。以前我跟你外婆，就在那儿碰头。”',[['看一眼门头','sign'],['去红柱旁等他','bench']]],
  ['外公 · 电话里','“她总说自己早到。后来我才发现，她躲在海报边上，等我在门前转上两圈才出来。”',[['看门廊前后','pair'],['推门进去','next']]],
  ['我','老照片里的红星还在。两根柱子外边，橱窗下多了两条长凳。要是外婆还在，她会坐在哪边等呢？',[['走到长凳旁','bench'],['进前厅','next']]]
 ],
 [
  ['我','进门左手是展示用的票窗。外公偏说他当年在东边买票。我摊开相册，想看清“池座”后面写了哪一排。',[['看看检票口','gates'],['摊开旧票','ticket']]],
  ['看相册的阿姨','“池座是一整片呢。你瞧这张，底下坐着的人多，楼上还有一层。你上去朝下看看。”',[['翻看座席登记','register'],['去楼梯口','stair']]],
  ['我','检票口里面，卖文创的小柜靠左。我不用从货架中间挤过去，往右拐就能上楼。',[['试着拼起展桌','join'],['上二楼','next']]],
  ['我','两只玻璃罩卸了下来，展桌合在一起。刚才只能隔着玻璃看的那叠照片，现在能挨张翻了。',[['还原展桌','ungroup'],['去二楼找座','next']]]
 ],
 [
  ['我','上了楼，扶手下面就是一大片空。我探出头去，准备数数下边还能放几排椅子。',[['先在窗边坐坐','seat'],['从栏边往下看','atrium']]],
  ['我','下面是刚刚经过的检票口，连那张桌子我都认得。我找错了地方。外公说他坐在更里头。',[['留在窗边翻相册','seat'],['往片盒那边走','next']]],
  ['我','窗下的相册里有张剖面。看电影的楼座在前厅后边，隔着一道墙。窗外的车铃声在这儿听得最清楚。',[['展开剖面','section'],['沿环廊往里走','next']]]
 ],
 [
  ['我','一整墙片盒。我贴着墙往里走，外公又打来了电话。',[['看原来的布置','before'],['停到展架边','shelf']]],
  ['外公 · 电话里','“散场的时候，前头那块白布还亮着。我们不走中间，走边上那条道，出来快。”',[['翻看旧厅轴测','axon'],['去尽头的窗边','end']]],
  ['我','这扇窗里果然还有一个大厅。可我找遍了，连一排椅子也没看见。',[['靠近看','next']]]
 ],
 [
  ['我','那头是满墙的玻璃。光落在树叶上，楼下散放着一张张小桌。从这里往回想，原来的银幕和池座各在哪边？',[['找原银幕','screen'],['回到旧影厅','rewind']]],
  ['我','原来就在脚下。从这个高度看，楼上的人和楼下的人，一起望着那块亮起来的银幕。',[['俯看池座','tree'],['回到今天','today']]],
  ['我','同一个方向，银幕换成了庭院。外公的那排椅子也早没了。我想把这个角度拍给他看。',[['同屏找座','split'],['沿西巷走','west'],['直达大堂','next']]]
 ],
 [
  ['我','我下楼绕回广陵路，从西巷走进有熊。外公已经到了，正坐在树池边，替我空着右手边的位置。',[['走到临庭一端','garden'],['坐到他身边','slat']]],
  ['外公','“顶上这排木头还看得见。倒是这块顶，坐在下边有一点压。你再往旁边看，幕布也在。”',[['看看现有侧幕','side'],['试试中格透空','open']]],
  ['我','从疏开的木条间能看见老屋架。外公把我的手机按了下去。“今天你带我来，是拍屋顶，还是看电影呀？”',[['去看侧幕','side'],['回电影院赴约','next']]],
  ['外公','“幕布本来就在这里。你不是说，电影院楼上今天也有一场？”',[['回树池边','slat'],['回电影院赴约','next']]],
  ['外公 · 电话里','“你可别在楼上找门了。我在西边巷子里等你，出电影院，朝右拐。”',[['直接到树池','inside'],['沿巷往里走','stroll']]],
  ['我','右手边门开着，隔着玻璃已经看见那几棵树了。外公朝我招招手。',[['看看巷口','returnWest'],['从侧门进去','enterLobby']]],
  ['我','刚才还得趴在二楼的窗边看。现在站在那片树影底下，回头才看清窗有多高。',[['回望观察窗','window'],['去他身边','inside']]]
 ],
 [
  ['我','我们从电影院正门回到楼上。街坊把旧照片也带来了。外公问我，今天想怎么坐？',[['围桌聊往事','talk'],['并排看一场','show']]],
  ['外公','“这条巷子，我认得。那家卖炒栗子的，散场时还开着。”他的手指在银幕前比画了两下，又放回膝盖上。',[['换成围坐','talk'],['把票收好','finish']]],
  ['我','帘子一收，大家把桌子围了起来。外公翻过那张旧票，给我画出当年从电影院走回家的路。',[['换成放映','show'],['收下这张路线图','finish']]]
 ]
];
const spots=[
 [['bench','等人的长凳',[-5.695,1.787,.941]],['door','正门',[.05,2.017,.676]],['sign','红星院名',[.03,9.293,.27]]],
 [['ticket','旧票与相册',[-1.982,1.113,-1.965]],['gates','检票口',[1.908,2.257,-7.415]],['shop','文创售卖',[-1.426,1.378,-10.556]],['ticketbooth','售票处',[-7.151,2.434,-3.349]],['stair','东侧楼梯',[5.18,1.33,-8.379]]],
 [['atrium','前厅挑空',[-2.578,1,-3.638]],['seat','窗边坐读',[-.718,1.184,-.633]],['way','往片盒墙',[.05,2.081,-7.357]]],
 [['shelf','旧照展架',[-1.718,1.435,-11.613]],['reel','胶片罐',[2.218,1.872,-11.913]],['end','观察窗',[2.162,1.926,-17.754]]],
 [['rewind','旧影厅',[.42,2.919,-7.674]],['tree','原池座',[1.526,2.96,1.753]],['screen','原银幕端',[-3.417,4.962,-12.104]],['sideview','现有侧幕',[-8.798,3.65,-6.448]]],
 [['slat','木架下抬头',[3.622,2.894,-1.054]],['garden','临庭玻璃墙',[.178,1.822,-10.986]],['side','现有侧幕',[-8.851,3.51,-5.763]],['wall','电影板画',[.143,2.485,6.054]],['roof','老屋架',[-.061,7.989,-2.021]]],
 [['aisle','留两个座',[1.08,1.024,.443]],['show','看一场',[.02,1.968,-2.293]],['talk','围桌聊往事',[-1.087,1.194,-.327]]]
];
const primary=[['bench','door','bench'],['ticket','stair','stair','stair'],['atrium','way','way'],['shelf','end','end'],['rewind','tree','screen'],['slat','slat','side','slat','stroll','enterLobby','inside'],['show','aisle','aisle']];
const docSets=[
 {id:'front',nm:'临街门廊',keys:['facade','front'],labels:['现状','折面橱窗'],copy:'五星、院名、竖肋与雕塑保留。原雨篷下内退一道灯槽，每侧三扇折面橱窗，底下接木坐面。中央三组门前留出完整的通行范围。',more:['bench','doors','timeline']},
 {id:'hall',nm:'首层公共前厅',keys:['hall','sale'],labels:['提案 · 左侧展桌及售票窗','提案 · 检票口后的售卖区'],copy:'靠右侧上楼，左侧两张展桌可拼合。西侧票窗是今天的陈设。老观众记得当年的售票处在东侧。检票口内侧为文创售卖试排，含浏览、值守与排队，合计约 8.64 平方米。',more:['floor','layout','workshop']},
 {id:'upper',nm:'二楼环廊',keys:['balcony','upper'],labels:['现状','窗下坐读'],copy:'保留挑空和木屋架。连续的窗下展柜让出一个座位，借自然光翻看复制件。原件的照度、遮光和轮换另行评估。',more:['upstairs','section']},
 {id:'gallery',nm:'胶片展廊',keys:['reel','gallery'],labels:['现状','折面展架'],copy:'保留一侧胶片罐，把五个红字移到尽端转角。另一侧设三组独立折面展架，分别讲入场、寻座和看电影。观众靠边读斜台上的档案，通道以保留 1.80 米净宽为目标，实际宽度仍需核尺。',more:['frame','upstairs']},
 {id:'window',nm:'楼座与池座',keys:['section','foyer'],labels:['改造前后剖面','今天树池旁的等候空间'],copy:'二层环廊的挑空通向前厅。走到另一扇观察窗前，才看见原来的观众厅。旧楼座和池座曾共用一个朝向。登记表记有池座 782 席、楼座 224 席。模型按两区总数示意排布，无法据此定位一张旧票的具体座号。',more:['axon','archive']},
 {id:'hotel',nm:'有熊大堂',keys:['soffit','hotel'],labels:['现状','中央一跨疏开'],copy:'保留接待、围坐、树池、板画和现有侧幕。只在木架中间选一格，确认覆板不承重后，以五根间隔木条替换。结构、管线、消防和声学条件仍要核查。',more:['detail','lounge','glass']},
 {id:'screen',nm:'街坊放映室',keys:['screen','talk'],labels:['提案 · 放映','提案 · 围坐'],copy:'沿用二层的放映功能。三排共十二个位置，拉开帘子、收起银幕，六把椅子围桌，其余叠放。由公众展区独立使用。',more:['pairroom','upstairs']}
];
const pictureNames={
 front:'雨篷下的候场空间',facade:'广陵路正门',bench:'折面展橱与木坐凳',hall:'展桌与售票窗',sale:'文创售卖分区',upper:'挑空旁的坐读位置',gallery:'折面展架',screen:'二层放映',talk:'同一房间围坐',hotel:'中跨疏开试验',
 soffit:'有熊大堂的中央木架',balcony:'环廊与前厅上空',reel:'胶片罐廊与院名装置',foyer:'树池与座位',lounge:'等候区与电影板画',glass:'原银幕端的玻璃墙',past:'旧时临街门面',archive:'1963 年座席登记',roof:'修缮时的屋架',street:'广陵路片区',lane:'广陵路侧巷',oldhall:'修缮前的影厅',history:'旧影院门前的合影',oldflat:'商铺覆盖临街界面时',picture:'院门前的合影',shanghai:'参照 · 上海大光明电影院',
 plan:'图 02　广陵路的两个入口',timeline:'图 06　立面的时间层次',section:'图 10　同一座影厅的两次使用',axon:'图 11　观看关系剖切轴测',stops:'图 12　诊断设计环节',floor:'图 16　首层功能试排',layout:'图 17　售卖区试排',upstairs:'图 20　二层功能和展架',frame:'图 21　折面展架',workshop:'图 19　展桌的两种布置',pairroom:'图 22　放映与围坐',detail:'图 23　大堂中格透空',doors:'图 15　门廊与候场坐凳'}
const catalogue=[['沿途对照',docSets.map(x=>x.id)],['建筑记录',['facade','reel','balcony','soffit','lounge','glass','foyer','roof','oldhall','past','oldflat','history','archive','street','shanghai']],['平面与剖面',['plan','timeline','section','axon','stops','doors','floor','layout','workshop','upstairs','frame','pairroom','detail']],['方案效果',['front','bench','hall','sale','upper','gallery','screen','talk','hotel']]];
const badge=(s)=>'<span class="kicker">'+s+'</span>';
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
 const model=([ {now:'facade',design:focused==='bench'?'bench':'front'},
  {now:'view-first',design:({shop:'sale',prop:'view-desk',stair:'view-stairs'})[focused]||'hall',join:'workshop'},
  {now:'balcony',design:focused==='atrium'?'view-void':'upper'},
  {now:'reel',design:focused.startsWith('print')&&printId?printId:({corner:'view-case',end:'view-end',back:'view-end',portal:'view-entry'})[focused]||'gallery'},
  {today:'view-now',past:'view-then'},
  {today:({side:'view-side',garden:'glass',lobby:'view-lobby',arrival:'view-arrive',lane:'view-lane',overlook:'view-window'})[focused]||'soffit',light:focused==='side'?'view-side':'view-slats'},
  {show:phase||printId?'view-show'+(printId||'past'):'screen',talk:'view-talk'+(printId||'past')}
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
 if(current===3&&focused==='corner'&&version==='design'){a.lastElementChild.textContent='看看侧门';a.onclick=()=>interact('portal')}
 if(current===3&&focused==='portal'&&version==='design'){a.lastElementChild.textContent='进入放映室';a.onclick=()=>interact('portal')}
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
   if(focused!=='corner'&&focused!=='portal')groups.push({key:'corner',label:'院名转角',pt:[.254,1.751,-14.821]});
   if(focused==='corner')groups=[{key:'portal',label:'绕到侧门',pt:[.691,1.01,-16.625],hot:true},{key:'end',label:'观察窗',pt:[2.441,1.576,-17.62]}];
   else groups.push({key:'portal',label:focused==='portal'?'进放映室':'放映室侧门',pt:[-2.287,1.473,-17.382],hot:focused==='portal'})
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
 ['见面','有熊大堂','原来的椅子找不到了。外公身边，倒还留了一个位置。',5]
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
    if(foundFilm===3)text='我把银幕和池座都对上了。那张被撕掉一半的票，总算有了着落。去楼下试坐一次吧。'
  }
  if(current===4&&phase===1&&version==='past'&&!noGL){
    options=[['换座试坐','sit'],['回到今天','today']];
    if(triedTiers===3)text='楼上看得见整片池座。坐到楼下才发现，一排排椅背全朝着同一块银幕。';
    else if(triedTiers===1)text='外公那张票只能认出是池座，排号已经磨掉了。我想去楼上坐一次，看看跟楼下差多少。';
    else if(triedTiers===2)text='从楼上看，底下一排排椅子一直伸到台前。外公当年就坐在那儿。我也想下去坐坐。'
  }
  if(current===4&&version==='today'&&focused==='screen')text='远处那排玻璃正对着我们。从前坐在楼下看的银幕，大致就在那一端。';
  if(current===4&&version==='today'&&focused==='across')text='靠边的白色幕布是有熊大堂已有的设施。过去整座影厅共用的银幕，在远处那道玻璃墙的一端。';
  if(current===5&&phase===0&&version==='light')text='只把我头顶这一小格木板换成了五根木条。再往上，是原来影厅的屋架。';
  if(current===3&&version==='design'&&phase===1){
    const item=selectedPrint();
    if(item){who='我 · 相册';text=item.response}
    options=[['看轴测','axon'],[item?'换一张':'挑张旧照','print'],['到窗边','end']]
  }
  if(current===3&&version==='design'&&focused==='corner'){
   who='我';text='那五个红字从过道移到了转角。沿着字往后走，右手是观察窗，左手是放映室的门。';
   options=[['看看侧门','portal'],['去观察窗','end']]
  }
  if(current===3&&version==='design'&&focused==='portal'){
   who='我';text='帘子后面传来一阵挪椅子的声音。我给外公打电话，跟他商量在哪儿碰头。';
   options=[['提前进放映室','portal'],['先回观察窗','end']]
  }
  if(current===3&&focused==='back'){
    who='我';text='出了放映室的门，走几步就到了观察窗。玻璃对面，一道道木梁横穿大厅。';
    options=[['回展架','shelf'],['从窗口看','next']]
  }
  if(current===6){
   const item=selectedPrint();
   if(phase===0&&item)text='我从相册里拿出《'+item.title+'》。放映员正试着对焦，外公问我，想上银幕看，还是摊在桌上看？';
   if(phase===0&&focused==='door')text='我从侧门进来，先替外公留了位置。刚坐下就听他在门口喊我。我们并排看，还是围着桌子聊？';
   if(phase===1||phase===2){
    const talk=phase===2,s=item||album[0];
    text=talk?s.talk:s.line;who=talk?'我':'外公';
    options=[['换张旧照','print'],[talk?'看放映':'去围坐',talk?'show':'talk'],['收好票根','finish']]
   }
  }
  if(current===6&&focused==='exit'){who='我';text='门外还是那条展廊。我想再从窗边往下看一眼。';options=[['留下来','show'],['走回展廊','exit']]}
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
 ['now','design','临窗展柜','临窗坐读'],['now','design','原有陈列','折面展架'],
 ['past','today','旧影厅','今天的大堂'],['today','light','连续覆板','中格透空'],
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
 cut.lastElementChild.textContent=current===3&&n===6?'从观察窗旁的侧门进入二层放映室。':current===6&&n===3?'沿原路回到观察窗前。':n===5?'下楼回到广陵路，绕行西巷，由酒店入口进入。':n===6?'离开有熊，回到苏北电影院，走上二楼。':info[n].intro;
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
 if(k==='section'||k==='axon'||k==='register'){showOne(k==='register'?'archive':k);return}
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
 if(pairing)split(false);
 viewer?.stop();viewer?.lock(true);clearInterval(toneTimer);
 $('sheetName').textContent=title;content.innerHTML=text;
 if(!sheet.open)sheet.showModal();
 $('close').focus({preventScroll:true});content.scrollTop=0;
}
function closeSheet(){if(sheet.open)sheet.close()}
$('close').onclick=closeSheet;
sheet.addEventListener('close',()=>{viewer?.lock(false);hum()});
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
function routeMap(){
 const nums=[[313,476,'电影展厅'],[313,400,'售票前厅'],[313,205,'前厅挑空'],[313,136,'胶片展廊'],[313,66,'观察窗'],[210,299,'有熊大堂'],[196,90,'放映室']];
 let t='<svg class="route" viewBox="0 0 489 528" role="group" aria-label="按楼层分开的七幕图。观察窗旁是独立放映室。去有熊大堂要出门绕到西巷。">'+
 '<rect fill="#232320" stroke="#726859" x="3" y="3" width="483" height="522"/>'+
 '<g fill="#372f27" stroke="#79674f" stroke-width="1.7"><path d="M121 26H467V240H121Z"/><path d="M121 362H467V440H121Z"/></g>'+
 '<path fill="#243430" stroke="#879580" stroke-width="1.8" d="M121 256H467V343H121V316M121 283V256"/>'+
 '<path stroke="#918369" stroke-width="1.8" fill="none" d="M264 26V68M264 107V148H121"/>'+
 '<g font-family="Arial, sans-serif" font-size="23" fill="#e0c298"><text x="29" y="54">2F</text><text x="29" y="275">1F</text></g>'+
 '<g fill="#f1debd" font-size="16"><text x="25" y="84">展厅</text><text x="25" y="108">二层</text><text x="145" y="415">展厅一层</text></g>'+
 '<path stroke="#e6c38d" stroke-width="3" fill="none" d="M313 474V414H476V224H313V66H281V90H196"/>'+
 '<path fill="none" stroke="#e6c38d" stroke-width="2.3" d="m471 270 5-8 5 8m-10 42 5-8 5 8M307 106l6-7 6 7M237 84l-8 6 8 6"/>'+
 ''+
 '<path fill="none" stroke="#fc654c" stroke-width="3.8" stroke-dasharray="8 6" stroke-linecap="round" d="M290 476H74V299H190"/>'+
 '<path fill="none" stroke="#ff7358" stroke-width="2.4" d="M142 292l7 7-7 7M128 292l-7 7 7 7M164 469l7 7-7 7M150 469l-7 7 7 7"/>'+
 '<text x="49" y="351" font-size="18" fill="#f19b7d" style="writing-mode:vertical-rl">西巷往返</text>'+
 '<text x="101" y="508" font-size="18" fill="#ead6b2" letter-spacing="5">广陵路</text>'+
 '<text x="308" y="331" fill="#acd0b9" font-size="15">原池座区</text>'+
 ''+
 '<text x="459" y="381" font-size="13" fill="#e2c895" text-anchor="end">上楼</text>';
 for(let [j,[x,y,label]] of nums.entries()){
   const done=progress.has(j),f=j===current,lower=j===6;
   t+='<g style="cursor:pointer" data-act="go/'+j+'" aria-label="'+two(j+1)+' '+label+'" role="button" tabindex="0">'+
   '<rect x="'+(x-(lower?39:21))+'" y="'+(y-20)+'" width="'+(lower?78:131)+'" height="'+(lower?72:41)+'" fill="transparent"/><circle cx="'+x+'" cy="'+y+'" r="20" fill="'+(f?'#ed3928':done?'#f4d39a':'#292520')+'" stroke="'+(f?'#fff3e2':'#c8ad8a')+'" stroke-width="1.7"/>'+
   '<text x="'+x+'" y="'+(y+6)+'" font-family="Arial" font-weight="bold" font-size="16" fill="'+(done&&!f?'#1b1813':'#fff7e4')+'" text-anchor="middle">'+two(j+1)+'</text>'+
   '<text x="'+(lower?x:x+30)+'" y="'+(lower?y+44:y+6)+'" text-anchor="'+(lower?'middle':'start')+'" fill="#fff4da" font-size="18">'+label+'</text></g>'
 }
 return t+'</svg>'
}
content.addEventListener('keydown',e=>{
 const turn=e.target.closest('g[data-act]');
 if(turn&&['Enter',' '].includes(e.key)){e.preventDefault();turn.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
});
function showMap(){
 openSheet('导览地图　/　七幕', '<div class="gridmap"><div>'+routeMap()+'<p class="trace">分层示意　·　经广陵路和西巷往返有熊</p></div><div>'+
 info.map((s,n)=>'<button data-act="go/'+n+'" class="chapter '+(n===current?'focus':'')+'"><b>'+two(n+1)+'</b>'+picture(s.image)+'<span>'+s.title+'<small>'+s.intro+'</small></span>'+ico('next')+'</button>').join('')+
 '<div class="bts">'+btn(current<0||free?'跟着剧情走':'进入自由漫游',current<0||free?'story':'free','solid')+btn('看区位图','one/plan') +btn(noGL?'从西巷进入':'步行西巷','lane')+btn('操作说明','help')+'</div></div></div>')
}
function openAlbum(){
 const take=current===3;
 const choose=take?'夹进相册':version==='talk'?'放上桌面':'投到银幕';
 openSheet(take?'折面展架　/　夹一张复制件进相册':'街坊放映室　/　换一张旧照',
  '<section class="selectprint"><p>'+(take?'挑一张带给外公。到了二楼的小放映室，可以把这张影像投上银幕，也可以围着桌子细看。':'这是第四幕三组展架上的资料。选一张，听听外公还记得什么。')+'</p><div class="proofs">'+album.map((a,i)=>
  '<button data-act="choose/'+i+'" aria-pressed="'+(a.id===printId)+'"><figure>'+picture(a.id)+'</figure><span><small>'+two(i+1)+'　'+a.step+'</small><b>'+a.name+'</b><em>'+a.title+'</em><strong>'+(a.id===printId?'已选　·　':'')+choose+ico('next')+'</strong></span></button>').join('')+'</div></section>')
}
function showBook(t=0){
 let entries=catalogue[t][1],tabs=catalogue.map(([s,list],i)=>btn(s,'book/'+i,i===t?'sel':'')).join('');
 openSheet('建筑图档','<div class="tabs">'+tabs+btn('关于与资料','about','')+'</div><div class="libr">'+entries.map((k,i)=>{
  const a=t===0?docSets[i]:null;
  return '<button class="tile '+(t===2?'plan':'')+'" data-act="'+(a?'pair/'+i:'one/'+k)+'">'+picture(a?(i===4?'foyer':a.keys[1]):k)+'<small>'+(a?'第 '+two(i+1)+' 幕　·　'+info[i].position:t===2?'图纸　/　点开放大':t===1?'历史与现状　/　公开资料':'设计提案　/　效果图')+'</small><b>'+(a?a.nm:pictureNames[k])+'</b></button>'
 }).join('')+'</div>')
}
function showPair(n){
 const entry=docSets[n],keys=entry.keys,labels=entry.labels;
 let paired=[0,2,5,6].includes(n);
 let panel=paired?'<div class="compare">'+picture(keys[1])+picture(keys[0],'first')+'<span>'+labels[0]+'</span><span>'+labels[1]+'</span><b></b><input type="range" min="0" max="100" value="45" aria-label="拖动分界线查看两幅图像"></div>':
   '<div class="double">'+keys.map((k,i)=>'<figure><button style="width:100%" data-act="one/'+k+'">'+picture(k)+'</button><figcaption>'+labels[i]+'</figcaption></figure>').join('')+'</div>';
 openSheet('影像对照　/　'+entry.nm,
  '<div class="tabs">'+btn('全部图档','book/0','')+btn('上一站','pair/'+((n+6)%7),'')+btn('下一站','pair/'+((n+1)%7),'')+'</div>'+panel+'<p>'+entry.copy+'</p>'+
  '<p class="note">'+(paired?'拖动红线查看两幅图。':'')+(n===6?'两图为同一提案的两种使用方式。':n===4?'图版与摄影展示相互关系。':'效果图用于讨论方案，图面细部以平面试排为准。')+'</p>'+
  '<div class="bts">'+(n===current?btn('返回场景','back','solid'):btn('进入这一幕','go/'+n,'solid'))+[...keys,...entry.more].map(k=>btn(pictureNames[k].replace(/^图.*?　/,''),'one/'+k)).join('')+'</div>');
 const rule=content.querySelector('.compare input');
 if(rule)rule.oninput=()=>rule.parentNode.style.setProperty('--pos',rule.value+'%')
}
function showOne(k){
 let tab=catalogue.findIndex(([,list],i)=>i>0&&list.includes(k));if(tab===-1)tab=1;
 const arr=catalogue[tab][1],j=arr.indexOf(k);
 let d=docSets.findIndex(a=>a.keys.includes(k)||a.more.includes(k));
 const obj=picture(k).replace('class=""','data-act="zoom" class=""');
 openSheet(pictureNames[k],'<div class="zoomp">'+obj+'</div><div class="pagearrows">'+btn('←','one/'+arr[(j-1+arr.length)%arr.length])+
 '<p>'+(k==='archive'?'1963 年登记中，楼座 224 个、池座 782 个。':'点图放大，再次点按还原。')+'</p>'+btn('→','one/'+arr[(j+1)%arr.length])+'</div><div class="bts">'+btn('返回图档','book/'+tab)+(d===-1?'':btn('看这一组','pair/'+d))+(current<0?'':btn('回到场景','back','solid'))+'</div>')
}
function showHelp(){
 const k=current===-1?'story':'back';
 openSheet('操作说明','<div class="short"><h2>跟着红点走</h2><p>点红色标记或对白旁的按钮，故事就会往前走。白色标记可以带你走近建筑。点对白右上角的箭头，能暂时收起字幕。</p><p>拖动场景转身，点地面向前走。手机可用左下角的摇杆。小屏竖放时，点对白右上角的箭头就能露出摇杆。电脑可用 WASD 行走，左右方向键转身，滚轮拉近或拉远。</p><p>第五幕点“观察窗寻景”或按 L，拖动圆窗找到旧银幕和池座，红心出现时松手。也可按方向键移动，空格定格。两处都找到可以保存对照图。</p><p>切到“旧影厅”，点“换座试坐”或按 V。点座位图或按箭头键换座，1 和 2 切换池座与楼座，空格换照片，Esc 回到观察窗。登记表只记总数，座位排法为示意。</p><p>想看看设计改在哪里，点左上角的状态切换。按 C 或点“同屏对照”，拉动红线看同一位置的两种布置。右上角的影像对照可以看现状、提案和图纸。导览地图能跳到任意一幕，也能切换自由漫游。</p><p>点“票根”可翻看背面的字，也能回看沿途找到的五处线索。第四幕停在展架前可挑一张复制件。第七幕把它投上银幕或铺在桌上。</p><p>点相机或按 P 进入取景，按空格拍摄，Esc 返回。对照时可直接保存双图。用 E 继续剧情，T 翻票，R 回到推荐视点，F 打开影像，M 查看地图，Esc 关闭详情或收起对白。</p><div class="bts">'+btn('知道了',k,'solid')+btn('查看地图','map')+'</div></div>')
}
function about(){
 openSheet('关于本片','<div class="feature">'+picture('bench')+'<div>'+badge('城市与建筑遗产保护概论　·　扬州')+'<h2>外公的座位</h2><p>票面只剩“池座”两个字。我和外公沿着旧票找回了广陵路。人物与对白为虚构。真实的线索在建筑里，沿着门廊、环廊和观察窗，一直延伸到有熊酒店的大堂。</p><p>现状与历史模型依据公开平剖面、档案和照片示意。档案记录了座数，排法和侧幕方位仅供空间辨认。改造处为课程设计提案，未实施。故事进度存在本机，无须登录。</p><div class="bts">'+btn('看建筑图档','book/0','solid')+btn('操作说明','help')+'</div></div></div>'+
 '<div class="short"><h3>建筑与影像资料</h3><p>平剖面与空间关系据《建筑学报》2026 年第 6 期扬州实践特集，影厅座数参照<a target="_blank" rel="noreferrer" href="https://www.jsxc.gov.cn/whwy/whcc/202510/t20251024_87396.shtml">江苏宣传网刊载的影院登记</a>。老影厅通道参考<a target="_blank" rel="noreferrer" href="https://finance.sina.com.cn/jjxw/2023-02-22/doc-imyhpvzx1796809.shtml">扬州本地回忆</a>。</p><p>现状摄影与项目说明见 <a target="_blank" rel="noreferrer" href="https://b-l-u-e.net/zh/works-cn/jiangnan-house-yangzhou-guangling_cn/">B.L.U.E. 建筑设计事务所</a>与《建筑学报》项目图版。大光明电影院参照<a href="https://m.thepaper.cn/newsDetail_forward_25439995" rel="noreferrer" target="_blank">上海市文联导览记录</a>。图像权利归各自作者。</p><p>三维场景使用 Three.js。'+(window.assets?'离线版本内含 MIT 许可。':'<a href="THREE-LICENSE.txt" target="_blank" rel="noreferrer">查看 MIT 许可</a>')+'</p></div>')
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
 const frame='<div class="lastscene"><button id="frameFlip" aria-pressed="false"><strong id="frameName" style="font:600 22px var(--serif);letter-spacing:.12em;color:#f2dab1">'+item.title+'</strong><img class="roomStill" src="'+im(image)+'" alt="'+(talk?'桌上的':'投影中的')+item.title+'"><img id="heldPrint" alt="'+item.title+'" src="'+im(item.id)+'" hidden><span>'+ico('pic')+'<b>看原图</b></span></button><div><strong>'+item.title+'</strong><i>'+(talk?'看图会':'街坊放映')+'　/　二层侧间提案</i></div></div>';
 const label=badge(talk?'结局二　/　围坐一桌':'结局一　/　并排坐下')+'<h2>'+copy[0]+'</h2><p>'+copy[1]+'</p>';
 const stamp='<button id="printTicket" title="保存这张纪念票"><img class="printPreview" width="2000" height="770" alt="苏北电影院导览纪念票，'+item.title+'，'+(talk?'围坐一桌':'并排坐下')+'"><canvas id="lastPrint" hidden aria-hidden="true" width="2000" height="770"></canvas></button>';
 const controls='<div class="bts">'+btn('收藏纪念票','card','solid')+btn('另一个结局','alt')+btn('回到片头','home')+btn('自由漫游','free')+'</div>';
 openSheet('散场　/　再坐一场','<div class="feature lastPanel">'+frame+'<div>'+label+stamp+controls+'</div></div>');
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
