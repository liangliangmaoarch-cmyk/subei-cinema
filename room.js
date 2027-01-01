'use strict';
window.startRoom=function({im,toast,seat,reduce,openPanel}){
 const T=window.THREE,$=id=>document.getElementById(id),area=$('room'),host=$('screen'),caption=$('roomtext'),cue=$('viewkey'),curtain=$('curtain');
 const cameras=['池座视点','楼上俯看','台口回望','侧面剖看'],dates=['原影厅示意','改造现状示意','临时放映设想'];
 let era=0,view=seat()==='楼座'?1:0,down=true,renderer,needs=true,alive=true;
 const copy=[
 ['原来的两层座位都朝向银幕。沿着中间的走道往前，回头就能看到楼座。','楼座较高。目光越过池座，落在同一块银幕上。','从银幕回望，楼上和楼下的观众同时进入视野。','楼座抬高，池座在下，前方是银幕。座位数量为示意。'],
 ['桌椅分散在树池周围。前面的玻璃幕墙打开了曾经封闭的银幕端。','在观察窗前，能看到原观众厅的尺度。楼下有人看庭院，有人围桌交谈。','回看原楼座。观察窗给展厅留下一条视线，原池座区已经成为酒店大堂。','同一座屋架下，保留上层视点的一侧是展厅，庭院一侧是有熊大堂。'],
 ['把临窗的活动椅转向幕面。场地与时段仍需和酒店预约协调。','想象从观察窗望下去，重新把楼下的观众和同一块银幕联系起来。','面向散场方向看。树池和接待区仍在，可移动的座椅只占临庭一段。','楼上对照剖面找座，楼下相约放映。两部分通过同一场活动建立联系。']
 ];
 const active=(p,f)=>document.querySelectorAll(p).forEach(b=>{let on=f(b);b.classList.toggle('sel',on);b.setAttribute('aria-pressed',String(on))});
 function labels(){
  active('[data-e]',b=>+b.dataset.e===era);active('[data-c]',b=>+b.dataset.c===view);
  cue.textContent=dates[era]+'　/　'+cameras[view];
  curtain.hidden=era!==2;curtain.textContent=down?'收起幕布':'落下幕布';
  caption.textContent=era===2&&!down?'幕布收回，原银幕方向又成了一幅庭院景。':copy[era][view]
 }
 function swapFull(){
  let b=area.classList.toggle('exp');$('full').setAttribute('aria-label',b?'收起三维场景':'展开三维场景');$('full').innerHTML=b?'✕':'<svg><use href="#max"/></svg>';
  if(b)area.focus({preventScroll:true});
  requestAnimationFrame(()=>{if(renderer)resize()})
 }
 $('full').onclick=swapFull;
 function fallback(){
  if(!alive)return;alive=false;renderer=null;
  const show=()=>{
   labels();const keys=[['past','archive','roof','section'],['now05','now03','now04','axon'],['new05','new03','new04','section']];
   const key=era===2&&!down?'now05':keys[era][view];
   host.innerHTML='<img class="fallback" src="'+im(key)+'" alt="替代图版">';
   cue.textContent='图版浏览 · '+['历史档案','现状资料','优化设想'][era];
   caption.textContent=[
    ['旧时入口影像。','登记表里记录了楼上楼下的座数。','修缮中的观众厅屋架。','新旧剖面对齐。'],
    ['临窗座位面向院景。','二层展区保留了木屋架。','原池座区的休息和接待。','桌椅朝向与旧时有何不同？'],
    ['预约放映设想。','二层模型设想。','画旁的题签与影册。','观察窗联系两个部分。']][era][view];
   if(era===2&&!down)caption.textContent='幕布收起，原银幕方向成为一幅庭院景。'
  };
  $('how').textContent='设备未启用三维渲染，已切换为图版浏览。';
  area.querySelector('.pad').hidden=true;
  document.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{era=+b.dataset.e;down=true;show()});
  document.querySelectorAll('[data-c]').forEach(b=>{b.textContent=['图一','图二','图三','对读'][+b.dataset.c];b.onclick=()=>{view=+b.dataset.c;show()}});
  curtain.onclick=()=>{down=!down;show()};show()
 }
 try {renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false})}catch{fallback();return}
 const cnv=renderer.domElement;
 cnv.setAttribute('aria-label','虚拟观众厅。可拖动环视，可用 WASD 移动。');
 cnv.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(63,1,.035,125),yawCam=new T.Euler(0,0,0,'YXZ'),clock=new T.Clock();
 const sides=new T.Group(),all=new T.Group(),old=new T.Group(),newer=new T.Group(),day=new T.Group(),show=new T.Group(),drop=new T.Group(),roof=new T.Group();
 scene.add(all,sides,roof,old,newer,day,show,drop);
 const ceiling=new T.Group(),salon=new T.Group(),cut=new T.Group();scene.add(ceiling,salon,cut);

 scene.background=new T.Color(0x252726);
 const hemi=new T.HemisphereLight(0xfff6e4,0xc6b8ad,1.63),sun=new T.DirectionalLight(0xffe7c8,1.76);
 sun.position.set(-5,14,-9);scene.add(hemi,sun);
 const inside=new T.PointLight(0xffba6c,39,21,1.45);inside.position.set(0,6,0);scene.add(inside);
 const lamp=new T.PointLight(0xffedcc,66,14,1.65);lamp.position.set(0,5,-9.3);scene.add(lamp);
 const box=new T.BoxGeometry(),round=new T.CylinderGeometry(.5,.5,1,20),orb=new T.IcosahedronGeometry(1,1),plane=new T.PlaneGeometry(1,1),tmp=new T.Object3D(),Y=new T.Vector3(0,1,0);
 const batches=new Map(),materialMap=new Map();
 const material=(c,lit=false)=>{let k=c+':'+lit;if(!materialMap.has(k))materialMap.set(k,lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.89,metalness:0}));return materialMap.get(k)}
 function put(g,geo,mat,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0){
  const key=g.id+'b'+geo.id+'m'+mat.id;
  if(!batches.has(key))batches.set(key,{g,geo,mat,ms:[]});
  tmp.position.set(x,y,z);tmp.scale.set(sx,sy,sz);
  if(rx&&rx.isQuaternion)tmp.quaternion.copy(rx);else tmp.rotation.set(rx,ry,rz);
  tmp.updateMatrix();batches.get(key).ms.push(tmp.matrix.clone())
 }
 const B=(g,x,y,z,w,h,d,c,...r)=>put(g,box,c.isMaterial?c:material(c),x,y,z,w,h,d,...r);
 const C=(g,x,y,z,w,h,c)=>put(g,round,c.isMaterial?c:material(c),x,y,z,w,h,w);
 const S=(g,x,y,z,w,h,d,c)=>put(g,orb,material(c),x,y,z,w,h,d);
 function rod(g,a,b,s,c){
  const p=new T.Vector3(...a),q=new T.Vector3(...b),dir=q.clone().sub(p),v=p.clone().lerp(q,.5);
  B(g,v.x,v.y,v.z,s,dir.length(),s,c,new T.Quaternion().setFromUnitVectors(Y,dir.normalize()))
 }
 function texture(key){
  const t=new T.TextureLoader().load(im(key),()=>{needs=true});t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);return t;
 }
 function frame(g,key,x,y,z,w,h,ry=0,vl=1){
  const mat=new T.MeshBasicMaterial({map:texture(key),color:new T.Color().setScalar(vl),side:T.DoubleSide});
  const s=new T.Mesh(plane,mat);s.position.set(x,y,z);s.rotation.y=ry;s.scale.set(w,h,1);g.add(s);return s
 }
 function shadeTex(){
  const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');
  let gradient=q.createRadialGradient(64,64,0,64,64,64);gradient.addColorStop(0,'rgba(14,8,6,.55)');gradient.addColorStop(.6,'rgba(14,8,6,.29)');gradient.addColorStop(1,'rgba(14,8,6,0)');
  q.fillStyle=gradient;q.fillRect(0,0,128,128);return new T.CanvasTexture(c)
 }
 const soft=new T.MeshBasicMaterial({map:shadeTex(),transparent:true,depthWrite:false});
 const shade=(g,x,y,z,w,d)=>put(g,plane,soft,x,y+.012,z,w,d,1,-Math.PI/2);
 const warm=material(0xffde98,true),bright=material(0xfff0c3,true),edge=0x543424,oak=0x916047,walnut=0x563527,truss=0x52352a,metal=0x292621,brass=0xb38b54,linen=0xe2ccb0;
 let seed=53261;const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};


 // The hall is a sectional interpretation of the documented proportions.
 B(all,9.22,8.1,0,.22,.25,26.88,truss);B(all,0,-.23,0,19.2,.46,27.5,0x524137);
 for(let i=-9;i<=9;i++)for(let j=-13;j<=13;j++)B(all,i,-.025,j,.991,.05,.991,[0xafa08c,0xb3a793,0xb4a896][Math.floor(rand()*3)]);
 for(let side of [-1,1]){
  const g=side==1?sides:all;
  B(g,side*9.53,4.45,0,.27,8.9,27.15,0xe1d5bc);
  B(g,side*9.37,1.06,0,.14,2.12,27,0x544233);
  B(g,side*9.27,2.18,0,.16,.09,27,brass);
  B(g,side*9.32,.16,0,.25,.28,27,walnut);
  for(let z=-12;z<=12;z+=3){
   B(g,side*9.18,4.42,z,.34,8.84,.35,oak);B(g,side*9.13,8.13,z,.58,.54,.55,truss);
   B(g,side*9.3,6.53,z+1.46,.16,1.38,2.32,0x342a26);
   B(g,side*9.19,6.52,z+1.46,.06,1.19,2.12,material(0xe7d6ba,true));
   for(let off of [-.53,0,.53])B(g,side*9.14,6.5,z+1.46+off,.07,1.25,.05,edge);
   B(g,side*9.15,6.5,z+1.46,.06,.05,2.11,edge);
   B(g,side*9.19,4,z+1.4,.4,1.3,.23,metal);B(g,side*9.01,4,z+1.4,.23,1.04,.18,warm)
  }
  for(let z of [-8,8]){
   B(g,side*9.15,1.52,z,.19,3.05,2.2,0x36251b);B(g,side*9.02,1.45,z,.07,2.84,1.96,0x76533b);
   B(g,side*8.96,1.45,z,.05,2.84,.04,edge);B(g,side*8.95,1.24,z,.07,.075,1.46,brass)
  }
 }
 for(let j=-12;j<=12;j+=3){
  B(all,0,8.23,j,18.85,.25,.24,truss);if(j%6===0)B(all,9.22,4.07,j,.182,8.17,.182,oak);
  for(let side of [-1,1]){
   rod(all,[0,10.82,j],[side*9.56,8.38,j],.26,truss);
   for(let k=0;k<4;k++){
    let p=side*(k*2.32);
    if(k||side===1)B(all,p,9.49-k*.30,j,.145,2.46-.6*k,.15,walnut);
    rod(all,[p,8.27,j],[p+side*2.32,10.73-.6*(k+1),j],.14,oak);
    B(all,p,8.18,j,.33,.32,.255,metal)
   }
   B(all,side*5.6,8.015,j,.75,.045,.19,metal);B(all,side*5.6,7.984,j,.72,.038,.17,warm)
  }
  if(j%6===0&&Math.abs(j)<12)for(let x of [-3.6,3.6]){C(old,x,7.67,j,.035,1.1,metal);C(old,x,7.09,j,.49,.16,brass);C(old,x,6.965,j,.36,.15,bright)}
 }
 for(let side of [-1,1]){
  B(roof,side*4.8,9.75,0,9.97,.22,27.7,0xcfc3b0,0,0,-side*.252)
  for(let i=1;i<=8;i++)B(roof,side*i*1.15,10.88-i*.305,0,.13,.19,27.5,oak)
 }
 B(all,0,4.45,13.58,19.3,8.9,.25,0xd7cab6);
 for(let z of [-13.4,13.48])for(let i=0;i<17;i++)B(all,0,8.81+i*.12,z,18.9-i*1.10,.13,.3,0xbeb6a6);
 // Pre-reuse stage and balcony
 B(old,0,4.55,-13.35,19,9.4,.23,0x622423);
 B(old,0,.32,-11.39,18.7,.64,4.04,walnut);B(old,0,.63,-9.48,18.7,.055,.28,brass);
 for(let x=-9;x<=9;x+=.20)B(old,x,4.47,-12.92+Math.sin(x*16)*.092,.212,8.7,.32,Math.cos(x*13)>.25?0x8e2c30:0x752228)
 B(old,0,4.13,-12.43,13.05,6.17,.35,0x241d17);B(old,0,4.13,-12.21,12.78,5.95,.12,brass);
 B(old,0,4.13,-12.12,12.60,5.79,.10,material(0xfff4d8,true));
 frame(old,'past',0,4.13,-12.052,6.76,5.79,0,.95);
 for(let side of [-1,1]){
  B(old,side*7.16,4.44,-11.77,.36,8,.53,0xdda76c);B(old,side*6.92,4.44,-11.58,.065,7.90,.12,bright)
  for(let j=0;j<3;j++)B(old,side*8.36,.105+j*.21,-8.91-j*.24,1.72,.21,.31,oak)
 }
 B(old,0,7.88,-11.72,14.4,.38,.46,0xd9ab66)
 for(let x of [-8.2,8.2,0])B(old,x,.013,2,1.42,.024,22.56,0x78232a);
 for(let i=0;i<5;i++){
  let z=8.05+i*1.2,y=3.82+i*.295;
  B(old,0,y-.22,z,18.75,.44,1.285,0x6d503d);
  if(i>0)B(old,0,y-.51,z,18.75,.19,1.2,oak);
 }
 B(old,0,3.28,10.46,18.7,.32,5.92,0xa07850,-.23);
 B(old,0,3.9,7.46,18.7,1.03,.24,oak);B(old,0,4.444,7.46,18.7,.107,.31,brass);
 B(old,0,3.55,7.31,18.7,.065,.13,warm);
 for(let x of [-6,6]){B(old,x,1.44,13.43,2.45,2.88,.15,walnut);B(old,x,1.34,13.28,1.96,.08,.16,brass)}
 B(old,0,6.89,13.28,3.65,1.12,.18,edge);B(old,0,6.9,13.16,3.39,.87,.17,0x141414);
 C(old,0,6.82,12.99,.21,.25,bright);
 function chair(g,x,y,z,c){
  B(g,x,y+.48,z,.655,.14,.60,c)
  B(g,x,y+.775,z+.245,.657,.61,.14,c,.09)
  B(g,x,y+1.088,z+.27,.64,.055,.124,oak);
  for(let m of [-1,1]){B(g,x+m*.347,y+.372,z,.058,.735,.53,edge);B(g,x+m*.347,y+.753,z,.081,.05,.641,oak)}
  shade(g,x,y,z,1.48,1.06)
 }
 for(let row=0;row<18;row++){
  let balc=row>=13,y=balc?3.82+.295*(row-13):.02,z=balc?8.28+1.2*(row-13):-7.63+1.12*row;
  for(let t of [-1,1])for(let k=0;k<8;k++)chair(old,t*(1.28+k*.775),y,z,k%2===0?0x9c2b29:0xac3434);
 }


 // Retained viewing position and new use
 B(newer,0,1.564,10.89,18.8,3.1,5.41,0x795235);
 B(newer,0,3.43,10.67,18.91,.49,5.9,0xd5b789);
 B(newer,0,3.82,7.76,18.71,.84,.3,0xd0b18c);
 B(newer,0,4.25,7.74,18.71,.15,.42,edge);
 B(newer,0,7.41,7.95,18.8,1.59,.29,0xe6d7c4);
 B(newer,0,6.6,7.96,13.4,.16,.31,0x5f4330);
 B(newer,0,5.4,7.96,12.59,2.24,.035,new T.MeshBasicMaterial({color:0x536e72,transparent:true,opacity:.13,depthWrite:false}));
 B(newer,0,4.345,7.739,12.82,.040,.15,warm);
 B(newer,0,6.452,7.739,12.82,.059,.128,warm);
 for(let a of [-4.55,-2.21,2.21,4.55])B(newer,a,5.425,7.84,.062,2.17,.075,0x312a26);
 for(let a of [-4.8,-2.4,0,2.4,4.8]){
  B(newer,a,5.6,13.2,2.11,1.75,.112,brass);
  frame(newer,'past',a,5.6,13.134,1.865,1.61,Math.PI,.70);
 }
 for(let a of [-5.8,5.8]){
   B(newer,a,4.07,11.15,1.07,.822,2.94,0x334b43);
   B(newer,a,4.506,11.15,1.1,.06,2.97,linen)
 }
 B(newer,0,6.95,11.15,12.4,.09,.33,warm);
 
 for(let side of [-1,1]){
  B(newer,side*7.86,5.47,7.96,3.18,2.62,.26,0xceb89b);
  B(newer,side*6.34,5.43,7.83,.17,2.54,.32,edge);
  B(newer,side*7.46,4.84,10.47,2.07,2.32,.25,0x316157);
  for(let i=-1;i<2;i++)for(let j=0;j<3;j++)put(newer,round,material(i+j===1?0x916341:0x604b37),side*7.46+i*.61,4.18+j*.69,10.25,.54,.16,.54,Math.PI*.5)
  for(let i=0;i<10;i++)B(newer,side*(4.2+i*.51),2.01,8.07,.23,3.97,.19,oak)
  B(newer,side*6.21,1.09,6.83,3.5,.96,1.1,0x866044);
  B(newer,side*6.21,1.62,6.83,3.59,.12,1.18,linen)
 }
 B(newer,0,1.72,7.99,2.33,3.09,.2,0x382921);
 const work=frame(newer,'now04',0,1.73,7.857,2.15,2.85,Math.PI,.89);
 work.material.map.repeat.set(.187,.318);work.material.map.offset.set(.430,.33);
 B(newer,0,3.28,7.46,2.56,.11,.24,warm);
 B(newer,0,1.4,-19.2,29,2.8,.36,0xf4ecd6);
 B(newer,0,2.92,-19.2,29,.16,.85,0x3d4445);
 B(newer,0,0,-16.25,22,.21,6.2,0x728050);
 B(newer,0,4.29,-13.42,19,8.6,.18,new T.MeshStandardMaterial({color:0x94cac4,transparent:true,opacity:.11,roughness:.24,metalness:.25,depthWrite:false}));
 for(let j=0;j<=10;j++)B(newer,(j-5)*1.858,4.33,-13.22,.086,8.66,.122,0x252825);
 B(newer,0,6.83,-13.2,18.8,.16,.18,metal);B(newer,0,.095,-13.2,18.8,.19,.24,metal);

 // Small triangulated sprays let the visitor see past the indoor planting.
 const leafGeo=new T.OctahedronGeometry(1,0);
 function tree(x,y,z,h,g){
  const inside=z>-13.5,factor=inside?.71:1.04;
  const greens=inside?[0x2f472e,0x5c7442,0x78883a,0x506633,0x384d2a]:[0x40572e,0x486336,0x557446,0x597549,0x6f8144];
  for(let j=0;j<5;j++){
   let angle=j*Math.PI*.4+.09, len=h*(.079+rand()*.114)*factor;
   let p=[x,y,z],a=[x+Math.cos(angle)*len*.25,y+h*(.35+rand()*.13),z+Math.sin(angle)*len*.46],b=[x+Math.cos(angle)*len,y+h*(.59+rand()*.32),z+Math.sin(angle)*len];
   rod(g,p,a,h*(inside?.013:.018),0x594637);rod(g,a,b,h*.009,0x75533f);
   for(let k=0;k<5;k++){
    let an=angle+1.35*k,l=h*(.048+rand()*.113)*factor;
    let c=[b[0]+Math.cos(an)*l,b[1]+(rand()-.3)*h*.174,b[2]+Math.sin(an)*l];
    rod(g,b,c,h*.0048,0x5a472b);
    const r=h*(.064+rand()*.09)*factor;
    for(let i=0;i<(inside?33:21);i++){
     let ang=rand()*Math.PI*2,sp=Math.sqrt(rand()),size=h*(inside?.024:.041)*(1.03+rand()*.67);
     put(g,leafGeo,material(greens[Math.floor(rand()*greens.length)]),c[0]+Math.sin(ang)*sp*r,c[1]+(rand()-.35)*r*.53,c[2]+Math.cos(ang)*sp*r,size,size*.28,size*.6,rand()-.27,rand()*6,rand()-.45)
    }
   }
  }
  shade(g,x,y,z,h*.72,h*.81)
 }
 // A suspended ceiling under the trusses is removed in the cutaway.
 for(let j=0;j<=42;j++){
  let z=-13.16+j*.49;
  B(ceiling,0,7.646,z,18.38,.118,.486,j%2?0x5f4536:0x654938)
 }
 for(let x of [-7.7,-3.7,0,3.7,7.7]){
  B(ceiling,x,7.53,-2.81,.068,.07,20.9,metal);
  for(let z=-12;z<7;z+=2.36){
   C(ceiling,x,7.38,z,.15,.25,metal);C(ceiling,x,7.247,z,.129,.031,bright)
  }
 }
 for(let side of [-1,1]){
  B(side===1?cut:salon,side*8.4,2.75,-2.0,1.25,5.5,21.0,0xd3bd9e);
  for(let j=0;j<66;j++)B(side===1?cut:salon,side*7.68,4.3,j*.31-12.45,.176,2.48,.077,0xac9379);
  B(side===1?cut:salon,side*7.62,3.024,-1.92,.14,.069,21,bright);
  for(let z of [-6.2,2.8]){
   B(side===1?cut:salon,side*7.739,1.48,z,.25,2.957,6.45,0x523c30)
   for(let j=0;j<=4;j++)B(side===1?cut:salon,side*7.563,.16+j*.659,z,.424,.067,6.46,oak);
   for(let j=-3;j<=3;j++)B(side===1?cut:salon,side*7.57,1.49,z+j*1.066,.415,2.89,.070,oak);
   for(let j=-2.44;j<2.9;j+=1.064)for(let v=0;v<4;v++){
    B(side===1?cut:salon,side*7.49,.374+v*.656,z+j,.188,.36,.266,[0xb5a27d,0x62453f,0x2d4038,0xb89967][Math.floor(rand()*4)]);
    B(side===1?cut:salon,side*7.49,.349+v*.656,z+j-.32,.189,.31,.227,linen);
    B(side===1?cut:salon,side*7.40,.711+v*.656,z+j,.119,.028,.83,bright)
   }
  }
  for(let x=-9;x<=-1.21;x+=.225)B(side===1?cut:salon,side*x,1.59,7.919,.087,3.16,.40,0xb2946d);
 }

 for(let x of [-9,-5.8,-2.2,1.7,5.1,8.3])tree(x,.13,-16-rand()*2,4+rand()*3,newer)
 for(let i=0;i<55;i++)S(newer,rand()*19-9.5,.30,-16.3+rand()*1.76,.73,rand()*.67+.3,.5,i%4===0?0x5d604e:0x77746a)
 for(let x of [-6.8,6.8])for(let z of [1,5.7,-6.25]){
  C(newer,x,3.78,z,.25,7.56,walnut);C(newer,x,7.6,z,.53,.28,brass)
 }
 B(newer,0,.255,.25,10.4,.5,2.24,0xbeb7a8);B(newer,0,.51,.25,9.95,.03,1.82,0x32261b)
 for(let i=0;i<156;i++){
 const x=rand()*9.52-4.76,z=rand()*1.56-.53;
 put(newer,leafGeo,material(i%2?0x656755:0x89887b),x,.589,z,.11+rand()*.18,.094+rand()*.215,.11+rand()*.22,rand(),rand(),rand());
 for(let m=0;m<5;m++)put(newer,leafGeo,material([0x2a552b,0x536935,0x626837,0x40612b,0x55752d][m]),x+rand()*.28,.80+rand()*.099,z+rand()*.11-.1,.06,.095+rand()*.14,.082,rand(),rand()*2.,rand()-.4);
 }
 for(let x of [-4.05,-2.4,2.4,4.05])tree(x,.51,.20,3.5+rand()*.78,newer)
 for(let t of [-1,1]){B(newer,0,.45,.25+t*1.36,10.55,.115,.58,oak);B(newer,0,.199,.25+t*1.38,10,.41,.26,walnut)}
 function cafe(g,x,z,angle=0,mat=0xab7b4f){
  const p=(lx,lz)=>[x+lx*Math.cos(angle)+lz*Math.sin(angle),z+lz*Math.cos(angle)-lx*Math.sin(angle)];
  let [a,b]=p(0,.283);
  B(g,x,.49,z,.65,.108,.63,mat,0,angle);B(g,a,.89,b,.69,.31,.089,mat,0,angle);
  for(let l of [-1,1])for(let d of [-1,1]){
   let [u,v]=p(l*.259,d*.25);let h=d>0?.93:.48;
   B(g,u,h*.5,v,.055,h,.055,walnut,0,angle)
  }
  shade(g,x,0,z,1.54,1.1)
 }
 function coffee(g,x,z){
  C(g,x,.74,z,1.14,.093,oak);C(g,x,.374,z,.119,.73,metal);C(g,x,.038,z,.53,.067,metal);C(g,x,.934,z,.09,.34,brass);C(g,x,1.096,z,.28,.16,warm);shade(g,x,0,z,1.7,1.5)
 }
 for(let x of [-6.45,-2.15,2.15,6.45])for(let z of [-9.1,-4.15]){
  coffee(day,x,z);
  for(let t of [-1,1])cafe(day,x+t*.80,z+.26,t*1.34)
  cafe(day,x,z+1.04,0)
 }
 function sofa(x,z,w,t){
  B(newer,x,.14,z,w-.2,.22,1.05,walnut);B(newer,x,.4,z,w,.35,1.12,linen);
  B(newer,x,.788,z+t*.432,w,.60,.26,0xe3d5b9);
  for(let l of [-1,1])B(newer,x+l*(w/2-.095),.633,z,.215,.42,1.11,0xcaba9e)
  shade(newer,x,.01,z,w*1.28,2.42)
 }
 for(let x of [-3,3]){
  sofa(x,6.63,3.32,1);sofa(x,3.35,3.32,-1);
  B(newer,x,.04,4.99,4.2,.055,2.85,0xb3916b);
  B(newer,x,.349,4.99,1.66,.577,.94,walnut);B(newer,x,.668,4.99,1.85,.11,1.12,oak)
 }
 for(let j=0;j<2;j++)for(let i of [-2,-1,1,2])cafe(show,i*1.36,-7.11+j*1.78,0)
 for(let x of [-6.45,6.45])for(let z of [-9.1,-4.15]){coffee(show,x,z);for(let t of [-1,1])cafe(show,x+t*.80,z+.26,t*1.34)}
 B(show,0,6.55,-11.59,9.18,.172,.23,metal);
 for(let x of [-4.32,4.32])C(show,x,7.38,-11.6,.047,1.7,metal)
 B(drop,0,4.12,-11.59,9.12,4.87,.075,material(0xfff6de,true));
 const proj=frame(drop,'street',0,4.12,-11.526,9.105,4.85,0,.87);
 proj.material.map.repeat.set(1,.946);proj.material.map.offset.set(0,.027);
 proj.material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb=vec3(dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722)))*vec3(1.,.955,.885);')};
 proj.material.customProgramCacheKey=()=>"monochrome";
 B(drop,0,1.67,-11.56,9.18,.097,.13,metal)
 // One GPU draw per shared geometry, group and material.
 for(let {g,geo,mat,ms} of batches.values()){
  const m=new T.InstancedMesh(geo,mat,ms.length);ms.forEach((matrix,i)=>m.setMatrixAt(i,matrix));
  m.computeBoundingSphere();g.add(m)
 }
 batches.clear();


 const pos=new T.Vector3();
 let yaw=0,tilt=0,drag=null,keys=new Set(),activeView=true,fid=null;
 function choose(v,force=true){
  view=v;let past=era===0;
  old.visible=past;newer.visible=!past;day.visible=era===1;show.visible=era===2;drop.visible=era===2&&down;
  sides.visible=v!==3;roof.visible=v!==3;
  const sky=v===3?0xece7dc:era===1||(!down&&era===2)?0xc7dcdf:0x323f51;
  scene.background.setHex(sky);scene.fog=new T.FogExp2(sky,v===3?.002:.010);
  let evening=era===2&&down;ceiling.visible=era>0&&view!==3;salon.visible=era>0;cut.visible=era>0&&view!==3;
  hemi.intensity=v===3?1.9:evening?.41:past?1.14:1.66;
  sun.intensity=evening?.32:past?1.11:1.51;
  lamp.intensity=evening?69:past?61:32;
  inside.intensity=evening?14:past?33:48;
  lamp.color.setHex(evening?0xffe8bf:0xffebcd);
  if(force){
   keys.clear();
   const a=[
    [0,1.57,-2.18,0,past?.136:.155],
    [0,5.48,8.87,0,-.137],
    [0,past?2.15:1.6,-10.18,Math.PI,.10],
    [29,10.7,1.55,Math.PI/2-.048,-.235]
   ][view];
   pos.set(...a.slice(0,3));yaw=a[3];tilt=a[4]
  }
  labels();resize();needs=true
 }
 function resize(){
  if(!renderer)return;
  const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,2240/Math.max(w,h)));renderer.setSize(w,h,false);
  cam.aspect=w/h;
  cam.fov=view===3?Math.max(39,Math.min(102,2*Math.atan(17.65/18.7/cam.aspect)*180/Math.PI)):Math.max(59,Math.min(90,2*Math.atan(.75/cam.aspect)*180/Math.PI));
  cam.updateProjectionMatrix();needs=true
 }
 host.replaceChildren(cnv);
 function follow(dx,dz){
  const x=pos.x+dx,z=pos.z+dz;
  function valid(X,Z){
   if(view===3)return X>17&&X<38&&Math.abs(Z)<18;
   if(Math.abs(X)>(era===0?8.7:7.02))return false;
   if(view===1)return Z>(era===0?8.14:8.45)&&Z<12.88&&(era!==0?Math.abs(X)<5.07:Math.abs(X)<.68);
   if(era===0)return Z<7.03&&Z>(view===2?-11.48:-9.12)&&((Math.abs(X)<.635||Math.abs(X)>7.55)||Z<-8.46||Z>6.42);
   if(Z>7.28||Z<-12.42)return false;
   if(Math.abs(Math.abs(X)-6.8)<.36&&[1,5.7,-6.25].some(s=>Math.abs(Z-s)<.4))return false;
   if(Math.abs(X)>4.18&&Math.abs(X)<8.32&&Z>6.05)return false;
   if(Math.abs(X)<5.65&&Z>-1.77&&Z<2.14)return false;
   if(Math.abs(X)>.98&&Math.abs(X)<4.95&&Z>2.42&&Z<7.26)return false;
   if(era===2&&Math.abs(X)>.78&&Math.abs(X)<3.31&&Z>-7.68&&Z<-4.7)return false;
   if(era===2&&Z<-11.03&&down&&Math.abs(X)<4.74)return false;
   if((era===1||era===2)&&(era===1?[-6.45,-2.15,2.15,6.45]:[-6.45,6.45]).some(i=>Math.abs(X-i)<1.37)&&[-9.1,-4.15].some(j=>Z>j-1.01&&Z<j+1.58))return false;
   return true
  }
  if(valid(x,pos.z))pos.x=x;
  if(valid(pos.x,z))pos.z=z;
  if(era===0){
   if(view===1)pos.y=5.185+.295*Math.max(0,Math.min(4,Math.floor((pos.z-7.48)/1.2)));
   else if(view===2)pos.y=pos.z<-9.37?2.17:1.57
  }
  needs=true
 }
 function walk(dt){
  let p=Number(keys.has('w'))-Number(keys.has('s')),q=Number(keys.has('d'))-Number(keys.has('a'));
  let speed=dt*(view===3?6.7:2.88)/Math.max(1,Math.hypot(p,q));
  if(p||q)follow((q*Math.cos(yaw)-p*Math.sin(yaw))*speed,(-q*Math.sin(yaw)-p*Math.cos(yaw))*speed)
 }
 function draw(){
   if(!alive||!activeView)return;
   if(document.hidden)keys.clear();
   let dt=Math.min(.06,clock.getDelta());
   if(keys.size)walk(dt);
   if(needs&&!document.hidden){
    cam.position.copy(pos);yawCam.set(tilt,yaw,0,'YXZ');cam.quaternion.setFromEuler(yawCam);
    renderer.render(scene,cam);needs=false
   }
   fid=requestAnimationFrame(draw)
 }
 cnv.onpointerdown=e=>{if(!e.isPrimary)return;cnv.setPointerCapture(e.pointerId);area.focus({preventScroll:true});drag={x:e.clientX,y:e.clientY,id:e.pointerId}}
 cnv.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  let dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;
  yaw+=dx*.0041;tilt=Math.min(1.06,Math.max(-1.09,tilt+dy*.0039));needs=true
 }
 cnv.onlostpointercapture=cnv.onpointerup=cnv.onpointercancel=()=>drag=null;
 document.querySelectorAll('[data-key]').forEach(b=>{
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.key);walk(.047)};
  b.onpointerup=b.onlostpointercapture=b.onpointercancel=()=>keys.delete(b.dataset.key);
  b.onclick=e=>{if(e.detail===0){keys.add(b.dataset.key);walk(.15);keys.delete(b.dataset.key)}}
 });
 const canKey=()=>{let r=area.getBoundingClientRect();return !document.querySelector('dialog[open]')&&r.bottom>innerHeight*.35&&r.top<innerHeight*.62};
 window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||!canKey()||e.target.tagName==='INPUT')return;
  const k=e.key.toLowerCase();
  if(['a','s','w','d'].includes(k)){e.preventDefault();keys.add(k);if(!e.repeat)walk(.04)}
  if('1234'.includes(k)&&k.length===1)choose(+k-1);
 });
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>keys.clear());
 document.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{era=+b.dataset.e;down=true;choose(view)});
 document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>choose(+b.dataset.c));
 curtain.onclick=()=>{down=!down;choose(view,false)};
 new ResizeObserver(resize).observe(host);
 new IntersectionObserver(events=>{const visible=events[0].isIntersecting;if(visible===activeView)return;activeView=visible;if(activeView){needs=true;clock.getDelta();draw()}else{keys.clear();cancelAnimationFrame(fid)}}).observe(area);
 choose(view);draw();
 return {fromSeat:()=>{era=0;choose(seat()==='楼座'?1:0)}}
};
