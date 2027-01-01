'use strict';
window.frontHall=function({container,panel,reduce,im,svg,focus}){
 const $=id=>document.getElementById(id),T=window.THREE,buttons=[...document.querySelectorAll('[data-f]')],msg=$('fmessage'),lbl=container.querySelector('.fprompt');
 let renderer,nav=null,raf=0,drag=null,closing=false,update=true,epoch=0;
 const tip=['柜边停留','去往二层展区','社区活动前的空场'],info=['顾客从通行带向左转入，在矮柜前浏览。员工在柜端结算，排队不伸到检票口。','先直行，再向右走到楼梯边。去看展的观众可以不经过收银台。','活动柜台和货架全部移出。原来的胶片陈列仍在，腾出的地方可以围坐、讲述或临时集合。'];
 function selected(n){buttons.forEach(b=>{b.classList.toggle('sel',Number(b.dataset.f)===n);b.setAttribute('aria-pressed',String(+b.dataset.f===n))});msg.textContent=info[n];lbl.textContent=tip[n]}
 try{renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'})}catch{
   const pic=document.createElement('img');pic.src=im('layout');pic.alt='前厅分区图';pic.style.height='100%';container.append(pic);buttons.forEach((b,i)=>b.onclick=()=>{selected(i);pic.src=im(['sale','layout','frontplate'][i])});selected(focus);$('fexp').onclick=()=>panel.classList.toggle('fbig');return{dispose(){}}
 }
 const cnv=renderer.domElement;container.prepend(cnv);
 cnv.setAttribute('aria-label','首层检票口内的三维示意，拖动环视，选择路线前往矮柜、楼梯或空场。');
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(64,1,.026,52),base=new T.Group(),retail=new T.Group(),root=new T.Group();
 scene.add(root);root.add(base,retail);scene.background=new T.Color(0xe5e1d6);
 const hemi=new T.HemisphereLight(0xfff8e9,0xc2b2a2,1.7);scene.add(hemi);
 const key=new T.DirectionalLight(0xfff0da,1.23);key.position.set(-2,10,4);scene.add(key);
 function point(x,y,z,intensity,tint=0xffe6be,reach=5){let l=new T.PointLight(tint,intensity,reach,1.55);l.position.set(x,y,z);scene.add(l)}
 point(-1.88,2.89,1.34,3.45);point(3.1,3.05,1.8,4.18);point(0,4.2,6.1,14.6,0xfff7ed,9);
 const mats=new Map(),batches=new Map(),cube=new T.BoxGeometry(),disk=new T.CylinderGeometry(.5,.5,1,30),plane=new T.PlaneGeometry(),temp=new T.Object3D(),up=new T.Vector3(0,1,0);
 const pearl=0xe2dacb,green=0x21483e,wood=0x976d49,walnut=0x543831,stone=0xbfb7a9,brass=0xb68f52,red=0x80392b,black=0x2d2c29;
 function paint(c,flat=false){
  if(c?.isMaterial)return c;
  let k=c+':'+flat;if(!mats.has(k))mats.set(k,flat?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.84}));return mats.get(k)
 }
 function part(g,geo,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  let mat=paint(c),k=g.id+'/'+geo.id+'/'+mat.id;
  if(!batches.has(k))batches.set(k,{g,mat,geo,list:[]});
  temp.position.set(x,y,z);temp.scale.set(w,h,d);
  if(rx?.isQuaternion)temp.quaternion.copy(rx);else temp.rotation.set(rx,ry,rz);temp.updateMatrix();batches.get(k).list.push(temp.matrix.clone())
 }
 const B=(g,x,y,z,w,h,d,c,...r)=>part(g,cube,c,x,y,z,w,h,d,...r);
 const C=(g,x,y,z,w,h,c,...r)=>part(g,disk,c,x,y,z,w,h,w,...r);
 function rod(a,b,c,w){let u=new T.Vector3(...a),v=new T.Vector3(...b),d=v.clone().sub(u),m=v.add(u).multiplyScalar(.5);C(base,m.x,m.y,m.z,w,d.length(),c,new T.Quaternion().setFromUnitVectors(up,d.normalize()))}
 let rnd=7862;const pick=a=>{rnd=(rnd*48271)%2147483647;return a[Math.floor(rnd*a.length/2147483647)]};
 const glow=paint(0xfff2d2,true),glass=paint(0xfcf4df,true);
 const shadowTex=(()=>{
  let el=document.createElement('canvas');el.width=el.height=96;let g=el.getContext('2d'),q=g.createRadialGradient(48,48,0,48,48,48);
  q.addColorStop(0,'rgba(23,16,10,0.52)');q.addColorStop(.61,'rgba(25,20,14,0.28)');q.addColorStop(1,'rgba(25,20,15,0)');g.fillStyle=q;g.fillRect(0,0,96,96);return new T.CanvasTexture(el)})();
 const smear=new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false});
 const shade=(g,x,z,w,d)=>part(g,plane,smear,x,.009,z,w,d,1,-Math.PI/2);
 function art(k,x,y,z,w,h,ang=0){
  let tex=new T.TextureLoader().load(im(k),()=>update=true);tex.colorSpace=T.SRGBColorSpace;
  let mat=new T.MeshBasicMaterial({map:tex,color:0xe9dcc9});part(base,plane,mat,x,y,z,w,h,1,0,ang)
 }
 // Local coordinates follow the trial layout. The north wall is at z = 0.
 B(base,1,-.117,5.8,13,.2,11.65,0x948875);
 for(let x=-5;x<8;x++)for(let z=0;z<12;z++)B(base,x+.5,-.013,z+.5,.996,.024,.996,pick([0xbfb5a8,0xc7bdae,0xc4bbaf,0xc4bbaf]))
 B(base,1.25,1.85,-.095,12.8,3.7,.19,pearl);
 B(base,1.25,.643,.005,12.7,1.28,.054,green);
 B(base,1.25,.06,.04,12.7,.12,.09,black);B(base,1.25,1.29,.045,12.7,.036,.026,brass);
 B(base,1.25,3.58,2.27,12.7,.29,4.73,0xede5d5);
 B(base,1.25,3.28,.41,12.6,.34,.82,pearl);
 B(base,1.25,3.28,3.92,12.6,.29,.53,pearl);
 for(let side of [-5,7.15]){
  B(base,side,2.94,5.75,.24,5.93,11.65,pearl);B(base,side,.67,5.75,.28,1.35,11.65,green);
  B(base,side,1.37,5.75,.32,.038,11.65,brass)
 }
 for(let i=-4;i<7;i+=2)for(let z of [1.1,2.86,4.95]){
  let y=z>4?3.102:3.426;
  C(base,i,y,z,.20,.044,black);C(base,i,y-.03,z,.165,.032,glow)
 }
 for(let x of [-4.82]){
  let s=x<0?1.68:1.08;
  B(base,x,1.16,s,x<0?.2:1.22,2.32,x<0?1.51:.15,walnut);
  B(base,x<0?x+.102:x,1.1,x<0?s:s+.105,x<0?.1:1.041,2.2,x<0?1.3:.12,0x634739)
 }
 // The access opening, wall plinth and a band of film canisters.
 B(base,1.63,1.65,.044,1.31,3.3,.1,pearl);
 B(base,1.63,1.16,.135,1.2,2.32,.15,walnut);B(base,1.63,1.09,.23,1.005,2.18,.06,0x6a4334);
 C(base,1.99,1.06,.28,.08,.1,brass,Math.PI/2);
 B(base,-1.795,1.537,.086,4.055,3.08,.121,0x382a26)
 for(let i=0;i<=18;i++)B(base,-3.79+i*.222,1.538,.176,.018,3.07,.207,0x593f30)
 for(let n=0;n<=13;n++)B(base,-1.792,.104+n*.223,.176,4,.014,.203,0x6c523f)
 for(let i=0;i<18;i++)for(let n=0;n<13;n++){
  let x=-3.675+i*.222,y=.216+n*.223;
  C(base,x,y,.199,.195,.147,pick([0x6f6757,0x8a3733,0x96805b,0x45574d,0xb19566,0xb0a081,0x615448]),Math.PI/2)
  C(base,x,y,.277,.075,.01,pick([0xc4ae84,0x675945,0x9e876d]),Math.PI/2)
 }
 for(let s of [-3.91,.325]){
   B(base,s,1.57,.174,.128,3.14,.283,walnut);B(base,s,1.55,.317,.021,3.1,.022,brass)
 }
 B(base,-1.79,3.093,.264,4.35,.08,.20,walnut);B(base,-1.79,3.035,.291,4.23,.022,.06,glow)
 // The stair is kept separate from the counter.
 for(let j=0;j<10;j++){
  let x=3.75+j*.298,y=.173*(j+1);
  B(base,x,y/2,2.33,.30,y,1.52,stone);B(base,x,y-.02,2.33,.32,.035,1.56,0x867969);
  if(j%2===1)C(base,x,y+.42,3.015,.04,.92,0x473829);
 }
 rod([3.67,1.045,3.015],[6.64,2.77,3.015],0x63402b,.087);
 B(base,6.88,.876,2.3,.5,1.75,1.6,stone);B(base,5.16,1.04,1.52,3.72,2.08,.16,green);
 B(base,5.16,2.6,1.52,3.72,1.1,.16,pearl)
 // Two green piers frame the opening. The filmstrip above the foyer stays visible.
 for(let s of [-1,1]){
  let x=2.31*s;
  B(base,x,1.56,4.45,.49,3.10,.42,green)
  for(let i of [-1,1]){B(base,x+i*.217,1.56,4.45,.038,3.10,.45,brass);B(base,x,1.56,4.45+i*.221,.32,3.08,.025,0x21483e)}
  B(base,x,.27,4.45,.576,.54,.51,walnut);B(base,x,.574,4.45,.615,.063,.54,brass);B(base,x,2.92,4.45,.69,.32,.59,green)
  C(base,x*1.335,1.585,4.45,.38,3.17,red);
  shade(base,x,4.4,1.7,1.6);
  B(base,x*1.34,1.32,4.474,.79,1.11,.082,0xdbd0b6)
 }
 B(base,1.25,3.34,4.43,12.6,.596,.81,pearl);B(base,.1,3.024,4.49,4.82,.074,.60,green);
 B(base,1.18,4.65,4.26,12.73,2.39,.39,pearl);B(base,1.18,4.37,4.47,12.7,1.39,.13,0x39251c)
 for(let k=-4;k<=6;k++){
  art(k%3===0?'street':(k%3===1?'past':'roof'),k*1.02,4.36,4.547,.901,.801);
  for(let n=-4;n<5;n++)for(let y of [3.8,4.93])B(base,k*1.02+n*.11,y,4.55,.063,.095,.016,0xc4b99b)
 }
 B(base,1.28,5.93,8.02,12.56,.25,7.65,0xe8ddc9);
 B(base,1.27,3.23,11.74,12.52,6.47,.24,pearl);
 for(let i=-2;i<3;i++){
  B(base,i*1.04,1.35,11.58,1.02,2.7,.07,walnut);B(base,i*1.04,1.45,11.51,.91,2.23,.056,glass)
 }
 // A 2.4 m freestanding bookcase and a 1.2 m service counter.
 B(retail,-2.4,.556,.535,2.39,1.112,.13,0x865f3d)
 for(let i=0;i<=3;i++)B(retail,-2.4,.105+i*.335,.677,2.4,.045,.405,wood)
 for(let x of [-3.575,-2.4,-1.223])B(retail,x,.58,.677,.046,1.072,.405,wood);
 B(retail,-2.4,.06,.684,2.31,.12,.349,walnut);shade(retail,-2.42,.63,4.23,1.59);
 for(let i=0;i<3;i++)for(let k=0;k<2;k++)for(let l=0;l<5;l++){
   let x=-3.42+k*1.176+l*.216,y=.235+i*.335;
   B(retail,x,y,.716,.185,.215,.094,pick([0xd0be93,0x234847,0x76463a,0xb3875e,0xe5d3ac,0xb5ac93,0x4b514d]),-.14)
   B(retail,x,y+.032,.772,.127,.034,.01,0xd0b788,-.14);
 }
 for(let x of [-3.28,-2.8,-1.96,-1.55]){
  B(retail,x,1.259,.67,.31,.292,.035,0xdbc69e,-.2);
  B(retail,x,1.272,.700,.249,.202,.01,pick([0x8f7050,0x665e51,0x976f52,0x35524f]),-.2)
 }
 B(retail,-.60,.456,1.025,1.19,.90,.55,wood);
 B(retail,-.60,.911,1.025,1.20,.053,.55,0xc69562);
 B(retail,-.60,.061,1.018,1.108,.11,.594,walnut);
 B(retail,-.60,.67,1.308,.51,.178,.022,0x633526);
 B(retail,-.60,.677,1.32,.21,.015,.012,brass)
 C(retail,-.5,1.039,1.0,.044,.227,black);
 B(retail,-.5,1.13,.983,.335,.229,.048,black,-.25);
 shade(retail,-.61,1,2.18,1.52);
 for(let {g,mat,geo,list}of batches.values()){
   const mesh=new T.InstancedMesh(geo,mat,list.length);list.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.computeBoundingSphere();g.add(mesh)
 }
 batches.clear()


 const home=[.08,1.57,6.12,-.047,-.025],targets=[[-.72,1.57,3.26,.412,-.187],[.73,1.57,3.37,-1.124,-.061],[-.22,1.57,5.55,.05,-.109]];
 let cur=home.slice();
 function writePos(){
  camera.position.set(...cur.slice(0,3));camera.rotation.set(cur[4],cur[3],0,'YXZ');update=true
 }
 function resize(){
  let w=container.clientWidth,h=container.clientHeight;
  if(closing||!w||!h)return;
  renderer.setPixelRatio(Math.min(1.7,devicePixelRatio,1800/Math.max(w,h)));renderer.setSize(w,h,false);
  camera.aspect=w/h;camera.fov=Math.min(97,Math.max(57,2*Math.atan(.757/camera.aspect)*180/Math.PI));camera.updateProjectionMatrix();update=true
 }
 const observer=new ResizeObserver(resize);observer.observe(container);
 function animate(now){
   if(closing)return;
   if(nav){
    const t=Math.min(1,(now-nav.st)/nav.len),u=Math.max(0,t*t*(3-2*t));
    cur=nav.from.map((v,i)=>v+(nav.to[i]-v)*u);
    if(t>=1)nav=null;
    writePos()
   }
   if(update&&!document.hidden){renderer.render(scene,camera);update=false}
   raf=requestAnimationFrame(animate)
 }
 function go(n){
  let reset=n===epoch && epoch!==-1;
  epoch=reset?-1:n;
  selected(epoch);
  retail.visible=epoch!==2;
  if(reset){lbl.textContent='从检票口看向北墙';msg.textContent='左侧浏览文创，去二楼的观众向右通行。'}
  else msg.textContent+=' 再点一次回到检票口。';
  const target=reset?home:targets[n];
  while(Math.abs(target[3]-cur[3])>Math.PI)cur[3]+=Math.sign(target[3]-cur[3])*Math.PI*2;
  if(reduce.matches){cur=target.slice();nav=null;writePos()}
  else nav={from:cur.slice(),to:target,st:performance.now(),len:1450};
  update=true
 }
 epoch=-1;
 cnv.onpointerdown=e=>{if(!e.isPrimary)return;cnv.setPointerCapture(e.pointerId);nav=null;drag={x:e.clientX,y:e.clientY,id:e.pointerId}};
 cnv.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  cur[3]+=(e.clientX-drag.x)*.0047;cur[4]=Math.max(-.89,Math.min(1.15,cur[4]+(e.clientY-drag.y)*.0044));
  drag.x=e.clientX;drag.y=e.clientY;writePos()
 };
 cnv.onlostpointercapture=cnv.onpointerup=cnv.onpointercancel=()=>drag=null;
 buttons.forEach((b,i)=>b.onclick=()=>go(i));
 $('fexp').onclick=()=>{
  let b=panel.classList.toggle('fbig');$('fexp').innerHTML=b?'×':svg('max');$('fexp').setAttribute('aria-label',b?'还原前厅视图':'展开前厅');
  panel.scrollTop=0;requestAnimationFrame(resize)
 };
 resize();writePos();animate(performance.now());
 return {dispose(){
  closing=true;cancelAnimationFrame(raf);observer.disconnect();
  let seen=new Set(),done=o=>{if(o&&o.dispose&&!seen.has(o)){seen.add(o);o.dispose()}};
  scene.traverse(x=>{done(x.geometry);if(x.material){done(x.material.map);done(x.material)}if(x.isInstancedMesh)done(x)});
  renderer.dispose();renderer.forceContextLoss?.();cnv.remove()
 }}
}

