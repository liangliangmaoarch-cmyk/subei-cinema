(()=>{
'use strict';
const $=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s)),num=n=>String(n).padStart(2,'0');
const im=k=>window.assets?.[k]||'assets/'+k+'.webp',svg=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const scenes=[
 {name:'广陵路正门',tab:'广陵路',stamp:'门',headline:'一眼认出老影院',action:'把场次写到街上',
 now:'五角星、院名、雨篷和两侧海报，把影院的门脸还给了广陵路。站在台阶下，你能猜到进门之后会发生什么吗？',
 next:'门旁增设可移动场次牌。免费取一张找座卡，挑楼座或池座。即使当天没有放映，拿着它也能在楼上辨认旧时的座区。',
 more:'看看门头变过几次',fig:'timeline',caption:'同一入口的五个时期',detail:'主立面依据不同年代的老照片推敲复原。院名的书写方向和雨篷上方的形象都曾改变。把当时的合影放到眼前，就能用门窗和柱子认出拍照的位置。'},
 {name:'二层胶片长廊',tab:'胶片廊',stamp:'听',headline:'这一卷，在哪儿放过？',action:'让票根、胶片和人声相遇',
 now:'一排排胶片盒让人知道这里讲电影。再多问一句，这场电影和广陵路有什么关系？',
 next:'在不影响通行的宽处放一张浅展台。拿起听筒，听老观众说从哪边检票、怎么找座。能查到同场记录时，再把票根和片目放在一起。',
 more:'翻开影院登记表',fig:'archive',caption:'1963 年 9 月的苏北电影院登记表',detail:'登记表里记下了当时的池座和楼座数量。它能告诉我们那时有多少席，不能替一位观众证明具体坐在哪一排。旧票若找不到对应材料，就保留作个人回忆。'},
 {name:'二层展区与观察窗',tab:'二层展区',stamp:'望',headline:'当年坐在楼上，看哪里？',action:'围着模型找出两层座位',
 now:'二层展区看得见木屋架和挑空。另有观察窗朝向有熊大堂，接近当年从楼座俯看的位置。现在眼前的桌椅和树池，容易让人忘了这里曾经是一座影厅。',
 next:'把一座能看见内部的影厅模型摆在展区。对照座票找楼座和池座，再到观察窗前认原银幕的方向。模型桌与观察窗是两处停点。',
 more:'对齐两张纵剖面',fig:'section',caption:'红线分别标出原楼座前缘和今天的观察窗',detail:'玻璃幕墙打开了原先封闭的银幕端。窗前仍然可以向下看，但楼下的人不一定在看同一个地方。普通参观可以在展厅完成。后两站是有熊大堂的预约联动设想，需另从侧巷进入。'},
 {name:'有熊大堂 · 原池座区',tab:'有熊大堂',stamp:'画',headline:'画里藏着哪一场电影？',action:'从等人到读画',
 now:'大堂利用原影厅的跨度安放接待和休息区。设计团队还请本地艺术家用影院曾放映的影片作素材创作。只看陈设，很难把一幅画和一场具体放映联系起来。',
 next:'在画旁加一块可撤收的题签，桌上放一册放映史料。创作说明和当年节目单分开排。遇到无法核实的片名，留给讲述者继续查找。',
 more:'看看座位朝向',fig:'foyer',caption:'树池周围既有长凳，也有面对庭院和围桌交谈的座位',detail:'酒店住客可能在等人，也可能被画吸引。观察是否有人离开座位去看题签、把影册翻给别人看，比只比较坐了多久更有用。'},
 {name:'临庭一端 · 原银幕方向',tab:'银幕端',stamp:'映',headline:'让椅子再朝向同一面',action:'把一次观看交还给街坊',
 now:'从临窗座位看出去，庭院接替了从前银幕的位置。设计说明记录了大堂的放映条件，日常开场安排仍需与场地方确认。',
 next:'拟在预约时段把部分活动椅转向幕面，留出过道，放一段获准使用的本地影像。散场后椅子归位。若大堂不便开放，展厅仍可独立组织共看。',
 more:'一场电影，两种朝向',fig:'axon',caption:'原厅共同面向银幕，日常大堂有多种坐向',detail:'放映的意义在于居民和来访者有一段共同时间。设计保留玻璃与庭院，幕面位置为方案示意。拟议活动没有开放售票或预约。'}
];
let side=1,foyer=null;let current=0,seat='',marks=[],timer=0,roomAPI=null,heroProposed=true;
const storeKey='cinema-visits-316-v4';
try{let v=JSON.parse(localStorage.getItem(storeKey)||'{}');seat=['楼座','池座'].includes(v.seat)?v.seat:'';marks=Array.from(new Set((v.marks||[]).filter(n=>Number.isInteger(n)&&n>=0&&n<5)))}catch{}
const persist=()=>{try{localStorage.setItem(storeKey,JSON.stringify({seat,marks}))}catch{}};
const toast=t=>{clearTimeout(timer);$('live').textContent=t;$('live').classList.add('show');timer=setTimeout(()=>$('live').classList.remove('show'),2250)};
const syncpressed=(nodes,test)=>nodes.forEach(el=>{let a=!!test(el);el.classList.toggle('sel',a);el.setAttribute('aria-pressed',String(a))});
const go=id=>{$(id).scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});try{history.replaceState(null,'','#'+id)}catch{}};
all('[data-img]').forEach(el=>el.src=im(el.dataset.img));
const steps=$('way');
steps.innerHTML=scenes.map((s,i)=>'<button data-station="'+i+'" aria-label="第'+(i+1)+'站，'+s.name+'"><b>'+num(i+1)+'</b>'+s.tab+'</button>').join('');
function setSplit(v){
 v=Number(v);$('slider').value=String(v);$('compare').style.setProperty('--pct',v+'%');$('slider').setAttribute('aria-valuetext','现状所占比例 '+v+'%');
 let h=v===0?'after':v===100?'before':'both';
 syncpressed(all('[data-mode]'),el=>el.dataset.mode===h);
 $('compare').querySelector('.split').hidden=h!=='both';
 $('compare').querySelector('.oldtag').hidden=v<20;
 $('compare').querySelector('.newtag').hidden=v>72;
 $('slidehint').textContent=h==='both'?'拖动红线，比较同一位置':h==='before'?'改造完成后的现场照片':'下一步优化的设想';
}
function display(i,reset=true){
 current=i;const s=scenes[i],n=num(i+1);
 $('old').src=im('now'+n);$('proposal').src=im('new'+n);$('old').alt=s.name+'现状照片';$('proposal').alt=s.name+'方案效果';
 $('place').textContent=n+' / 05　'+s.name;$('stopTitle').textContent=s.headline;$('sceneNow').textContent=s.now;$('actTitle').textContent=s.action;$('act').textContent=s.next;
 $('evidence').innerHTML=s.more+' '+svg('plus');
 $('prev').disabled=i===0;
 $('next').innerHTML=(i===4?'走进三维影厅':(i===2?'经侧巷看大堂':'下一站 · '+scenes[i+1].tab))+svg('arrow');
 syncpressed(all('[data-station]'),el=>+el.dataset.station===i);
 $('direct').hidden=i!==2;if(reset)setSplit([31,54,43,50,37][i]);updatePass();
}
function jump(i,top=false){
 display(i);if(top||$('way').getBoundingClientRect().top<0)go('walk');
}
function toggleSeat(ch){
 seat=ch;persist();updatePass();roomAPI?.fromSeat?.();
}
$('slider').oninput=e=>setSplit(e.target.value);
all('[data-mode]').forEach(el=>el.onclick=()=>setSplit({before:100,both:[31,54,43,50,37][current],after:0}[el.dataset.mode]));
$('prev').onclick=()=>current>0&&jump(current-1);
$('next').onclick=()=>current===4?go('house'):jump(current+1);
$('changeHero').onclick=()=>{
 heroProposed=!heroProposed;$('heroimg').src=im(heroProposed?'new05':'now05');
 $('heroimg').alt=heroProposed?'方案效果 · 临庭放映':'大堂临窗座位现状';
 $('changeHero').querySelector('span').textContent=heroProposed?'方案效果 · 临庭放映':'现状照片 · 临窗散座';
};
function updatePass(){
 $('count').textContent=marks.length+'/5';$('walkSeat').textContent=seat?'我的座区　'+seat:'先看一站，也可以稍后选座';
 $('dots').innerHTML=scenes.map((s,i)=>'<button aria-label="'+s.name+(marks.includes(i)?'已盖':'未盖')+'" data-stop="'+i+'" class="'+(marks.includes(i)?'hit':'')+'">'+(marks.includes(i)?s.stamp:num(i+1))+'</button>').join('');
 $('stamp').textContent=marks.includes(current)?'已留印 · 看记录':'盖一枚「'+scenes[current].stamp+'」章';
 $('collectText').textContent=marks.length===5?'五处已走完，回前厅看看售卖区。':marks.length?'已盖 '+marks.length+' 处，点印记可回到对应场景。':'五处场景，各留一枚印记。';
}
$('stamp').onclick=()=>{
 if(marks.includes(current))return openPanel('pass');
 marks.push(current);persist();updatePass();toast(marks.length===5?'五处都看过了，回前厅看看展售区。':'盖好了「'+scenes[current].stamp+'」章')
};
const panel=$('panel'),body=$('paperbody');
const plate=(key,cap)=>'<figure><img alt="'+cap+'" src="'+im(key)+'"><figcaption>'+cap+'</figcaption></figure>';
function freeEntry(){
 panel.classList.remove('fbig');if(foyer){foyer.dispose();foyer=null}
}
panel.addEventListener('close',freeEntry);
function dialog(name,html,wide=false){
 freeEntry();
 $('ptype').textContent=name;panel.classList.toggle('wide',wide);body.innerHTML=html;
 if(!panel.open)panel.showModal();panel.scrollTop=0;$('close').focus({preventScroll:true});
}
$('close').onclick=()=>panel.close();panel.addEventListener('click',e=>{let r=panel.getBoundingClientRect();if(e.target===panel&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))panel.close()});
$('zoom').onclick=()=>{
 let value=+$('slider').value,now=value>=70;
 dialog('现场和方案 · '+scenes[current].name,'<div class="zoomview"><img id="fullimage" alt="'+scenes[current].name+'"><div id="zchoice" class="seg"><button data-show="now">现状照片</button><button data-show="new">方案效果</button></div></div>',true)
 const change=k=>{$('fullimage').src=im(k+num(current+1));syncpressed(all('[data-show]'),el=>el.dataset.show===k)};
 all('[data-show]').forEach(el=>el.onclick=()=>change(el.dataset.show));change(now?'now':'new')
};
$('evidence').onclick=()=>{
 const s=scenes[current];dialog('建筑档案 · '+s.name,'<h3>'+s.more+'</h3>'+plate(s.fig,s.caption)+'<p>'+s.detail+'</p>',true)
};

function route(idx,first=false){
 side=idx;const browse=idx===0;
 syncpressed(all('[data-side]'),el=>+el.dataset.side===idx);
 $('salestitle').textContent=browse?'在左手边停一停':'穿过检票口，直接上楼';
 $('salestext').textContent=browse?'把文创售卖集中到北墙偏西的一段。2.4 米长的矮柜陈列与当期影展有关的书刊和扬州手艺，旁边 1.2 米留给结算。抬头仍能看见胶片陈列。':'看展的人从中间走，往右上楼。挑选文创、付款和等候都在左手边的范围内完成。下楼时仍可绕过柜台，直接回到广陵路。';
 $('salesnote').textContent=browse?'试排范围约 8.6 平方米，连同店员操作和顾客停留一起计算。若现场太窄，先缩减柜体。':'团队抵达时暂停排队。轮到街坊讲旧照，撤走活动柜台，让出前厅。';
 $('walkpath').setAttribute('d',browse?'M760 1024 C766 902 575 766 526 719':'M755 1024 C907 858 1080 791 1270 674');
 $('endpt').setAttribute('cx',browse?526:1270);$('endpt').setAttribute('cy',browse?719:674);
 document.querySelector('.trace').classList.add('flow')
}
function openPanel(key){
 if(key==='choose'){
 let s='<h3>想从哪儿看电影？</h3><p>1963 年的登记表记着两层座位。选一处座区，沿五个地点认一认它今天的位置。</p>';
 for(let [a,b,n] of [['楼座','从二楼俯看，找出原来的银幕。','224'],['池座','走进大堂，回望楼上观众的位置。','782']]){
  s+='<button class="choose" data-pick="'+a+'"><span><strong>'+a+'</strong><small>'+b+'</small></span><b>'+n+' 席</b>'+svg('arrow')+'</button>'
 }
 dialog('广陵路 316 号　/　选择一处座区',s+'<small>免费线上导览。所选座区会成为三维影厅的起始视点。</small>');return
 }
 if(key==='map'){
 dialog('位置索引 · 扬州市广陵区广陵路 316 号','<h3>从正门到原银幕端</h3>'+plate('plan','编号指向照片所摄分区，02 和 03 为二层投影。')+'<div class="navmap">'+scenes.map((s,i)=>'<button data-stop="'+i+'">'+num(i+1)+' '+s.tab+'</button>').join('')+'<button data-action="backtowall">06 首层展售</button></div><p>01 至 03 可组成独立的展厅参观。04、05 在有熊大堂，拟议活动另经西侧巷道进入。06 在首层，可从展厅直接回来。看得见大堂，不代表能经观察窗直接通行。</p>',true);return
 }
 if(key==='section'){
 dialog('空间对照 · 剖面与轴测','<h3>两层观众，一块银幕</h3>'+plate('section','两道红线分别标出楼座前缘和今天的观察窗。')+plate('axon','红箭头表示可能的观看方向。')+'<p>三维场景依据发表的图纸和照片，概括屋架、楼座、池座和幕面的位置。座椅数量、陈设与活动布置为示意。原厅座数以历史登记表为准。</p>',true);return
 }

 if(key==='pass'){
  dialog('参观记录 · 本机保存','<h3>走过了哪些地方？</h3><p>我的座区　'+(seat||'尚未选择')+'　　  档案印记　'+marks.length+' / 5</p><div class="passbook">'+scenes.map((s,i)=>'<button data-stop="'+i+'" aria-label="重访'+s.name+'"><b class="'+(marks.includes(i)?'hit':'')+'">'+(marks.includes(i)?s.stamp:num(i+1))+'</b>'+s.tab+'</button>').join('')+'</div><p>点一枚印记可回到对应场景。先从楼座看向楼下，再到原池座回望楼上，比较两种视点。</p><div class="getrow"><button class="red" data-action="house">进入三维影厅 '+svg('arrow')+'</button><button class="outline" data-action="choose">切换座区</button></div><button class="menuentry" data-action="backtowall">06　回到首层文创售卖区 '+svg('arrow')+'</button>');return
 }
 if(key==='menu'){
  dialog('导览目录','<h3>苏北电影院</h3>'+[['walk','01　场景漫游'],['house','02　三维影厅'],['backtowall','03　首层文创售卖区'],['map','查看点位图'],['docs','建筑档案']].map(([k,t])=>'<button class="menuentry" data-action="'+k+'">'+t+svg('arrow')+'</button>').join(''));return
 }
 if(['walk','house','backtowall'].includes(key)){if(panel.open)panel.close();go(key==='backtowall'?'foyer':key);return}
 if(key==='layout'){
  dialog('检票口内侧 · 设计试排','<h3>让出完整的上楼通道</h3>'+plate('layout','底图据董亦楠等《建筑学报》2026 年第 6 期第 49 页图 15。')+'<p>首层已有文创经营的报道。拟把零售集中到检票口内侧、北墙偏西的一段。3.60 米乘 2.40 米的范围包含矮柜、结算台、店员和顾客。实际布置前需复核墙面展陈、门扇开启和通道净宽。</p><button class="black" data-action="enter">走进三维前厅 '+svg('arrow')+'</button>',true);return
 }
 if(key==='whole'){dialog('首层展售 · 空间优化效果',plate('sale','从检票口望向北墙，左侧浏览文创，右侧上楼看展。'),true);return}
 if(key==='story'){dialog('同一个入口 · 不同年代',plate('timeline','从历史合影到街道上的新门面。')+'<p>设计团队比较了三张老照片。既要看院名从哪边读起，也要看雨篷上的海报是哪一年上映的。居民留在相册里的细节，后来成了修缮设计的依据。</p><button class="plain" data-stop="0">走回广陵路正门 '+svg('arrow')+'</button>',true);return}
 if(key==='dates'){dialog('历史档案 · 1963 年 9 月',plate('archive','两种座区相加，当时登记座席共 1006 个。')+'<p>782 个池座，224 个楼座。不同年代的座位布置有变化。这张表只表示当时的座数。</p>',true);return}
 if(key==='enter'){
  dialog('首层前厅 · 三维空间示意','<div id="frow"><small>拖动环视，选下方路线移动</small><button class="plain" data-action="layout">对照平面 '+svg('plus')+'</button></div><div id="foyerview"><span class="fprompt">从检票口看向北墙</span><button class="zoom" id="fexp" aria-label="展开前厅">'+svg('max')+'</button></div><div id="fbuttons"><button data-f="0">看文创</button><button data-f="1">去楼梯</button><button data-f="2">撤柜后</button></div><p id="fmessage" aria-live="polite">从检票口出发，左转可以选看文创，直行向右可去楼梯。</p>',true);
  foyer=window.frontHall({container:$('foyerview'),panel,reduce:reduced,im,svg,focus:side});return
 }


 if(key==='docs'){
 dialog('关于 · 建筑档案','<h3>一座电影院，两个去处</h3>'+plate('street','广陵路北侧的苏北电影院旧址')+'<p>1949 年，上海大戏院在广陵路建成。1951 年更名为苏北电影院。2004 年停映后，原观众厅一度闲置。2025 年 4 月，片区更新开放。</p><h4>两边分别留下了什么？</h4><p>临街前厅、楼座和原放映室构成展览部分，首层还出现了文创零售。原池座和银幕端成为有熊酒店大堂。建筑师在二层留下观察窗，将原银幕端打开，引入庭院。要让下一代也看懂原来一场电影怎样把两层人聚在一起，还需要接上讲述、参观与放映。</p>'+plate('axon','由共同观看转为多种日常活动')+'<h4>读图说明</h4><p>现状取自项目发表的照片。拟议场次、访客、首层柜台及改造后的场景为课程设计可视化。三维影厅为解释空间关系的简化模型。本站不提供订房、售票或活动预约。</p><h4>资料索引</h4><p>谢冰等《地块分合中的“共同演变”》及董亦楠等、韩冬青等项目论文，见《建筑学报》2026 年第 6 期。舒鸿达等《扬州广陵路改善更新项目（原苏北电影院片区）》，见《建筑技艺》2026 年增刊。</p><p>'+[
 ['扬州市委宣传部 · 影院登记表','https://www.jsxc.gov.cn/whwy/whcc/202510/t20251024_87396.shtml'],
 ['B.L.U.E. · 大堂设计与项目摄影','https://b-l-u-e.net/zh/works-cn/jiangnan-house-yangzhou-guangling_cn/'],
 ['上海文联 · 大光明电影院的建筑导览','https://m.thepaper.cn/newsDetail_forward_25439995'],
 ['人民日报 · 老观众的相册','https://paper.people.com.cn/rmrb/pc/content/202505/14/content_30072919.html'],
 ['新黄河 · 门厅文创与楼上展览','https://www.jinantimes.com.cn/news-97-11039695.html']
 ].map(([n,url])=>'<a href="'+url+'" target="_blank" rel="noreferrer">'+n+' ↗</a>').join('<br>')+'</p><small>图纸与照片权利归原作者。虚拟场景使用 Three.js。'+(window.assets?'':' <a href="THREE-LICENSE.txt" target="_blank">开源许可</a>')+'</small>');return
 }

}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.action)openPanel(b.dataset.action);
 if(b.dataset.station!==undefined)jump(+b.dataset.station);
 if(b.dataset.stop!==undefined){if(panel.open)panel.close();jump(+b.dataset.stop,true)}
 if(b.dataset.seat)toggleSeat(b.dataset.seat);
 if(b.dataset.pick){toggleSeat(b.dataset.pick);panel.close();display(0);go('walk');toast('三维影厅从'+seat+'开始')}
});
all('[data-side]').forEach(b=>b.addEventListener('click',()=>route(+b.dataset.side)));route(1,true);
const slinks=all('nav a');
display(0);
const keyhandler=e=>{
 if(panel.open||e.target.closest('input')||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='Escape'&&$('room').classList.contains('exp')){$('full').click();return}
 const el=$('walk').getBoundingClientRect();
 if(el.top<innerHeight*.42&&el.bottom>innerHeight*.54&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();jump(Math.max(0,Math.min(4,current+(e.key==='ArrowLeft'?-1:1))))
 }
};
document.addEventListener('keydown',keyhandler);
function watchNav(){
 let on='';
 for(let id of ['walk','house','foyer'])if($(id).getBoundingClientRect().top<=innerHeight*.43)on=id;
 slinks.forEach(el=>el.classList.toggle('sel',el.hash==='#'+on))
}
window.addEventListener('scroll',watchNav,{passive:true});watchNav();
let started=false;
function start(){if(started)return;started=true;roomAPI=window.startRoom({im,toast,seat:()=>seat,reduce:reduced,openPanel});}
if('IntersectionObserver'in window){const observer=new IntersectionObserver(items=>{if(items.some(e=>e.isIntersecting)){observer.disconnect();start()}},{rootMargin:'320px'});observer.observe($('house'))}else start();
})();
